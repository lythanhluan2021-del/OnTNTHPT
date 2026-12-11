"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  X,
  Volume2,
  CheckCircle2,
  AlertCircle,
  Play,
  Square,
  Check,
} from "lucide-react";
import {
  ttsManager,
  TTSState,
  TtsLang,
  VOICE_OPTIONS,
} from "@/lib/ttsManager";
import { soundManager } from "@/lib/audioEffects";

interface VoiceSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentQuestionText?: string;
  currentQuestionLang?: TtsLang;
}

/**
 * Cài đặt giọng đọc đề — chỉ còn giọng Microsoft Hoài My (nữ) và Nam Minh
 * (nam), miễn phí không giới hạn lượt (thầy chốt 11/12/2026).
 */
export const VoiceSettingsModal: React.FC<VoiceSettingsModalProps> = ({
  isOpen,
  onClose,
  currentQuestionText,
  currentQuestionLang = "vi",
}) => {
  const [mounted, setMounted] = useState<boolean>(false);
  const [ttsState, setTtsState] = useState<TTSState>(ttsManager.getState());
  const [selectedVoiceId, setSelectedVoiceId] = useState<string>(ttsState.voiceId);
  const [speed, setSpeed] = useState<number>(ttsState.speed);
  const [enabled, setEnabled] = useState<boolean>(ttsState.isEnabled);
  const [isTesting, setIsTesting] = useState<boolean>(false);
  const [testMessage, setTestMessage] = useState<{
    type: "success" | "error" | "info";
    text: string;
  } | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const unsubscribe = ttsManager.subscribe((st) => {
      setTtsState(st);
      setIsTesting(st.isLoading || st.isSpeaking);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (isOpen) {
      const curState = ttsManager.getState();
      setSelectedVoiceId(curState.voiceId);
      setSpeed(curState.speed);
      setEnabled(curState.isEnabled);
      setTestMessage(null);
    }
  }, [isOpen]);

  if (!isOpen || !mounted) return null;

  const handleSelectVoice = (voiceId: string) => {
    soundManager.playClick();
    setSelectedVoiceId(voiceId);
    setTestMessage(null);
  };

  const handleTestVoice = async () => {
    soundManager.playClick();
    ttsManager.saveAndApplyConfig({
      voiceId: selectedVoiceId,
      speed,
      enabled: ttsState.isEnabled,
    });
    setTestMessage({ type: "info", text: "Đang phát giọng đọc thử..." });
    const res = await ttsManager.testVoice(selectedVoiceId);
    if (res.success) {
      setTestMessage({ type: "success", text: "Giọng đọc hoạt động tốt!" });
    } else {
      setTestMessage({
        type: "error",
        text: res.message || "Chưa phát được giọng thử, em kiểm tra mạng rồi thử lại nhé.",
      });
    }
  };

  const handleStopTest = () => {
    soundManager.playClick();
    ttsManager.stop();
    setIsTesting(false);
  };

  const handleSaveAndApply = () => {
    soundManager.playSuccess();
    ttsManager.saveAndApplyConfig({
      voiceId: selectedVoiceId,
      speed,
      enabled,
    });
    if (!enabled) ttsManager.stop();
    if (enabled && currentQuestionText) {
      ttsManager.speakQuestion(currentQuestionText, undefined, currentQuestionLang);
    }
    onClose();
  };

  const modalContent = (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-5 bg-slate-950/75 backdrop-blur-md animate-in fade-in duration-200"
      onClick={() => {
        soundManager.playClick();
        ttsManager.stop();
        onClose();
      }}
    >
      <div
        className="w-full max-w-lg bg-[#e6ecf5] dark:bg-[#1a202c] rounded-2xl shadow-2xl p-4 sm:p-6 relative border border-white/80 dark:border-slate-800 flex flex-col max-h-[90vh] my-auto overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => {
            soundManager.playClick();
            ttsManager.stop();
            onClose();
          }}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#e6ecf5] dark:bg-slate-800 shadow-neu-flat-xs active:shadow-neu-inset text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer z-10"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Tiêu đề */}
        <div className="flex items-start gap-3 pr-10">
          <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-neu-flat-xs">
            <Volume2 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-black text-slate-800 dark:text-slate-100 leading-tight">
              Cài Đặt Giọng Đọc Đề
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Giọng Microsoft tự nhiên, miễn phí không giới hạn lượt.
            </p>
          </div>
        </div>

        {/* Chọn giọng Nam / Nữ */}
        <div className="mt-5">
          <p className="text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">
            Chọn giọng đọc:
          </p>
          <div className="space-y-2">
            {VOICE_OPTIONS.map((voice) => {
              const selected = selectedVoiceId === voice.id;
              return (
                <button
                  key={voice.id}
                  type="button"
                  onClick={() => handleSelectVoice(voice.id)}
                  className={`w-full text-left rounded-xl border-2 px-3.5 py-3 transition cursor-pointer ${
                    selected
                      ? "border-blue-600 bg-white dark:bg-slate-800 shadow-neu-flat-xs"
                      : "border-transparent bg-white/60 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        selected
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-slate-300 dark:border-slate-600 text-transparent"
                      }`}
                    >
                      <Check className="w-3 h-3" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-black text-slate-800 dark:text-slate-100">
                        {voice.name}
                      </span>
                      <span className="block text-xs text-slate-500 dark:text-slate-400">
                        {voice.description}
                      </span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tốc độ đọc */}
        <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-white/60 dark:bg-slate-800/50 px-3.5 py-3">
          <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
            Tốc độ đọc:
          </span>
          <div className="flex items-center gap-1 p-1 rounded-full bg-slate-300/40 dark:bg-slate-900/60">
            {[
              { value: 0.85, label: "0.85x Chậm" },
              { value: 1.0, label: "1.0x Chuẩn" },
              { value: 1.15, label: "1.15x Nhanh" },
            ].map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  setSpeed(opt.value);
                }}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer whitespace-nowrap ${
                  speed === opt.value
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-blue-600"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Nghe thử */}
        <div className="mt-4 flex items-center gap-2">
          {isTesting ? (
            <button
              type="button"
              onClick={handleStopTest}
              className="inline-flex items-center gap-1.5 rounded-full bg-rose-500 px-4 py-2 text-sm font-bold text-white hover:bg-rose-600 transition cursor-pointer"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
              Dừng nghe thử
            </button>
          ) : (
            <button
              type="button"
              onClick={handleTestVoice}
              className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-slate-800 px-4 py-2 text-sm font-bold text-blue-600 dark:text-blue-400 shadow-neu-flat-xs hover:bg-blue-50 dark:hover:bg-slate-700 transition cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Nghe Thử Câu Mẫu
            </button>
          )}
        </div>

        {testMessage && (
          <div
            className={`mt-3 flex items-start gap-2 rounded-lg px-3 py-2 text-xs font-medium ${
              testMessage.type === "success"
                ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700/70"
                : testMessage.type === "error"
                ? "bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200 border border-rose-300 dark:border-rose-700/70"
                : "bg-slate-50 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-700"
            }`}
          >
            {testMessage.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
            ) : testMessage.type === "error" ? (
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
            ) : (
              <Volume2 className="w-4 h-4 flex-shrink-0 animate-pulse" />
            )}
            <span>{testMessage.text}</span>
          </div>
        )}

        {/* Bật/tắt đọc đề tự động (mặc định Tắt; tắt hẳn được tại đây) */}
        <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-white/60 dark:bg-slate-800/60 px-4 py-3">
          <div>
            <p className="text-sm font-bold text-slate-800 dark:text-slate-100">Đọc đề tự động</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Bật: chuyển câu là tự đọc đề. Tắt: chỉ đọc khi bấm nút loa.
            </p>
          </div>
          <button
            type="button"
            onClick={() => { soundManager.playClick(); setEnabled((v) => !v); }}
            className={`shrink-0 px-4 py-2 rounded-full text-xs font-black transition cursor-pointer ${
              enabled
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
                : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
            }`}
            aria-pressed={enabled}
          >
            {enabled ? "Đang Bật" : "Đang Tắt"}
          </button>
        </div>

        {/* Lưu / Hủy */}
        <div className="mt-5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              ttsManager.stop();
              onClose();
            }}
            className="rounded-full bg-white/70 dark:bg-slate-800 px-5 py-2.5 text-sm font-bold text-slate-600 dark:text-slate-300 shadow-neu-flat-xs hover:bg-white dark:hover:bg-slate-700 transition cursor-pointer"
          >
            Hủy
          </button>
          <button
            type="button"
            onClick={handleSaveAndApply}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-black text-white shadow-neu-flat-xs shadow-blue-500/20 hover:from-blue-700 hover:to-indigo-700 transition cursor-pointer"
          >
            <Check className="w-4 h-4" />
            Lưu Cài Đặt Giọng Đọc
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};
