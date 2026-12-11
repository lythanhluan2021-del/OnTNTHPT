"use client";

import React, { useEffect, useState } from "react";
import { Volume2, VolumeX, Square, RotateCcw, Sliders } from "lucide-react";
import { ttsManager, TTSState, TtsLang, VoiceGender } from "@/lib/ttsManager";
import { soundManager } from "@/lib/audioEffects";
import { VoiceSettingsModal } from "./VoiceSettingsModal";

interface VoiceToggleSwitchProps {
  currentQuestionText?: string;
  currentQuestionLang?: TtsLang;
  questionNumber?: number;
  className?: string;
}

/**
 * Cụm điều khiển giọng đọc đề: Bật/Tắt, Đọc lại/Dừng, chọn Nữ/Nam
 * (Hoài My / Nam Minh — giọng Microsoft, thầy chốt 11/12/2026), cài đặt.
 */
export const VoiceToggleSwitch: React.FC<VoiceToggleSwitchProps> = ({
  currentQuestionText,
  currentQuestionLang = "vi",
  className = "",
}) => {
  const [ttsState, setTtsState] = useState<TTSState>(ttsManager.getState());
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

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

  const activeVoice = ttsManager.getActiveVoice();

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

            {/* Bộ chọn Giọng Nữ / Nam */}
            <div className="flex items-center p-0.5 rounded-full bg-slate-300/40 dark:bg-slate-900/60 text-[10px] font-bold">
              <button
                type="button"
                onClick={() => handleGenderChange("female")}
                className={`px-2 py-0.5 rounded-full transition-all cursor-pointer ${
                  ttsState.gender === "female"
                    ? "bg-blue-600 text-white shadow-sm font-black"
                    : "text-slate-600 dark:text-slate-400 hover:text-blue-600"
                }`}
                title="Giọng Nữ Hoài My"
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
                title="Giọng Nam Nam Minh"
              >
                👨 Nam
              </button>
            </div>

            {/* Nút mở Cài đặt giọng đọc */}
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                setIsSettingsOpen(true);
              }}
              className="h-7 px-2 rounded-full flex items-center gap-1 font-bold text-[10px] transition-all cursor-pointer border bg-white/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-white/60 dark:border-slate-700 hover:text-blue-600 dark:hover:text-blue-400 shadow-neu-flat-xs"
              title="Cài đặt giọng đọc: chọn giọng, tốc độ, nghe thử"
            >
              <span className="whitespace-nowrap">{activeVoice.badge}</span>
              <Sliders className="w-2.5 h-2.5 opacity-70 flex-shrink-0" />
            </button>
          </>
        ) : (
          /* Nút cài đặt giọng đọc luôn hiển thị rõ ràng ngay cả khi đang Tắt */
          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              setIsSettingsOpen(true);
            }}
            className="h-7 px-2.5 rounded-full flex items-center gap-1.5 bg-white/70 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer shadow-neu-flat-xs border border-white/60 dark:border-slate-700 font-bold text-[11px]"
            title="Cài đặt giọng đọc: chọn giọng, tốc độ, nghe thử"
          >
            <Sliders className="w-3 h-3 flex-shrink-0" />
            <span className="whitespace-nowrap">Cài đặt giọng</span>
          </button>
        )}
      </div>

      {/* Lỗi giọng đọc hiện rõ ngay tại chỗ đang học, không nuốt im lặng. */}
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

      <VoiceSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        currentQuestionText={currentQuestionText}
        currentQuestionLang={currentQuestionLang}
      />
    </div>
  );
};
