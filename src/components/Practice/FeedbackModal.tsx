"use client";

import React, { useEffect, useState } from "react";
import { X, Flag, CheckCircle2, Loader2 } from "lucide-react";
import { soundManager } from "@/lib/audioEffects";
import type { FeedbackType } from "@/lib/feedbackStore";

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  questionId: string;
  topicId?: string;
  topicName?: string;
  subjectName?: string;
}

const TYPE_OPTIONS: { value: FeedbackType; label: string; hint: string }[] = [
  { value: "wrong_answer", label: "Sai đáp án", hint: "Đáp án đúng của hệ thống chưa đúng" },
  { value: "wrong_question", label: "Sai đề", hint: "Đề bài thiếu, sai hoặc khó hiểu" },
  { value: "image_error", label: "Hình lỗi", hint: "Hình không hiện hoặc không khớp đề" },
  { value: "other", label: "Khác", hint: "Góp ý khác về câu này" },
];

/**
 * Biểu mẫu báo lỗi từng câu (phương án D mốc 2): chọn loại + ghi chú ngắn.
 * Gửi về /api/feedback, lưu bền để thầy xem và sửa ngân hàng câu hỏi.
 */
export const FeedbackModal: React.FC<FeedbackModalProps> = ({
  isOpen,
  onClose,
  questionId,
  topicId,
  topicName,
  subjectName,
}) => {
  const [type, setType] = useState<FeedbackType>("wrong_answer");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (isOpen) {
      setType("wrong_answer");
      setNote("");
      setStatus("idle");
      setErrorMessage("");
    }
  }, [isOpen, questionId]);

  if (!isOpen) return null;

  const handleSubmit = async () => {
    soundManager.playClick();
    setStatus("sending");
    setErrorMessage("");
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, note, questionId, topicId, topicName, subjectName }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "Chưa gửi được góp ý, em thử lại sau ít giây nhé.");
      }
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Chưa gửi được góp ý, em thử lại sau ít giây nhé."
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center bg-slate-900/50 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Báo lỗi câu hỏi"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-[#e6ecf5] dark:bg-[#1a1f26] shadow-2xl p-5 space-y-4 max-h-[92dvh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="flex items-center gap-2 text-base font-extrabold text-slate-800 dark:text-slate-100">
              <Flag className="w-4.5 h-4.5 text-rose-500" />
              Báo lỗi câu này
            </h3>
            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              {subjectName ? `${subjectName} · ` : ""}
              {topicName || "Câu hỏi"} · Mã {questionId}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 shrink-0 rounded-full flex items-center justify-center bg-white/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shadow-neu-flat-xs cursor-pointer"
            aria-label="Đóng"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {status === "sent" ? (
          <div className="py-6 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 mx-auto text-emerald-500" />
            <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
              Cảm ơn em! Thầy đã nhận được góp ý.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Thầy sẽ kiểm tra và sửa câu hỏi nếu đúng là có lỗi.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-bold shadow cursor-pointer"
            >
              Tiếp tục làm bài
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-2">
              {TYPE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    setType(opt.value);
                  }}
                  className={`rounded-2xl border px-3 py-2.5 text-left transition cursor-pointer ${
                    type === opt.value
                      ? "border-rose-400 bg-rose-50 dark:bg-rose-950/40 shadow-neu-flat-xs"
                      : "border-white/60 dark:border-slate-700 bg-white/60 dark:bg-slate-800/60"
                  }`}
                >
                  <span className="block text-[13px] font-extrabold text-slate-800 dark:text-slate-100">
                    {opt.label}
                  </span>
                  <span className="block mt-0.5 text-[10.5px] leading-snug text-slate-500 dark:text-slate-400">
                    {opt.hint}
                  </span>
                </button>
              ))}
            </div>

            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value.slice(0, 500))}
              rows={3}
              placeholder="Ghi chú thêm cho thầy (không bắt buộc). Ví dụ: em tính ra đáp án B vì..."
              className="w-full rounded-2xl border border-white/60 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 px-3.5 py-2.5 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 outline-none focus:border-blue-400 resize-none"
            />

            {status === "error" && (
              <p className="text-xs font-semibold text-rose-700 dark:text-rose-300">
                {errorMessage}
              </p>
            )}

            <button
              type="button"
              onClick={handleSubmit}
              disabled={status === "sending"}
              className="w-full py-3 rounded-full bg-gradient-to-r from-rose-500 to-rose-600 text-white text-sm font-extrabold shadow-lg disabled:opacity-60 flex items-center justify-center gap-2 cursor-pointer"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Đang gửi...
                </>
              ) : (
                <>
                  <Flag className="w-4 h-4" /> Gửi góp ý cho thầy
                </>
              )}
            </button>
          </>
        )}
      </div>
    </div>
  );
};
