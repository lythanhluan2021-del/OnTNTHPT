"use client";

import React from "react";
import { ArrowLeft, Clock, FileText, Timer, Sparkles } from "lucide-react";
import { CoachPaper } from "@/types/coach";

/**
 * Danh sách đề thi thật để thi thử đúng chuẩn: nguyên đề, 50 phút, chấm
 * theo thang Bộ phía máy chủ. Đề chính thức lên trước, rồi đề thi thử các
 * năm (đã có trong Thử sức).
 */
export const MockPaperPicker: React.FC<{
  papers: CoachPaper[];
  suggestedPaperId: string | null;
  onPick: (paper: CoachPaper) => void;
  onBack: () => void;
  /** Trạng thái đã làm từng đề (Tuần 24–25): đề đã làm thì khóa nút vào phòng. */
  statusByPaper?: Record<string, { attempted: boolean; score?: number }>;
  /** Ghi chú ngắn từng đề (vd "Thiếu 1 câu so với đề gốc"). */
  noteByPaper?: Record<string, string>;
}> = ({ papers, suggestedPaperId, onPick, onBack, statusByPaper, noteByPaper }) => {
  return (
    <section className="space-y-3">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onBack}
          className="rounded-lg border border-slate-300 bg-white/70 p-2 text-slate-600 transition hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
          aria-label="Quay lại Hôm nay"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div>
          <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">
            Thi thử đúng chuẩn
          </h3>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Nguyên đề thi thật · đếm ngược · bảng câu hỏi.
          </p>
        </div>
      </div>

      {papers.length === 0 ? (
        <p className="rounded-xl border border-slate-200 bg-white/70 p-4 text-xs text-slate-500 dark:border-white/10 dark:bg-white/5">
          Môn này chưa có đề thi thật trong Thử sức.
        </p>
      ) : (
        papers.map((paper) => {
          const isSuggested = paper.id === suggestedPaperId;
          const status = statusByPaper?.[paper.id];
          const note = noteByPaper?.[paper.id];
          const attempted = status?.attempted === true;
          return (
            <article
              key={paper.id}
              className={`rounded-2xl border p-4 shadow-sm ${
                isSuggested
                  ? "border-violet-400 bg-violet-50/70 dark:border-violet-400/40 dark:bg-violet-950/30"
                  : "border-slate-200/80 bg-white/80 dark:border-white/10 dark:bg-white/5"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <h4 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">
                  {paper.title}
                </h4>
                {attempted ? (
                  <span className="inline-flex flex-shrink-0 items-center rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                    Đã làm{typeof status?.score === "number" ? ` — ${status.score.toFixed(2)}đ` : ""}
                  </span>
                ) : (
                  isSuggested && (
                    <span className="inline-flex flex-shrink-0 items-center gap-1 rounded-full bg-violet-600 px-2 py-0.5 text-[10px] font-bold text-white">
                      <Sparkles className="h-3 w-3" />
                      Gợi ý cho em
                    </span>
                  )
                )}
              </div>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <FileText className="h-3.5 w-3.5" />
                  {paper.total} câu · {paper.mcCount} trắc nghiệm + {paper.tfCount} Đúng/Sai
                </span>
                <span className="inline-flex items-center gap-1">
                  <Timer className="h-3.5 w-3.5" />
                  {paper.durationMinutes} phút
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  Thang điểm Bộ · chấm phía máy chủ
                </span>
              </p>
              {note && (
                <p className="mt-1 text-[11px] text-amber-700 dark:text-amber-300">{note}</p>
              )}
              <button
                type="button"
                disabled={attempted}
                onClick={() => onPick(paper)}
                className={`mt-3 w-full rounded-xl py-2.5 text-xs font-bold shadow-sm transition active:scale-[0.99] ${
                  attempted
                    ? "cursor-not-allowed bg-slate-200 text-slate-500 dark:bg-white/10 dark:text-slate-400"
                    : "bg-violet-600 text-white hover:bg-violet-700"
                }`}
              >
                {attempted ? "Đã làm đề này" : "Vào phòng thi"}
              </button>
            </article>
          );
        })
      )}
    </section>
  );
};
