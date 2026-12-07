"use client";

import React, { useEffect, useState } from "react";
import { Question } from "@/types";
import { LatexRenderer } from "../UI/LatexRenderer";
import { ImageZoomModal } from "../UI/ImageZoomModal";
import { Check, X, Bookmark, FileText, CheckCircle2, XCircle, Terminal, Globe, Database, Bot, Sparkles, Maximize2 } from "lucide-react";
import { soundManager } from "@/lib/audioEffects";
import { getQuestionLanguage, ttsManager } from "@/lib/ttsManager";
import { buildQuestionSpeechText } from "@/lib/questionSpeech";
import { calculateTrueFalseItemScore } from "@/data/mockExamGenerator";
import { VoiceToggleSwitch } from "./VoiceToggleSwitch";
import { PYTHON_QUESTION_EXERCISES } from "@/data/pythonQuestionCodes";
import { HTML_CSS_QUESTION_EXERCISES } from "@/data/htmlCssTemplates";
import { SQL_QUESTION_EXERCISES } from "@/data/sqlDatasets";
import {
  extractPythonCode,
  extractWebCode,
  extractSqlQuery,
  buildQuestionIdeTitle,
  NO_CODE_NOTE,
} from "@/lib/questionCodeExtractor";

interface QuestionCardProps {
  question: Question;
  currentIndex: number;
  totalInTopic: number;
  selectedOption: "A" | "B" | "C" | "D" | null;
  onSelectOption: (optionId: "A" | "B" | "C" | "D") => void;
  // Dành cho dạng câu hỏi Đúng/Sai (Phần 2)
  selectedTF?: Record<string, boolean | null>;
  onSelectTF?: (itemId: string, value: boolean) => void;
  // Dành cho dạng câu hỏi Trả lời ngắn (Phần 3: Toán/Lí/Hóa/Sinh)
  shortAnswer?: string;
  onShortAnswerChange?: (value: string) => void;
  // Kết quả chấm câu trả lời ngắn (component cha chấm bằng hàm dùng chung):
  // true = đúng, false = sai, null/undefined = chưa chấm
  shortAnswerCorrect?: boolean | null;
  hasAnswered: boolean;
  onOpenIde?: (
    codeSnippet?: string,
    exerciseTitle?: string,
    defaultInput?: string,
    targetAnswer?: string,
    questionNumber?: number | string
  ) => void;
  onOpenWebIde?: (
    htmlSnippet?: string,
    cssSnippet?: string,
    exerciseTitle?: string,
    targetAnswer?: string,
    questionNumber?: number | string
  ) => void;
  onOpenSqlIde?: (
    query?: string,
    datasetId?: string,
    exerciseTitle?: string,
    targetQuestionId?: string
  ) => void;
  onAskAiTutor?: () => void;
  comboStreak?: number;
  nextQuestionContent?: string;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  currentIndex,
  totalInTopic,
  selectedOption,
  onSelectOption,
  selectedTF = {},
  onSelectTF,
  shortAnswer,
  onShortAnswerChange,
  shortAnswerCorrect,
  hasAnswered,
  onOpenIde,
  onOpenWebIde,
  onOpenSqlIde,
  onAskAiTutor,
  comboStreak = 0,
  nextQuestionContent,
}) => {
  const isTrueFalse = question.type === "true_false" && question.tfItems && question.tfItems.length > 0;
  const isShortAnswer = question.type === "short_answer";
  // Ngôn ngữ của câu hỏi đang hiển thị (môn Anh -> "en", còn lại "vi") để
  // giọng đọc + mọi giọng dự phòng đều đúng ngôn ngữ của câu.
  const questionLang = getQuestionLanguage(question.subjectId, question.topicId);
  const isPythonQuestion =
    question.topicId === "tin-lap-trinh-python" ||
    question.topicId === "tin-python-dung-sai" ||
    question.topicName?.toLowerCase().includes("python");

  const isWebQuestion =
    question.topicId === "tin-chuyen-de-12f-web" ||
    question.topicId === "tin-12f" ||
    question.topicId === "tin-tao-trang-web-html-css" ||
    question.topicName?.toLowerCase().includes("html") ||
    question.topicName?.toLowerCase().includes("trang web") ||
    Boolean(HTML_CSS_QUESTION_EXERCISES[question.id]);

  const isSqlQuestion =
    question.topicId === "tin-co-so-du-lieu-sql" ||
    question.topicId === "tin-chuyen-de-11f" ||
    question.topicId === "tin-11f" ||
    question.topicId === "tin-csdl-quan-he" ||
    question.topicName?.toLowerCase().includes("csdl") ||
    question.topicName?.toLowerCase().includes("cơ sở dữ liệu") ||
    Boolean(SQL_QUESTION_EXERCISES[question.id]) ||
    question.content.toLowerCase().includes("sql") ||
    question.content.toLowerCase().includes("select ") ||
    question.content.toLowerCase().includes("inner join");

  // --- Mã nguồn cho nút IDE (sửa lỗi mở nhầm code mẫu 07/12/2026) ---
  // Ưu tiên 1: bài tập gắn kèm trong map (có runnableCode + dữ liệu mẫu).
  // Ưu tiên 2: trích khối code ngay trong đề bài của câu đó
  // (questionCodeExtractor). Không có cả hai thì nút vẫn mở IDE mặc định
  // nhưng tiêu đề ghi rõ câu này chưa có mã nguồn gắn kèm.
  const pythonExercise = PYTHON_QUESTION_EXERCISES[question.id];
  const extractedPythonCode =
    isPythonQuestion && !pythonExercise
      ? extractPythonCode(question.content)
      : null;
  const webExercise = HTML_CSS_QUESTION_EXERCISES[question.id];
  const extractedWebCode =
    isWebQuestion && !webExercise ? extractWebCode(question.content) : null;
  const sqlExercise = SQL_QUESTION_EXERCISES[question.id];
  const extractedSqlQuery =
    isSqlQuestion && !sqlExercise ? extractSqlQuery(question.content) : null;
  // Tiêu đề thật của câu (vd "Bộ 10 đề thi thử TN THPT 2025 — Đề 3 — Phần I
  // Câu 18"), không dùng "Câu N" theo vị trí trong danh sách.
  const ideTitle = buildQuestionIdeTitle(question, currentIndex);

  const getDifficultyBadge = (difficulty: string) => {
    switch (difficulty) {
      case "NhanBiet":
        return {
          label: "Nhận biết",
          color: "text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800",
        };
      case "ThongHieu":
        return {
          label: "Thông hiểu",
          color: "text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-950/60 border-blue-300 dark:border-blue-800",
        };
      case "VanDung":
        return {
          label: "Vận dụng",
          color: "text-amber-700 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/60 border-amber-300 dark:border-amber-800",
        };
      case "VanDungCao":
        return {
          label: "Vận dụng cao",
          color: "text-purple-700 dark:text-purple-300 bg-purple-100 dark:bg-purple-950/60 border-purple-300 dark:border-purple-800",
        };
      default:
        return {
          label: "Chuẩn THPT",
          color: "text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700",
        };
    }
  };

  const badge = getDifficultyBadge(question.difficulty);

  // --- Hiển thị ảnh trong câu hỏi ---
  // Ảnh đang mở ở cửa sổ phóng to (dùng chung ImageZoomModal với ảnh lý thuyết).
  const [zoomImage, setZoomImage] = useState<{ src: string; alt?: string } | null>(null);

  // Bấm vào bất kỳ ảnh markdown nào trong câu hỏi (đề bài, phương án, ý
  // Đúng/Sai, giải thích — LatexRenderer đánh dấu data-zoomable="true") thì
  // mở cửa sổ phóng to. Ảnh do React render (question.images, imageUrl của
  // phương án) cũng đi qua đây, trừ khi nút bọc ngoài đã tự mở.
  const handleQuestionImageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target instanceof HTMLImageElement && target.dataset.zoomable === "true") {
      setZoomImage({ src: target.currentSrc || target.src, alt: target.alt || "Hình minh họa" });
    }
  };

  // Ảnh lỗi (file chưa có trên máy chủ / sai đường dẫn) thì ẩn đi thay vì
  // hiện biểu tượng ảnh vỡ làm rối giao diện. onErrorCapture bắt lỗi ở pha
  // capture vì sự kiện error của <img> không nổi bọt (bubble).
  const handleQuestionImageError = (e: React.SyntheticEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target instanceof HTMLImageElement) {
      target.style.display = "none";
      const wrapper = target.parentElement;
      if (wrapper && wrapper.childElementCount <= 1 && wrapper.classList.contains("block")) {
        wrapper.style.display = "none";
      }
    }
  };

  // Tính điểm chuẩn THPT cho câu Đúng/Sai — dùng HÀM DÙNG CHUNG với thi thử
  // và thi chính thức (mockExamGenerator): câu 4 ý theo thang Bộ GD&ĐT
  // (1→0.1, 2→0.25, 3→0.5, 4→1.0); câu 5–6 ý theo tỉ lệ (vd 5 ý đúng 3 = 0.6).
  const getTFScore = () => {
    if (!isTrueFalse || !hasAnswered || !question.tfItems) return null;
    let correctCount = 0;
    question.tfItems.forEach((item) => {
      if (selectedTF[item.id] === item.correctAnswer) {
        correctCount++;
      }
    });

    const total = question.tfItems.length;
    const scoreValue = calculateTrueFalseItemScore(correctCount, total);
    // Hiển thị gọn: 1 -> "1.0", 0.6 -> "0.6", 0.83 -> "0.83", 0 -> "0.0"
    const score = scoreValue.toFixed(2).replace(/0$/, "");

    return { correctCount, total, score };
  };

  const tfScore = getTFScore();

  // Tự động phát âm đề bài + các phương án/ý nếu chế độ đọc đang BẬT và câu hỏi chưa được trả lời
  useEffect(() => {
    if (ttsManager.getState().isEnabled && !hasAnswered && question?.content) {
      // Bắt đầu đọc câu hỏi sau 25ms
      const timer = setTimeout(() => {
        ttsManager.speakQuestion(buildQuestionSpeechText(question), undefined, questionLang);
      }, 25);

      // TẢI TRƯỚC (chỉ lấy từ cache, KHÔNG tạo mới tốn lượt — 07/12/2026):
      // sau 60ms, "chạm" cache câu HIỆN TẠI để khi học sinh đọc xong đề rồi
      // bấm nghe, âm thanh ĐÃ CÓ SẴN trong RAM thì phát ngay giọng Gemini.
      // KHÔNG tải trước câu tiếp theo (N+1) nữa: mỗi câu N+1 tốn thêm 1 lượt
      // Gemini, quota chung 5 key ≈ 50 lượt/ngày chỉ đủ ~25 câu cho toàn
      // trường. Trade-off: câu sau không còn đọc ngay lần đầu khi chuyển
      // tới — bấm "Đọc lại" hoặc chờ lượt đọc chính của câu đó tải xong.
      // prefetchQuestion tự bỏ qua khi câu đã trong cache hoặc đang được đọc
      // chính (xem inFlightCacheKeys / currentSpeechCacheKey).
      let prefetchTimer: NodeJS.Timeout | null = null;
      prefetchTimer = setTimeout(() => {
        ttsManager.prefetchQuestion(buildQuestionSpeechText(question), undefined, questionLang);
      }, 60);

      return () => {
        clearTimeout(timer);
        if (prefetchTimer) clearTimeout(prefetchTimer);
        // 07/12/2026: stop(false) — KHÔNG hủy fetch máy chủ đang chạy của
        // câu cũ: lượt đó đã tốn quota từ lúc gửi, cứ để tải xong vào cache
        // để bấm nghe lại vẫn có giọng máy chủ (xem ttsManager.stop()).
        ttsManager.stop(false);
      };
    } else {
      ttsManager.stop();
    }
  }, [question?.id, currentIndex, hasAnswered, nextQuestionContent]);

  // Ngắt phát âm khi unmount khỏi giao diện
  useEffect(() => {
    return () => {
      // stop(false) như trên: fetch đã tốn lượt được chạy xong vào cache.
      ttsManager.stop(false);
    };
  }, []);

  return (
    <div
      className="space-y-4"
      onClick={handleQuestionImageClick}
      onErrorCapture={handleQuestionImageError}
    >
      {/* Khung thẻ câu hỏi với Viền chuyển sắc mỏng xoay quanh (Chỉ viền có hiệu ứng chuyển sắc, không áp dụng lên nền) */}
      <div className="relative p-[1.5px] rounded-neu overflow-hidden shadow-neu-flat bg-slate-300/60">
        {/* Vệt chuyển sắc mỏng xoay chuyển liên tục 360 độ xung quanh viền khung */}
        <div
          className="absolute -inset-[200%] animate-[spin_5s_linear_infinite] pointer-events-none"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, #00d2ff 60deg, #3b82f6 120deg, #6366f1 180deg, #a855f7 240deg, transparent 320deg)",
          }}
        />

        {/* Nội dung Thẻ đề bài: Nền chuẩn Neumorphic #e6ecf5 đồng nhất */}
        <div className="relative z-10 p-4 sm:p-5 rounded-[16.5px] bg-[#e6ecf5] dark:bg-[#1a1f26] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2.5 text-xs">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-extrabold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-1 rounded-neu-sm shadow-neu-flat-xs flex items-center gap-1.5 border border-transparent dark:border-blue-800/60">
                <span>Câu {currentIndex + 1} / {totalInTopic}</span>
                {isTrueFalse && (
                  <span className="text-[10px] bg-blue-600 text-white px-1.5 py-0.5 rounded-full font-bold">
                    Đúng / Sai
                  </span>
                )}
                {isShortAnswer && (
                  <span className="text-[10px] bg-violet-600 text-white px-1.5 py-0.5 rounded-full font-bold">
                    Trả lời ngắn
                  </span>
                )}
                {comboStreak >= 2 && (
                  <span
                    className="inline-flex items-center gap-0.5 text-[10px] font-black px-1.5 py-0.2 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 text-white shadow-sm animate-pulse"
                    title={`Chuỗi làm đúng liên tiếp: ${comboStreak} câu`}
                  >
                    <span>🔥</span>
                    <span>x{comboStreak}</span>
                  </span>
                )}
              </span>
              <span
                className={`font-semibold px-2 py-0.5 rounded-full border text-[11px] ${badge.color}`}
              >
                {badge.label}
              </span>
            </div>

            <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
              {/* Nút gạt Đọc đề bài thông minh (Giọng Nam / Nữ) — đọc đề + phương án/ý */}
              <VoiceToggleSwitch
                currentQuestionText={buildQuestionSpeechText(question)}
                currentQuestionLang={questionLang}
                questionNumber={currentIndex + 1}
              />

              {/* Nút Trợ lý AI tinh gọn dạng icon 🤖 duy nhất */}
              {onAskAiTutor && (
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    onAskAiTutor();
                  }}
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center bg-[#e6ecf5] dark:bg-[#202734] shadow-neu-flat-xs dark:shadow-none hover:shadow-neu-flat active:shadow-neu-inset text-blue-600 dark:text-blue-400 border border-blue-200/80 dark:border-blue-800/80 transition cursor-pointer relative group flex-shrink-0"
                  title="Hỏi Trợ lý Sino AI"
                >
                  <span className="text-sm sm:text-base">🤖</span>
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                </button>
              )}
            </div>
          </div>

          {/* Nguồn tài liệu trích xuất */}
          {question.sourceDocTitle && (
            <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
              <FileText className="w-3.5 h-3.5 text-blue-500" />
              <span className="truncate">{question.sourceDocTitle}</span>
            </div>
          )}

          {/* Nội dung câu hỏi / Tình huống */}
          <div className="text-slate-800 dark:text-slate-100 text-sm sm:text-base font-medium leading-relaxed pt-1">
            <LatexRenderer content={question.content} />
          </div>

          {/* Ảnh minh họa gắn với đề bài (question.images): bấm để phóng to */}
          {question.images && question.images.length > 0 && (
            <div className="flex flex-wrap gap-3 pt-1">
              {question.images.map((img, idx) => (
                <button
                  key={`${img.src}-${idx}`}
                  type="button"
                  onClick={() => setZoomImage({ src: img.src, alt: img.alt || "Hình minh họa" })}
                  className="group flex max-w-full flex-col items-center rounded-xl border border-slate-300/70 dark:border-slate-600 bg-white p-1 pb-2 shadow-sm hover:shadow-md transition cursor-zoom-in"
                  title="Bấm để phóng to ảnh"
                >
                  <img
                    src={img.src}
                    alt={img.alt || "Hình minh họa"}
                    loading="lazy"
                    data-zoomable="true"
                    className="block max-h-64 sm:max-h-72 w-auto max-w-full h-auto object-contain rounded-lg"
                  />
                  <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                    <Maximize2 className="w-3.5 h-3.5" />
                    Bấm để phóng to
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Nút chạy thử nghiệm bài tập này trong Python IDE */}
          {isPythonQuestion && onOpenIde && (
            <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/60 mt-1.5">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
                {pythonExercise ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px] border border-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Có sẵn mã nguồn thực hành
                  </span>
                ) : extractedPythonCode ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 font-bold text-[10px] border border-blue-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                    Đã trích mã nguồn từ đề bài
                  </span>
                ) : (
                  <span className="text-[11px] text-slate-500">
                    Câu này {NO_CODE_NOTE} — mở mẫu thực hành
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  if (pythonExercise) {
                    onOpenIde(
                      pythonExercise.runnableCode,
                      pythonExercise.title,
                      pythonExercise.defaultInput,
                      pythonExercise.targetAnswer,
                      pythonExercise.questionNumber
                    );
                  } else if (extractedPythonCode) {
                    onOpenIde(extractedPythonCode, ideTitle);
                  } else {
                    onOpenIde(undefined, `${ideTitle} — (${NO_CODE_NOTE})`);
                  }
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-neu-sm text-xs font-bold shadow-neu-flat-xs active:shadow-neu-inset transition-all ${
                  pythonExercise || extractedPythonCode
                    ? "bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 hover:text-blue-900 border border-blue-300/80 hover:border-blue-400"
                    : "bg-[#e6ecf5] text-slate-700 hover:text-blue-700 border border-slate-300/60"
                }`}
                title="Mở trình soạn thảo Python IDE để chạy thử và kiểm chứng câu hỏi này"
              >
                <Terminal className="w-3.5 h-3.5 text-blue-600" />
                <span>
                  {pythonExercise
                    ? "🧪 Chạy thử bài này trong IDE (1-Click)"
                    : extractedPythonCode
                      ? "▶ Chạy code trong đề bằng IDE"
                      : "Mở Python IDE"}
                </span>
              </button>
            </div>
          )}

          {/* Nút xem thử nghiệm bài tập này trong HTML & CSS Web IDE */}
          {isWebQuestion && onOpenWebIde && (
            <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/60 mt-1.5">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
                {webExercise ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 font-bold text-[10px] border border-blue-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                    Có sẵn mã HTML/CSS thực hành
                  </span>
                ) : extractedWebCode ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 font-bold text-[10px] border border-blue-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                    Đã trích mã HTML từ đề bài
                  </span>
                ) : (
                  <span className="text-[11px] text-slate-500">
                    Câu này {NO_CODE_NOTE} — mở mẫu thực hành
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  if (webExercise) {
                    onOpenWebIde(
                      webExercise.html,
                      webExercise.css,
                      webExercise.title,
                      webExercise.targetAnswer,
                      webExercise.questionNumber
                    );
                  } else if (extractedWebCode) {
                    onOpenWebIde(extractedWebCode.html, extractedWebCode.css, ideTitle);
                  } else {
                    onOpenWebIde(undefined, undefined, `${ideTitle} — (${NO_CODE_NOTE})`);
                  }
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-neu-sm text-xs font-bold shadow-neu-flat-xs active:shadow-neu-inset transition-all ${
                  webExercise || extractedWebCode
                    ? "bg-gradient-to-r from-blue-50 to-cyan-50 text-blue-700 hover:text-blue-900 border border-blue-300/80 hover:border-blue-400"
                    : "bg-[#e6ecf5] text-slate-700 hover:text-blue-700 border border-slate-300/60"
                }`}
                title="Mở trình soạn thảo Web IDE để xem trang web hiển thị và kiểm chứng câu hỏi này"
              >
                <Globe className="w-3.5 h-3.5 text-blue-600" />
                <span>
                  {webExercise
                    ? "🌐 Xem thử trong Web IDE (1-Click)"
                    : extractedWebCode
                      ? "▶ Xem mã HTML trong đề"
                      : "Mở Web IDE"}
                </span>
              </button>
            </div>
          )}

          {/* Nút kiểm tra/thực hành nhanh trên SQL Studio */}
          {isSqlQuestion && onOpenSqlIde && (
            <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/60 mt-1.5">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
                {sqlExercise ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px] border border-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Có sẵn CSDL &amp; câu lệnh SQL mẫu
                  </span>
                ) : extractedSqlQuery ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px] border border-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Đã trích câu lệnh SQL từ đề bài
                  </span>
                ) : (
                  <span className="text-[11px] text-slate-500">
                    Câu này {NO_CODE_NOTE} — mở mẫu thực hành
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  if (sqlExercise) {
                    onOpenSqlIde(
                      sqlExercise.runnableQuery,
                      sqlExercise.datasetId,
                      sqlExercise.title,
                      question.id
                    );
                  } else if (extractedSqlQuery) {
                    onOpenSqlIde(extractedSqlQuery, undefined, ideTitle, question.id);
                  } else {
                    onOpenSqlIde(
                      undefined,
                      undefined,
                      `${ideTitle} — (${NO_CODE_NOTE})`,
                      question.id
                    );
                  }
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-neu-sm text-xs font-bold shadow-neu-flat-xs active:shadow-neu-inset transition-all ${
                  sqlExercise || extractedSqlQuery
                    ? "bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-700 hover:text-emerald-900 border border-emerald-300/80 hover:border-emerald-400"
                    : "bg-[#e6ecf5] text-slate-700 hover:text-emerald-700 border border-slate-300/60"
                }`}
                title="Mở SQL Studio với cơ sở dữ liệu mẫu thực tế để truy vấn và kiểm chứng câu hỏi này"
              >
                <Database className="w-3.5 h-3.5 text-emerald-600" />
                <span>
                  {sqlExercise
                    ? "⚡ Thử nghiệm trong SQL Studio (1-Click)"
                    : extractedSqlQuery
                      ? "▶ Chạy câu lệnh SQL trong đề"
                      : "Mở SQL Studio"}
                </span>
              </button>
            </div>
          )}

          {/* Điểm số dạng Đúng / Sai khi đã làm xong */}
          {hasAnswered && tfScore && (
            <div className="mt-2 p-2.5 rounded-neu-sm bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 flex items-center justify-between text-xs font-semibold text-blue-900 dark:text-blue-200">
              <span>
                Kết quả: Đúng <strong>{tfScore.correctCount}/{tfScore.total}</strong> ý
              </span>
              <span className="bg-blue-600 text-white px-2 py-0.5 rounded-full text-xs font-bold">
                +{tfScore.score} điểm THPT
              </span>
            </div>
          )}
        </div>
      </div>

      {/* DẠNG 1: CÂU HỎI TRẮC NGHIỆM NHIỀU LỰA CHỌN (A, B, C, D) */}
      {!isTrueFalse && question.options && (
        <div className="space-y-3">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider px-1">
            Chọn một phương án đúng:
          </div>
          {question.options.map((opt) => {
            const isSelected = selectedOption === opt.id;
            const isCorrect = question.correctAnswer === opt.id;
            const optionImageUrl = opt.imageUrl;
            // Chữ "<image>"/"<picture>"/"<jpg>" chỉ là chỗ giữ ảnh của đề gốc:
            // khi đã có ảnh thật (imageUrl) thì ẩn chữ giữ chỗ, chỉ hiện ảnh.
            const isImagePlaceholder = ["<image>", "<picture>", "<jpg>"].includes(
              opt.content.trim().toLowerCase()
            );

            let optionStyle =
              "bg-[#e6ecf5] dark:bg-[#1a1f26] text-slate-700 dark:text-slate-200 shadow-neu-flat-sm active:shadow-neu-inset hover:text-blue-700 dark:hover:text-blue-400";

            if (isSelected && !hasAnswered) {
              optionStyle =
                "bg-[#e6ecf5] dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 shadow-neu-inset border-2 border-blue-500/40 dark:border-blue-500 font-semibold";
            } else if (hasAnswered) {
              if (isCorrect) {
                optionStyle =
                  "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 border-2 border-emerald-500 shadow-neu-flat-xs font-semibold";
              } else if (isSelected && !isCorrect) {
                optionStyle =
                  "bg-rose-50 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200 border-2 border-rose-500 shadow-neu-flat-xs";
              }
            }

            return (
              <button
                key={opt.id}
                onClick={(e) => {
                  // Bấm vào ảnh trong phương án thì phóng to (QuestionCard bắt
                  // click qua data-zoomable), không tính là chọn đáp án.
                  const target = e.target as HTMLElement;
                  if (target instanceof HTMLImageElement && target.dataset.zoomable === "true") {
                    return;
                  }
                  if (!hasAnswered) {
                    ttsManager.stop();
                    soundManager.playClick();
                    onSelectOption(opt.id);
                  }
                }}
                disabled={hasAnswered}
                className={`w-full text-left p-3.5 rounded-neu-sm transition-all flex items-start gap-3 ${optionStyle}`}
              >
                {/* Option Letter Circle */}
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0 transition-all ${
                    isSelected && !hasAnswered
                      ? "bg-blue-600 text-white shadow-neu-blue"
                      : hasAnswered && isCorrect
                      ? "bg-emerald-600 text-white"
                      : hasAnswered && isSelected && !isCorrect
                      ? "bg-rose-600 text-white"
                      : "bg-[#e6ecf5] dark:bg-[#202734] text-slate-600 dark:text-slate-300 shadow-neu-flat-xs"
                  }`}
                >
                  {opt.id}
                </div>

                {/* Option Math/Text Content */}
                <div className="flex-1 text-sm pt-0.5 leading-snug min-w-0">
                  {(!optionImageUrl || !isImagePlaceholder) && (
                    <LatexRenderer content={opt.content} />
                  )}
                  {/* Phương án là ảnh (option.imageUrl): hiện ảnh thay cho/kèm chữ */}
                  {optionImageUrl && (
                    <img
                      src={optionImageUrl}
                      alt={`Ảnh phương án ${opt.id}`}
                      loading="lazy"
                      data-zoomable="true"
                      role="button"
                      tabIndex={0}
                      title="Bấm để phóng to ảnh phương án"
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          e.stopPropagation();
                          setZoomImage({ src: optionImageUrl, alt: `Ảnh phương án ${opt.id}` });
                        }
                      }}
                      className="mt-2 block max-h-48 sm:max-h-56 w-auto max-w-full h-auto object-contain rounded-lg border border-slate-300/70 dark:border-slate-600 bg-white p-1 cursor-zoom-in"
                    />
                  )}
                </div>

                {/* Validation Icon */}
                {hasAnswered && isCorrect && (
                  <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 self-center" />
                )}
                {hasAnswered && isSelected && !isCorrect && (
                  <X className="w-5 h-5 text-rose-600 flex-shrink-0 self-center" />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* DẠNG 2: CÂU HỎI TRẮC NGHIỆM ĐÚNG / SAI (MỖI Ý a, b, c, d) */}
      {isTrueFalse && question.tfItems && (
        <div className="space-y-3">
          <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-1">
            Chọn Đúng (Đ) hoặc Sai (S) cho từng ý dưới đây:
          </div>

          {question.tfItems.map((item) => {
            const userChoice = selectedTF[item.id];
            const isAnswered = hasAnswered;
            const isItemCorrect = isAnswered && userChoice === item.correctAnswer;
            const isItemWrong = isAnswered && userChoice !== undefined && userChoice !== null && userChoice !== item.correctAnswer;

            return (
              <div
                key={item.id}
                className={`p-3.5 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#1a1f26] shadow-neu-flat-sm space-y-2.5 transition-all ${
                  isAnswered
                    ? isItemCorrect
                      ? "border-2 border-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/40"
                      : isItemWrong
                      ? "border-2 border-rose-500 bg-rose-50/40 dark:bg-rose-950/40"
                      : ""
                    : ""
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 font-extrabold text-xs flex items-center justify-center flex-shrink-0 shadow-neu-flat-xs">
                    {item.id})
                  </span>
                  <div className="flex-1 text-xs sm:text-sm text-slate-800 dark:text-slate-100 font-medium leading-relaxed pt-0.5">
                    <LatexRenderer content={item.content} />
                  </div>
                </div>

                {/* Nút chọn Đúng / Sai */}
                <div className="flex items-center justify-end gap-2 pt-1">
                  {/* Nút Đúng */}
                  <button
                    onClick={() => {
                      if (!hasAnswered && onSelectTF) {
                        ttsManager.stop();
                        soundManager.playClick();
                        onSelectTF(item.id, true);
                      }
                    }}
                    disabled={hasAnswered}
                    className={`px-3 py-1.5 rounded-neu-sm text-xs font-bold transition-all flex items-center gap-1.5 ${
                      userChoice === true
                        ? "bg-emerald-600 text-white shadow-neu-inset"
                        : "bg-[#e6ecf5] dark:bg-[#202734] text-emerald-800 dark:text-emerald-300 shadow-neu-flat-xs active:shadow-neu-inset"
                    } ${
                      hasAnswered && item.correctAnswer === true
                        ? "ring-2 ring-emerald-500 ring-offset-1 font-extrabold"
                        : ""
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Đúng</span>
                  </button>

                  {/* Nút Sai */}
                  <button
                    onClick={() => {
                      if (!hasAnswered && onSelectTF) {
                        ttsManager.stop();
                        soundManager.playClick();
                        onSelectTF(item.id, false);
                      }
                    }}
                    disabled={hasAnswered}
                    className={`px-3 py-1.5 rounded-neu-sm text-xs font-bold transition-all flex items-center gap-1.5 ${
                      userChoice === false
                        ? "bg-rose-600 text-white shadow-neu-inset"
                        : "bg-[#e6ecf5] dark:bg-[#202734] text-rose-800 dark:text-rose-300 shadow-neu-flat-xs active:shadow-neu-inset"
                    } ${
                      hasAnswered && item.correctAnswer === false
                        ? "ring-2 ring-rose-500 ring-offset-1 font-extrabold"
                        : ""
                    }`}
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Sai</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* DẠNG 3: CÂU HỎI TRẢ LỜI NGẮN (PHẦN III: TOÁN/LÍ/HÓA/SINH) */}
      {isShortAnswer && (
        <div className="space-y-3">
          <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-1">
            Nhập đáp án ngắn của bạn:
          </div>
          <div
            className={`flex items-center gap-2 p-3.5 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#1a1f26] shadow-neu-flat-sm transition-all ${
              hasAnswered
                ? shortAnswerCorrect === true
                  ? "border-2 border-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/40"
                  : shortAnswerCorrect === false
                  ? "border-2 border-rose-500 bg-rose-50/40 dark:bg-rose-950/40"
                  : ""
                : ""
            }`}
          >
            <input
              type="text"
              value={shortAnswer ?? ""}
              disabled={hasAnswered}
              onChange={(e) => {
                if (!hasAnswered && onShortAnswerChange) {
                  onShortAnswerChange(e.target.value);
                }
              }}
              placeholder="Nhập đáp án (vd: 2,67)"
              inputMode="decimal"
              className="flex-1 min-w-0 bg-transparent text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100 placeholder:text-slate-400 placeholder:font-medium outline-none"
            />
            {hasAnswered && shortAnswerCorrect === true && (
              <Check className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            )}
            {hasAnswered && shortAnswerCorrect === false && (
              <X className="w-5 h-5 text-rose-600 flex-shrink-0" />
            )}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 px-1">
            Gõ số thập phân bằng dấu phẩy (,) hoặc dấu chấm (.) đều được — hệ thống tự đổi dấu phẩy thành dấu chấm khi chấm.
          </p>
          {/* Hiện đáp án đúng sau khi đã kiểm tra */}
          {hasAnswered && question.shortAnswer && (
            <div className="p-2.5 rounded-neu-sm bg-slate-100 dark:bg-slate-800/60 border border-slate-300 dark:border-slate-700 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
              <span className="font-bold">Đáp án đúng: </span>
              <LatexRenderer content={question.shortAnswer} />
            </div>
          )}
        </div>
      )}

      {/* Phân tích lời giải và Trợ lý Sino AI sau khi hoàn thành */}
      {hasAnswered && (
        <div className="space-y-3">
          {/* Thông báo nếu làm SAI (trả lời ngắn): Dải thông báo 1 dòng tinh gọn */}
          {isShortAnswer && shortAnswerCorrect === false && (
            <div className="p-2.5 rounded-neu-sm bg-rose-50/90 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-900/60 flex items-center justify-between gap-2 shadow-neu-flat-xs">
              <div className="flex items-center gap-2 text-rose-800 dark:text-rose-300 font-bold text-xs sm:text-sm">
                <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 flex-shrink-0" />
                <span>Chưa chính xác (Bạn nhập: {shortAnswer})</span>
              </div>
              {onAskAiTutor && (
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    onAskAiTutor();
                  }}
                  className="px-2.5 py-1 rounded-neu-xs bg-rose-100 hover:bg-rose-200 dark:bg-rose-900/60 dark:hover:bg-rose-900/80 text-rose-900 dark:text-rose-200 text-xs font-bold flex items-center gap-1 transition shadow-neu-flat-xs active:shadow-neu-inset cursor-pointer flex-shrink-0"
                  title="Hỏi AI: Vì sao đáp án này lại sai?"
                >
                  <span className="text-sm">🤖</span>
                  <span>Vì sao sai?</span>
                </button>
              )}
            </div>
          )}

          {/* Thông báo nếu làm ĐÚNG (trả lời ngắn): Dải thông báo 1 dòng tinh gọn */}
          {isShortAnswer && shortAnswerCorrect === true && (
            <div className="p-2.5 rounded-neu-sm bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-900/60 flex items-center justify-between gap-2 shadow-neu-flat-xs">
              <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold text-xs sm:text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                <span>Chính xác! (Bạn nhập: {shortAnswer})</span>
              </div>
              {onAskAiTutor && (
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    onAskAiTutor();
                  }}
                  className="px-2.5 py-1 rounded-neu-xs bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-900/60 dark:hover:bg-emerald-900/80 text-emerald-900 dark:text-emerald-200 text-xs font-bold flex items-center gap-1 transition shadow-neu-flat-xs active:shadow-neu-inset cursor-pointer flex-shrink-0"
                  title="Đào sâu kiến thức cùng AI"
                >
                  <span className="text-sm">🤖</span>
                  <span>Đào sâu</span>
                </button>
              )}
            </div>
          )}

          {/* Thông báo nếu làm SAI: Dải thông báo 1 dòng tinh gọn */}
          {!isTrueFalse && selectedOption && selectedOption !== question.correctAnswer && (
            <div className="p-2.5 rounded-neu-sm bg-rose-50/90 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-900/60 flex items-center justify-between gap-2 shadow-neu-flat-xs">
              <div className="flex items-center gap-2 text-rose-800 dark:text-rose-300 font-bold text-xs sm:text-sm">
                <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 flex-shrink-0" />
                <span>Chưa chính xác (Bạn chọn phương án {selectedOption})</span>
              </div>
              {onAskAiTutor && (
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    onAskAiTutor();
                  }}
                  className="px-2.5 py-1 rounded-neu-xs bg-rose-100 hover:bg-rose-200 dark:bg-rose-900/60 dark:hover:bg-rose-900/80 text-rose-900 dark:text-rose-200 text-xs font-bold flex items-center gap-1 transition shadow-neu-flat-xs active:shadow-neu-inset cursor-pointer flex-shrink-0"
                  title="Hỏi AI: Vì sao chọn phương án này lại sai?"
                >
                  <span className="text-sm">🤖</span>
                  <span>Vì sao sai?</span>
                </button>
              )}
            </div>
          )}

          {/* Thông báo nếu làm ĐÚNG: Dải thông báo 1 dòng tinh gọn */}
          {!isTrueFalse && selectedOption && selectedOption === question.correctAnswer && (
            <div className="p-2.5 rounded-neu-sm bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-900/60 flex items-center justify-between gap-2 shadow-neu-flat-xs">
              <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold text-xs sm:text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                <span>Chính xác! (Phương án {selectedOption})</span>
              </div>
              {onAskAiTutor && (
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    onAskAiTutor();
                  }}
                  className="px-2.5 py-1 rounded-neu-xs bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-900/60 dark:hover:bg-emerald-900/80 text-emerald-900 dark:text-emerald-200 text-xs font-bold flex items-center gap-1 transition shadow-neu-flat-xs active:shadow-neu-inset cursor-pointer flex-shrink-0"
                  title="Đào sâu kiến thức cùng AI"
                >
                  <span className="text-sm">🤖</span>
                  <span>Đào sâu</span>
                </button>
              )}
            </div>
          )}

          {/* Khung phân tích lời giải chi tiết */}
          {question.explanation && (
            <div className="p-4 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#1a1f26] shadow-neu-inset dark:shadow-none space-y-2 border-l-4 border-emerald-500 border border-slate-300/40 dark:border-slate-800">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-400 uppercase">
                <Bookmark className="w-4 h-4" />
                <span>Phân tích lời giải sau khi hoàn thành:</span>
              </div>
              <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <LatexRenderer content={question.explanation} />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Cửa sổ phóng to ảnh trong câu hỏi (dùng chung ImageZoomModal với ảnh lý thuyết) */}
      <ImageZoomModal
        isOpen={!!zoomImage}
        src={zoomImage?.src || ""}
        alt={zoomImage?.alt}
        caption={zoomImage?.alt}
        onClose={() => setZoomImage(null)}
      />
    </div>
  );
};
