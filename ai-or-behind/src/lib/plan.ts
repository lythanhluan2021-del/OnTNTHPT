// Lộ trình thông minh theo từng học sinh (huấn luyện viên cá nhân).
// Chỉ tính toán từ dữ liệu đã có trong DB (lượt làm bài + câu sai), không
// bịa thêm câu hỏi hay điểm số. Quy tắc đơn giản, giải thích được cho thầy
// và học sinh:
//
//  - Chẩn đoán: lượt đầu tiên ở chế độ "chan-doan" (15 câu). Chưa có lượt
//    này thì lộ trình chưa biết em yếu OD nào.
//  - OD yếu nhất: mã OD có tỉ lệ đúng thấp nhất (ít nhất 1 lần sai). Một OD
//    được coi là "đã vững" (xanh) khi làm đúng ít nhất 2 lần và không còn
//    sai lần nào sau đó.
//  - Ôn câu sai theo lịch 1–3–7 ngày: câu nào sai mà chưa trả lời đúng lại
//    thì đến hạn ôn sau 1 ngày; quá 3 ngày mà chưa ôn thì ghi "quá hạn".
//  - Đề ngắn: 5 câu thuộc OD yếu nhất (hết thì lấy thêm câu cùng Lĩnh vực).
//  - Đề thi thử tuần: đủ 30 câu, nên làm 1 lần/tuần sau khi đã chẩn đoán.
//  - Chuỗi ngày học (streak): số ngày liên tiếp có lượt làm bài, tính đến
//    hôm qua (hôm nay chưa làm thì chuỗi vẫn giữ).

import type { Attempt, Db } from "./store";
import type { Question } from "./data";

export interface OdStat {
  odCode: string;
  domain: number;
  correct: number;
  wrong: number;
  mastery: number; // 0..100, null khi chưa làm câu nào thuộc OD này
  attempted: number;
  mastered: boolean;
}

export interface DueWrong {
  q: number;
  odCode: string;
  stem: string;
  lastWrongAt: string;
  daysSinceWrong: number;
  dueLabel: string;
  dueNow: boolean;
}

export interface PlanTask {
  id: string;
  title: string;
  detail: string;
  cta: string;
  tab: "tracnghiem" | "baihoc" | "workshop" | "socausai";
  mode?: string;
  lessonDomain?: number;
  done: boolean;
  doneLabel: string;
}

export interface Badge { id: string; label: string; earned: boolean; detail: string; }

export interface SmartPlan {
  studentId: number;
  hasDiagnostic: boolean;
  diagnosticPct: number | null;
  totalAttempts: number;
  totalAnswered: number;
  totalCorrect: number;
  avgPct: number | null;
  streak: number;
  weakestOd: OdStat | null;
  weakestDomain: number | null;
  odStats: OdStat[];
  domainMastery: { domain: number; correct: number; wrong: number; mastery: number | null }[];
  dueWrong: DueWrong[];
  stillWrongCount: number;
  today: PlanTask[];
  mockEligible: boolean;
  mockDone: boolean;
  mockLastPct: number | null;
  badges: Badge[];
}

const DAY = 86_400_000;

function odDomain(odCode: string): number {
  const m = /OD\s*(\d)/i.exec(odCode || "");
  return m ? parseInt(m[1], 10) : 0;
}

function dayKey(iso: string): string {
  return new Date(iso).toISOString().slice(0, 10);
}

export function computePlan(db: Db, studentId: number): SmartPlan {
  const attempts = db.attempts
    .filter((a) => a.studentId === studentId)
    .slice()
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  const byId = new Map(db.questions.map((q) => [q.id, q]));
  const diag = attempts.find((a) => a.mode === "chan-doan");

  // Thống kê theo OD.
  const odMap = new Map<string, { correct: number; wrong: number; lastWrongAt: string | null; lastCorrectAt: string | null }>();
  const qState = new Map<number, { lastWrongAt: string | null; lastCorrectAt: string | null; wrongCount: number }>();
  let totalAnswered = 0;
  let totalCorrect = 0;
  for (const a of attempts) {
    for (const ans of a.answers) {
      totalAnswered += 1;
      if (ans.correct) totalCorrect += 1;
      const st = odMap.get(ans.odCode) || { correct: 0, wrong: 0, lastWrongAt: null, lastCorrectAt: null };
      if (ans.correct) { st.correct += 1; st.lastCorrectAt = a.createdAt; }
      else { st.wrong += 1; st.lastWrongAt = a.createdAt; }
      odMap.set(ans.odCode, st);
      const qs = qState.get(ans.q) || { lastWrongAt: null, lastCorrectAt: null, wrongCount: 0 };
      if (ans.correct) qs.lastCorrectAt = a.createdAt;
      else { qs.lastWrongAt = a.createdAt; qs.wrongCount += 1; }
      qState.set(ans.q, qs);
    }
  }

  const odStats: OdStat[] = [...odMap.entries()].map(([odCode, s]) => {
    const attempted = s.correct + s.wrong;
    const mastered =
      s.correct >= 2 && s.wrong === 0 ? true
      : s.correct >= 2 && s.lastCorrectAt !== null && s.lastWrongAt !== null && new Date(s.lastCorrectAt).getTime() > new Date(s.lastWrongAt).getTime() && s.correct / attempted >= 0.8;
    return {
      odCode,
      domain: odDomain(odCode),
      correct: s.correct,
      wrong: s.wrong,
      mastery: attempted ? Math.round((s.correct / attempted) * 100) : 0,
      attempted,
      mastered,
    };
  }).sort((a, b) => a.mastery - b.mastery || b.wrong - a.wrong);

  const weakestOd = odStats.find((o) => !o.mastered) || null;
  const weakestDomain = weakestOd ? weakestOd.domain : null;

  const domainMastery = [1, 2, 3].map((d) => {
    const rows = odStats.filter((o) => o.domain === d);
    const correct = rows.reduce((n, o) => n + o.correct, 0);
    const wrong = rows.reduce((n, o) => n + o.wrong, 0);
    const total = correct + wrong;
    return { domain: d, correct, wrong, mastery: total ? Math.round((correct / total) * 100) : null };
  });

  // Câu sai còn tồn đọng + lịch ôn 1–3–7 ngày.
  const now = Date.now();
  const dueWrong: DueWrong[] = [];
  for (const [qid, qs] of qState.entries()) {
    if (!qs.lastWrongAt) continue;
    if (qs.lastCorrectAt && new Date(qs.lastCorrectAt).getTime() > new Date(qs.lastWrongAt).getTime()) continue; // đã sửa đúng lại
    const q = byId.get(qid);
    if (!q) continue;
    const days = Math.floor((now - new Date(qs.lastWrongAt).getTime()) / DAY);
    const dueNow = days >= 1;
    const dueLabel = days < 1 ? "Mới sai hôm nay — ôn lại vào ngày mai"
      : days <= 3 ? `Đến hạn ôn hôm nay (sai cách đây ${days} ngày)`
      : `Quá hạn ${days} ngày — ôn ngay hôm nay`;
    dueWrong.push({ q: qid, odCode: q.odCode, stem: q.stem, lastWrongAt: qs.lastWrongAt, daysSinceWrong: days, dueLabel, dueNow });
  }
  dueWrong.sort((a, b) => new Date(a.lastWrongAt).getTime() - new Date(b.lastWrongAt).getTime());
  const dueNowCount = dueWrong.filter((w) => w.dueNow).length;

  // Chuỗi ngày học liên tiếp.
  const days = [...new Set(attempts.map((a) => dayKey(a.createdAt)))].sort();
  let streak = 0;
  if (days.length) {
    const today = new Date().toISOString().slice(0, 10);
    const yesterday = new Date(Date.now() - DAY).toISOString().slice(0, 10);
    let cursor = days.includes(today) ? today : days.includes(yesterday) ? yesterday : "";
    while (cursor && days.includes(cursor)) {
      streak += 1;
      cursor = new Date(new Date(cursor).getTime() - DAY).toISOString().slice(0, 10);
    }
  }

  const avgPct = totalAnswered ? Math.round((totalCorrect / totalAnswered) * 100) : null;
  const diagnosticPct = diag ? Math.round((diag.score / Math.max(diag.total, 1)) * 100) : null;
  const mock = attempts.filter((a) => a.mode === "all" || a.mode === "mock" || a.mode === "thi-thu-tuan");
  const mockLast = mock[mock.length - 1];
  const mockDone = !!mockLast && now - new Date(mockLast.createdAt).getTime() < 7 * DAY;
  const mockLastPct = mockLast ? Math.round((mockLast.score / Math.max(mockLast.total, 1)) * 100) : null;
  const todayKey = new Date().toISOString().slice(0, 10);
  const attemptedToday = attempts.some((a) => dayKey(a.createdAt) === todayKey);

  const badges: Badge[] = [
    { id: "chan-doan", label: "Đã chẩn đoán", earned: !!diag, detail: diag ? `Chẩn đoán ${diagnosticPct}%` : "Làm lượt chẩn đoán 15 câu để mở lộ trình riêng" },
    { id: "dung-10", label: "Đúng 10 câu", earned: totalCorrect >= 10, detail: `${totalCorrect} câu đúng tích lũy` },
    { id: "sach-cau-sai", label: "Sạch câu sai", earned: attempts.length > 0 && dueWrong.length === 0, detail: dueWrong.length === 0 ? "Không còn câu nào đang sai" : `Còn ${dueWrong.length} câu đang sai` },
    { id: "streak-3", label: "Học 3 ngày liên tiếp", earned: streak >= 3, detail: `Chuỗi hiện tại: ${streak} ngày` },
    { id: "workshop", label: "Đã nộp workshop", earned: db.workshops.some((w) => w.studentId === studentId), detail: "Nộp 1 bài workshop cải tiến prompt" },
    { id: "mock-70", label: "Thi thử từ 70%", earned: mock.some((a) => a.score / Math.max(a.total, 1) >= 0.7), detail: "Làm đề thi thử 30 câu đạt từ 70%" },
  ];

  // 3 việc của hôm nay.
  const today: PlanTask[] = [];
  if (!diag) {
    today.push({
      id: "chan-doan", title: "Làm lượt chẩn đoán 15 câu",
      detail: "Làm 1 lượt để app biết em yếu OD nào, rồi mới soạn lộ trình riêng cho em.",
      cta: "Làm chẩn đoán ngay", tab: "tracnghiem", mode: "chan-doan", done: false, doneLabel: "",
    });
  } else if (weakestOd) {
    today.push({
      id: "hoc-yeu", title: `Học phần yếu nhất: ${weakestOd.odCode} — Lĩnh vực ${weakestOd.domain}`,
      detail: `Em đúng ${weakestOd.mastery}% ở ${weakestOd.odCode} (${weakestOd.correct} đúng / ${weakestOd.wrong} sai). Đọc lại bài này rồi làm đề ngắn bên dưới.`,
      cta: "Mở bài học", tab: "baihoc", lessonDomain: weakestOd.domain, done: false, doneLabel: "",
    });
  } else {
    today.push({
      id: "hoc-yeu", title: "Ôn đều cả 3 Lĩnh vực",
      detail: "Em đã vững các OD đã làm. Hôm nay ôn đều mỗi Lĩnh vực một ít để không quên.",
      cta: "Mở bài học", tab: "baihoc", lessonDomain: 1, done: true, doneLabel: "Đã vững",
    });
  }

  if (dueWrong.length > 0) {
    today.push({
      id: "on-cau-sai", title: `Ôn lại ${dueWrong.length} câu sai (${dueNowCount} câu đến hạn hôm nay)`,
      detail: dueWrong.slice(0, 2).map((w) => w.dueLabel).join(" • "),
      cta: "Ôn câu sai ngay", tab: "tracnghiem", mode: "sai", done: false, doneLabel: "",
    });
  } else if (attempts.length > 0) {
    today.push({
      id: "on-cau-sai", title: "Không còn câu sai nào",
      detail: "Em đã sửa đúng hết các câu từng sai. Giữ phong độ bằng đề ngắn bên dưới.",
      cta: "Xem Sổ câu sai", tab: "socausai", done: true, doneLabel: "Đã xong",
    });
  } else {
    today.push({
      id: "on-cau-sai", title: "Ôn câu sai (sẽ có sau lượt chẩn đoán)",
      detail: "Sau khi làm chẩn đoán, câu nào sai sẽ tự hẹn ôn lại sau 1–3–7 ngày.",
      cta: "Làm chẩn đoán trước", tab: "tracnghiem", mode: "chan-doan", done: false, doneLabel: "",
    });
  }

  today.push({
    id: "de-ngan", title: weakestOd ? `Đề ngắn 5 câu — phần yếu ${weakestOd.odCode}` : "Đề ngắn 5 câu — Lĩnh vực 1",
    detail: weakestOd
      ? "5 câu thuộc đúng OD em yếu nhất. Làm đúng liên tục thì OD này sẽ chuyển xanh."
      : "5 câu Lĩnh vực 1 để khởi động.",
    cta: "Làm đề ngắn", tab: "tracnghiem", mode: "on-tap-yeu", done: attemptedToday, doneLabel: attemptedToday ? "Đã làm hôm nay" : "",
  });

  return {
    studentId,
    hasDiagnostic: !!diag,
    diagnosticPct,
    totalAttempts: attempts.length,
    totalAnswered,
    totalCorrect,
    avgPct,
    streak,
    weakestOd,
    weakestDomain,
    odStats,
    domainMastery,
    dueWrong,
    stillWrongCount: dueWrong.length,
    today,
    mockEligible: !!diag,
    mockDone,
    mockLastPct,
    badges,
  };
}

export type { Attempt, Question };
