"use client";

import React, { useState } from "react";
import { ChevronDown, Trophy } from "lucide-react";
import type { ExamResult } from "@/types";
import type { CoachPaper } from "@/types/coach";
import { MockPaperPicker } from "./MockPaperPicker";
import { WEEK24_PAPERS } from "@/lib/week24Papers";

export interface Week24LeaderboardEntry {
  studentName: string;
  score: number;
}

export interface Week24PaperBoard {
  average: number | null;
  participants: number;
  top: Week24LeaderboardEntry[];
}

/**
 * Màn Tuần 24–25 cho học sinh: 2 đề thi thật 2026 (chỉ đề chính thức đủ câu), tự chọn thứ tự làm.
 * Chữ giữ ngắn theo quy tắc thầy dặn — chi tiết dài giấu sau "Xem thêm".
 */
export const Week24TopicView: React.FC<{
  papers: CoachPaper[];
  statusByPaper: Record<string, { attempted: boolean; score?: number }>;
  revealedByPaper: Record<string, boolean>;
  leaderboardByPaper: Record<string, Week24PaperBoard>;
  history: ExamResult[];
  onPickPaper: (paper: CoachPaper) => void;
  onReviewResult: (result: ExamResult) => void;
  /** Thi lại để luyện đề đã làm — không tính điểm chính thức. */
  onPracticeRetakePaper: (paper: CoachPaper) => void;
}> = ({
  papers,
  statusByPaper,
  revealedByPaper,
  leaderboardByPaper,
  history,
  onPickPaper,
  onReviewResult,
  onPracticeRetakePaper,
}) => {
  const [showHow, setShowHow] = useState(false);
  const [showBoard, setShowBoard] = useState(false);

  const noteByPaper: Record<string, string> = {};
  for (const p of papers) {
    if ((p.missingCount ?? 0) > 0) {
      noteByPaper[p.id] = `Đề thiếu ${p.missingCount} câu so với đề gốc (câu trùng/khó đã giữ lại riêng).`;
    }
  }
  const doneCount = papers.filter((p) => statusByPaper[p.id]?.attempted).length;
  const officialHistory = history.filter((r) => r.isPracticeRetake !== true);

  return (
    <div className="space-y-3 pb-40">
      <div className="rounded-2xl border border-violet-200 bg-violet-50/70 p-4 dark:border-violet-400/30 dark:bg-violet-950/20">
        <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">
          Thi thử Tuần 24–25 · {WEEK24_PAPERS.length} đề
        </h3>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
          Mỗi đề 50 phút, điểm chính thức tính lần đầu. Đã xong {doneCount}/{WEEK24_PAPERS.length} đề.
        </p>
        <button
          type="button"
          onClick={() => setShowHow((v) => !v)}
          className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-violet-700 dark:text-violet-300"
        >
          Xem thêm
          <ChevronDown className={`h-3.5 w-3.5 transition ${showHow ? "rotate-180" : ""}`} />
        </button>
        {showHow && (
          <ul className="mt-2 list-disc space-y-1 pl-4 text-[11px] text-slate-600 dark:text-slate-300">
            <li>Câu trắc nghiệm và Đúng/Sai đều trộn thứ tự — mỗi bạn một đề khác nhau.</li>
            <li>Nộp xong xem điểm ngay. Đáp án mở sau khi cả lớp thi xong.</li>
            <li>Rời màn hình quá 3 lần sẽ tự nộp bài. Hết 50 phút tự nộp bài.</li>
            <li>Đề đã làm được thi lại để luyện — điểm chính thức giữ nguyên lần đầu.</li>
          </ul>
        )}
      </div>

      <MockPaperPicker
        papers={papers}
        suggestedPaperId={null}
        onPick={onPickPaper}
        onBack={() => {}}
        statusByPaper={statusByPaper}
        noteByPaper={noteByPaper}
        reviewablePaperIds={new Set(officialHistory.map((r) => r.paperId).filter(Boolean) as string[])}
        onPracticeRetake={onPracticeRetakePaper}
        onReviewPaper={(paper) => {
          const mine = officialHistory
            .filter((r) => r.paperId === paper.id)
            .sort((a, b) => a.endTime - b.endTime);
          if (mine[0]) onReviewResult(mine[0]);
        }}
      />

      {(
        <section className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 dark:border-white/10 dark:bg-white/5">
          <h4 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">
            Bài làm của em — xem lại kết quả
          </h4>
          {officialHistory.length === 0 ? (
            <p className="mt-2 text-xs text-slate-500">
              Em chưa nộp đề nào. Nộp xong, bài làm hiện ở đây để xem lại điểm và từng câu.
            </p>
          ) : (
          <ul className="mt-2 space-y-2">
            {officialHistory.map((r) => {
              const def = WEEK24_PAPERS.find((p) => p.id === r.paperId);
              const revealed = r.paperId ? revealedByPaper[r.paperId] === true : true;
              return (
                <li
                  key={r.examId}
                  className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs dark:bg-white/5"
                >
                  <div className="min-w-0">
                    <p className="truncate font-bold text-slate-700 dark:text-slate-200">
                      {def?.title || r.examTitle}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {r.totalScore.toFixed(2)}đ ·{" "}
                      {new Date(r.endTime).toLocaleDateString("vi-VN")}
                      {revealed ? "" : " · chưa mở đáp án"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onReviewResult(r)}
                    className="flex-shrink-0 rounded-lg bg-blue-600 px-2.5 py-1.5 text-[11px] font-bold text-white"
                  >
                    Xem lại bài làm
                  </button>
                </li>
              );
            })}
          </ul>
          )}
        </section>
      )}

      <section className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 dark:border-white/10 dark:bg-white/5">
        <button
          type="button"
          onClick={() => setShowBoard((v) => !v)}
          className="flex w-full items-center justify-between gap-2"
        >
          <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-slate-800 dark:text-slate-100">
            <Trophy className="h-4 w-4 text-amber-500" />
            Bảng xếp hạng cả lớp
          </span>
          <ChevronDown className={`h-4 w-4 transition ${showBoard ? "rotate-180" : ""}`} />
        </button>
        {showBoard && (
          <ul className="mt-3 space-y-3">
            {papers.map((p) => {
              const board = leaderboardByPaper[p.id];
              if (!board || board.participants === 0) return null;
              return (
                <li key={p.id}>
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    {p.title}
                    {board.average !== null && (
                      <span className="font-medium text-slate-500">
                        {" "}
                        · TB lớp {board.average.toFixed(2)} · {board.participants} bạn đã thi
                      </span>
                    )}
                  </p>
                  <ol className="mt-1 space-y-0.5">
                    {board.top.slice(0, 5).map((row, idx) => (
                      <li key={`${row.studentName}-${idx}`} className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
                        <span>
                          {idx + 1}. {row.studentName}
                        </span>
                        <strong>{row.score.toFixed(2)}đ</strong>
                      </li>
                    ))}
                  </ol>
                </li>
              );
            })}
            {papers.every((p) => !leaderboardByPaper[p.id] || leaderboardByPaper[p.id].participants === 0) && (
              <li className="text-xs text-slate-500">Chưa có bạn nào nộp bài.</li>
            )}
          </ul>
        )}
      </section>
    </div>
  );
};
