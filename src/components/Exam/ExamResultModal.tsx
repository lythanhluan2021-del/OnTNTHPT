"use client";

import React from "react";
import { ExamResult } from "@/types";
import { isWeek24PaperId } from "@/lib/week24Papers";
import { soundManager } from "@/lib/audioEffects";
import {
  Trophy,
  Award,
  Clock,
  AlertTriangle,
  RotateCcw,
  BookOpenCheck,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";

interface ExamResultModalProps {
  isOpen: boolean;
  result: ExamResult | null;
  onReviewExam: () => void;
  onRetakeExam: () => void;
  onClose: () => void;
  /** Đề Tuần 24–25 chỉ làm 1 lần: false = ẩn nút làm lại. Mặc định true. */
  allowRetake?: boolean;
  /** Đáp án đã được thầy mở cho đề này chưa. false = nút xem lại chỉ xem đúng/sai, không xem đáp án. Mặc định true. */
  answersRevealed?: boolean;
  /** Điểm trung bình lớp ở đề này (để HS so điểm mình). Không có thì không hiện. */
  classAverage?: number | null;
}

export const ExamResultModal: React.FC<ExamResultModalProps> = ({
  isOpen,
  result,
  onReviewExam,
  onRetakeExam,
  onClose,
  allowRetake = true,
  answersRevealed = true,
  classAverage = null,
}) => {
  if (!isOpen || !result) return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins} phút ${secs < 10 ? "0" : ""}${secs} giây`;
  };

  const getRankBadge = (score: number) => {
    if (score >= 9.0) {
      return { text: "Xuất Sắc 🎉", color: "text-amber-500 bg-amber-50 dark:bg-amber-950/40 border-amber-300" };
    }
    if (score >= 8.0) {
      return { text: "Giỏi 🌟", color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300" };
    }
    if (score >= 6.5) {
      return { text: "Khá 👍", color: "text-blue-600 bg-blue-50 dark:bg-blue-950/40 border-blue-300" };
    }
    if (score >= 5.0) {
      return { text: "Trung Bình ⚡", color: "text-slate-600 bg-slate-100 dark:bg-slate-800 border-slate-300" };
    }
    return { text: "Cần Cố Gắng ⚠️", color: "text-rose-600 bg-rose-50 dark:bg-rose-950/40 border-rose-300" };
  };

  const rank = getRankBadge(result.totalScore);

  // Số câu từng phần lấy từ chi tiết bài làm (không ghi cứng 24/4 — đề môn có
  // Phần III là MC 18 + TF 4 + SA 6, đề môn không có Phần III là MC 24 + TF 4).
  const mcCount = result.details.filter((d) => d.type === "multiple_choice").length;
  const tfCount = result.details.filter((d) => d.type === "true_false").length;
  const saCount = result.details.filter((d) => d.type === "short_answer").length;
  const totalTfItems = result.details
    .filter((d) => d.type === "true_false")
    .reduce(
      (sum, d) => sum + Object.keys((d.correctAnswer as Record<string, boolean>) || {}).length,
      0
    );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-lg bg-[#e6ecf5] dark:bg-[#1a1f26] rounded-neu-lg p-5 sm:p-6 shadow-neu-flat dark:shadow-[8px_8px_20px_#101317,-8px_-8px_20px_#242b35] border border-white/80 dark:border-white/10 space-y-5 animate-scale-up max-h-[92vh] overflow-y-auto">
        {/* Header với icon huy chương */}
        <div className="text-center space-y-2">
          <div className="inline-flex p-3 rounded-2xl bg-blue-100 dark:bg-blue-900/40 shadow-neu-flat-sm text-blue-600 dark:text-blue-400">
            <Trophy className="w-8 h-8" />
          </div>
          <h2 className="text-lg sm:text-xl font-black text-slate-800 dark:text-slate-100">
            KẾT QUẢ THI THỬ THPT
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            {result.examTitle}
          </p>
          {result.isPracticeRetake === true && (
            <p className="inline-block px-3 py-1 rounded-full text-xs font-black border text-violet-700 bg-violet-50 dark:bg-violet-950/40 border-violet-300 dark:border-violet-800">
              Luyện lại — không tính điểm chính thức
            </p>
          )}
        </div>

        {/* Điểm tổng kết to nổi bật */}
        <div className="p-4 rounded-neu bg-[#e6ecf5] dark:bg-[#212730] shadow-neu-inset text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {result.isPracticeRetake === true
              ? "Điểm luyện lại (không tính chính thức)"
              : "Điểm Xét Tốt Nghiệp THPT"}
          </span>
          <div className="flex items-baseline justify-center gap-1.5">
            <span className="text-4xl sm:text-5xl font-black text-blue-600 dark:text-blue-400">
              {result.totalScore.toFixed(2)}
            </span>
            <span className="text-lg font-bold text-slate-400">/ 10.0</span>
          </div>
          <div>
            <span
              className={`inline-block px-3 py-1 rounded-full text-xs font-black border ${rank.color}`}
            >
              {rank.text}
            </span>
          </div>
        </div>

        {/* Bảng chi tiết điểm từng phần */}
        <div className={`grid gap-3 ${saCount > 0 ? "grid-cols-3" : "grid-cols-2"}`}>
          {/* Phần 1 */}
          <div className="p-3 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#212730] shadow-neu-flat-sm space-y-1 text-center">
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
              Phần 1 ({mcCount} câu MC)
            </span>
            <div className="text-lg font-black text-slate-800 dark:text-slate-200">
              {result.mcScore.toFixed(2)} <span className="text-xs font-normal text-slate-400">/ {(mcCount * 0.25).toFixed(2)} đ</span>
            </div>
            <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">
              Đúng {result.totalCorrectMc}/{mcCount} câu
            </p>
          </div>

          {/* Phần 2 */}
          <div className="p-3 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#212730] shadow-neu-flat-sm space-y-1 text-center">
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
              Phần 2 ({tfCount} câu Đ/S)
            </span>
            <div className="text-lg font-black text-slate-800 dark:text-slate-200">
              {result.tfScore.toFixed(2)} <span className="text-xs font-normal text-slate-400">/ {(tfCount * 1.0).toFixed(2)} đ</span>
            </div>
            <p className="text-[10px] text-cyan-600 dark:text-cyan-400 font-semibold">
              Đúng {result.totalCorrectTfStatements}/{totalTfItems} ý
            </p>
          </div>

          {/* Phần 3 (chỉ khi đề có câu trả lời ngắn) */}
          {saCount > 0 && (
            <div className="p-3 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#212730] shadow-neu-flat-sm space-y-1 text-center">
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                Phần 3 ({saCount} câu trả lời ngắn)
              </span>
              <div className="text-lg font-black text-slate-800 dark:text-slate-200">
                {result.saScore.toFixed(2)} <span className="text-xs font-normal text-slate-400">/ {(saCount * 0.25).toFixed(2)} đ</span>
              </div>
              <p className="text-[10px] text-violet-600 dark:text-violet-400 font-semibold">
                Đúng {result.totalCorrectSa}/{saCount} câu
              </p>
            </div>
          )}
        </div>

        {/* Thống kê thời gian và gian lận */}
        <div className="p-3 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#212730] shadow-neu-flat-xs flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-blue-500" />
            <span>Thời gian làm: <strong>{formatTime(result.timeSpentSeconds)}</strong></span>
          </div>
          <div className="flex items-center gap-1.5">
            {result.tabSwitchCount > 0 ? (
              <span className="flex items-center gap-1 text-rose-600 font-bold" title="Số lần rời màn hình làm bài">
                <ShieldAlert className="w-4 h-4" />
                <span>Rời tab: {result.tabSwitchCount} lần</span>
              </span>
            ) : (
              <span className="text-emerald-600 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Tập trung 100%
              </span>
            )}
          </div>
        </div>

        {/* Cảnh báo khi có rời màn hình: điểm thi thử tự luyện không bị trừ, nhưng
            cần nói rõ để học sinh tự đánh giá đúng năng lực của mình. */}
        {result.tabSwitchCount > 0 && (
          <div className="p-3 rounded-neu-sm bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 flex items-start gap-2 text-xs text-amber-800 dark:text-amber-200">
            <ShieldAlert className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>
              Bài này có <strong>{result.tabSwitchCount} lần rời màn hình</strong> — điểm
              có thể không phản ánh đúng năng lực. Hãy làm lại đề khác trong điều kiện
              tập trung để tự đánh giá chính xác hơn.
            </span>
          </div>
        )}

        {/* So với trung bình lớp (Tuần 24–25) */}
        {classAverage !== null && (
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Điểm trung bình lớp ở đề này: <strong>{classAverage.toFixed(2)}</strong>
            {result.totalScore > classAverage
              ? ` — em cao hơn lớp ${(result.totalScore - classAverage).toFixed(2)} điểm.`
              : result.totalScore < classAverage
                ? ` — em thấp hơn lớp ${(classAverage - result.totalScore).toFixed(2)} điểm.`
                : " — em bằng trung bình lớp."}
          </p>
        )}
        {/* Nút hành động */}
        <div className="space-y-2 pt-2">
          {/* Xem lại chi tiết */}
          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              onReviewExam();
            }}
            className="w-full py-2.5 px-4 rounded-neu-sm bg-blue-600 hover:bg-blue-700 text-white font-black text-sm shadow-neu-blue active:shadow-neu-blue-pressed transition flex items-center justify-center gap-2"
          >
            <BookOpenCheck className="w-4 h-4" />
            <span>
              {answersRevealed ? "Xem Lại Đáp Án & Lời Giải Chi Tiết" : "Xem Lại Bài Làm (chưa mở đáp án)"}
            </span>
          </button>
          {!answersRevealed && (
            <p className="text-[11px] text-center text-amber-700 dark:text-amber-300">
              Đáp án sẽ mở sau khi cả lớp thi xong.
            </p>
          )}

          <div className="flex gap-2">
            {/* Thi lại — đề Tuần 24–25 chỉ làm 1 lần nên ẩn nút này */}
            {allowRetake && (
              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  onRetakeExam();
                }}
                className="flex-1 py-2 px-3 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#212730] hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs shadow-neu-flat-xs active:shadow-neu-inset transition flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>
                  {result.paperId && isWeek24PaperId(result.paperId)
                    ? "Thi Lại Để Luyện"
                    : "Làm Đề Khác"}
                </span>
              </button>
            )}

            {/* Thoát */}
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                onClose();
              }}
              className="flex-1 py-2 px-3 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#212730] hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs shadow-neu-flat-xs active:shadow-neu-inset transition flex items-center justify-center gap-1.5"
            >
              <span>{allowRetake ? "Về Luyện Tập" : "Về Danh Sách Đề"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
