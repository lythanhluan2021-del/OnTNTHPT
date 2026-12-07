"use client";

import React, { useMemo, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock,
  Crosshair,
  ListChecks,
  Map as MapIcon,
  RotateCcw,
  Sparkles,
  Target,
  Timer,
} from "lucide-react";
import { Question, StudentAttempt, User } from "@/types";
import { CoachPaper, CoachState } from "@/types/coach";
import {
  buildDailyPlan,
  buildWeaknessMap,
  estimateScore,
  listPapers,
  masteryLabel,
  todayDateString,
} from "@/lib/coachEngine";
import { WeaknessMap } from "./WeaknessMap";
import { MockPaperPicker } from "./MockPaperPicker";
import { ClassHeatmapView } from "./ClassHeatmapView";

type TodaySubView = "home" | "papers" | "map" | "review";

function vietnameseDate(now = new Date()): string {
  return new Intl.DateTimeFormat("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    weekday: "long",
    day: "numeric",
    month: "numeric",
    year: "numeric",
  }).format(now);
}

function daysAgoLabel(ts: number, now = Date.now()): string {
  const days = Math.floor((now - ts) / (24 * 60 * 60 * 1000));
  if (days <= 0) return "hôm nay";
  if (days === 1) return "hôm qua";
  return `${days} ngày trước`;
}

function dueLabel(dueAt: number, now = Date.now()): string {
  const diffDays = Math.floor((dueAt - now) / (24 * 60 * 60 * 1000));
  if (diffDays < 0) return `Quá hạn ${-diffDays} ngày`;
  if (diffDays === 0) return "Đến hạn hôm nay";
  return "Đến hạn ngày mai";
}

export interface TodayViewProps {
  user: User | null;
  questions: Question[];
  attempts: StudentAttempt[];
  coachState: CoachState | null;
  subjectId: string;
  subjectName: string;
  isAdmin: boolean;
  notice?: string | null;
  onStartWeakPractice: () => void;
  onStartReview: (questionIds?: string[]) => void;
  onStartDiagnostic: () => void;
  onPracticeTopic: (topicId: string) => void;
  onStartMock: (paper: CoachPaper) => void;
}

/**
 * Màn hình "Hôm nay" — tab thêm trong điều hướng (cây Bài học vẫn là trang
 * chính). Kế hoạch máy soạn từ điểm yếu + câu đến hạn; số liệu thật từ ngân
 * hàng + lịch sử làm bài của học sinh (không dùng số liệu mẫu của bản xem
 * trước). Câu chữ + quy tắc tô màu giữ theo bản đã duyệt.
 */
export const TodayView: React.FC<TodayViewProps> = ({
  user,
  questions,
  attempts,
  coachState,
  subjectId,
  subjectName,
  isAdmin,
  notice,
  onStartWeakPractice,
  onStartReview,
  onStartDiagnostic,
  onPracticeTopic,
  onStartMock,
}) => {
  const [subView, setSubView] = useState<TodaySubView>("home");
  const todayStr = todayDateString();
  const state: CoachState =
    coachState ||
    ({
      studentId: user?.id || "",
      updatedAt: Date.now(),
      diagnostic: null,
      reviewQueue: [],
      masteredTopicIds: [],
      completedTasks: [],
      completedTaskDate: "",
    } as CoachState);

  const rows = useMemo(
    () => buildWeaknessMap(questions, attempts, state.diagnostic, state.masteredTopicIds, subjectId),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [questions, attempts, state.diagnostic, state.masteredTopicIds, subjectId]
  );
  const plan = useMemo(
    () => buildDailyPlan(questions, attempts, state, subjectId, todayStr),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [questions, attempts, state, subjectId, todayStr]
  );
  const papers = useMemo(
    () => listPapers(questions, subjectId),
    [questions, subjectId]
  );
  const score = estimateScore(rows);
  const doneToday =
    state.completedTaskDate === todayStr ? state.completedTasks : [];
  const doneCount = (["weak", "review", "mock"] as const).filter((t) =>
    doneToday.includes(t)
  ).length;

  const dueItems = plan.dueReviewItems;
  const upcoming = useMemo(() => {
    const now = Date.now();
    return [...state.reviewQueue]
      .filter((r) => r.dueAt > now)
      .sort((a, b) => a.dueAt - b.dueAt)
      .slice(0, 1);
  }, [state.reviewQueue]);

  const firstName = (user?.fullName || "Em").trim().split(" ").slice(-1)[0];
  const improving = rows.filter((r) => (r.trend ?? 0) >= 10).slice(0, 2);
  const stuck = rows
    .filter((r) => (r.trend ?? 0) <= -10 && r.accuracy !== null && r.accuracy < 50)
    .slice(0, 2);

  const questionById = useMemo(() => {
    const m = new Map<string, Question>();
    questions.forEach((q) => m.set(q.id, q));
    return m;
  }, [questions]);

  if (subView === "papers") {
    return (
      <div className="mx-auto w-full max-w-md space-y-3 px-3 pb-24 pt-3 sm:max-w-2xl">
        <MockPaperPicker
          papers={papers}
          suggestedPaperId={plan.suggestedPaper?.id || null}
          onPick={onStartMock}
          onBack={() => setSubView("home")}
        />
      </div>
    );
  }

  if (subView === "map") {
    return (
      <div className="mx-auto w-full max-w-md space-y-3 px-3 pb-24 pt-3 sm:max-w-2xl">
        <button
          type="button"
          onClick={() => setSubView("home")}
          className="text-xs font-bold text-violet-600 hover:text-violet-800 dark:text-violet-300"
        >
          ← Về Hôm nay
        </button>
        <div>
          <h2 className="text-base font-extrabold text-slate-800 dark:text-slate-100">
            Bản đồ điểm yếu của {firstName}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Mức nắm vững từng điểm kiến thức, tính từ toàn bộ lịch sử làm bài
            {state.diagnostic ? " và bài chẩn đoán đầu khóa" : ""}. Chạm vào một
            dòng để luyện ngay phần đó.
          </p>
        </div>
        <WeaknessMap rows={rows} onPracticeTopic={onPracticeTopic} showAll />
        {(improving.length > 0 || stuck.length > 0) && (
          <div className="space-y-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Diễn biến gần đây
            </h3>
            {improving.length > 0 && (
              <div className="rounded-xl bg-emerald-50 p-3 text-xs leading-relaxed text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
                <strong>Đang tiến bộ</strong> —{" "}
                {improving
                  .map((r) => `${r.topicName}: tăng ${r.trend}% so với 5 câu trước đó`)
                  .join("; ")}
                . {improving.length === 1 ? "Phần này sắp " : "Các phần này sắp "}
                &ldquo;tốt nghiệp&rdquo;.
              </div>
            )}
            {stuck.map((r) => (
              <div
                key={r.topicId}
                className="rounded-xl bg-rose-50 p-3 text-xs leading-relaxed text-rose-900 dark:bg-rose-950/40 dark:text-rose-200"
              >
                <strong>Cần chú ý</strong> — {r.topicName} đứng ở {r.accuracy}%
                dù đã luyện {r.answered} câu. Có thể em đang hiểu lầm khái niệm
                chứ không phải quên — máy sẽ đổi cách hỏi ở phần này: hỏi gợi mở
                trước, trắc nghiệm sau.
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (subView === "review") {
    return (
      <div className="mx-auto w-full max-w-md space-y-3 px-3 pb-24 pt-3 sm:max-w-2xl">
        <button
          type="button"
          onClick={() => setSubView("home")}
          className="text-xs font-bold text-violet-600 hover:text-violet-800 dark:text-violet-300"
        >
          ← Về Hôm nay
        </button>
        <div>
          <h2 className="text-base font-extrabold text-slate-800 dark:text-slate-100">
            Ôn lại hôm nay
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Chỉ hiện những câu đã đến hạn ôn theo lịch 1–3–7 ngày. Câu chưa đến
            hạn được ẩn đi để em khỏi ngợp.
          </p>
        </div>
        {dueItems.length === 0 && upcoming.length === 0 && (
          <p className="rounded-xl border border-slate-200 bg-white/70 p-4 text-xs text-slate-500 dark:border-white/10 dark:bg-white/5">
            Hôm nay không có câu nào đến hạn ôn. Làm sai câu nào thì câu đó sẽ
            quay lại sau 1 ngày.
          </p>
        )}
        {dueItems.length > 0 && (
          <button
            type="button"
            onClick={() => onStartReview()}
            className="w-full rounded-xl bg-violet-600 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-violet-700"
          >
            Ôn tất cả {dueItems.length} câu đến hạn
          </button>
        )}
        {[...dueItems, ...upcoming].map((item) => {
          const q = questionById.get(item.questionId);
          const isUpcoming = item.dueAt > Date.now();
          return (
            <article
              key={item.questionId}
              className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-sm dark:border-white/10 dark:bg-white/5"
            >
              <p className="text-sm font-bold leading-snug text-slate-800 dark:text-slate-100">
                {q ? q.content.replace(/\n/g, " ").slice(0, 140) : "Câu hỏi đã bị xóa khỏi ngân hàng."}
                {q && q.content.length > 140 ? "…" : ""}
              </p>
              <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                {item.topicName} · sai lần đầu {daysAgoLabel(item.firstWrongAt)} ·{" "}
                {item.reviewCount === 0
                  ? "chưa ôn lần nào"
                  : `đã ôn đúng ${item.correctStreak} lần`}
                {item.correctStreak === 2 ? " — đúng lần này nữa là tốt nghiệp" : ""}
              </p>
              <div className="mt-2.5 flex items-center justify-between">
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    isUpcoming
                      ? "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                      : "bg-rose-100 text-rose-600 dark:bg-rose-950/60 dark:text-rose-300"
                  }`}
                >
                  {dueLabel(item.dueAt)}
                </span>
                <button
                  type="button"
                  onClick={() => onStartReview([item.questionId])}
                  className="rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-violet-700"
                >
                  {isUpcoming ? "Ôn sớm" : "Ôn ngay"}
                </button>
              </div>
            </article>
          );
        })}
        <div className="rounded-xl bg-violet-50 p-3 text-xs leading-relaxed text-slate-700 dark:bg-violet-950/30 dark:text-slate-200">
          <strong>Cách hẹn ôn hoạt động:</strong> Làm sai một câu → câu đó quay
          lại sau 1 ngày. Ôn đúng → hẹn tiếp sau 3 ngày, rồi 7 ngày. Đúng đủ 3
          lần liên tiếp, câu được coi là &ldquo;tốt nghiệp&rdquo; và rời khỏi
          hàng đợi.
        </div>
      </div>
    );
  }

  // ---------- Màn hình chính "Hôm nay" ----------
  return (
    <div className="mx-auto w-full max-w-md space-y-3 px-3 pb-24 pt-3 sm:max-w-2xl">
      {notice && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-xs font-bold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
          {notice}
        </div>
      )}

      {/* Hero */}
      <section className="rounded-2xl border border-violet-200/70 bg-gradient-to-br from-violet-600 to-violet-500 p-4 text-white shadow-sm">
        <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-violet-100">
          <CalendarDays className="h-3.5 w-3.5" />
          Hôm nay của {firstName} · {vietnameseDate()}
        </p>
        <h2 className="mt-1 text-base font-extrabold leading-snug">
          Máy đã soạn sẵn buổi học hôm nay. Em chỉ việc bắt đầu.
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-violet-100">
          Không cần lướt qua hàng nghìn câu hỏi: hệ thống chọn đúng phần em đang
          yếu và những câu sắp đến hạn ôn. Môn: {subjectName}.
        </p>
        <div className="mt-3 flex items-end justify-between gap-3">
          <div>
            <p className="text-3xl font-black leading-none">
              {score === null ? "—" : score.toFixed(1)}
            </p>
            <p className="mt-1 text-[11px] font-semibold text-violet-100">
              Điểm ước lượng · mục tiêu 8,0
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs font-bold">
              Đã xong {doneCount}/3 việc hôm nay
              {doneCount === 3 ? " — hoàn thành kế hoạch ngày!" : ""}
            </p>
            <div className="mt-1.5 h-2 w-36 overflow-hidden rounded-full bg-white/30">
              <div
                className="h-full rounded-full bg-white transition-all"
                style={{ width: `${(doneCount / 3) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Kế hoạch hôm nay — 3 việc */}
      <section>
        <h3 className="mb-2 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          <Sparkles className="h-3.5 w-3.5 text-violet-600" />
          Kế hoạch hôm nay — máy tự soạn
        </h3>
        <div className="space-y-2">
          {/* Việc 1: Luyện yếu điểm */}
          <article className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-sm dark:border-white/10 dark:bg-white/5">
            <div className="flex items-start justify-between gap-2">
              <h4 className="flex items-center gap-1.5 text-sm font-extrabold text-slate-800 dark:text-slate-100">
                <Target className="h-4 w-4 text-violet-600" />
                Luyện yếu điểm
                {plan.weakestTopicName ? `: ${plan.weakestTopicName}` : ""}
              </h4>
              {doneToday.includes("weak") && (
                <span className="inline-flex flex-shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" /> Đã xong
                </span>
              )}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {plan.weakItems.length > 0 ? (
                <>
                  {plan.weakItems.length} câu · khoảng{" "}
                  {Math.max(3, Math.round(plan.weakItems.length * 0.8))} phút ·
                  lấy từ đề thi thật và câu luyện tập
                  {plan.weakestTopicName
                    ? ` — vì em đang yếu phần ${plan.weakestTopicName}.`
                    : "."}
                </>
              ) : (
                "Em đã vững hết các phần có dữ liệu — thử làm bài chẩn đoán hoặc thi thử nhé."
              )}
            </p>
            <button
              type="button"
              disabled={plan.weakItems.length === 0}
              onClick={onStartWeakPractice}
              className="mt-3 w-full rounded-xl bg-violet-600 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-violet-700 disabled:opacity-40"
            >
              Bắt đầu
            </button>
          </article>

          {/* Việc 2: Ôn lại */}
          <article className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-sm dark:border-white/10 dark:bg-white/5">
            <div className="flex items-start justify-between gap-2">
              <h4 className="flex items-center gap-1.5 text-sm font-extrabold text-slate-800 dark:text-slate-100">
                <RotateCcw className="h-4 w-4 text-violet-600" />
                Ôn lại {dueItems.length} câu sắp quên
              </h4>
              {doneToday.includes("review") && (
                <span className="inline-flex flex-shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" /> Đã xong
                </span>
              )}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {dueItems.length > 0
                ? `${dueItems.length} câu · khoảng ${Math.max(2, dueItems.length)} phút · đến hạn ôn hôm nay — câu sai từ 1–3 ngày trước quay lại đúng lúc sắp quên, theo lịch 1–3–7 ngày.`
                : "Hôm nay không có câu nào đến hạn ôn."}
            </p>
            <button
              type="button"
              onClick={() => setSubView("review")}
              className="mt-3 w-full rounded-xl border border-violet-300 bg-white py-2.5 text-xs font-bold text-violet-700 transition hover:bg-violet-50 dark:border-violet-400/40 dark:bg-white/5 dark:text-violet-300 dark:hover:bg-violet-950/40"
            >
              Xem câu ôn
            </button>
          </article>

          {/* Việc 3: Thi thử */}
          <article className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-sm dark:border-white/10 dark:bg-white/5">
            <div className="flex items-start justify-between gap-2">
              <h4 className="flex items-center gap-1.5 text-sm font-extrabold text-slate-800 dark:text-slate-100">
                <Timer className="h-4 w-4 text-violet-600" />
                Thi thử 50 phút
                {plan.suggestedPaper ? ` — ${plan.suggestedPaper.title}` : ""}
              </h4>
              {doneToday.includes("mock") && (
                <span className="inline-flex flex-shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" /> Đã xong
                </span>
              )}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Nguyên một đề thi thật · đếm ngược · chấm theo thang Bộ phía máy
              chủ. {plan.suggestedPaper ? "Máy gợi ý đề này vì có nhiều câu ở phần em đang yếu." : ""}
            </p>
            <button
              type="button"
              onClick={() => setSubView("papers")}
              className="mt-3 w-full rounded-xl border border-violet-300 bg-white py-2.5 text-xs font-bold text-violet-700 transition hover:bg-violet-50 dark:border-violet-400/40 dark:bg-white/5 dark:text-violet-300 dark:hover:bg-violet-950/40"
            >
              Chọn đề thi
            </button>
          </article>
        </div>
      </section>

      {/* Bản đồ điểm yếu — 5 dòng đầu */}
      <section className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-sm dark:border-white/10 dark:bg-white/5">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-slate-800 dark:text-slate-100">
            <MapIcon className="h-4 w-4 text-violet-600" />
            Bản đồ điểm yếu
          </h3>
          <button
            type="button"
            onClick={() => setSubView("map")}
            className="inline-flex items-center gap-0.5 text-xs font-bold text-violet-600 hover:text-violet-800 dark:text-violet-300"
          >
            Xem đủ bản đồ
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <p className="mb-3 text-[11px] text-slate-500 dark:text-slate-400">
          Chạm vào một chủ đề để luyện ngay phần đó.
        </p>
        <WeaknessMap rows={rows} onPracticeTopic={onPracticeTopic} />
        {rows.length > 5 && (
          <p className="mt-2 text-center text-[11px] text-slate-400">
            Còn {rows.length - 5} chủ đề khác trong bản đồ đầy đủ.
          </p>
        )}
      </section>

      {/* Chẩn đoán */}
      <section className="rounded-2xl border border-violet-200/70 bg-violet-50/70 p-4 dark:border-violet-400/20 dark:bg-violet-950/30">
        <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-slate-800 dark:text-slate-100">
          <Crosshair className="h-4 w-4 text-violet-600" />
          Chẩn đoán — Bản đồ này đến từ đâu?
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {state.diagnostic
            ? `Từ bài chẩn đoán ngày ${new Date(state.diagnostic.completedAt).toLocaleDateString("vi-VN")} và toàn bộ lịch sử làm bài của em. Mỗi câu trả lời đều cập nhật lại mức nắm vững từng điểm kiến thức — phần nào làm đúng liên tục sẽ chuyển xanh và máy ngừng đưa câu ở phần đó.`
            : "Từ toàn bộ lịch sử làm bài của em. Làm bài chẩn đoán đầu khóa (15 câu, khoảng 10 phút) để máy biết em yếu phần nào ngay từ đầu."}
        </p>
        <button
          type="button"
          onClick={onStartDiagnostic}
          className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-violet-700"
        >
          <ListChecks className="h-4 w-4" />
          {state.diagnostic ? "Làm lại bài chẩn đoán" : "Làm bài chẩn đoán (15 câu)"}
        </button>
      </section>

      {/* Ôn lại nhanh — câu đến hạn */}
      {dueItems.length > 0 && (
        <section className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-sm dark:border-white/10 dark:bg-white/5">
          <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-slate-800 dark:text-slate-100">
            <Clock className="h-4 w-4 text-violet-600" />
            Câu đến hạn ôn hôm nay ({dueItems.length})
          </h3>
          <div className="mt-2 space-y-1.5">
            {dueItems.slice(0, 3).map((item) => {
              const q = questionById.get(item.questionId);
              return (
                <p
                  key={item.questionId}
                  className="truncate text-xs text-slate-600 dark:text-slate-300"
                >
                  · {q ? q.content.replace(/\n/g, " ").slice(0, 90) : item.topicName}
                  {q && q.content.length > 90 ? "…" : ""}
                </p>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => setSubView("review")}
            className="mt-3 text-xs font-bold text-violet-600 hover:text-violet-800 dark:text-violet-300"
          >
            Xem tất cả câu ôn →
          </button>
        </section>
      )}

      {/* Giáo viên: bản đồ cả lớp */}
      {isAdmin && (
        <ClassHeatmapView />
      )}
    </div>
  );
};
