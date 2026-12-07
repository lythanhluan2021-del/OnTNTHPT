"use client";

import React, { useEffect, useState } from "react";
import { Volume2, VolumeX, Square, Play, RotateCcw, Sliders, Sparkles } from "lucide-react";
import { ttsManager, TTSState, TtsLang, VoiceGender } from "@/lib/ttsManager";
import { soundManager } from "@/lib/audioEffects";
import { VoiceSettingsModal } from "./VoiceSettingsModal";

interface VoiceToggleSwitchProps {
  currentQuestionText?: string;
  currentQuestionLang?: TtsLang;
  questionNumber?: number;
  className?: string;
}

export const VoiceToggleSwitch: React.FC<VoiceToggleSwitchProps> = ({
  currentQuestionText,
  currentQuestionLang = "vi",
  questionNumber,
  className = "",
}) => {
  const [ttsState, setTtsState] = useState<TTSState>(ttsManager.getState());
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  // Ô nạp key riêng ngay trong bảng nhắc hết lượt (không bắt HS đi tìm menu khác)
  const [keyInput, setKeyInput] = useState("");
  const [keyInputError, setKeyInputError] = useState<string | null>(null);
  const [keySavedFlash, setKeySavedFlash] = useState(false);
  const keySavedTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (keySavedTimer.current) clearTimeout(keySavedTimer.current);
    };
  }, []);

  useEffect(() => {
    const unsubscribe = ttsManager.subscribe((newState) => {
      setTtsState(newState);
    });
    return () => unsubscribe();
  }, []);

  const handleToggle = () => {
    soundManager.playClick();
    const nextState = ttsManager.toggleEnabled();
    if (nextState && currentQuestionText) {
      ttsManager.speakQuestion(currentQuestionText, undefined, currentQuestionLang);
    }
  };

  const handleGenderChange = (gender: VoiceGender) => {
    soundManager.playClick();
    ttsManager.setGender(gender);
    if (ttsState.isSpeaking && currentQuestionText) {
      ttsManager.speakQuestion(currentQuestionText, undefined, currentQuestionLang);
    }
  };

  const handleManualSpeak = () => {
    soundManager.playClick();
    if (ttsState.isSpeaking) {
      ttsManager.stop();
    } else if (currentQuestionText) {
      ttsManager.speakQuestion(currentQuestionText, undefined, currentQuestionLang);
    }
  };

  // Lưu key riêng của học sinh ngay trong bảng nhắc hết lượt: key được nhớ trên
  // máy em (localStorage) và dùng cho các lượt đọc tiếp theo; đọc lại câu hiện
  // tại ngay bằng giọng Gemini để em nghe được luôn.
  const handleSaveStudentKey = () => {
    const trimmed = keyInput.trim();
    if (!trimmed) {
      setKeyInputError("Em chưa dán key — dán key vào ô rồi bấm Lưu key nhé.");
      return;
    }
    // Key Gemini có 2 định dạng đang lưu hành: "AIzaSy..." (cũ) và "AQ...."
    // (mới — key chung của thầy cũng dạng này và đã chạy được); máy chủ cũng
    // chấp nhận cả hai (xem /api/tts/route.ts) nên ô dán key chấp nhận cả hai.
    if (!trimmed.startsWith("AIza") && !trimmed.startsWith("AQ.")) {
      setKeyInputError("Key thường bắt đầu bằng AIzaSy... hoặc AQ.... — em kiểm tra lại key vừa sao chép nhé.");
      return;
    }
    soundManager.playClick();
    ttsManager.saveAndApplyConfig({
      provider: ttsState.provider,
      voiceId: ttsState.voiceId,
      speed: ttsState.speed,
      googleKey: trimmed,
      enabled: ttsState.isEnabled,
    });
    setKeyInput("");
    setKeyInputError(null);
    ttsManager.clearKeyNotice();
    setKeySavedFlash(true);
    if (keySavedTimer.current) clearTimeout(keySavedTimer.current);
    keySavedTimer.current = setTimeout(() => setKeySavedFlash(false), 5000);
    if (currentQuestionText) {
      ttsManager.speakQuestion(currentQuestionText, undefined, currentQuestionLang);
    }
  };

  // Nhận diện nhãn phong cách giọng đọc đang áp dụng
  const activeVoice = ttsManager.getActiveVoice();
  const getVoiceBadge = () => {
    if (activeVoice.region === "mientay") return "🌾 Miền Tây";
    if (activeVoice.region === "mienbac") return "🎙️ MC Trong Trẻo";
    if (activeVoice.category === "gemini" || activeVoice.provider === "gemini") return "✨ Gemini AI";
    if (activeVoice.region === "studio") return "✨ Studio AI";
    if (activeVoice.gender === "female") return "🌸 Mai Linh";
    return "👔 Quốc Tuấn";
  };

  return (
    <div className="flex flex-col items-end gap-0 min-w-0">
      <div
        className={`inline-flex items-center gap-1.5 p-1 rounded-full bg-[#e6ecf5] dark:bg-[#1e2530] shadow-neu-flat-xs border border-white/40 dark:border-slate-800 text-xs transition-all select-none ${className}`}
      >
        {/* Nút gạt Bật/Tắt chế độ đọc câu hỏi */}
        <button
          type="button"
          onClick={handleToggle}
          className={`h-7 px-2.5 rounded-full flex items-center gap-1.5 font-bold transition-all cursor-pointer ${
            ttsState.isEnabled
              ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-neu-flat-xs shadow-blue-500/20"
              : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
          }`}
          title={
            ttsState.isEnabled
              ? "Đang bật chế độ tự động đọc câu hỏi (Bấm để tắt)"
              : "Bật chế độ tự động đọc câu hỏi bằng giọng nói"
          }
        >
          {ttsState.isEnabled ? (
            <Volume2 className="w-3.5 h-3.5 flex-shrink-0 animate-pulse" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 flex-shrink-0 opacity-70" />
          )}
          <span className="whitespace-nowrap text-[11px]">
            {ttsState.isEnabled ? "Đọc đề: Bật" : "Đọc đề: Tắt"}
          </span>

          {/* Hiệu ứng sóng âm Equalizer khi đang đọc */}
          {ttsState.isEnabled && ttsState.isSpeaking && (
            <span className="flex items-center gap-0.5 ml-0.5">
              <span className="w-0.5 h-2.5 bg-amber-300 rounded-full animate-[bounce_0.6s_infinite_100ms]" />
              <span className="w-0.5 h-3.5 bg-amber-300 rounded-full animate-[bounce_0.6s_infinite_300ms]" />
              <span className="w-0.5 h-2 bg-amber-300 rounded-full animate-[bounce_0.6s_infinite_200ms]" />
            </span>
          )}
        </button>

        {/* Cụm điều khiển nhanh khi chế độ đọc đang BẬT */}
        {ttsState.isEnabled ? (
          <>
            {/* Nút Dừng hoặc Đọc lại một chạm */}
            <button
              type="button"
              onClick={handleManualSpeak}
              className={`w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                ttsState.isSpeaking
                  ? "bg-rose-500 text-white shadow-neu-flat-xs hover:bg-rose-600"
                  : "bg-white/70 dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-neu-flat-xs hover:bg-white"
              }`}
              title={ttsState.isSpeaking ? "Dừng đọc" : "Đọc lại câu này"}
            >
              {ttsState.isSpeaking ? (
                <Square className="w-3 h-3 fill-current" />
              ) : (
                <RotateCcw className="w-3 h-3" />
              )}
            </button>

            {/* Bộ chọn Giọng Nam / Nữ */}
            <div className="flex items-center p-0.5 rounded-full bg-slate-300/40 dark:bg-slate-900/60 text-[10px] font-bold">
              <button
                type="button"
                onClick={() => handleGenderChange("female")}
                className={`px-2 py-0.5 rounded-full transition-all cursor-pointer ${
                  ttsState.gender === "female"
                    ? "bg-blue-600 text-white shadow-sm font-black"
                    : "text-slate-600 dark:text-slate-400 hover:text-blue-600"
                }`}
                title="Giọng Nữ truyền cảm, ấm áp"
              >
                👩 Nữ
              </button>
              <button
                type="button"
                onClick={() => handleGenderChange("male")}
                className={`px-2 py-0.5 rounded-full transition-all cursor-pointer ${
                  ttsState.gender === "male"
                    ? "bg-blue-600 text-white shadow-sm font-black"
                    : "text-slate-600 dark:text-slate-400 hover:text-blue-600"
                }`}
                title="Giọng Nam rõ ràng, đĩnh đạc"
              >
                👨 Nam
              </button>
            </div>

            {/* Nút mở Cài đặt giọng đọc (Giọng, vùng miền, tốc độ, nghe thử, API Key) */}
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                setIsSettingsOpen(true);
              }}
              className={`h-7 px-2 rounded-full flex items-center gap-1 font-bold text-[10px] transition-all cursor-pointer border ${
                ttsState.hasCustomKey
                  ? "bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-800 dark:text-amber-200 border-amber-300 dark:border-amber-700/80 shadow-neu-flat-xs hover:bg-amber-100"
                  : "bg-white/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-white/60 dark:border-slate-700 hover:text-blue-600 dark:hover:text-blue-400 shadow-neu-flat-xs"
              }`}
              title="Cài đặt giọng đọc: chọn giọng, vùng miền, tốc độ, nghe thử, nhập API Key"
            >
              <span className="whitespace-nowrap">{getVoiceBadge()}</span>
              <Sliders className="w-2.5 h-2.5 opacity-70 flex-shrink-0" />
            </button>
          </>
        ) : (
          /* Nút cài đặt giọng đọc luôn hiển thị rõ ràng ngay cả khi đang Tắt —
             học sinh mở bảng chọn giọng mà không cần bật đọc trước. */
          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              setIsSettingsOpen(true);
            }}
            className="h-7 px-2.5 rounded-full flex items-center gap-1.5 bg-white/70 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer shadow-neu-flat-xs border border-white/60 dark:border-slate-700 font-bold text-[11px]"
            title="Cài đặt giọng đọc: chọn giọng, vùng miền, tốc độ, nghe thử, nhập API Key"
          >
            <Sliders className="w-3 h-3 flex-shrink-0" />
            <span className="whitespace-nowrap">Cài đặt giọng</span>
          </button>
        )}
      </div>

      {/* Lỗi giọng đọc hiện rõ ngay tại chỗ đang học (07/12/2026): trước đây
          mọi lỗi máy chủ đều nuốt im lặng thành giọng trình duyệt. Vẫn đọc
          giọng trình duyệt dự phòng — banner chỉ cho biết lý do, không chặn học. */}
      {ttsState.errorMessage && (
        <div className="mt-1.5 w-full max-w-[22rem] rounded-lg border border-rose-300 dark:border-rose-700/70 bg-rose-50 dark:bg-rose-950/40 px-2.5 py-1.5 text-[11px] leading-snug text-rose-800 dark:text-rose-200">
          <div className="flex items-start gap-2">
            <span className="flex-1 font-medium">{ttsState.errorMessage}</span>
            <button
              type="button"
              onClick={() => ttsManager.clearErrorMessage()}
              className="flex-shrink-0 text-rose-600 dark:text-rose-400 hover:text-rose-800 cursor-pointer font-bold px-1"
              title="Ẩn thông báo này"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Trạng thái hết lượt Gemini (07/12/2026): hiện rõ thay vì im lặng —
          cờ blocked (mọi key máy chủ đang bị chặn 60s) hoặc số lượt chung
          còn lại hôm nay khi thấp (≤10). Không hiện khi còn nhiều lượt. */}
      {ttsState.serverGeminiTemporarilyBlocked ? (
        <div className="mt-1.5 w-full max-w-[22rem] rounded-lg border border-amber-300 dark:border-amber-700/70 bg-amber-50 dark:bg-amber-950/40 px-2.5 py-1.5 text-[11px] leading-snug font-medium text-amber-800 dark:text-amber-200">
          Giọng Gemini đang tạm hết lượt, thử lại sau ít phút — lúc này em vẫn nghe được giọng mặc định.
        </div>
      ) : (
        ttsState.serverGeminiDailyRemaining !== null &&
        ttsState.serverGeminiDailyRemaining !== undefined &&
        ttsState.serverGeminiDailyRemaining <= 10 && (
          <div className="mt-1.5 w-full max-w-[22rem] rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 px-2.5 py-1.5 text-[11px] leading-snug font-medium text-slate-600 dark:text-slate-300">
            Giọng Gemini chung còn khoảng {ttsState.serverGeminiDailyRemaining} lượt hôm nay.
          </div>
        )
      )}

      {/* Nhắc hết lượt / chưa có key: hiện ngay tại chỗ đang học, kèm link lấy key
          + ô dán key + nút Lưu (không bắt HS đi tìm menu khác). Không nạp cũng được —
          em vẫn nghe giọng mặc định Edge. Không hiện mã lỗi kỹ thuật (429/quota). */}
      {ttsState.keyNotice && (
        <div className="mt-1.5 w-full max-w-[22rem] rounded-lg border border-amber-300 dark:border-amber-700/70 bg-amber-50 dark:bg-amber-950/40 px-2.5 py-2 text-[11px] leading-snug text-amber-800 dark:text-amber-200 space-y-1.5">
          <div className="flex items-start gap-2">
            <span className="flex-1 font-medium">{ttsState.keyNotice}</span>
            <button
              type="button"
              onClick={() => ttsManager.clearKeyNotice()}
              className="flex-shrink-0 text-amber-600 dark:text-amber-400 hover:text-amber-800 cursor-pointer font-bold px-1"
              title="Ẩn nhắc nhở này"
            >
              ✕
            </button>
          </div>
          <ol className="list-decimal list-inside space-y-0.5 text-[10px] text-amber-700 dark:text-amber-300">
            <li>Bấm &quot;Lấy key miễn phí&quot; → đăng nhập Google → bấm &quot;Create API key&quot;.</li>
            <li>Sao chép key (bắt đầu bằng AIzaSy... hoặc AQ....).</li>
            <li>Dán vào ô dưới rồi bấm &quot;Lưu key&quot;.</li>
          </ol>
          <div className="flex flex-wrap items-center gap-1.5">
            <a
              href="https://aistudio.google.com/app/apikey"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-blue-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-blue-700 transition"
            >
              🔑 Lấy key miễn phí
            </a>
            <span className="text-[10px] text-amber-700 dark:text-amber-300">
              Không nạp cũng được — em vẫn nghe giọng mặc định.
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <input
              type="password"
              value={keyInput}
              onChange={(e) => {
                setKeyInput(e.target.value);
                setKeyInputError(null);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSaveStudentKey();
              }}
              placeholder="Dán key AIzaSy... vào đây"
              className="min-w-0 flex-1 rounded-lg border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-800 px-2 py-1.5 text-[11px] font-mono text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={handleSaveStudentKey}
              className="flex-shrink-0 rounded-lg bg-blue-600 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-blue-700 transition cursor-pointer"
            >
              Lưu key
            </button>
          </div>
          {keyInputError && (
            <p className="text-[10px] font-medium text-rose-600 dark:text-rose-400">{keyInputError}</p>
          )}
        </div>
      )}

      {/* Xác nhận đã lưu key riêng */}
      {keySavedFlash && (
        <div className="mt-1.5 w-full max-w-[22rem] rounded-lg border border-emerald-300 dark:border-emerald-700/70 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1.5 text-[11px] font-medium leading-snug text-emerald-800 dark:text-emerald-200">
          Đã lưu key của em! Đang đọc lại bằng giọng Gemini...
        </div>
      )}

      {/* Modal Cài đặt Giọng đọc thông minh */}
      <VoiceSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        currentQuestionText={currentQuestionText}
        currentQuestionLang={currentQuestionLang}
      />
    </div>
  );
};

