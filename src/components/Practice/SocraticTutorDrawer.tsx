"use client";

import React, { useState, useEffect, useRef } from "react";
import { Question, SocraticMessage } from "@/types";
import {
  generateSocraticGuidance,
  getInitialSocraticMessage,
  sanitizeTutorResponse,
} from "@/lib/socraticEngine";
import { LatexRenderer } from "../UI/LatexRenderer";
import {
  X,
  Send,
  Bot,
  User,
  ShieldCheck,
  Sparkles,
  HelpCircle,
  Lightbulb,
  Zap,
} from "lucide-react";

// Đọc luồng SSE từ /api/socratic: chữ hiện dần từng đoạn vào tin nhắn có id
// cho trước (đoạn đầu thay thế nội dung tạm, các đoạn sau nối tiếp); khi xong,
// sự kiện done mang toàn bộ bản đã lọc đầy đủ để thay thế — bản hiển thị cuối
// luôn đúng. Trả về dữ liệu done để caller cập nhật model/ghi chú.
async function consumeSocraticStream(
  res: Response,
  messageId: string,
  setMessages: React.Dispatch<React.SetStateAction<SocraticMessage[]>>
): Promise<{
  modelUsed?: string;
  offline?: boolean;
  offlineNote?: string;
  engine?: string;
  partial?: boolean;
  needsStudentKey?: boolean;
  studentKeyFailed?: boolean;
  keySource?: string;
}> {
  const reader = res.body?.getReader();
  if (!reader) throw new Error("Không đọc được luồng phản hồi.");
  const decoder = new TextDecoder();
  let buf = "";
  let firstDelta = true;
  let doneData: {
    modelUsed?: string;
    offline?: boolean;
    offlineNote?: string;
    engine?: string;
    partial?: boolean;
    needsStudentKey?: boolean;
    studentKeyFailed?: boolean;
    keySource?: string;
  } = {};
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += decoder.decode(value, { stream: true });
      const chunks = buf.split("\n\n");
      buf = chunks.pop() || "";
      for (const chunk of chunks) {
        for (const line of chunk.split("\n")) {
          const t = line.trim();
          if (!t.startsWith("data:")) continue;
          let evt: any;
          try {
            evt = JSON.parse(t.slice(5));
          } catch {
            continue;
          }
          if (typeof evt.delta === "string" && evt.delta) {
            const d = evt.delta as string;
            setMessages((prev) =>
              prev.map((m) =>
                m.id === messageId ? { ...m, text: firstDelta ? d : m.text + d } : m
              )
            );
            firstDelta = false;
          } else if (evt.done) {
            if (typeof evt.fullText === "string") {
              const full = evt.fullText as string;
              setMessages((prev) =>
                prev.map((m) => (m.id === messageId ? { ...m, text: full } : m))
              );
            }
            doneData = evt;
          } else if (evt.error) {
            throw new Error(evt.error);
          }
        }
      }
    }
  } finally {
    reader.releaseLock();
  }
  return doneData;
}

// Key Gemini riêng của học sinh (dự phòng khi key máy chủ hết quota):
// chỉ lưu trên máy học sinh, gửi kèm request sau khi máy chủ báo hết quota.
const STUDENT_KEY_STORAGE = "sino_gemini_api_key";
function readStudentKey(): string {
  try {
    return localStorage.getItem(STUDENT_KEY_STORAGE) || "";
  } catch {
    return "";
  }
}

interface SocraticTutorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  question: Question;
  selectedOption?: "A" | "B" | "C" | "D" | null;
  hasAnswered?: boolean;
  isCorrect?: boolean;
}

export const SocraticTutorDrawer: React.FC<SocraticTutorDrawerProps> = ({
  isOpen,
  onClose,
  question,
  selectedOption,
  hasAnswered,
  isCorrect,
}) => {
  const getInitialMessage = (): string => {
    return getInitialSocraticMessage(question, selectedOption, hasAnswered, isCorrect);
  };

  const [messages, setMessages] = useState<SocraticMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [engineNote, setEngineNote] = useState<string | null>(null);
  const [showKeyGuide, setShowKeyGuide] = useState(false);
  const [keyInput, setKeyInput] = useState("");
  const [keyError, setKeyError] = useState<string | null>(null);
  const [keyBusy, setKeyBusy] = useState(false);
  const [usingStudentKey, setUsingStudentKey] = useState(false);
  // Đã nhận tín hiệu máy chủ hết quota trong phiên mở drawer này chưa:
  // chỉ khi đó mới gửi kèm key học sinh (mặc định luôn key máy chủ).
  const serverExhaustedRef = useRef(false);
  const lastRequestRef = useRef<{
    prompt: string;
    history: Array<{ role: "student" | "tutor"; text: string }>;
    studentCount: number;
  } | null>(null);

  // Gọi /api/socratic một lượt. Máy chủ hết quota/lỗi -> hiện hướng dẫn nhập
  // key riêng; nếu học sinh đã lưu key từ trước thì tự thử lại bằng key đó.
  const requestTutor = async (args: {
    prompt: string;
    history: Array<{ role: "student" | "tutor"; text: string }>;
    studentCount: number;
    messageId: string;
    retriedWithStudentKey?: boolean;
  }): Promise<void> => {
    const { prompt, history, studentCount, messageId } = args;
    lastRequestRef.current = { prompt, history, studentCount };
    const includeKey = serverExhaustedRef.current ? readStudentKey() : "";
    try {
      const res = await fetch("/api/socratic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          prompt,
          historyCount: studentCount,
          history,
          selectedOption,
          isCorrect,
          stream: true,
          ...(includeKey ? { customApiKey: includeKey } : {}),
        }),
      });
      const contentType = res.headers.get("content-type") || "";
      let outcome: {
        offline?: boolean;
        offlineNote?: string;
        needsStudentKey?: boolean;
        studentKeyFailed?: boolean;
        keySource?: string;
      } = {};
      if (res.ok && contentType.includes("text/event-stream")) {
        outcome = await consumeSocraticStream(res, messageId, setMessages);
      } else {
        const data = await res.json().catch(() => ({}));
        const text =
          data.response ||
          (messageId.startsWith("welcome-")
            ? getInitialMessage()
            : "Thầy chưa nhận được phản hồi. Em hãy thử gửi lại nhé!");
        setMessages((prev) =>
          prev.map((m) => (m.id === messageId ? { ...m, text } : m))
        );
        outcome = data;
        if (!res.ok && !data.offlineNote) {
          outcome = { ...data, offline: true };
        }
      }
      if (outcome.keySource === "student") {
        setUsingStudentKey(true);
        setShowKeyGuide(false);
        setKeyError(null);
        setEngineNote(null);
        return;
      }
      if (outcome.offline) {
        serverExhaustedRef.current = true;
        setEngineNote(
          outcome.offlineNote ||
            "Đang dùng gợi ý sẵn trong ngân hàng vì AI tạm thời không phản hồi."
        );
        const savedKey = readStudentKey();
        if (outcome.needsStudentKey && savedKey && !includeKey && !args.retriedWithStudentKey) {
          // Đã có key lưu sẵn: thử lại ngay bằng key của học sinh.
          await requestTutor({ ...args, retriedWithStudentKey: true });
          return;
        }
        if (outcome.needsStudentKey || outcome.studentKeyFailed) {
          setShowKeyGuide(true);
          if (outcome.studentKeyFailed) {
            setKeyError("Key của em chưa dùng được (sai hoặc cũng hết lượt). Em kiểm tra lại hoặc tạo key mới nhé.");
          }
        }
        return;
      }
      setEngineNote(null);
    } catch (err) {
      console.warn("Lỗi kết nối /api/socratic, kích hoạt Offline Engine:", err);
      const rawAnswer =
        studentCount === 0 && messageId.startsWith("welcome-")
          ? getInitialMessage()
          : generateSocraticGuidance(question, prompt, studentCount, selectedOption, isCorrect);
      const safeAnswer = sanitizeTutorResponse(rawAnswer, question);
      setEngineNote("Đang dùng gợi ý sẵn trong ngân hàng vì AI tạm thời không phản hồi.");
      setMessages((prev) =>
        prev.map((m) => (m.id === messageId ? { ...m, text: safeAnswer } : m))
      );
    } finally {
      setIsTyping(false);
    }
  };

  const handleSaveStudentKey = async () => {
    const key = keyInput.trim();
    if (key.length < 10) {
      setKeyError("Em dán đủ API key đã sao chép từ Google AI Studio nhé.");
      return;
    }
    setKeyBusy(true);
    setKeyError(null);
    try {
      const res = await fetch("/api/socratic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ testConnection: true, customApiKey: key }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        setKeyError(data.error || "Key chưa dùng được, em kiểm tra lại nhé.");
        return;
      }
      try {
        localStorage.setItem(STUDENT_KEY_STORAGE, key);
      } catch {}
      setKeyInput("");
      setShowKeyGuide(false);
      setUsingStudentKey(true);
      serverExhaustedRef.current = true;
      const last = lastRequestRef.current;
      if (last) {
        const retryId = "t-" + Date.now();
        setMessages((prev) => [
          ...prev,
          { id: retryId, sender: "tutor", text: "", timestamp: Date.now() },
        ]);
        setIsTyping(true);
        await requestTutor({ ...last, messageId: retryId, retriedWithStudentKey: true });
      }
    } catch {
      setKeyError("Chưa kiểm tra được key do lỗi mạng, em thử lại nhé.");
    } finally {
      setKeyBusy(false);
    }
  };

  const handleRemoveStudentKey = () => {
    try {
      localStorage.removeItem(STUDENT_KEY_STORAGE);
    } catch {}
    setUsingStudentKey(false);
    setKeyError(null);
  };

  // Khởi tạo lại hội thoại khi mở drawer hoặc đổi câu hỏi
  useEffect(() => {
    if (!isOpen) return;

    setEngineNote(null);
    setShowKeyGuide(false);
    setKeyError(null);
    serverExhaustedRef.current = false;

    // Mặc định gọi Gemini bằng key máy chủ; gợi ý ngân hàng chỉ là dự phòng khi Gemini lỗi/hết quota.
    const chosenOpt = question.options?.find((o) => o.id === selectedOption);
    const chosenContent = chosenOpt ? ` "${chosenOpt.content}"` : "";

    let initialPrompt = "";
    if (hasAnswered && isCorrect === false && selectedOption) {
      initialPrompt = `Tại sao em chọn phương án ${selectedOption}${chosenContent} cho câu hỏi này lại sai? Hãy giải thích ngắn gọn bản chất câu hỏi và bẫy tư duy của phương án này để em hiểu nguyên nhân.`;
    } else if (hasAnswered && isCorrect === true) {
      initialPrompt = `Em đã trả lời đúng phương án ${selectedOption}. Hãy tóm tắt nhanh 1-2 điểm then chốt cần ghi nhớ của câu này.`;
    } else {
      initialPrompt = `Em chưa rõ câu hỏi này. Hãy gợi mở tư duy và các từ khóa cần chú ý để em tự làm bài mà không lộ đáp án.`;
    }

    // Đặt thông báo tạm thời trong lúc Trợ lý Sino AI đang đọc đề và suy luận
    setMessages([
      {
        id: "welcome-" + question.id,
        sender: "tutor",
        text: `🤖 *Trợ lý Sino AI đang đọc đề bài và phân tích tư duy cho câu hỏi này...*`,
        timestamp: Date.now(),
      },
    ]);
    setIsTyping(true);

    void requestTutor({
      prompt: initialPrompt,
      history: [],
      studentCount: 0,
      messageId: "welcome-" + question.id,
    });
  }, [isOpen, question.id, hasAnswered, isCorrect, selectedOption]);

  if (!isOpen) return null;

  const handleSendMessage = (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text) return;

    const userMsg: SocraticMessage = {
      id: "u-" + Date.now(),
      sender: "student",
      text,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    // Bong bóng trống cho câu trả lời: chữ từ luồng SSE sẽ hiện dần vào đây.
    const streamId = "t-" + Date.now();
    setMessages((prev) => [
      ...prev,
      { id: streamId, sender: "tutor", text: "", timestamp: Date.now() },
    ]);

    const studentQuestionsCount = messages.filter((m) => m.sender === "student").length;
    // Lịch sử trao đổi thật (tối đa 6 lượt gần nhất) để tutor nhớ ngữ cảnh.
    // messages trong closure chưa gồm tin nhắn vừa gửi nên cộng thêm userMsg.
    const history = [...messages, userMsg]
      .slice(-6)
      .map((m) => ({
        role: m.sender === "student" ? ("student" as const) : ("tutor" as const),
        text: m.text,
      }));

    void requestTutor({
      prompt: text,
      history,
      studentCount: studentQuestionsCount,
      messageId: streamId,
    });
  };

  // Các gợi ý câu hỏi nhanh tùy biến theo chuyên đề
  const getQuickPrompts = () => {
    const topicId = question.topicId || "";
    const topicName = question.topicName || "";

    if (hasAnswered && isCorrect === false) {
      return [
        `Vì sao chọn ${selectedOption || "phương án này"} lại sai?`,
        "Chỉ ra bẫy thường gặp trong câu này",
        "Nhắc lại khái niệm trọng tâm",
        "Hướng dẫn từng bước suy luận đúng",
      ];
    }
    if (topicId.includes("python") || topicName.toLowerCase().includes("python")) {
      return [
        "Hướng dẫn cách chạy tay thuật toán",
        "Giải thích cú pháp vòng lặp/hàm",
        "Em chưa hiểu luồng biến đổi dữ liệu",
      ];
    }
    if (topicId.includes("sql") || topicName.toLowerCase().includes("csdl")) {
      return [
        "Cú pháp mệnh đề WHERE và JOIN",
        "Cách xác định khóa chính & khóa ngoại",
        "Bảng nào chứa dữ liệu cần tìm?",
      ];
    }
    if (topicId.includes("web") || topicName.toLowerCase().includes("web")) {
      return [
        "Ý nghĩa của thẻ HTML trong đề",
        "Thuộc tính CSS nào điều khiển hiển thị?",
        "Em chưa rõ cấu trúc khối",
      ];
    }
    return [
      "Nhắc lại kiến thức cốt lõi",
      "Em chưa biết bắt đầu phân tích từ đâu",
      "Có phải câu này chọn đáp án B không?",
    ];
  };

  const quickPrompts = getQuickPrompts();

  return (
    <>
      <div className="fixed inset-0 z-50 flex flex-col justify-end md:justify-center md:items-center bg-slate-900/60 dark:bg-black/75 backdrop-blur-sm transition-opacity">
        <div className="w-full max-w-lg bg-[#e6ecf5] dark:bg-[#1a1f26] rounded-t-neu-lg md:rounded-neu shadow-neu-flat dark:shadow-[8px_8px_20px_#12151a,-8px_-8px_20px_#222932] max-h-[85vh] h-[80vh] flex flex-col overflow-hidden border border-slate-300/40 dark:border-slate-800">
          {/* Tutor Header */}
          <div className="p-3.5 border-b border-slate-300/70 dark:border-slate-800 flex items-center justify-between bg-[#e6ecf5] dark:bg-[#1f252e] shadow-neu-flat-xs dark:shadow-none">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-neu-blue">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-bold text-slate-800 dark:text-slate-100 text-xs sm:text-sm">
                    Trợ Lý Sino AI
                  </h3>
                  <span className="flex items-center gap-1 text-[10px] bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 px-1.5 py-0.2 rounded-full font-medium border border-emerald-300/50 dark:border-emerald-800/60">
                    <ShieldCheck className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                    GDPT 2018
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">
                  Gợi mở tư duy phản tư • Tuyệt đối không cho đáp án
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="px-2 py-1 rounded-neu-xs text-[10px] font-bold flex items-center gap-1 bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800" title="AI thật dùng key máy chủ, học sinh không cần nhập key">
                <Sparkles className="w-3 h-3 text-amber-500" />
                <span>{usingStudentKey ? "AI thật • key của em" : "AI thật"}</span>
              </span>

              <button
                onClick={onClose}
                className="p-1.5 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#202734] shadow-neu-flat dark:shadow-none active:shadow-neu-inset text-slate-600 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 transition"
                title="Đóng cửa sổ"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Message history */}
          {engineNote && (
            <div className="px-4 pt-2">
              <p className="text-[11px] text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-neu-sm px-2.5 py-1.5">
                {engineNote}
              </p>
            </div>
          )}
          {showKeyGuide && (
            <div className="px-4 pt-2">
              <div className="text-[11px] leading-relaxed text-slate-700 dark:text-slate-200 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 rounded-neu-sm px-3 py-2.5 space-y-1.5">
                <p className="font-bold">AI của trường tạm hết lượt. Em dùng key miễn phí của mình để hỏi tiếp nhé:</p>
                <p>1. Vào <a className="text-blue-600 dark:text-blue-400 underline font-semibold" href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer">aistudio.google.com/apikey</a>, đăng nhập Google.</p>
                <p>2. Bấm <b>Create API key</b> rồi sao chép key.</p>
                <p>3. Dán key vào ô dưới, bấm <b>Lưu key &amp; dùng tiếp</b>.</p>
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="password"
                    value={keyInput}
                    onChange={(e) => setKeyInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSaveStudentKey()}
                    placeholder="Dán API key của em vào đây"
                    className="flex-1 min-w-0 py-1.5 px-2.5 rounded-neu-sm bg-white dark:bg-[#181d24] text-xs text-slate-800 dark:text-slate-100 outline-none border border-slate-300 dark:border-slate-700 focus:border-blue-500"
                  />
                  <button
                    onClick={handleSaveStudentKey}
                    disabled={keyBusy || !keyInput.trim()}
                    className="py-1.5 px-3 rounded-neu-sm bg-blue-600 text-white text-xs font-bold disabled:opacity-50 cursor-pointer whitespace-nowrap"
                  >
                    {keyBusy ? "Đang kiểm tra..." : "Lưu key & dùng tiếp"}
                  </button>
                </div>
                {keyError && <p className="text-rose-600 dark:text-rose-400">{keyError}</p>}
                <p className="text-slate-500 dark:text-slate-400">
                  Key chỉ lưu trên máy của em, không lưu trên máy chủ trường.
                  {usingStudentKey && (
                    <> <button onClick={handleRemoveStudentKey} className="underline font-semibold cursor-pointer">Xóa key đã lưu</button></>
                  )}
                </p>
              </div>
            </div>
          )}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${
                  msg.sender === "student" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.sender === "tutor" && (
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 text-[10px] mt-1 shadow-neu-blue">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`max-w-[85%] p-3 rounded-neu-sm text-xs sm:text-sm leading-relaxed ${
                    msg.sender === "student"
                      ? "bg-blue-600 text-white shadow-neu-blue rounded-tr-none"
                      : "bg-[#e6ecf5] dark:bg-[#222934] text-slate-800 dark:text-slate-100 shadow-neu-flat-sm dark:shadow-none rounded-tl-none border border-slate-200 dark:border-slate-700/60"
                  }`}
                >
                  <LatexRenderer content={msg.text} />
                </div>
                {msg.sender === "student" && (
                  <div className="w-6 h-6 rounded-full bg-slate-300 dark:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center flex-shrink-0 text-[10px] mt-1">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs pl-8">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
                <span className="animate-pulse">
                  Trợ lý Sino AI đang suy luận...
                </span>
              </div>
            )}
          </div>

          {/* Quick Suggestion Chips */}
          <div className="px-3 py-2 border-t border-slate-300/40 dark:border-slate-800/80 flex items-center gap-2 overflow-x-auto no-scrollbar bg-slate-200/40 dark:bg-[#1a1f26]">
            {quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt)}
                className="text-[11px] whitespace-nowrap py-1 px-2.5 rounded-full bg-[#e6ecf5] dark:bg-[#222934] shadow-neu-flat-xs dark:shadow-none active:shadow-neu-inset text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-1 font-medium border border-slate-300/60 dark:border-slate-700/60 transition cursor-pointer"
              >
                <Sparkles className="w-3 h-3 text-amber-500 flex-shrink-0" />
                <span>{prompt}</span>
              </button>
            ))}
          </div>

          {/* Input box */}
          <div className="p-3 border-t border-slate-300/60 dark:border-slate-800 bg-[#e6ecf5] dark:bg-[#1f252e] flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder="Hỏi về lý thuyết, bẫy sai, cách suy luận..."
              className="flex-1 py-2 px-3 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#181d24] shadow-neu-inset-sm dark:shadow-none text-xs sm:text-sm text-slate-800 dark:text-slate-100 outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500 border border-transparent dark:border-slate-700/70 focus:border-blue-500"
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={!inputText.trim()}
              className={`p-2.5 rounded-neu-sm font-semibold transition ${
                inputText.trim()
                  ? "bg-blue-600 text-white shadow-neu-blue active:shadow-neu-blue-pressed hover:bg-blue-700 cursor-pointer"
                  : "bg-slate-300 dark:bg-slate-800 text-slate-400 dark:text-slate-600 opacity-60 cursor-not-allowed"
              }`}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

    </>
  );
};
