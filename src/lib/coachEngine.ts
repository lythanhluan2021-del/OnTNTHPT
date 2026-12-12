// =================== "HÔM NAY" — LOGIC HUẤN LUYỆN VIÊN (THUẦN, KHÔNG REACT) =====
// Quy tắc đã duyệt trong bản xem trước (artifact ban-xem-truoc-giao-dien-moi):
// - Ngưỡng nắm vững: ≥80% Vững (xanh), 50–79% Chưa chắc (vàng), <50% Đang yếu
//   (đỏ). Điểm kiến thức = chuyên đề (topicId).
// - Lịch ôn 1–3–7 ngày: làm sai → ôn lại sau 1 ngày; ôn đúng → hẹn 3 ngày,
//   rồi 7 ngày; đúng đủ 3 lần liên tiếp → "tốt nghiệp", rời khỏi hàng đợi.
// - "Tốt nghiệp" topic: tỉ lệ đúng ≥80% với ≥5 câu đã làm và 3 câu gần nhất
//   đều đúng — máy ngừng đưa câu ở phần đó (rớt xuống <70% thì đưa lại).
// - Chẩn đoán: ~15 câu lấy đều các chuyên đề của môn đang chọn.
// Mọi hàm ở đây đều thuần (dễ test), dữ liệu thật từ ngân hàng + attempts.

import {
  Question,
  StudentAttempt,
  StudentProgressSummary,
} from "@/types";
import {
  ClassHeatmap,
  CoachDiagnosticResult,
  CoachPaper,
  CoachPlanItem,
  CoachReviewItem,
  CoachState,
  CoachTaskId,
  MasteryStatus,
  WeaknessRow,
} from "@/types/coach";
import { shuffleArray, shuffleQuestionOptions, rebuildShuffledQuestion } from "./questionShuffler";
import { ExamResult, MockExam, MockExamQuestion } from "@/types";
import {
  WEEK24_PAPERS,
  week24MissingCount,
  type Week24PaperDef,
} from "./week24Papers";

// ---------- Ngưỡng + màu (khớp bản xem trước đã duyệt) ----------
export const MASTERY_GREEN = "#16a34a";
export const MASTERY_GREEN_BG = "#dcfce7";
export const MASTERY_YELLOW = "#ca8a04";
export const MASTERY_YELLOW_BG = "#fef9c3";
export const MASTERY_RED = "#dc2626";
export const MASTERY_RED_BG = "#fee2e2";

export function masteryStatusFor(accuracy: number | null): MasteryStatus {
  if (accuracy === null) return "chua-co-du-lieu";
  if (accuracy >= 80) return "vung";
  if (accuracy >= 50) return "chua-chac";
  return "yeu";
}

export function masteryLabel(status: MasteryStatus): string {
  switch (status) {
    case "vung":
      return "Vững";
    case "chua-chac":
      return "Chưa chắc";
    case "yeu":
      return "Đang yếu";
    default:
      return "Chưa có dữ liệu";
  }
}

/** Class Tailwind cho ô/chip theo trạng thái (dùng chung HS + GV). */
export function masteryCellClass(status: MasteryStatus): string {
  switch (status) {
    case "vung":
      return "bg-[#dcfce7] text-[#16a34a]";
    case "chua-chac":
      return "bg-[#fef9c3] text-[#ca8a04]";
    case "yeu":
      return "bg-[#fee2e2] text-[#dc2626]";
    default:
      return "bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500";
  }
}

// ---------- Ngày + random có seed (kế hoạch ổn định trong ngày) ----------
export function todayDateString(now = new Date()): string {
  // Asia/Ho_Chi_Minh: lấy ngày theo giờ Việt Nam, không theo giờ máy chủ.
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Ho_Chi_Minh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  return parts; // "yyyy-mm-dd"
}

function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededShuffle<T>(arr: T[], seed: string): T[] {
  const rnd = mulberry32(hashString(seed));
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// ---------- Bản đồ yếu điểm ----------
export function buildWeaknessMap(
  questions: Question[],
  attempts: StudentAttempt[],
  diagnostic: CoachDiagnosticResult | null | undefined,
  masteredTopicIds: string[],
  subjectId: string
): WeaknessRow[] {
  const topics = new Map<string, { topicName: string; chapterName: string }>();
  questions
    .filter((q) => q.subjectId === subjectId)
    .forEach((q) => {
      if (!topics.has(q.topicId)) {
        topics.set(q.topicId, { topicName: q.topicName, chapterName: q.chapterName });
      }
    });

  const byTopic = new Map<string, StudentAttempt[]>();
  attempts
    .filter((a) => a.subjectId === subjectId)
    .forEach((a) => {
      const list = byTopic.get(a.topicId) || [];
      list.push(a);
      byTopic.set(a.topicId, list);
    });

  const rows: WeaknessRow[] = [];
  topics.forEach((meta, topicId) => {
    const list = [...(byTopic.get(topicId) || [])].sort((a, b) => a.timestamp - b.timestamp);
    let answered = list.length;
    let correct = list.filter((a) => a.isCorrect).length;
    // Chẩn đoán đầu khóa cũng tính vào bản đồ (cùng trọng số với lịch sử).
    const diag = diagnostic?.perTopic?.[topicId];
    if (diag) {
      answered += diag.answered;
      correct += diag.correct;
    }
    const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : null;
    const status = masteryStatusFor(accuracy);
    // Diễn biến: 5 câu gần nhất so với 5 câu trước đó (cần ≥3 câu mỗi phía).
    let trend: number | null = null;
    if (list.length >= 6) {
      const recent = list.slice(-5);
      const prev = list.slice(-10, -5);
      if (prev.length >= 3) {
        const recentAcc = (recent.filter((a) => a.isCorrect).length / recent.length) * 100;
        const prevAcc = (prev.filter((a) => a.isCorrect).length / prev.length) * 100;
        trend = Math.round(recentAcc - prevAcc);
      }
    }
    rows.push({
      topicId,
      topicName: meta.topicName,
      chapterName: meta.chapterName,
      answered,
      correct,
      accuracy,
      status,
      isMastered: masteredTopicIds.includes(topicId),
      trend,
    });
  });

  // Yếu nhất lên đầu; chưa có dữ liệu xuống cuối; đã tốt nghiệp xuống cuối cùng.
  const statusRank: Record<MasteryStatus, number> = {
    yeu: 0,
    "chua-chac": 1,
    vung: 2,
    "chua-co-du-lieu": 3,
  };
  rows.sort((a, b) => {
    if (a.isMastered !== b.isMastered) return a.isMastered ? 1 : -1;
    const r = statusRank[a.status] - statusRank[b.status];
    if (r !== 0) return r;
    return (a.accuracy ?? 101) - (b.accuracy ?? 101);
  });
  return rows;
}

/** Điểm ước lượng thang 10 từ toàn bộ lịch sử (tỉ lệ đúng chung × 10). */
export function estimateScore(rows: WeaknessRow[]): number | null {
  const answered = rows.reduce((s, r) => s + r.answered, 0);
  const correct = rows.reduce((s, r) => s + r.correct, 0);
  if (answered === 0) return null;
  return Math.round((correct / answered) * 100) / 10;
}

// ---------- Chẩn đoán ----------
export function selectDiagnosticQuestions(
  questions: Question[],
  subjectId: string,
  count = 15
): Question[] {
  const pool = questions.filter((q) => q.subjectId === subjectId);
  const byTopic = new Map<string, Question[]>();
  pool.forEach((q) => {
    const list = byTopic.get(q.topicId) || [];
    list.push(q);
    byTopic.set(q.topicId, list);
  });
  // Topic nhiều câu lên trước; trong topic ưu tiên MC ở vòng đầu, TF vòng sau.
  const topicIds = [...byTopic.keys()].sort(
    (a, b) => (byTopic.get(b)?.length || 0) - (byTopic.get(a)?.length || 0)
  );
  const shuffledByTopic = new Map<string, Question[]>();
  topicIds.forEach((tid) => {
    const list = seededShuffle(byTopic.get(tid) || [], `diag-${tid}-${Date.now()}`);
    // Xen kẽ MC/TF trong từng topic (MC trước, TF sau) để bài chẩn đoán
    // phản ánh đúng cấu trúc đề thật (Phần I + Phần II), không toàn MC.
    const mc = list.filter((q) => q.type !== "true_false");
    const tf = list.filter((q) => q.type === "true_false");
    const interleaved: Question[] = [];
    for (let i = 0; i < Math.max(mc.length, tf.length); i++) {
      if (mc[i]) interleaved.push(mc[i]);
      if (tf[i]) interleaved.push(tf[i]);
    }
    shuffledByTopic.set(tid, interleaved);
  });
  const picked: Question[] = [];
  const pickedIds = new Set<string>();
  let round = 0;
  while (picked.length < count) {
    let added = false;
    for (const tid of topicIds) {
      if (picked.length >= count) break;
      const list = shuffledByTopic.get(tid) || [];
      const q = list[round];
      if (q && !pickedIds.has(q.id)) {
        picked.push(q);
        pickedIds.add(q.id);
        added = true;
      }
    }
    if (!added) break;
    round++;
  }
  return picked;
}

// ---------- Nguồn đề (nhãn hiện cho HS) ----------
export function paperTitleFromSource(sourceDocTitle?: string): string {
  if (!sourceDocTitle) return "";
  let t = sourceDocTitle;
  const partIdx = t.indexOf(" — Phần ");
  if (partIdx > 0) t = t.slice(0, partIdx);
  const thudIdx = t.indexOf(", Tin học ứng dụng");
  if (thudIdx > 0) t = t.slice(0, thudIdx);
  return t.trim();
}

export function sourceLabelFor(q: Question): string {
  if (q.isExamQuestion) {
    const paper = paperTitleFromSource(q.sourceDocTitle);
    return paper ? `Nguồn: ${paper}` : "Nguồn: Đề thi thật";
  }
  return "Câu luyện tập";
}

// ---------- Kế hoạch hôm nay ----------
export interface DailyPlan {
  weakItems: CoachPlanItem[];
  dueReviewItems: CoachReviewItem[];
  suggestedPaper: CoachPaper | null;
  weakestTopicName: string | null;
}

export function buildDailyPlan(
  questions: Question[],
  attempts: StudentAttempt[],
  coachState: CoachState,
  subjectId: string,
  dateStr: string
): DailyPlan {
  const rows = buildWeaknessMap(
    questions,
    attempts,
    coachState.diagnostic,
    coachState.masteredTopicIds,
    subjectId
  );
  const weakest = rows.filter((r) => !r.isMastered && r.status !== "vung");
  const weakestTopicName = weakest[0]?.topicName || null;

  // --- Việc 1: 10 câu yếu điểm (ưu tiên đề thi thật, trừ câu đang trong hàng đợi ôn). ---
  const reviewIds = new Set(coachState.reviewQueue.map((r) => r.questionId));
  const oneDayAgo = Date.now() - 24 * 60 * 60 * 1000;
  const recentlyCorrect = new Set(
    attempts
      .filter((a) => a.isCorrect && a.timestamp >= oneDayAgo)
      .map((a) => a.questionId)
  );
  const weakTopicIds = weakest.map((r) => r.topicId);
  const weakPool = questions.filter(
    (q) =>
      q.subjectId === subjectId &&
      weakTopicIds.includes(q.topicId) &&
      !reviewIds.has(q.id) &&
      !recentlyCorrect.has(q.id)
  );
  const byWeakTopic = new Map<string, Question[]>();
  weakPool.forEach((q) => {
    const list = byWeakTopic.get(q.topicId) || [];
    list.push(q);
    byWeakTopic.set(q.topicId, list);
  });
  const topicNameOf = (tid: string) =>
    rows.find((r) => r.topicId === tid)?.topicName || tid;
  const accuracyOf = (tid: string) =>
    rows.find((r) => r.topicId === tid)?.accuracy;
  const recentWrongInTopic = (tid: string) => {
    const list = attempts
      .filter((a) => a.topicId === tid)
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, 5);
    if (list.length === 0) return null;
    const wrong = list.filter((a) => !a.isCorrect).length;
    return { wrong, total: list.length };
  };

  const weakItems: CoachPlanItem[] = [];
  const pickedIds = new Set<string>();
  // Vòng 1: mỗi topic yếu tối đa 2 câu (ưu tiên đề thi thật); vòng 2: lấp đầy.
  for (let round = 0; round < 4 && weakItems.length < 10; round++) {
    for (const tid of weakTopicIds) {
      if (weakItems.length >= 10) break;
      const list = seededShuffle(
        byWeakTopic.get(tid) || [],
        `plan-${dateStr}-${tid}`
      );
      const sorted = [
        ...list.filter((q) => q.isExamQuestion),
        ...list.filter((q) => !q.isExamQuestion),
      ];
      const take = round === 0 ? 2 : 10;
      let taken = 0;
      for (const q of sorted) {
        if (weakItems.length >= 10 || taken >= take) break;
        if (pickedIds.has(q.id)) continue;
        pickedIds.add(q.id);
        taken++;
        const rw = recentWrongInTopic(tid);
        const acc = accuracyOf(tid);
        const reason =
          rw && rw.wrong > 0
            ? `Vì em sai ${rw.wrong}/${rw.total} câu gần nhất về ${topicNameOf(tid)}.`
            : acc !== null && acc !== undefined
              ? `Điểm yếu của em: ${topicNameOf(tid)} (${acc}% đúng).`
              : `Ôn lại phần: ${topicNameOf(tid)}.`;
        weakItems.push({
          questionId: q.id,
          reason,
          sourceLabel: sourceLabelFor(q),
        });
      }
    }
  }

  // --- Việc 2: câu đến hạn ôn hôm nay (tối đa 5, quá hạn nhất lên đầu). ---
  const now = Date.now();
  const dueReviewItems = [...coachState.reviewQueue]
    .filter((r) => r.dueAt <= now)
    .sort((a, b) => a.dueAt - b.dueAt)
    .slice(0, 5);

  // --- Việc 3: gợi ý đề thi — đề có nhiều câu ở topic yếu nhất. ---
  const papers = listPapers(questions, subjectId);
  let suggestedPaper: CoachPaper | null = null;
  if (papers.length > 0) {
    const weakSet = new Set(weakTopicIds.slice(0, 3));
    const scored = papers.map((p) => ({
      p,
      score: p.topicIds.filter((t) => weakSet.has(t)).length,
    }));
    scored.sort((a, b) => b.score - a.score);
    suggestedPaper = scored[0]?.score > 0 ? scored[0].p : papers[0];
  }

  return { weakItems, dueReviewItems, suggestedPaper, weakestTopicName };
}

// ---------- Cập nhật trạng thái sau mỗi câu trả lời (phiên huấn luyện) ----------
const DAY_MS = 24 * 60 * 60 * 1000;

export function applyCoachAnswer(
  prev: CoachState,
  question: Question,
  isCorrect: boolean,
  now = Date.now()
): CoachState {
  const next: CoachState = {
    ...prev,
    updatedAt: now,
    reviewQueue: [...prev.reviewQueue],
    masteredTopicIds: [...prev.masteredTopicIds],
  };

  // 1. Hàng đợi ôn: sai → hẹn sau 1 ngày; ôn đúng → 3 ngày, rồi 7 ngày,
  // đúng đủ 3 lần liên tiếp → tốt nghiệp (rời khỏi hàng đợi).
  const idx = next.reviewQueue.findIndex((r) => r.questionId === question.id);
  if (!isCorrect) {
    if (idx >= 0) {
      const item = { ...next.reviewQueue[idx] };
      item.correctStreak = 0;
      item.intervalDays = 1;
      item.dueAt = now + 1 * DAY_MS;
      item.lastReviewedAt = now;
      item.reviewCount += 1;
      next.reviewQueue[idx] = item;
    } else {
      next.reviewQueue.push({
        questionId: question.id,
        topicId: question.topicId,
        topicName: question.topicName,
        firstWrongAt: now,
        lastReviewedAt: now,
        dueAt: now + 1 * DAY_MS,
        intervalDays: 1,
        correctStreak: 0,
        reviewCount: 0,
      });
    }
  } else if (idx >= 0) {
    const item = { ...next.reviewQueue[idx] };
    item.correctStreak += 1;
    item.reviewCount += 1;
    item.lastReviewedAt = now;
    if (item.correctStreak >= 3) {
      // Tốt nghiệp câu này.
      next.reviewQueue.splice(idx, 1);
    } else {
      item.intervalDays = item.correctStreak === 1 ? 3 : 7;
      item.dueAt = now + item.intervalDays * DAY_MS;
      next.reviewQueue[idx] = item;
    }
  }

  // 2. "Tốt nghiệp" topic: ≥80% với ≥5 câu + 3 câu gần nhất đều đúng.
  // (Cần attempts mới nhất — hàm này chỉ nhận 1 câu nên page.tsx truyền
  // thêm danh sách attempts để tính; xem recomputeMasteredTopics.)
  return next;
}

/** Tính lại masteredTopicIds từ toàn bộ attempts (gọi sau mỗi phiên). */
export function recomputeMasteredTopics(
  prev: CoachState,
  questions: Question[],
  attempts: StudentAttempt[],
  subjectId: string
): CoachState {
  const rows = buildWeaknessMap(
    questions,
    attempts,
    prev.diagnostic,
    prev.masteredTopicIds,
    subjectId
  );
  const mastered = new Set(prev.masteredTopicIds);
  rows.forEach((r) => {
    if (r.accuracy === null) return;
    const topicAttempts = attempts
      .filter((a) => a.topicId === r.topicId)
      .sort((a, b) => b.timestamp - a.timestamp);
    const last3AllCorrect =
      topicAttempts.length >= 3 &&
      topicAttempts.slice(0, 3).every((a) => a.isCorrect);
    if (r.accuracy >= 80 && r.answered >= 5 && last3AllCorrect) {
      mastered.add(r.topicId);
    } else if (r.accuracy < 70) {
      mastered.delete(r.topicId);
    }
  });
  return { ...prev, masteredTopicIds: [...mastered], updatedAt: Date.now() };
}

export function markTaskDone(
  prev: CoachState,
  task: CoachTaskId,
  dateStr: string
): CoachState {
  const tasks =
    prev.completedTaskDate === dateStr ? [...prev.completedTasks] : [];
  if (!tasks.includes(task)) tasks.push(task);
  return { ...prev, completedTasks: tasks, completedTaskDate: dateStr, updatedAt: Date.now() };
}

// ---------- Đề thi thật (Thử sức) theo tỉnh/kỳ ----------
function paperKeyFromId(questionId: string): string | null {
  // Q-TIN-TS25-B20-D06-MC-01 → TS25-B20-D06 ; Q-TIN-TS26-L1-TF-02 → TS26-L1
  const m = questionId.match(/^Q-TIN-TS25-(B\d+-D\d+)-/);
  if (m) return `TS25-${m[1]}`;
  const m2 = questionId.match(/^Q-TIN-TS26-(L\d+)-/);
  if (m2) return `TS26-${m2[1]}`;
  // Tuần 24–25 (08/12/2026): đề tỉnh 2026 đợt A + Cà Mau đợt B.
  // Q-TIN-TS25-2026-DaNang-D01-MC-01 → TS25-2026-DaNang-D01
  const m3 = questionId.match(/^Q-TIN-TS25-2026-([A-Za-z]+-D\d+)-/);
  if (m3) return `TS25-2026-${m3[1]}`;
  // Q-TIN-TS25-TH26-Camau-D01-MC-01 → TS25-TH26-Camau-D01
  const m4 = questionId.match(/^Q-TIN-TS25-TH26-([A-Za-z]+-D\d+)-/);
  if (m4) return `TS25-TH26-${m4[1]}`;
  // Tuần 24–25 (09/12/2026, thầy duyệt bản THUD): đề TKN 2025.
  // Q-TIN-TS25-TKN-D51-MC-01 → TS25-TKN-D51
  const m5 = questionId.match(/^Q-TIN-TS25-TKN-(D\d+)-/);
  if (m5) return `TS25-TKN-${m5[1]}`;
  // Tuần 24–25 (12/12/2026, thầy duyệt): đề vndethi.com bản THUD.
  // Q-TIN-TS25-VND-DakLak2026-MC-01 → TS25-VND-DakLak2026
  const m6 = questionId.match(/^Q-TIN-TS25-VND-([A-Za-z]+\d+)-/);
  if (m6) return `TS25-VND-${m6[1]}`;
  return null;
}

export function listPapers(questions: Question[], subjectId: string): CoachPaper[] {
  const groups = new Map<string, Question[]>();
  questions
    .filter((q) => q.subjectId === subjectId && q.isExamQuestion === true)
    .forEach((q) => {
      const key = paperKeyFromId(q.id);
      if (!key) return;
      const list = groups.get(key) || [];
      list.push(q);
      groups.set(key, list);
    });

  const papers: CoachPaper[] = [];
  groups.forEach((list, key) => {
    // Đề mảnh (vd: 3–4 câu Đúng/Sai còn sót lại của 1 tỉnh) không đủ làm
    // đề thi thử nguyên đề — bỏ khỏi danh sách để HS không bấm vào đề 3 câu.
    // Đề nhỏ nhất đang có trong danh sách là 27 câu nên ngưỡng 20 câu an toàn.
    if (list.length < 20) return;
    const mcCount = list.filter((q) => q.type !== "true_false").length;
    const tfCount = list.filter((q) => q.type === "true_false").length;
    const title = paperTitleFromSource(list[0]?.sourceDocTitle) || `Đề thi thử ${key}`;
    papers.push({
      id: key,
      title,
      mcCount,
      tfCount,
      total: list.length,
      durationMinutes: 50,
      topicIds: [...new Set(list.map((q) => q.topicId))],
    });
  });

  // Đề chính thức lên trước, rồi Bộ 20 đề, rồi Bộ 10 đề; trong bộ theo số đề.
  const orderKey = (p: CoachPaper) => {
    if (p.id.startsWith("TS26")) return `0-${p.id}`;
    if (p.id.includes("B20")) return `1-${p.id}`;
    return `2-${p.id}`;
  };
  papers.sort((a, b) => (orderKey(a) < orderKey(b) ? -1 : 1));
  return papers;
}

function examOrderIndex(q: Question): number {
  // MC-01..24 → 1..24 ; TF-01..06 → 25..30 (theo số trong id).
  const m = q.id.match(/-(MC|TF)-(\d+)$/);
  if (!m) return 999;
  const n = parseInt(m[2], 10);
  return m[1] === "MC" ? n : 100 + n;
}

/**
 * Dựng đề thi thử đúng chuẩn từ 1 đề thật: giữ nguyên thứ tự câu trong đề
 * gốc, đảo phương án (kèm shuffleMap để server chấm lại — xem việc 18),
 * 50 phút, thang Bộ. Tái dùng MockExamView + handleFinishMockExam hiện có.
 */
export function buildPaperExam(
  questions: Question[],
  paper: CoachPaper,
  subjectName: string
): MockExam | null {
  const list = questions
    .filter((q) => q.isExamQuestion === true && paperKeyFromId(q.id) === paper.id)
    .sort((a, b) => examOrderIndex(a) - examOrderIndex(b));
  if (list.length === 0) return null;

  const examQuestions: MockExamQuestion[] = list.map((q, idx) => {
    const shuffled = shuffleQuestionOptions(q);
    return {
      ...shuffled,
      examIndex: idx + 1,
      part: q.type === "true_false" ? "tf" : "mc",
      type: q.type === "true_false" ? "true_false" : "multiple_choice",
    };
  });

  return {
    id: `coach-paper-${paper.id}-${Date.now()}`,
    paperId: paper.id,
    title: `${paper.title} — Thi thử đúng chuẩn`,
    subjectId: list[0]?.subjectId || "tin-hoc-12",
    durationMinutes: paper.durationMinutes,
    totalQuestions: examQuestions.length,
    questions: examQuestions,
    createdAt: Date.now(),
  };
}

/**
 * Các đề Tuần 24–25 theo bảng đăng ký (WEEK24_PAPERS): đếm thật số câu MC/TF
 * trong bank. Chỉ trả các đề đã đăng ký — đề mảnh ngoài bảng không lọt vào đây.
 */
export function listWeek24Papers(questions: Question[]): CoachPaper[] {
  return WEEK24_PAPERS.map((def: Week24PaperDef) => {
    const list = questions.filter(
      (q) => q.isExamQuestion === true && paperKeyFromId(q.id) === def.id
    );
    const mcCount = list.filter((q) => q.type !== "true_false").length;
    const tfCount = list.filter((q) => q.type === "true_false").length;
    return {
      id: def.id,
      title: def.title,
      mcCount,
      tfCount,
      total: list.length,
      durationMinutes: 50,
      topicIds: [...new Set(list.map((q) => q.topicId))],
      missingCount: week24MissingCount(def, list.length),
    };
  });
}

/**
 * Dựng 1 đề Tuần 24–25: TRỘN thứ tự câu hỏi TRONG TỪNG PHẦN (MC trộn với
 * nhau, Đ/S trộn với nhau — Phần I vẫn trước, Phần II vẫn sau, giữ đúng cấu
 * trúc đề thi thật), phương án cũng trộn như buildPaperExam. Mỗi lần bấm vào
 * phòng thi là 1 lần trộn mới nên mỗi học sinh một thứ tự khác nhau.
 *
 * Chấm điểm không bị ảnh hưởng: server chấm theo questionId + shuffleMap
 * của từng câu (xem serverGrading), không phụ thuộc thứ tự câu. Xem lại bài
 * sau nộp dùng đúng thứ tự đã trộn (đề đã lưu trong phiên); xem lại từ lịch
 * sử thì dựng lại theo thứ tự gốc (shuffle = false).
 */
export function buildWeek24Exam(
  questions: Question[],
  paper: CoachPaper,
  subjectName: string,
  opts?: { shuffle?: boolean }
): MockExam | null {
  const shuffle = opts?.shuffle !== false;
  const list = questions
    .filter((q) => q.isExamQuestion === true && paperKeyFromId(q.id) === paper.id)
    .sort((a, b) => examOrderIndex(a) - examOrderIndex(b));
  if (list.length === 0) return null;

  const mcList = list.filter((q) => q.type !== "true_false");
  const tfList = list.filter((q) => q.type === "true_false");
  const ordered = shuffle
    ? [...shuffleArray(mcList), ...shuffleArray(tfList)]
    : [...mcList, ...tfList];

  const examQuestions: MockExamQuestion[] = ordered.map((q, idx) => {
    // shuffle: false (xem lại từ lịch sử) thì giữ nguyên cả thứ tự câu lẫn
    // phương án gốc — đảo lại bằng Math.random sẽ lệch chữ cái đáp án đã lưu.
    // Xem lại từ lịch sử phải dùng buildWeek24ExamFromResult (khôi phục đúng
    // thứ tự phương án lúc thi từ shuffleMap đã lưu trong details).
    const shuffled = shuffle ? shuffleQuestionOptions(q) : q;
    return {
      ...shuffled,
      examIndex: idx + 1,
      part: q.type === "true_false" ? "tf" : "mc",
      type: q.type === "true_false" ? "true_false" : "multiple_choice",
    };
  });

  return {
    id: `coach-paper-${paper.id}-${Date.now()}`,
    paperId: paper.id,
    title: `${paper.title} — Thi thử Tuần 24–25`,
    subjectId: list[0]?.subjectId || "tin-hoc-12",
    durationMinutes: paper.durationMinutes,
    totalQuestions: examQuestions.length,
    questions: examQuestions,
    createdAt: Date.now(),
  };
}

/**
 * Dựng lại đề Tuần 24–25 để XEM LẠI từ lịch sử làm bài: thứ tự câu gốc
 * (MC trước, Đ/S sau) + phương án khôi phục ĐÚNG như lúc thi nhờ shuffleMap
 * đã lưu trong từng detail của kết quả (xem rebuildShuffledQuestion).
 * Không dùng buildWeek24Exam với shuffle:false cho việc này — đảo lại bằng
 * Math.random sẽ lệch chữ cái đáp án đã lưu trong details.
 */
export function buildWeek24ExamFromResult(
  questions: Question[],
  paper: CoachPaper,
  subjectName: string,
  result: ExamResult
): MockExam | null {
  const list = questions
    .filter((q) => q.isExamQuestion === true && paperKeyFromId(q.id) === paper.id)
    .sort((a, b) => examOrderIndex(a) - examOrderIndex(b));
  if (list.length === 0) return null;

  const mapById = new Map(result.details.map((d) => [d.questionId, d]));
  const mcList = list.filter((q) => q.type !== "true_false");
  const tfList = list.filter((q) => q.type === "true_false");
  const ordered = [...mcList, ...tfList];

  const examQuestions: MockExamQuestion[] = ordered.map((q, idx) => {
    const rebuilt = rebuildShuffledQuestion(q, mapById.get(q.id)?.shuffleMap);
    return {
      ...rebuilt,
      examIndex: idx + 1,
      part: q.type === "true_false" ? "tf" : "mc",
      type: q.type === "true_false" ? "true_false" : "multiple_choice",
    };
  });

  return {
    id: result.examId,
    paperId: paper.id,
    title: result.examTitle || `${paper.title} — Thi thử Tuần 24–25`,
    subjectId: list[0]?.subjectId || "tin-hoc-12",
    durationMinutes: paper.durationMinutes,
    totalQuestions: examQuestions.length,
    questions: examQuestions,
    createdAt: result.startTime,
  };
}

// ---------- Bản đồ cả lớp (giáo viên) ----------
export function buildClassHeatmap(
  students: StudentProgressSummary[],
  topics: { topicId: string; topicName: string }[],
  className: string
): ClassHeatmap {
  const topicIds = topics.map((t) => t.topicId);
  const cells = students.map((s) => {
    const perTopic: Record<string, number | null> = {};
    topicIds.forEach((tid) => {
      const stat = s.topicStats?.find((t) => t.topicId === tid);
      perTopic[tid] =
        stat && stat.totalAnswered > 0 ? Math.round(stat.accuracyRate) : null;
    });
    return {
      studentId: s.studentId,
      fullName: s.fullName,
      className: s.className,
      perTopic,
      estimatedScore: Math.round(s.estimatedScore * 10) / 10,
      totalAnswered: s.totalQuestionsAttempted,
      lastActiveAt: s.lastActiveAt || 0,
    };
  });

  const classAverage: Record<string, number | null> = {};
  topicIds.forEach((tid) => {
    const vals = cells
      .map((c) => c.perTopic[tid])
      .filter((v): v is number => v !== null);
    classAverage[tid] =
      vals.length > 0 ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : null;
  });

  let weakestTopicId: string | null = null;
  let weakestTopicAccuracy: number | null = null;
  topicIds.forEach((tid) => {
    const avg = classAverage[tid];
    if (avg === null) return;
    if (weakestTopicAccuracy === null || avg < weakestTopicAccuracy) {
      weakestTopicAccuracy = avg;
      weakestTopicId = tid;
    }
  });

  const now = Date.now();
  const atRiskStudents = cells
    .filter((c) => {
      const daysInactive =
        c.lastActiveAt > 0 ? (now - c.lastActiveAt) / DAY_MS : 999;
      return daysInactive > 5 && c.estimatedScore < 5;
    })
    .map((c) => ({
      fullName: c.fullName,
      estimatedScore: c.estimatedScore,
      daysInactive:
        c.lastActiveAt > 0 ? Math.floor((now - c.lastActiveAt) / DAY_MS) : 999,
    }));

  const activeIn7Days = cells.filter(
    (c) => c.lastActiveAt > 0 && now - c.lastActiveAt <= 7 * DAY_MS
  ).length;
  const averageScore =
    cells.length > 0
      ? Math.round(
          (cells.reduce((s, c) => s + c.estimatedScore, 0) / cells.length) * 10
        ) / 10
      : 0;

  return {
    className,
    topics,
    students: cells,
    classAverage,
    weakestTopicId,
    weakestTopicAccuracy,
    atRiskStudents,
    averageScore,
    activeIn7Days,
    totalStudents: cells.length,
  };
}
