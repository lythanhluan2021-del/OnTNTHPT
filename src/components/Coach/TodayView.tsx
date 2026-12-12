"use client";

import React, { useMemo, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Crosshair,
  ListChecks,
  Map as MapIcon,
  RotateCcw,
  Target,
  Timer,
} from "lucide-react";
import { Question, StudentAttempt, User } from "@/types";
import { CoachPaper, CoachState, CoachTargetLevel } from "@/types/coach";
import {
  TARGET_LEVELS,
  buildDailyPlan,
  buildWeaknessMap,
  estimateScore,
  listPapers,
  nextTargetLevel,
  targetConfig,
  todayDateString,
} from "@/lib/coachEngine";
import { WeaknessMap } from "./WeaknessMap";
import { MockPaperPicker } from "./MockPaperPicker";
import { ClassHeatmapView } from "./ClassHeatmapView";

type TodaySubView = "home" | "papers" | "map" | "review";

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
  onSelectTargetLevel: (level: CoachTargetLevel) => void;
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
  onSelectTargetLevel,
}) => {
  const [subView, setSubView] = useState<TodaySubView>("home");
  const [showHowReviewWorks, setShowHowReviewWorks] = useState(false);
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
      targetLevel: null,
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

  // Tên gọi: từ cuối của họ tên sau khi bỏ phần trong ngoặc, vd
  // "Thầy Lý Thành Luân (Quản trị viên)" → "Luân" (không lấy "viên)").
  const firstName =
    (user?.fullName || "Em")
      .replace(/\([^)]*\)/g, "")
      .replace(/[()]/g, "")
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(-1)[0] || "Em";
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
            Chạm vào một dòng để luyện ngay phần đó.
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
                  .map((r) => `${r.topicName}: +${r.trend}% so với 5 câu trước`)
                  .join("; ")}
                . Sắp &ldquo;tốt nghiệp&rdquo;.
              </div>
            )}
            {stuck.map((r) => (
              <div
                key={r.topicId}
                className="rounded-xl bg-rose-50 p-3 text-xs leading-relaxed text-rose-900 dark:bg-rose-950/40 dark:text-rose-200"
              >
                <strong>Cần chú ý</strong> — {r.topicName}: {r.accuracy}% sau{" "}
                {r.answered} câu. Máy sẽ đổi cách hỏi ở phần này.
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
            Chỉ hiện câu đến hạn ôn.
          </p>
        </div>
        {dueItems.length === 0 && upcoming.length === 0 && (
          <p className="rounded-xl border border-slate-200 bg-white/70 p-4 text-xs text-slate-500 dark:border-white/10 dark:bg-white/5">
            Hôm nay không có câu nào đến hạn ôn.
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
          <button
            type="button"
            onClick={() => setShowHowReviewWorks((v) => !v)}
            className="font-bold text-violet-700 dark:text-violet-300"
          >
            Cách hẹn ôn hoạt động như thế nào?{" "}
            {showHowReviewWorks ? "Thu gọn" : "Xem thêm"}
          </button>
          {showHowReviewWorks && (
            <p className="mt-1">
              Làm sai một câu → câu đó quay lại sau 1 ngày. Ôn đúng → hẹn tiếp
              sau 3 ngày, rồi 7 ngày. Đúng đủ 3 lần liên tiếp, câu được coi là
              &ldquo;tốt nghiệp&rdquo; và rời khỏi hàng đợi.
            </p>
          )}
        </div>
      </div>
    );
  }

  // ---------- Màn hình chính "Hôm nay" — lộ trình điểm mục tiêu ----------
  // Ít chữ theo quy tắc thầy (12/12/2026): mức mục tiêu, điểm ước lượng,
  // khoảng cách, việc hôm nay, nút bắt đầu. Chi tiết nằm ở màn con.
  const cfg = targetConfig(state.targetLevel);
  const hasTarget = !!state.targetLevel;
  const gap = score === null ? null : Math.round((cfg.minScore - score) * 10) / 10;
  const reached = gap !== null && gap <= 0;
  const upgradeTo = reached && state.targetLevel ? nextTargetLevel(state.targetLevel) : null;
  const totalToday = plan.weakItems.length + dueItems.length;
  const shortTopic = (name: string) =>
    name.replace(/^Chuyên đề [^:]+:\s*/, "").replace(/\s*\(Tuần[^)]*\)\s*$/, "");

  return (
    <div className="mx-auto w-full max-w-md space-y-3 px-3 pb-24 pt-3 sm:max-w-2xl">
      {notice && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-xs font-bold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
          {notice}
        </div>
      )}

      {/* Mục tiêu + điểm ước lượng */}
      <section className="rounded-2xl border border-violet-200/70 bg-gradient-to-br from-violet-600 to-violet-500 p-4 text-white shadow-sm">
        <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-violet-100">
          <CalendarDays className="h-3.5 w-3.5" />
          Hôm nay của {firstName}
        </p>
        <p className="mt-2 text-[11px] font-bold text-violet-100">
          {hasTarget ? "Mục tiêu của em" : "Em muốn đạt mức nào?"}
        </p>
        <div className="mt-1.5 flex gap-2">
          {TARGET_LEVELS.map((t) => (
            <button
              key={t.level}
              type="button"
              onClick={() => onSelectTargetLevel(t.level)}
              className={`flex-1 rounded-xl py-2 text-sm font-extrabold transition ${
                state.targetLevel === t.level
                  ? "bg-white text-violet-700 shadow-sm"
                  : "bg-white/20 text-white hover:bg-white/30"
              }`}
            >
              {t.label}
              <span className="block text-[10px] font-bold opacity-80">
                {t.dailyCount} câu/ngày
              </span>
            </button>
          ))}
        </div>
        <div className="mt-3 flex items-end justify-between gap-3">
          <div>
            <p className="text-3xl font-black leading-none">
              {score === null ? "—" : score.toFixed(1).replace(".", ",")}
            </p>
            <p className="mt-1 text-[11px] font-semibold text-violet-100">
              Điểm ước lượng
              {hasTarget && score !== null
                ? reached
                  ? ` · đã chạm mức ${cfg.label}`
                  : ` · còn thiếu ${gap?.toFixed(1).replace(".", ",")} điểm`
                : ""}
            </p>
          </div>
          <p className="text-right text-xs font-bold">
            Đã xong {doneCount}/3 việc
          </p>
        </div>
        {upgradeTo && (
          <button
            type="button"
            onClick={() => onSelectTargetLevel(upgradeTo)}
            className="mt-3 w-full rounded-xl bg-white py-2 text-xs font-extrabold text-violet-700 shadow-sm transition hover:bg-violet-50"
          >
            Em đã chạm mục tiêu — nâng lên mức {targetConfig(upgradeTo).label}?
          </button>
        )}
      </section>

      {/* Chưa chẩn đoán: mời chẩn đoán trước */}
      {!state.diagnostic && score === null && (
        <section className="rounded-2xl border border-violet-200/70 bg-violet-50/70 p-4 dark:border-violet-400/20 dark:bg-violet-950/30">
          <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-slate-800 dark:text-slate-100">
            <Crosshair className="h-4 w-4 text-violet-600" />
            Chẩn đoán 15 câu
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Để máy biết em đang ở đâu so với mục tiêu.
          </p>
          <button
            type="button"
            onClick={onStartDiagnostic}
            className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-violet-700"
          >
            <ListChecks className="h-4 w-4" />
            Bắt đầu chẩn đoán
          </button>
        </section>
      )}

      {/* Việc hôm nay */}
      <section className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-sm dark:border-white/10 dark:bg-white/5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-slate-800 dark:text-slate-100">
            <Target className="h-4 w-4 text-violet-600" />
            Việc hôm nay · {totalToday} câu
          </h3>
          {doneToday.includes("weak") && (
            <span className="inline-flex flex-shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
              <CheckCircle2 className="h-3 w-3" /> Đã xong
            </span>
          )}
        </div>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          {dueItems.length > 0 && <>Ôn {dueItems.length} câu sắp quên · </>}
          {plan.focusTopicNames.length > 0
            ? plan.focusTopicNames.map(shortTopic).join(" · ")
            : "Ôn đều các chuyên đề"}
        </p>
        <button
          type="button"
          disabled={totalToday === 0}
          onClick={onStartWeakPractice}
          className="mt-3 w-full rounded-xl bg-violet-600 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-violet-700 disabled:opacity-40"
        >
          Bắt đầu
        </button>
        <div className="mt-2 flex gap-2">
          {dueItems.length > 0 && (
            <button
              type="button"
              onClick={() => setSubView("review")}
              className="flex-1 rounded-xl border border-violet-300 bg-white py-2 text-xs font-bold text-violet-700 transition hover:bg-violet-50 dark:border-violet-400/40 dark:bg-white/5 dark:text-violet-300"
            >
              <RotateCcw className="mr-1 inline h-3.5 w-3.5" />
              Câu ôn ({dueItems.length})
            </button>
          )}
          {plan.suggestedPaper && (
            <button
              type="button"
              onClick={() => setSubView("papers")}
              className="flex-1 rounded-xl border border-violet-300 bg-white py-2 text-xs font-bold text-violet-700 transition hover:bg-violet-50 dark:border-violet-400/40 dark:bg-white/5 dark:text-violet-300"
            >
              <Timer className="mr-1 inline h-3.5 w-3.5" />
              Thi thử 50 phút
              {doneToday.includes("mock") ? " · đã xong" : ""}
            </button>
          )}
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
            Xem đủ
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <WeaknessMap rows={rows} onPracticeTopic={onPracticeTopic} />
      </section>

      {state.diagnostic && (
        <button
          type="button"
          onClick={onStartDiagnostic}
          className="w-full py-1 text-center text-xs font-bold text-violet-600 hover:text-violet-800 dark:text-violet-300"
        >
          Làm lại bài chẩn đoán (15 câu)
        </button>
      )}

      {isAdmin && <ClassHeatmapView />}
    </div>
  );
};
