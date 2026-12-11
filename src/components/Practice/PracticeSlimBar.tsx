"use client";

import React, { useEffect, useState } from "react";
import { X, Volume2, VolumeX, Square, Sliders, ChevronDown, Flag } from "lucide-react";
import { ttsManager, TTSState, TtsLang } from "@/lib/ttsManager";
import { soundManager } from "@/lib/audioEffects";
import { VoiceSettingsModal } from "./VoiceSettingsModal";
import { FeedbackModal } from "./FeedbackModal";

interface PracticeSlimBarProps {
  currentIndex: number;
  total: number;
  currentQuestionText?: string;
  currentQuestionLang?: TtsLang;
  /** Câu hiện tại — cho nút 🚩 báo lỗi (mốc 2). */
  questionId: string;
  topicId?: string;
  topicName?: string;
  subjectName?: string;
  /** ✕ — thoát màn luyện, mở cây bài học để chọn chuyên đề khác. */
  onExit: () => void;
  /** Bấm vào tiến độ — mở/đóng bảng điều hướng câu + nhiệm vụ tuần. */
  expanded: boolean;
  onToggleExpanded: () => void;
}

/**
 * Thanh mỏng màn luyện tối giản (phương án D mốc 1, thầy chốt 11/12/2026):
 * ✕ | tiến độ | 🔊 | 🚩. Hàng giọng đọc cũ trong thẻ câu hỏi đã bỏ; chọn
 * giọng/tốc độ nằm trong nút cài đặt nhỏ cạnh 🔊. Nút 🚩 mở biểu mẫu báo
 * lỗi từng câu (mốc 2).
 */
export const PracticeSlimBar: React.FC<PracticeSlimBarProps> = ({
  currentIndex,
  total,
  currentQuestionText,
  currentQuestionLang = "vi",
  questionId,
  topicId,
  topicName,
  subjectName,
  onExit,
  expanded,
  onToggleExpanded,
}) => {
  const [ttsState, setTtsState] = useState<TTSState>(ttsManager.getState());
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = ttsManager.subscribe((newState) => {
      setTtsState(newState);
    });
    return () => unsubscribe();
  }, []);

  const handleSpeak = () => {
    soundManager.playClick();
    if (ttsState.isSpeaking) {
      ttsManager.stop();
      return;
    }
    if (!ttsState.isEnabled) ttsManager.setEnabled(true);
    if (currentQuestionText) {
      ttsManager.speakQuestion(currentQuestionText, undefined, currentQuestionLang);
    }
  };

  const percent = total > 0 ? Math.round(((currentIndex + 1) / total) * 100) : 0;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-2 rounded-full bg-[#e6ecf5] dark:bg-[#1e2530] shadow-neu-flat-xs border border-white/40 dark:border-slate-800 px-1.5 py-1 select-none">
        <button
          type="button"
          onClick={() => {
            soundManager.playClick();
            onExit();
          }}
          className="w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 bg-white/70 dark:bg-slate-800 shadow-neu-flat-xs transition cursor-pointer"
          title="Thoát màn luyện, về cây bài học"
          aria-label="Thoát màn luyện"
        >
          <X className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => {
            soundManager.playClick();
            onToggleExpanded();
          }}
          className="flex-1 min-w-0 flex items-center gap-2 px-1 cursor-pointer"
          title="Bấm để mở bảng điều hướng câu hỏi và nhiệm vụ tuần"
        >
          <span className="text-[11px] font-extrabold text-blue-700 dark:text-blue-300 whitespace-nowrap">
            Câu {currentIndex + 1}/{total}
          </span>
          <span className="flex-1 h-1.5 rounded-full bg-slate-300/60 dark:bg-slate-700/70 overflow-hidden">
            <span
              className="block h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 shrink-0 text-slate-500 dark:text-slate-400 transition-transform ${
              expanded ? "rotate-180" : ""
            }`}
          />
        </button>

        <button
          type="button"
          onClick={handleSpeak}
          className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-neu-flat-xs ${
            ttsState.isSpeaking
              ? "bg-rose-500 text-white hover:bg-rose-600"
              : ttsState.isEnabled
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
                : "bg-white/70 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
          }`}
          title={
            ttsState.isSpeaking
              ? "Dừng đọc"
              : ttsState.isEnabled
                ? "Đọc lại câu này"
                : "Bật đọc đề và đọc câu này"
          }
          aria-label="Đọc đề"
        >
          {ttsState.isSpeaking ? (
            <Square className="w-3.5 h-3.5 fill-current" />
          ) : ttsState.isEnabled ? (
            <Volume2 className="w-4 h-4" />
          ) : (
            <VolumeX className="w-4 h-4" />
          )}
        </button>

        <button
          type="button"
          onClick={() => {
            soundManager.playClick();
            setIsFeedbackOpen(true);
          }}
          className="w-8 h-8 shrink-0 rounded-full flex items-center justify-center bg-white/70 dark:bg-slate-800 text-rose-500 hover:text-rose-600 shadow-neu-flat-xs transition cursor-pointer"
          title="Báo lỗi câu này cho thầy"
          aria-label="Báo lỗi câu này"
        >
          <Flag className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={() => {
            soundManager.playClick();
            setIsSettingsOpen(true);
          }}
          className="w-8 h-8 shrink-0 rounded-full flex items-center justify-center bg-white/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 shadow-neu-flat-xs transition cursor-pointer"
          title="Cài đặt giọng đọc: chọn giọng Hoài My/Nam Minh, tốc độ, nghe thử"
          aria-label="Cài đặt giọng đọc"
        >
          <Sliders className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Lỗi giọng đọc hiện rõ ngay tại chỗ đang học, không nuốt im lặng. */}
      {ttsState.errorMessage && (
        <div className="w-full rounded-lg border border-rose-300 dark:border-rose-700/70 bg-rose-50 dark:bg-rose-950/40 px-2.5 py-1.5 text-[11px] leading-snug text-rose-800 dark:text-rose-200">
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

      <FeedbackModal
        isOpen={isFeedbackOpen}
        onClose={() => setIsFeedbackOpen(false)}
        questionId={questionId}
        topicId={topicId}
        topicName={topicName}
        subjectName={subjectName}
      />
    </div>
  );
};
