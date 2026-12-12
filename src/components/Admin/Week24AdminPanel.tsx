"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Eye, EyeOff, RefreshCw, ShieldAlert, Users } from "lucide-react";
import type { Question } from "@/types";
import type { ExamSubmission } from "@/types/examManagement";
import { WEEK24_PAPERS, WEEK24_TOPIC_ID } from "@/lib/week24Papers";
import { buildWeek24PaperStats, week24SubmissionsForPaper } from "@/lib/week24Report";

interface LiveSession {
  userId: string;
  paperId: string;
  examId: string;
  startedAt: number;
  tabSwitchCount: number;
  fullName: string;
  className: string;
  updatedAt: number;
}

/**
 * Panel quản trị Thi thử Tuần 24–25 (trụ cột 4 trong ExamManagementView).
 * - Giám sát trực tiếp: ai đang thi, đề nào, rời màn hình mấy lần (poll 5s).
 * - Mở/khóa đáp án từng đề (mặc định khóa).
 * - Mở lại lượt làm cho từng HS (xóa bài nộp cũ của HS ở đề đó).
 * - Báo cáo lớp từng đề: TB, phân bố, câu sai nhiều nhất, chuyên đề yếu nhất, HS nguy cơ.
 */
export const Week24AdminPanel: React.FC<{ questions: Question[]; canReveal?: boolean }> = ({
  questions,
  canReveal = true,
}) => {
  const [revealed, setRevealed] = useState<string[]>([]);
  const [submissions, setSubmissions] = useState<ExamSubmission[]>([]);
  const [liveSessions, setLiveSessions] = useState<LiveSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState<string>("");
  const [now, setNow] = useState(() => Date.now());

  const loadSettingsAndSubmissions = useCallback(async () => {
    try {
      const [stRes, subRes] = await Promise.all([
        fetch("/api/exams/week24?view=status", { credentials: "same-origin" }),
        fetch("/api/exams/submissions", { credentials: "same-origin" }),
      ]);
      const st = await stRes.json().catch(() => ({}));
      const sub = await subRes.json().catch(() => ({}));
      if (st?.success) setRevealed(st.revealedPaperIds || []);
      if (sub?.success) setSubmissions(sub.submissions || []);
      setError("");
    } catch {
      setError("Chưa tải được dữ liệu thi thử Tuần 24–25.");
    } finally {
      setLoading(false);
    }
  }, []);

  const loadLive = useCallback(async () => {
    try {
      const res = await fetch("/api/exams/live", { credentials: "same-origin" });
      const data = await res.json().catch(() => ({}));
      if (data?.success) setLiveSessions(data.sessions || []);
    } catch {
      // Bỏ qua: màn giám sát là best-effort (Redis có thể chưa cấu hình).
    }
  }, []);

  useEffect(() => {
    loadSettingsAndSubmissions();
    loadLive();
    const t1 = setInterval(loadSettingsAndSubmissions, 15_000);
    const t2 = setInterval(loadLive, 5_000);
    const t3 = setInterval(() => setNow(Date.now()), 10_000);
    return () => {
      clearInterval(t1);
      clearInterval(t2);
      clearInterval(t3);
    };
  }, [loadSettingsAndSubmissions, loadLive]);

  const callAction = async (key: string, body: Record<string, string>) => {
    setBusy(key);
    try {
      const res = await fetch("/api/exams/week24", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => ({}));
      if (!data?.success) {
        alert(data?.message || "Thao tác thất bại.");
        return;
      }
      await loadSettingsAndSubmissions();
    } catch {
      alert("Thao tác thất bại — kiểm tra mạng rồi thử lại.");
    } finally {
      setBusy("");
    }
  };

  const titleOf = (paperId: string) =>
    WEEK24_PAPERS.find((p) => p.id === paperId)?.title || paperId;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-black uppercase tracking-wider text-slate-800 dark:text-slate-100">
          Thi thử Tuần 24–25 · {WEEK24_PAPERS.length} đề
        </h3>
        <button
          type="button"
          onClick={() => {
            loadSettingsAndSubmissions();
            loadLive();
          }}
          className="inline-flex items-center gap-1 rounded-neu-sm bg-[#e6ecf5] px-3 py-1.5 text-xs font-bold text-slate-700 shadow-neu-flat-xs"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Làm mới
        </button>
      </div>
      <p className="text-xs text-slate-500">
        Topic: {WEEK24_TOPIC_ID} · Mỗi đề HS chỉ làm 1 lần · 50 phút · rời màn hình quá 3 lần tự
        nộp · đáp án mặc định khóa.
      </p>
      {loading && <p className="text-xs text-slate-500">Đang tải dữ liệu…</p>}
      {error && <p className="text-xs font-bold text-rose-600">{error}</p>}

      {/* Giám sát trực tiếp */}
      <section className="rounded-neu bg-[#e6ecf5] p-4 shadow-neu-flat space-y-2">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-indigo-600" />
          <h4 className="text-xs font-black uppercase tracking-wider text-slate-800">
            Đang thi trực tiếp ({liveSessions.length})
          </h4>
        </div>
        {liveSessions.length === 0 ? (
          <p className="text-xs text-slate-500">
            Chưa có bạn nào đang thi (hoặc chưa có dữ liệu trực tiếp — Redis chưa cấu hình trên
            Vercel thì màn này trống).
          </p>
        ) : (
          <ul className="space-y-1.5">
            {liveSessions.map((s) => (
              <li
                key={s.userId}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white/60 px-3 py-2 text-xs"
              >
                <span className="font-bold text-slate-700">
                  {s.fullName}
                  {s.className ? ` (${s.className})` : ""}
                </span>
                <span className="text-slate-500">{titleOf(s.paperId)}</span>
                <span className="text-slate-500">
                  {Math.max(0, Math.floor((now - s.startedAt) / 60_000))} phút
                </span>
                <span
                  className={`font-bold ${s.tabSwitchCount >= 3 ? "text-rose-600" : "text-slate-600"}`}
                >
                  Rời màn hình: {s.tabSwitchCount} lần
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Từng đề: mở đáp án + báo cáo + mở lại lượt làm */}
      {WEEK24_PAPERS.map((def) => {
        const stats = buildWeek24PaperStats(submissions, questions, def);
        const isRevealed = revealed.includes(def.id);
        const subs = week24SubmissionsForPaper(submissions, def.id);
        return (
          <section key={def.id} className="rounded-neu bg-[#e6ecf5] p-4 shadow-neu-flat space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h4 className="text-sm font-black text-slate-800 dark:text-slate-100">
                  {def.title}
                </h4>
                <p className="text-xs text-slate-500">
                  {def.expectedTotal} câu ({def.expectedMc} MC + {def.expectedTf} Đ/S) · {stats.participants} bạn
                  đã thi
                  {stats.averageScore !== null && (
                    <> · TB lớp {stats.averageScore.toFixed(2)}</>
                  )}
                  {stats.highestScore !== null && <> · Cao nhất {stats.highestScore.toFixed(2)}</>}
                </p>
              </div>
              {canReveal ? (
              <button
                type="button"
                disabled={busy === `reveal-${def.id}`}
                onClick={() =>
                  callAction(`reveal-${def.id}`, {
                    action: isRevealed ? "unreveal" : "reveal",
                    paperId: def.id,
                  })
                }
                className={`inline-flex items-center gap-1.5 rounded-neu-sm px-3 py-2 text-xs font-bold shadow-neu-flat-xs ${
                  isRevealed
                    ? "bg-emerald-600 text-white"
                    : "bg-amber-500 text-white"
                }`}
              >
                {isRevealed ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {isRevealed ? "Đã mở đáp án — bấm để khóa lại" : "Mở đáp án cho cả lớp"}
              </button>
              ) : (
                <span className="text-xs font-bold text-slate-500">
                  {isRevealed ? "Đáp án đã mở" : "Đáp án đang khóa"}
                </span>
              )}
            </div>

            {/* Phân bố điểm */}
            <div className="grid grid-cols-4 gap-2 text-center text-xs">
              <div className="rounded-lg bg-white/60 p-2">
                <p className="font-black text-rose-600">{stats.distribution.under5}</p>
                <p className="text-slate-500">dưới 5</p>
              </div>
              <div className="rounded-lg bg-white/60 p-2">
                <p className="font-black text-amber-600">{stats.distribution.from5to65}</p>
                <p className="text-slate-500">5 – 6,5</p>
              </div>
              <div className="rounded-lg bg-white/60 p-2">
                <p className="font-black text-sky-600">{stats.distribution.from65to8}</p>
                <p className="text-slate-500">6,5 – 8</p>
              </div>
              <div className="rounded-lg bg-white/60 p-2">
                <p className="font-black text-emerald-600">{stats.distribution.from8}</p>
                <p className="text-slate-500">từ 8</p>
              </div>
            </div>

            {stats.weakestTopic && (
              <p className="text-xs text-slate-600">
                Chuyên đề yếu nhất: <strong>{stats.weakestTopic.topicName}</strong> (đúng{" "}
                {stats.weakestTopic.accuracy.toFixed(0)}%).
              </p>
            )}
            {stats.mostMissed.length > 0 && (
              <div>
                <p className="text-xs font-bold text-slate-700">Câu cả lớp sai nhiều nhất:</p>
                <ol className="mt-1 list-decimal space-y-1 pl-5 text-xs text-slate-600">
                  {stats.mostMissed.slice(0, 5).map((q) => (
                    <li key={q.questionId}>
                      {q.content} — sai {q.wrongRate.toFixed(0)}% ({q.totalAttempts} lượt)
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {stats.atRisk.length > 0 && (
              <div className="flex items-start gap-1.5 text-xs text-rose-700">
                <ShieldAlert className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
                <p>
                  HS có nguy cơ:{" "}
                  {stats.atRisk.map((s) => `${s.studentName} (${s.score.toFixed(2)}đ)`).join(", ")}
                </p>
              </div>
            )}

            {/* Bài nộp + mở lại lượt làm */}
            {subs.length > 0 && (
              <div>
                <p className="text-xs font-bold text-slate-700">Bài nộp ({subs.length}):</p>
                <ul className="mt-1 space-y-1">
                  {subs.map((s) => (
                    <li
                      key={s.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white/60 px-3 py-1.5 text-xs"
                    >
                      <span className="font-bold text-slate-700">
                        {s.studentName}
                        {s.className ? ` (${s.className})` : ""} — {s.totalScore.toFixed(2)}đ
                      </span>
                      <span className="text-slate-500">
                        Rời màn hình: {s.tabSwitchCount} lần
                        {s.isAutoSubmitted ? " · tự nộp" : ""}
                      </span>
                      <button
                        type="button"
                        disabled={busy === `reopen-${s.id}`}
                        onClick={() => {
                          if (
                            confirm(
                              `Mở lại lượt làm đề "${def.title}" cho ${s.studentName}? Bài nộp cũ sẽ bị xóa.`
                            )
                          ) {
                            callAction(`reopen-${s.id}`, {
                              action: "reopen",
                              paperId: def.id,
                              studentId: s.studentId,
                            });
                          }
                        }}
                        className="rounded-lg bg-blue-600 px-2.5 py-1 text-[11px] font-bold text-white disabled:opacity-50"
                      >
                        Mở lại lượt làm
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
};
