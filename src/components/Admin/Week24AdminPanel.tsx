"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Eye, EyeOff, RefreshCw, ShieldAlert, Users, X } from "lucide-react";
import type { Question } from "@/types";
import type { ExamSubmission } from "@/types/examManagement";
import { WEEK24_PAPERS, WEEK24_TOPIC_ID } from "@/lib/week24Papers";
import { buildWeek24PaperStats, week24SubmissionsForPaper } from "@/lib/week24Report";

interface LiveSession {
  userId: string;
  paperId: string;
  examId: string;
  startedAt: number;
  deadline?: number;
  tabSwitchCount: number;
  answeredCount?: number;
  totalQuestions?: number;
  fullName: string;
  className: string;
  school?: string;
  visible?: boolean;
  updatedAt: number;
  status?: "dang-thi" | "mat-ket-noi";
}

interface RosterEntry {
  userId: string;
  fullName: string;
  className: string;
  school: string;
  state: "dang-thi" | "mat-ket-noi" | "da-nop" | "chua-vao";
  submittedPapers: { paperId: string; submitTime: number }[];
}

interface LiveHealth {
  ok: boolean;
  redis: string;
  driveSnapshot: string;
  driveSnapshotAt: number;
  note: string;
}

/**
 * Panel quản trị Thi thử Tuần 24–25 (trụ cột 4 trong ExamManagementView).
 * - Giám sát trực tiếp: ai đang thi, đề nào, rời màn hình mấy lần (poll 5s).
 * - Mở/khóa đáp án từng đề (mặc định khóa): admin mở toàn hệ thống hoặc
 *   từng trường; giáo viên chỉ mở riêng cho trường mình (12/12/2026).
 * - Mở lại lượt làm cho từng HS (xóa bài nộp cũ của HS ở đề đó).
 * - Báo cáo lớp từng đề: TB, phân bố, câu sai nhiều nhất, chuyên đề yếu nhất, HS nguy cơ.
 */
export const Week24AdminPanel: React.FC<{
  questions: Question[];
  /** admin: mở toàn hệ thống + từng trường; teacher: chỉ trường mình. */
  revealMode?: "admin" | "teacher" | "none";
  actorSchool?: string;
  /** @deprecated dùng revealMode */
  canReveal?: boolean;
}> = ({ questions, revealMode, actorSchool = "", canReveal }) => {
  const mode = revealMode || (canReveal === false ? "none" : "admin");
  const [revealed, setRevealed] = useState<string[]>([]);
  const [globalRevealed, setGlobalRevealed] = useState<string[]>([]);
  const [schoolRevealed, setSchoolRevealed] = useState<string[]>([]);
  const [bySchool, setBySchool] = useState<{ school: string; paperIds: string[] }[]>([]);
  const [schools, setSchools] = useState<string[]>([]);
  const [submissions, setSubmissions] = useState<ExamSubmission[]>([]);
  const [liveSessions, setLiveSessions] = useState<LiveSession[]>([]);
  const [roster, setRoster] = useState<RosterEntry[]>([]);
  const [liveHealth, setLiveHealth] = useState<LiveHealth | null>(null);
  const [liveError, setLiveError] = useState("");
  const [filterClass, setFilterClass] = useState("all");
  const [filterPaper, setFilterPaper] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState<string>("");
  const [actionError, setActionError] = useState("");
  const [selectedSub, setSelectedSub] = useState<ExamSubmission | null>(null);
  const [now, setNow] = useState(() => Date.now());
  // Mốc thao tác mở/khóa đáp án gần nhất: vòng poll 15s không được ghi đè
  // trạng thái vừa bấm bằng dữ liệu cũ từ instance khác (nguyên nhân nút
  // "bấm không nhạy, bấm nhiều lần mới mở" thầy báo 12/12/2026).
  const lastActionAtRef = useRef(0);
  const busyRef = useRef("");
  const setBusyBoth = (v: string) => { busyRef.current = v; setBusy(v); };

  const loadSettingsAndSubmissions = useCallback(async (force = false) => {
    // Đang thao tác hoặc vừa thao tác xong <20s: bỏ qua poll để trạng thái
    // cũ từ máy chủ (cache từng instance, cầu nối ghi bất đồng bộ) không
    // lật nút mở đáp án về trạng thái trước khi bấm.
    if (!force && (busyRef.current || Date.now() - lastActionAtRef.current < 20_000)) return;
    try {
      const [stRes, subRes] = await Promise.all([
        fetch("/api/exams/week24?view=status", { credentials: "same-origin" }),
        fetch("/api/exams/submissions", { credentials: "same-origin" }),
      ]);
      const st = await stRes.json().catch(() => ({}));
      const sub = await subRes.json().catch(() => ({}));
      if (st?.success) {
        setRevealed(st.revealedPaperIds || []);
        if (st.reveal) {
          setGlobalRevealed(st.reveal.globalRevealedPaperIds || []);
          setSchoolRevealed(st.reveal.schoolRevealedPaperIds || []);
          setBySchool(st.reveal.bySchool || []);
          setSchools(st.reveal.schools || []);
        }
      }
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
      if (data?.success) {
        setLiveSessions(data.sessions || []);
        setRoster(data.roster || []);
        setLiveHealth(data.health || null);
        setLiveError("");
      } else {
        setLiveError(data?.message || "Chưa tải được bảng giám thị.");
      }
    } catch {
      setLiveError("Mất kết nối tới bảng giám thị — đang thử lại mỗi 5 giây.");
    }
  }, []);

  useEffect(() => {
    loadSettingsAndSubmissions(true);
    loadLive();
    const t1 = setInterval(() => loadSettingsAndSubmissions(), 15_000);
    const t2 = setInterval(loadLive, 5_000);
    const t3 = setInterval(() => setNow(Date.now()), 10_000);
    return () => {
      clearInterval(t1);
      clearInterval(t2);
      clearInterval(t3);
    };
  }, [loadSettingsAndSubmissions, loadLive]);

  const toggleId = (list: string[], id: string, open: boolean) =>
    open ? [...new Set([...list, id])] : list.filter((x) => x !== id);

  /**
   * Thao tác mở/khóa đáp án + mở lại lượt làm.
   * Sửa lỗi "bấm không nhạy" (12/12/2026): trước đây bấm xong phải chờ
   * POST + tải lại toàn bộ trạng thái và mọi bài nộp mới thấy nút đổi,
   * nút không có chữ "đang xử lý", vòng poll 15s còn ghi đè trạng thái
   * cũ lên. Nay: đổi giao diện ngay khi bấm (optimistic), hiện
   * "Đang xử lý…", thành công thì áp trạng thái máy chủ trả về (không
   * tải lại bài nộp), thất bại thì hoàn lại + báo lỗi rõ ngay trên panel.
   */
  const callAction = async (
    key: string,
    body: Record<string, string>,
    opts?: { optimistic?: () => void; revert?: () => void; onSuccess?: (data: any) => void }
  ) => {
    if (busyRef.current) return;
    setBusyBoth(key);
    setActionError("");
    lastActionAtRef.current = Date.now();
    opts?.optimistic?.();
    try {
      const res = await fetch("/api/exams/week24", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.success) {
        opts?.revert?.();
        setActionError(data?.message || "Thao tác thất bại. Thầy bấm lại giúp em.");
        return;
      }
      lastActionAtRef.current = Date.now();
      if (Array.isArray(data.globalRevealedPaperIds)) setGlobalRevealed(data.globalRevealedPaperIds);
      if (Array.isArray(data.schoolRevealedPaperIds)) setSchoolRevealed(data.schoolRevealedPaperIds);
      if (Array.isArray(data.bySchool)) setBySchool(data.bySchool);
      if (Array.isArray(data.revealedPaperIds) && mode !== "admin") setRevealed(data.revealedPaperIds);
      opts?.onSuccess?.(data);
    } catch {
      opts?.revert?.();
      setActionError("Thao tác thất bại — kiểm tra mạng rồi bấm lại giúp em.");
    } finally {
      setBusyBoth("");
    }
  };

  const revealOpts = (paperId: string, open: boolean, scope: "global" | "school", school?: string) => {
    const snapshot = { revealed, globalRevealed, schoolRevealed, bySchool };
    return {
      optimistic: () => {
        if (scope === "global") {
          setGlobalRevealed((prev) => toggleId(prev, paperId, open));
          setRevealed((prev) => toggleId(prev, paperId, open));
        } else if (mode === "teacher") {
          setSchoolRevealed((prev) => toggleId(prev, paperId, open));
          setRevealed((prev) => toggleId(prev, paperId, open));
        } else if (school) {
          setBySchool((prev) => {
            const found = prev.find((e) => e.school.toLowerCase() === school.toLowerCase());
            if (!found) return open ? [...prev, { school, paperIds: [paperId] }] : prev;
            return prev.map((e) =>
              e === found ? { ...e, paperIds: toggleId(e.paperIds, paperId, open) } : e
            );
          });
        }
      },
      revert: () => {
        setRevealed(snapshot.revealed);
        setGlobalRevealed(snapshot.globalRevealed);
        setSchoolRevealed(snapshot.schoolRevealed);
        setBySchool(snapshot.bySchool);
      },
    };
  };

  const allSchools = [
    ...new Set([...schools, ...bySchool.map((e) => e.school)]),
  ].sort((a, b) => a.localeCompare(b, "vi"));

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
            loadSettingsAndSubmissions(true);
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
      {actionError && (
        <p className="rounded-lg bg-rose-100 px-3 py-2 text-xs font-bold text-rose-700">{actionError}</p>
      )}

      {/* Bảng giám thị mức 1 (14/12/2026): HS thi Tuần 24–25 hiện tại đây,
          lọc lớp/đề, cảnh báo đỏ rời màn hình/mất nhịp >30s, sức khỏe rõ. */}
      <section className="rounded-neu bg-[#e6ecf5] p-4 shadow-neu-flat space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-indigo-600" />
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-800">
              Bảng giám thị Tuần 24–25
            </h4>
          </div>
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-black ${
              liveError
                ? "bg-rose-600 text-white"
                : liveHealth?.redis === "song"
                  ? "bg-emerald-600 text-white"
                  : "bg-amber-500 text-white"
            }`}
          >
            {liveError
              ? "⚠ Mất kết nối giám sát"
              : liveHealth
                ? liveHealth.redis === "song"
                  ? "● Giám sát trực tiếp đang hoạt động"
                  : "● Giám sát đang hoạt động (không cần Redis)"
                : "Đang kiểm tra giám sát…"}
          </span>
        </div>
        {liveError && <p className="text-xs font-bold text-rose-700">{liveError}</p>}
        {liveHealth && <p className="text-xs text-slate-600">{liveHealth.note}</p>}

        <div className="grid grid-cols-4 gap-2 text-center text-xs">
          <div className="rounded-lg bg-white/60 p-2">
            <p className="font-black text-slate-500">{roster.filter((r) => r.state === "chua-vao").length}</p>
            <p className="text-slate-500">Chưa vào</p>
          </div>
          <div className="rounded-lg bg-white/60 p-2">
            <p className="font-black text-emerald-600">{liveSessions.filter((x) => x.status !== "mat-ket-noi").length}</p>
            <p className="text-slate-500">Đang thi</p>
          </div>
          <div className="rounded-lg bg-white/60 p-2">
            <p className="font-black text-rose-600">{liveSessions.filter((x) => x.status === "mat-ket-noi").length}</p>
            <p className="text-slate-500">Mất kết nối</p>
          </div>
          <div className="rounded-lg bg-white/60 p-2">
            <p className="font-black text-sky-600">{roster.filter((r) => r.state === "da-nop").length}</p>
            <p className="text-slate-500">Đã nộp</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <label className="font-bold text-slate-600">
            Lớp{" "}
            <select
              value={filterClass}
              onChange={(e) => setFilterClass(e.target.value)}
              className="rounded-lg bg-white/80 px-2 py-1 font-bold"
            >
              <option value="all">Tất cả</option>
              {[...new Set(roster.map((r) => r.className).filter(Boolean))].sort().map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className="font-bold text-slate-600">
            Đề{" "}
            <select
              value={filterPaper}
              onChange={(e) => setFilterPaper(e.target.value)}
              className="max-w-[220px] rounded-lg bg-white/80 px-2 py-1 font-bold"
            >
              <option value="all">Tất cả đề</option>
              {WEEK24_PAPERS.map((d) => (
                <option key={d.id} value={d.id}>{d.title}</option>
              ))}
            </select>
          </label>
        </div>

        {(() => {
          const shown = liveSessions.filter(
            (x) =>
              (filterClass === "all" || x.className === filterClass) &&
              (filterPaper === "all" || x.paperId === filterPaper)
          );
          if (shown.length === 0)
            return (
              <p className="text-xs text-slate-500">
                Chưa có học sinh nào đang thi Tuần 24–25 trong phạm vi lọc. Học sinh bắt đầu
                làm đề sẽ hiện tại đây trong khoảng 12 giây.
              </p>
            );
          return (
            <ul className="space-y-1.5">
              {shown.map((x) => {
                const lost = x.status === "mat-ket-noi";
                const away = x.visible === false;
                const alert = lost || away || x.tabSwitchCount > 0;
                const remainMin = x.deadline
                  ? Math.max(0, Math.ceil((x.deadline - now) / 60_000))
                  : null;
                const seenSec = Math.max(0, Math.round((now - x.updatedAt) / 1000));
                return (
                  <li
                    key={x.userId}
                    className={`flex flex-wrap items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs ${
                      alert ? "bg-rose-100 ring-1 ring-rose-400" : "bg-white/60"
                    }`}
                  >
                    <span className="font-bold text-slate-700">
                      {alert ? "🚨 " : ""}
                      {x.fullName}
                      {x.className ? ` (${x.className})` : ""}
                      {x.school ? ` · ${x.school}` : ""}
                    </span>
                    <span className="text-slate-500">{titleOf(x.paperId)}</span>
                    <span className="font-bold text-slate-700">
                      {x.answeredCount ?? "?"}/{x.totalQuestions ?? 28} câu
                    </span>
                    <span className="text-slate-500">
                      {remainMin !== null ? `còn ${remainMin} phút` : `${Math.max(0, Math.floor((now - x.startedAt) / 60_000))} phút`}
                    </span>
                    <span className={`font-bold ${x.tabSwitchCount > 0 ? "text-rose-600" : "text-slate-600"}`}>
                      Rời màn hình: {x.tabSwitchCount} lần{away ? " · đang ở ngoài" : ""}
                    </span>
                    <span className={`font-bold ${lost ? "text-rose-600" : "text-emerald-600"}`}>
                      {lost ? `Mất nhịp ${seenSec}s` : `Thấy ${seenSec}s trước`}
                    </span>
                  </li>
                );
              })}
            </ul>
          );
        })()}

        {roster.length > 0 && (
          <details>
            <summary className="cursor-pointer text-xs font-bold text-blue-700">
              Danh sách thí sinh ({roster.length}): chưa vào / đã nộp
            </summary>
            <ul className="mt-2 space-y-1">
              {roster
                .filter((r) => filterClass === "all" || r.className === filterClass)
                .map((r) => (
                  <li key={r.userId} className="flex flex-wrap justify-between gap-2 rounded-lg bg-white/60 px-3 py-1.5 text-xs">
                    <span className="font-bold text-slate-700">
                      {r.fullName}{r.className ? ` (${r.className})` : ""}
                    </span>
                    <span className={r.state === "da-nop" ? "font-bold text-sky-700" : r.state === "chua-vao" ? "text-slate-500" : "font-bold text-emerald-700"}>
                      {r.state === "da-nop"
                        ? `Đã nộp ${r.submittedPapers.length} đề`
                        : r.state === "chua-vao"
                          ? "Chưa vào thi"
                          : r.state === "mat-ket-noi"
                            ? "Mất kết nối"
                            : "Đang thi"}
                    </span>
                  </li>
                ))}
            </ul>
          </details>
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
                  {stats.participants} HS đã nộp · {def.expectedTotal} câu ({def.expectedMc} MC + {def.expectedTf} Đ/S)
                  {stats.averageScore !== null && (
                    <> · TB lớp {stats.averageScore.toFixed(2)}</>
                  )}
                  {stats.highestScore !== null && <> · Cao nhất {stats.highestScore.toFixed(2)}</>}
                </p>
              </div>
              {mode === "admin" ? (
                <div className="flex flex-col items-end gap-1.5">
                  <button
                    type="button"
                    disabled={busy === `reveal-${def.id}`}
                    onClick={() =>
                      callAction(
                        `reveal-${def.id}`,
                        {
                          action: globalRevealed.includes(def.id) ? "unreveal" : "reveal",
                          paperId: def.id,
                          scope: "global",
                        },
                        revealOpts(def.id, !globalRevealed.includes(def.id), "global")
                      )
                    }
                    className={`inline-flex items-center gap-1.5 rounded-neu-sm px-4 py-2.5 text-sm font-black shadow-neu-flat-xs disabled:opacity-60 ${
                      globalRevealed.includes(def.id)
                        ? "bg-emerald-600 text-white"
                        : "bg-amber-500 text-white"
                    }`}
                  >
                    {globalRevealed.includes(def.id) ? (
                      <EyeOff className="h-3.5 w-3.5" />
                    ) : (
                      <Eye className="h-3.5 w-3.5" />
                    )}
                    {busy === `reveal-${def.id}`
                      ? "Đang xử lý…"
                      : globalRevealed.includes(def.id)
                        ? "Đã mở toàn hệ thống — bấm để khóa"
                        : "Mở đáp án toàn hệ thống"}
                  </button>
                  {allSchools.length > 0 && (
                    <div className="flex flex-wrap justify-end gap-1">
                      {allSchools.map((school) => {
                        const openForSchool = (bySchool.find(
                          (e) => e.school.toLowerCase() === school.toLowerCase()
                        )?.paperIds || []).includes(def.id);
                        return (
                          <button
                            key={school}
                            type="button"
                            disabled={busy === `reveal-${def.id}-${school}`}
                            onClick={() =>
                              callAction(
                                `reveal-${def.id}-${school}`,
                                {
                                  action: openForSchool ? "unreveal" : "reveal",
                                  paperId: def.id,
                                  scope: "school",
                                  school,
                                },
                                revealOpts(def.id, !openForSchool, "school", school)
                              )
                            }
                            className={`rounded-full px-2 py-1 text-[11px] font-bold ${
                              openForSchool
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-white/70 text-slate-500"
                            }`}
                            title={
                              openForSchool
                                ? `Đã mở riêng cho ${school} — bấm để khóa`
                                : `Mở riêng cho ${school}`
                            }
                          >
                            {busy === `reveal-${def.id}-${school}` ? "Đang xử lý… " : openForSchool ? "✓ " : ""}
                            {school}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : mode === "teacher" ? (
                <div className="flex flex-col items-end gap-1">
                  {globalRevealed.includes(def.id) ? (
                    <span className="text-xs font-bold text-emerald-700">
                      Admin đã mở đáp án toàn hệ thống
                    </span>
                  ) : actorSchool ? (
                    <button
                      type="button"
                      disabled={busy === `reveal-${def.id}`}
                      onClick={() =>
                        callAction(
                          `reveal-${def.id}`,
                          {
                            action: schoolRevealed.includes(def.id) ? "unreveal" : "reveal",
                            paperId: def.id,
                            scope: "school",
                          },
                          revealOpts(def.id, !schoolRevealed.includes(def.id), "school")
                        )
                      }
                      className={`inline-flex items-center gap-1.5 rounded-neu-sm px-4 py-2.5 text-sm font-black shadow-neu-flat-xs disabled:opacity-60 ${
                        schoolRevealed.includes(def.id)
                          ? "bg-emerald-600 text-white"
                          : "bg-amber-500 text-white"
                      }`}
                    >
                      {schoolRevealed.includes(def.id) ? (
                        <EyeOff className="h-3.5 w-3.5" />
                      ) : (
                        <Eye className="h-3.5 w-3.5" />
                      )}
                      {busy === `reveal-${def.id}`
                        ? "Đang xử lý…"
                        : schoolRevealed.includes(def.id)
                          ? `Đã mở cho ${actorSchool} — bấm để khóa`
                          : `Mở đáp án cho ${actorSchool}`}
                    </button>
                  ) : (
                    <span className="text-xs font-bold text-rose-600">
                      Chưa được gán trường — chưa mở được đáp án
                    </span>
                  )}
                </div>
              ) : (
                <span className="text-xs font-bold text-slate-500">
                  {isRevealed ? "Đáp án đã mở" : "Đáp án đang khóa"}
                </span>
              )}
            </div>

            <details>
              <summary className="cursor-pointer text-xs font-bold text-blue-700">Chi tiết báo cáo &amp; bài nộp</summary>
              <div className="mt-3 space-y-3">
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
                        onClick={() => setSelectedSub(s)}
                        className="rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white"
                      >
                        Xem chi tiết bài làm
                      </button>
                      <button
                        type="button"
                        disabled={busy === `reopen-${s.id}`}
                        onClick={() => {
                          if (
                            confirm(
                              `Mở lại lượt làm đề "${def.title}" cho ${s.studentName}? Bài nộp cũ sẽ bị xóa.`
                            )
                          ) {
                            callAction(
                              `reopen-${s.id}`,
                              { action: "reopen", paperId: def.id, studentId: s.studentId },
                              {
                                onSuccess: () =>
                                  setSubmissions((prev) => prev.filter((x) => x.id !== s.id)),
                              }
                            );
                          }
                        }}
                        className="rounded-lg bg-blue-600 px-2.5 py-1 text-[11px] font-bold text-white disabled:opacity-50"
                      >
                        {busy === `reopen-${s.id}` ? "Đang xử lý…" : "Mở lại lượt làm"}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
              </div>
            </details>
          </section>
        );
      })}

      {/* Chi tiết bài làm đã nộp (12/12/2026): thầy báo trang quản trị
          không xem được chi tiết — hiện từng câu HS chọn gì, đúng/sai,
          đáp án đúng + lời giải. Dữ liệu details đã có sẵn trong bài nộp;
          giáo viên chỉ nhận bài nộp HS trường mình từ API nên không lộ
          trường khác. */}
      {selectedSub && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-2xl bg-white p-4 shadow-xl dark:bg-slate-900 sm:rounded-2xl">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="text-sm font-black text-slate-800 dark:text-slate-100">
                  {selectedSub.studentName}
                  {selectedSub.className ? ` (${selectedSub.className})` : ""} —{" "}
                  {selectedSub.totalScore.toFixed(2)}đ
                </h4>
                <p className="text-xs text-slate-500">
                  {titleOf(selectedSub.paperId || "")} · Nộp{" "}
                  {new Date(selectedSub.submitTime).toLocaleString("vi-VN")} · Làm{" "}
                  {Math.round((selectedSub.timeSpentSeconds || 0) / 60)} phút · Rời màn hình{" "}
                  {selectedSub.tabSwitchCount} lần
                  {selectedSub.isAutoSubmitted ? " · tự nộp" : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSub(null)}
                className="rounded-lg bg-slate-100 p-1.5 text-slate-600 dark:bg-white/10 dark:text-slate-200"
                aria-label="Đóng chi tiết bài làm"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ol className="mt-3 space-y-3">
              {(selectedSub.details || []).map((d, idx) => {
                const q = questions.find((x) => x.id === d.questionId);
                const optContent = (label: unknown) => {
                  if (typeof label !== "string" || !q?.options) return "";
                  const original = d.shuffleMap?.mc?.[label] || label;
                  return q.options.find((o) => o.id === original)?.content || "";
                };
                return (
                  <li key={`${d.questionId}-${idx}`} className="rounded-xl bg-slate-50 p-3 text-xs dark:bg-white/5">
                    <p className="font-bold text-slate-700 dark:text-slate-200">
                      Câu {idx + 1}. {q?.content || d.questionId}{" "}
                      <span className={d.isCorrect ? "text-emerald-600" : "text-rose-600"}>
                        {d.isCorrect ? "Đúng" : "Sai"} ({d.earnedScore}/{d.maxScore}đ)
                      </span>
                    </p>
                    {d.type === "multiple_choice" && (
                      <p className="mt-1 text-slate-600 dark:text-slate-300">
                        HS chọn:{" "}
                        <strong>
                          {typeof d.studentAnswer === "string"
                            ? `${d.studentAnswer}. ${optContent(d.studentAnswer)}`
                            : "(chưa chọn)"}
                        </strong>
                        {" · "}Đáp án đúng:{" "}
                        <strong className="text-emerald-700">
                          {typeof d.correctAnswer === "string"
                            ? `${d.correctAnswer}. ${optContent(d.correctAnswer)}`
                            : "—"}
                        </strong>
                      </p>
                    )}
                    {d.type === "true_false" && q?.tfItems && (
                      <ul className="mt-1 space-y-0.5 text-slate-600 dark:text-slate-300">
                        {Object.keys((d.correctAnswer as Record<string, boolean>) || {}).sort().map((label) => {
                          const originalId = d.shuffleMap?.tf?.[label] || label;
                          const item = q.tfItems?.find((i) => i.id === originalId);
                          const picked = (d.studentAnswer as Record<string, boolean> | null)?.[label];
                          const key = (d.correctAnswer as Record<string, boolean>)[label];
                          return (
                            <li key={label}>
                              {label}) {item?.content || originalId} — HS:{" "}
                              <strong>{picked === undefined ? "(chưa chọn)" : picked ? "Đúng" : "Sai"}</strong>
                              {" · "}Đáp án: <strong className="text-emerald-700">{key ? "Đúng" : "Sai"}</strong>
                              {picked === key ? " ✓" : " ✗"}
                            </li>
                          );
                        })}
                      </ul>
                    )}
                    {d.type === "short_answer" && (
                      <p className="mt-1 text-slate-600 dark:text-slate-300">
                        HS nhập: <strong>{String(d.studentAnswer ?? "(chưa nhập)")}</strong>
                        {" · "}Đáp án đúng:{" "}
                        <strong className="text-emerald-700">{String(d.correctAnswer ?? "—")}</strong>
                      </p>
                    )}
                    {q?.explanation && (
                      <p className="mt-1 whitespace-pre-line text-slate-500">Lời giải: {q.explanation}</p>
                    )}
                  </li>
                );
              })}
            </ol>
            {(selectedSub.details || []).length === 0 && (
              <p className="mt-3 text-xs text-slate-500">Bài nộp này không có chi tiết từng câu.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
