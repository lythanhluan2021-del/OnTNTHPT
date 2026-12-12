// =================== "HÔM NAY" — LOGIC HUẤN LUYỆN VIÊN (THUẦN, KHÔNG REACT) =====
// Quy tắc đã duyệt trong bản xem trước (artifact ban-xem-truoc-giao-dien-moi):
// - Ngưỡng nắm vững: ≥80% Vững (xanh), 50–79% Chưa chắc (vàng), <50% Đang yếu
//   (đỏ). Điểm kiến thức = chuyên đề (topicId).
// - Lịch ôn 1–3–7 ngày: làm sai → ôn lại sau 1 ngày; ôn đúng → hẹn 3 ngày,
//   rồi 7 ngày; đúng đủ 3 lần liên tiếp → "tốt nghiệp", rời khỏi hàng đợi.
// - "Tốt nghiệp" topic: tỉ lệ đúng ≥80% với ≥5 câu đã làm và 3 câu gần nhất
//   đều đúng — máy ngừng đưa câu ở phần đó (rớt xuống <70% thì đưa lại).
// - Chẩn đoán: 28 câu đúng cấu trúc Bộ (24 MC + 4 TF), đều chuyên đề.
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
  CoachRoadmapState,
  CoachState,
  CoachTargetLevel,
  CoachTaskId,
  MasteryStatus,
  WeaknessRow,
  emptyRoadmapState,
} from "@/types/coach";
import { shuffleArray, shuffleQuestionOptions, rebuildShuffledQuestion } from "./questionShuffler";
import { ExamResult, MockExam, MockExamQuestion } from "@/types";
import {
  WEEK24_PAPERS,
  week24MissingCount,
  week24PaperDef,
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


/**
 * Chẩn đoán đầu vào đúng cấu trúc Bộ: 24 MC (Phần I) + 4 TF (Phần II),
 * lấy đều các chuyên đề, trộn độ khó NB/TH/VD. Môn không đủ TF thì lấp
 * bằng MC (ghi rõ ở báo cáo, không thổi phồng).
 */
export function selectDiagnostic28(
  questions: Question[],
  subjectId: string
): Question[] {
  const pool = questions.filter((q) => q.subjectId === subjectId);
  const mcPool = pool.filter((q) => q.type !== "true_false");
  const tfPool = pool.filter((q) => q.type === "true_false");
  const pickAcrossTopics = (list: Question[], count: number, seed: string) => {
    const byTopic = new Map<string, Question[]>();
    seededShuffle(list, seed).forEach((q) => {
      const arr = byTopic.get(q.topicId) || [];
      arr.push(q);
      byTopic.set(q.topicId, arr);
    });
    const topicIds = [...byTopic.keys()].sort(
      (a, b) => (byTopic.get(b)?.length || 0) - (byTopic.get(a)?.length || 0)
    );
    const out: Question[] = [];
    let round = 0;
    while (out.length < count) {
      let added = false;
      for (const tid of topicIds) {
        if (out.length >= count) break;
        const q = (byTopic.get(tid) || [])[round];
        if (q) { out.push(q); added = true; }
      }
      if (!added) break;
      round++;
    }
    return out;
  };
  const mc = pickAcrossTopics(mcPool, 24, `diag28-mc-${Date.now()}`);
  const tf = pickAcrossTopics(tfPool, 4, `diag28-tf-${Date.now()}`);
  const picked = [...mc, ...tf];
  if (picked.length < 28) {
    const ids = new Set(picked.map((q) => q.id));
    for (const q of seededShuffle(pool, `diag28-fill-${Date.now()}`)) {
      if (picked.length >= 28) break;
      if (!ids.has(q.id)) picked.push(q);
    }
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

// ---------- Lộ trình theo mức điểm mục tiêu (thầy chốt 12/12/2026) ----------
// 3 mức HS tự chọn: 5–6 / 7–8 / 9–10; lượng bài ngày 15 / 25 / 40 câu
// (gồm cả câu sai đến hạn ôn 1–3–7). Phân tầng theo difficulty thật trong
// bank (NhanBiet/ThongHieu/VanDung/VanDungCao — bank Tin hiện chưa có
// VanDungCao nên mức 9–10 dồn vào VanDung):
// - 5–6: 40% Nhận biết + 50% Thông hiểu + 10% Vận dụng; ưu tiên chuyên đề
//   đang yếu nhưng dễ ăn điểm (nhiều câu NB/TH), câu luyện tập trước đề thật.
// - 7–8: 20% NB + 40% TH + 40% VD; ưu tiên câu Thử sức (đề thật).
// - 9–10: 10% NB + 30% TH + 50% VD + 10% VD cao; ưu tiên đề thật, kèm
//   gợi ý thi thử bấm giờ. Chuyên đề đã "tốt nghiệp" vẫn được đưa câu VD
//   ở mức này để giữ phong độ (mức thấp thì bỏ qua).
export interface TargetLevelConfig {
  level: CoachTargetLevel;
  label: string;
  /** Điểm sàn của mức — điểm ước lượng chạm mốc này thì gợi ý nâng mức. */
  minScore: number;
  /** Điểm trần của vùng mục tiêu trên thang 0–10. */
  maxScore: number;
  /** Ngưỡng đạt mốc kiểm tra cuối chặng (% đúng của đề mini 14 câu). */
  checkpointPct: number;
  dailyCount: number;
  /** Tỉ lệ độ khó cho phần câu mới (tổng = 1). */
  mix: Record<string, number>;
  /** Ưu tiên câu đề thật (Thử sức) khi chọn trong cùng độ khó. */
  preferExam: boolean;
}

export const TARGET_LEVELS: TargetLevelConfig[] = [
  {
    level: "5-6",
    label: "5–6 điểm",
    minScore: 5,
    maxScore: 6,
    checkpointPct: 60,
    dailyCount: 15,
    mix: { NhanBiet: 0.4, ThongHieu: 0.5, VanDung: 0.1, VanDungCao: 0 },
    preferExam: false,
  },
  {
    level: "7-8",
    label: "7–8 điểm",
    minScore: 7,
    maxScore: 8,
    checkpointPct: 70,
    dailyCount: 25,
    mix: { NhanBiet: 0.2, ThongHieu: 0.4, VanDung: 0.4, VanDungCao: 0 },
    preferExam: true,
  },
  {
    level: "9-10",
    label: "9–10 điểm",
    minScore: 9,
    maxScore: 10,
    checkpointPct: 80,
    dailyCount: 40,
    mix: { NhanBiet: 0.1, ThongHieu: 0.3, VanDung: 0.5, VanDungCao: 0.1 },
    preferExam: true,
  },
];

export function targetConfig(level: CoachTargetLevel | null | undefined): TargetLevelConfig {
  return TARGET_LEVELS.find((t) => t.level === level) || TARGET_LEVELS[1];
}

/** Mức kế tiếp để gợi ý nâng (null nếu đã ở mức cao nhất). */
export function nextTargetLevel(level: CoachTargetLevel): CoachTargetLevel | null {
  const idx = TARGET_LEVELS.findIndex((t) => t.level === level);
  return idx >= 0 && idx < TARGET_LEVELS.length - 1 ? TARGET_LEVELS[idx + 1].level : null;
}

// ---------- Lộ trình theo chặng (thầy duyệt kế hoạch 12/12/2026) ----------
// Chặng = 1–2 chuyên đề trọng tâm. Thứ tự chặng: chuyên đề yếu + dễ ăn
// điểm trước (điểm ưu tiên = độ yếu × 0,7 + tỉ lệ câu NB/TH × 30), chuyên
// đề đã "tốt nghiệp" không vào lộ trình. Mỗi chặng có mốc kiểm tra cuối
// chặng: đề mini 14 câu từ chuyên đề của chặng; đạt ngưỡng của mức
// (60/70/80%) 2 lần liên tiếp thì qua chặng; dưới mốc thì quay lại chuyên
// đề yếu nhất + giảm độ khó một bậc trong 3 ngày.
export interface RoadmapStage {
  index: number;
  topicIds: string[];
  topicNames: string[];
  /** Độ chính xác trung bình của chặng (null = chưa có dữ liệu). */
  accuracy: number | null;
  answered: number;
  /** Tiến độ chặng 0–100: nửa theo số câu đã làm (mục tiêu 30 câu/chặng),
   *  nửa theo độ chính xác so với ngưỡng mốc của mức. */
  progressPct: number;
  status: "done" | "current" | "upcoming";
}

export interface Roadmap {
  stages: RoadmapStage[];
  currentStageIndex: number;
  totalStages: number;
  /** Chuyên đề kéo điểm xuống nhiều nhất (yếu nhất có dữ liệu). */
  dragTopicName: string | null;
  dragAccuracy: number | null;
  /** Đang trong thời gian giảm độ khó sau khi dưới mốc. */
  easeActive: boolean;
  checkpointPassStreak: number;
  checkpointPct: number;
}

export function roadmapOf(state: CoachState): CoachRoadmapState {
  return state.roadmap && typeof state.roadmap === "object"
    ? { ...emptyRoadmapState(), ...state.roadmap }
    : emptyRoadmapState();
}

function easyShareByTopic(questions: Question[], subjectId: string): Map<string, number> {
  const total = new Map<string, number>();
  const easy = new Map<string, number>();
  questions
    .filter((q) => q.subjectId === subjectId)
    .forEach((q) => {
      total.set(q.topicId, (total.get(q.topicId) || 0) + 1);
      if (q.difficulty === "NhanBiet" || q.difficulty === "ThongHieu") {
        easy.set(q.topicId, (easy.get(q.topicId) || 0) + 1);
      }
    });
  const out = new Map<string, number>();
  total.forEach((n, tid) => out.set(tid, (easy.get(tid) || 0) / n));
  return out;
}

export function buildRoadmap(
  questions: Question[],
  attempts: StudentAttempt[],
  coachState: CoachState,
  subjectId: string,
  now = Date.now()
): Roadmap {
  const cfg = targetConfig(coachState.targetLevel);
  const rm = roadmapOf(coachState);
  const rows = buildWeaknessMap(
    questions,
    attempts,
    coachState.diagnostic,
    coachState.masteredTopicIds,
    subjectId
  );
  const easy = easyShareByTopic(questions, subjectId);
  const candidates = rows.filter((r) => !r.isMastered);
  const priority = (r: WeaknessRow) => {
    const weakness = r.accuracy === null ? 55 : 100 - r.accuracy;
    return weakness * 0.7 + (easy.get(r.topicId) || 0) * 30;
  };
  const ordered = [...candidates].sort((a, b) => priority(b) - priority(a));

  const stages: RoadmapStage[] = [];
  for (let i = 0; i < ordered.length; i += 2) {
    const group = ordered.slice(i, i + 2);
    const answered = group.reduce((s, r) => s + r.answered, 0);
    const correct = group.reduce((s, r) => s + r.correct, 0);
    const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : null;
    const volumePct = Math.min(100, (answered / 30) * 100);
    const qualityPct =
      accuracy === null ? 0 : Math.min(100, (accuracy / cfg.checkpointPct) * 100);
    stages.push({
      index: stages.length,
      topicIds: group.map((r) => r.topicId),
      topicNames: group.map((r) => r.topicName),
      accuracy,
      answered,
      progressPct: Math.round(volumePct * 0.5 + qualityPct * 0.5),
      status: "upcoming",
    });
  }
  const currentStageIndex =
    stages.length === 0 ? 0 : Math.min(rm.stageIndex, stages.length - 1);
  stages.forEach((st) => {
    st.status =
      st.index < currentStageIndex
        ? "done"
        : st.index === currentStageIndex
          ? "current"
          : "upcoming";
  });
  const drag = rows.find((r) => !r.isMastered && r.accuracy !== null) || null;
  return {
    stages,
    currentStageIndex,
    totalStages: stages.length,
    dragTopicName: drag?.topicName || null,
    dragAccuracy: drag?.accuracy ?? null,
    easeActive: rm.easeUntil > now,
    checkpointPassStreak: rm.checkpointPassStreak,
    checkpointPct: cfg.checkpointPct,
  };
}

/** Đề mini mốc cuối chặng: 14 câu từ chuyên đề của chặng, phân tầng theo mức. */
export function selectCheckpointQuestions(
  questions: Question[],
  coachState: CoachState,
  stage: RoadmapStage,
  subjectId: string,
  count = 14
): Question[] {
  const cfg = targetConfig(coachState.targetLevel);
  const pool = questions.filter(
    (q) => q.subjectId === subjectId && stage.topicIds.includes(q.topicId)
  );
  const picked: Question[] = [];
  const pickedIds = new Set<string>();
  const difficulties = ["NhanBiet", "ThongHieu", "VanDung", "VanDungCao"];
  difficulties.forEach((d) => {
    const quota = Math.round((cfg.mix[d] || 0) * count);
    const candidates = seededShuffle(
      pool.filter((q) => q.difficulty === d),
      `checkpoint-${stage.index}-${d}-${Date.now()}`
    ).sort((a, b) => Number(b.isExamQuestion || false) - Number(a.isExamQuestion || false));
    for (const q of candidates) {
      if (picked.filter((p) => p.difficulty === d).length >= quota) break;
      if (!pickedIds.has(q.id)) {
        picked.push(q);
        pickedIds.add(q.id);
      }
    }
  });
  if (picked.length < count) {
    for (const q of seededShuffle(pool, `checkpoint-fill-${Date.now()}`)) {
      if (picked.length >= count) break;
      if (!pickedIds.has(q.id)) {
        picked.push(q);
        pickedIds.add(q.id);
      }
    }
  }
  return picked.slice(0, count);
}

/**
 * Áp dụng kết quả mốc kiểm tra: đạt 2 lần liên tiếp → qua chặng (không tự
 * đổi mức điểm); dưới mốc → streak về 0, giảm độ khó một bậc 3 ngày và
 * kế hoạch ngày quay về chuyên đề yếu nhất (chặng hiện tại giữ nguyên,
 * buildDailyPlan ưu tiên chuyên đề kéo điểm khi easeActive).
 */
export function applyCheckpointResult(
  prev: CoachState,
  scorePct: number,
  totalStages: number,
  now = Date.now()
): { state: CoachState; passed: boolean; advanced: boolean } {
  const cfg = targetConfig(prev.targetLevel);
  const rm = roadmapOf(prev);
  const passed = scorePct >= cfg.checkpointPct;
  const streak = passed ? rm.checkpointPassStreak + 1 : 0;
  const advanced = passed && streak >= 2 && rm.stageIndex < Math.max(0, totalStages - 1);
  const nextRoadmap: CoachRoadmapState = {
    ...rm,
    stageIndex: advanced ? rm.stageIndex + 1 : rm.stageIndex,
    checkpointPassStreak: advanced ? 0 : streak,
    checkpointHistory: [
      ...rm.checkpointHistory,
      { at: now, stageIndex: rm.stageIndex, scorePct: Math.round(scorePct), passed },
    ].slice(-50),
    easeUntil: passed ? rm.easeUntil : now + 3 * DAY_MS,
  };
  return {
    state: { ...prev, roadmap: nextRoadmap, updatedAt: now },
    passed,
    advanced,
  };
}

/** Chuỗi ngày học liên tục tính tới hôm nay (hoặc hôm qua nếu hôm nay chưa học). */
export function studyStreak(studyDays: string[], todayStr: string): number {
  const set = new Set(studyDays);
  const cursor = new Date(`${todayStr}T00:00:00Z`);
  if (!set.has(todayStr)) cursor.setUTCDate(cursor.getUTCDate() - 1);
  let streak = 0;
  while (set.has(cursor.toISOString().slice(0, 10))) {
    streak++;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return streak;
}

/** Thông tin thang điểm 0–10 cho màn Hôm nay. */
export interface ScoreBand {
  score: number | null;
  targetMin: number;
  targetMax: number;
  /** Còn thiếu bao nhiêu điểm tới sàn mục tiêu (≤0 = đã chạm). */
  gap: number | null;
  reached: boolean;
}

export function scoreBand(score: number | null, level: CoachTargetLevel | null | undefined): ScoreBand {
  const cfg = targetConfig(level);
  const gap = score === null ? null : Math.round((cfg.minScore - score) * 10) / 10;
  return {
    score,
    targetMin: cfg.minScore,
    targetMax: cfg.maxScore,
    gap,
    reached: gap !== null && gap <= 0,
  };
}

// ---------- Kế hoạch hôm nay ----------
export interface DailyPlan {
  /** Câu mới hôm nay (yếu điểm, theo phân tầng mức mục tiêu). */
  weakItems: CoachPlanItem[];
  /** Câu sai đến hạn ôn — tính vào tổng số câu ngày. */
  dueReviewItems: CoachReviewItem[];
  suggestedPaper: CoachPaper | null;
  weakestTopicName: string | null;
  /** Mức mục tiêu đang áp dụng + tổng câu ngày theo mức (15/25/40). */
  targetLevel: CoachTargetLevel;
  dailyTotal: number;
  /** Chuyên đề trọng tâm hôm nay (tối đa 2, theo số câu trong kế hoạch). */
  focusTopicNames: string[];
  /** Đếm độ khó của phần câu mới (kiểm chứng phân tầng). */
  difficultyCounts: Record<string, number>;
  /** Số câu đề thật (Thử sức) trong phần câu mới. */
  examCount: number;
  /** Cấu trúc việc ngày: ôn câu sai + chuyên đề chặng + đề thật trộn. */
  sections: { review: number; stage: number; examMixed: number };
  /** Chặng hiện tại trong lộ trình (null khi chưa có chặng). */
  stage: RoadmapStage | null;
  totalStages: number;
  /** Đang giảm độ khó một bậc sau khi dưới mốc kiểm tra. */
  easeActive: boolean;
}

export function buildDailyPlan(
  questions: Question[],
  attempts: StudentAttempt[],
  coachState: CoachState,
  subjectId: string,
  dateStr: string
): DailyPlan {
  const cfg = targetConfig(coachState.targetLevel);
  const roadmap = buildRoadmap(questions, attempts, coachState, subjectId);
  const currentStage = roadmap.stages[roadmap.currentStageIndex] || null;
  // Dưới mốc kiểm tra: giảm độ khó một bậc (dùng tỉ lệ của mức thấp hơn).
  const easeActive = roadmap.easeActive;
  const levelIdx = TARGET_LEVELS.findIndex((t) => t.level === cfg.level);
  const effectiveMix =
    easeActive && levelIdx > 0 ? TARGET_LEVELS[levelIdx - 1].mix : cfg.mix;
  const rows = buildWeaknessMap(
    questions,
    attempts,
    coachState.diagnostic,
    coachState.masteredTopicIds,
    subjectId
  );
  const weakest = rows.filter((r) => !r.isMastered && r.status !== "vung");
  const weakestTopicName = weakest[0]?.topicName || null;

  // --- Câu đến hạn ôn: tối đa 1/3 lượng bài ngày, quá hạn nhất lên đầu. ---
  const now = Date.now();
  const dueCap = Math.max(1, Math.floor(cfg.dailyCount / 3));
  const dueReviewItems = [...coachState.reviewQueue]
    .filter((r) => r.dueAt <= now)
    .sort((a, b) => a.dueAt - b.dueAt)
    .slice(0, dueCap);
  const newCount = Math.max(0, cfg.dailyCount - dueReviewItems.length);

  // --- Thứ tự ưu tiên chuyên đề ---
  // Mức 5–6: yếu trước, trong nhóm yếu ưu tiên chuyên đề dễ ăn điểm
  // (tỉ lệ câu NB/TH cao). Mức 7–8/9–10: yếu nhất trước; 9–10 lấy cả
  // chuyên đề đã tốt nghiệp ở cuối danh sách để luyện câu khó giữ phong độ.
  const subjectQuestions = questions.filter((q) => q.subjectId === subjectId);
  const easyShare = new Map<string, number>();
  {
    const total = new Map<string, number>();
    const easy = new Map<string, number>();
    subjectQuestions.forEach((q) => {
      total.set(q.topicId, (total.get(q.topicId) || 0) + 1);
      if (q.difficulty === "NhanBiet" || q.difficulty === "ThongHieu") {
        easy.set(q.topicId, (easy.get(q.topicId) || 0) + 1);
      }
    });
    total.forEach((n, tid) => easyShare.set(tid, (easy.get(tid) || 0) / n));
  }
  let topicOrder = weakest.map((r) => r.topicId);
  if (cfg.level === "5-6") {
    topicOrder = [...topicOrder].sort(
      (a, b) => (easyShare.get(b) || 0) - (easyShare.get(a) || 0)
    );
    // Vẫn giữ chuyên đề yếu nhất trong nhóm đầu để không bỏ sót điểm yếu.
    const weakestId = weakest[0]?.topicId;
    if (weakestId && topicOrder[0] !== weakestId) {
      topicOrder = [weakestId, ...topicOrder.filter((t) => t !== weakestId)];
    }
  }
  // Chuyên đề chưa có dữ liệu / đã vững: lấp đầy khi nhóm yếu không đủ câu.
  const restTopics = rows
    .filter((r) => !topicOrder.includes(r.topicId))
    .filter((r) => cfg.level === "9-10" || !r.isMastered)
    .map((r) => r.topicId);
  topicOrder = [...topicOrder, ...restTopics];
  // Chặng hiện tại lên đầu; đang giảm độ khó thì chuyên đề kéo điểm nhất
  // lên đầu tiên để quay lại đúng chỗ yếu nhất.
  if (currentStage) {
    const stageIds = currentStage.topicIds.filter((t) => topicOrder.includes(t));
    topicOrder = [...stageIds, ...topicOrder.filter((t) => !stageIds.includes(t))];
  }
  if (easeActive) {
    const dragId = rows.find((r) => !r.isMastered && r.accuracy !== null)?.topicId;
    if (dragId && topicOrder.includes(dragId)) {
      topicOrder = [dragId, ...topicOrder.filter((t) => t !== dragId)];
    }
  }
  const topicRank = new Map(topicOrder.map((tid, i) => [tid, i]));

  const reviewIds = new Set(coachState.reviewQueue.map((r) => r.questionId));
  const oneDayAgo = Date.now() - 24 * 60 * 60 * 1000;
  const recentlyCorrect = new Set(
    attempts
      .filter((a) => a.isCorrect && a.timestamp >= oneDayAgo)
      .map((a) => a.questionId)
  );
  const pool = subjectQuestions.filter(
    (q) =>
      topicRank.has(q.topicId) &&
      !reviewIds.has(q.id) &&
      !recentlyCorrect.has(q.id)
  );

  const topicNameOf = (tid: string) =>
    rows.find((r) => r.topicId === tid)?.topicName || tid;
  const accuracyOf = (tid: string) =>
    rows.find((r) => r.topicId === tid)?.accuracy;

  // Sắp xếp ứng viên trong 1 độ khó: chuyên đề ưu tiên trước; trong cùng
  // chuyên đề, đề thật/luyện tập theo mức; xáo trộn có seed theo ngày để
  // kế hoạch ổn định trong ngày nhưng đổi mỗi ngày.
  const sortCandidates = (list: Question[]): Question[] => {
    // Trong từng chuyên đề: xáo trộn theo ngày + ưu tiên đề thật/luyện tập
    // theo mức. Giữa các chuyên đề: lấy luân phiên theo thứ tự ưu tiên để
    // kế hoạch không dồn hết vào một chuyên đề.
    const byTopic = new Map<string, Question[]>();
    seededShuffle(list, `plan-${dateStr}-${cfg.level}`).forEach((q) => {
      const arr = byTopic.get(q.topicId) || [];
      arr.push(q);
      byTopic.set(q.topicId, arr);
    });
    byTopic.forEach((arr) =>
      arr.sort((a, b) => {
        const ea = a.isExamQuestion ? 0 : 1;
        const eb = b.isExamQuestion ? 0 : 1;
        return cfg.preferExam ? ea - eb : eb - ea;
      })
    );
    const orderedTopics = [...byTopic.keys()].sort(
      (a, b) => (topicRank.get(a) ?? 999) - (topicRank.get(b) ?? 999)
    );
    const out: Question[] = [];
    let round = 0;
    while (out.length < list.length) {
      let added = false;
      for (const tid of orderedTopics) {
        const q = (byTopic.get(tid) || [])[round];
        if (q) {
          out.push(q);
          added = true;
        }
      }
      if (!added) break;
      round++;
    }
    return out;
  };

  // Hạn mức từng độ khó theo tỉ lệ của mức (làm tròn, dồn phần dư vào
  // độ khó có tỉ lệ lớn nhất để tổng đúng newCount).
  const difficulties = ["NhanBiet", "ThongHieu", "VanDung", "VanDungCao"];
  const quota: Record<string, number> = {};
  let quotaSum = 0;
  difficulties.forEach((d) => {
    quota[d] = Math.round((effectiveMix[d] || 0) * newCount);
    quotaSum += quota[d];
  });
  const mainDifficulty = difficulties.reduce((a, b) =>
    (effectiveMix[a] || 0) >= (effectiveMix[b] || 0) ? a : b
  );
  quota[mainDifficulty] += newCount - quotaSum;

  const weakItems: CoachPlanItem[] = [];
  const pickedIds = new Set<string>();
  const difficultyCounts: Record<string, number> = {};
  let examCount = 0;
  const focusCount = new Map<string, number>();
  // Cấu trúc việc ngày (thầy duyệt 12/12/2026): ôn câu sai đến hạn (đã
  // tính ở dueReviewItems) + chuyên đề của chặng (~60% câu mới) + câu đề
  // thật trộn (~40% câu mới). Mức 5–6 phần trộn vẫn lấy đề thật nhưng ở
  // độ khó NB/TH theo tỉ lệ mức.
  const stageTopicSet = new Set(currentStage?.topicIds || []);
  const stageQuota = currentStage ? Math.ceil(newCount * 0.6) : 0;
  let stageTaken = 0;
  let examMixedTaken = 0;

  const take = (q: Question, section: "stage" | "examMixed") => {
    pickedIds.add(q.id);
    difficultyCounts[q.difficulty] = (difficultyCounts[q.difficulty] || 0) + 1;
    if (q.isExamQuestion) examCount++;
    if (section === "stage") stageTaken++;
    else examMixedTaken++;
    focusCount.set(q.topicId, (focusCount.get(q.topicId) || 0) + 1);
    const acc = accuracyOf(q.topicId);
    const reason =
      section === "stage"
        ? `Chặng ${roadmap.currentStageIndex + 1}/${roadmap.totalStages}: ${topicNameOf(q.topicId)}${acc !== null && acc !== undefined ? ` (${acc}% đúng)` : ""} · mục tiêu ${cfg.label}.`
        : `Câu đề thật trộn để quen cấu trúc đề · mục tiêu ${cfg.label}.`;
    weakItems.push({
      questionId: q.id,
      reason,
      sourceLabel: sourceLabelFor(q),
    });
  };

  // Lấy theo hạn mức độ khó trong một tập ứng viên, tối đa `limit` câu.
  const takeByQuota = (candidatesPool: Question[], limit: number, section: "stage" | "examMixed") => {
    const startCount = weakItems.length;
    difficulties.forEach((d) => {
      const candidates = sortCandidates(candidatesPool.filter((q) => q.difficulty === d));
      for (const q of candidates) {
        if (weakItems.length - startCount >= limit) break;
        if ((difficultyCounts[d] || 0) >= quota[d]) break;
        if (!pickedIds.has(q.id)) take(q, section);
      }
    });
    if (weakItems.length - startCount < limit) {
      const fillOrder = ["VanDungCao", "VanDung", "ThongHieu", "NhanBiet"];
      for (const d of fillOrder) {
        if (weakItems.length - startCount >= limit) break;
        const candidates = sortCandidates(candidatesPool.filter((q) => q.difficulty === d));
        for (const q of candidates) {
          if (weakItems.length - startCount >= limit) break;
          if (!pickedIds.has(q.id)) take(q, section);
        }
      }
    }
  };

  // Phần 1: chuyên đề của chặng hiện tại.
  if (stageQuota > 0) {
    takeByQuota(pool.filter((q) => stageTopicSet.has(q.topicId)), stageQuota, "stage");
  }
  // Phần 2: câu đề thật trộn (ưu tiên ngoài chặng để đa dạng, thiếu thì
  // lấy cả trong chặng).
  const examMixedQuota = newCount - weakItems.length;
  if (examMixedQuota > 0) {
    takeByQuota(
      pool.filter((q) => q.isExamQuestion && !stageTopicSet.has(q.topicId)),
      examMixedQuota,
      "examMixed"
    );
  }
  if (weakItems.length < newCount) {
    takeByQuota(pool.filter((q) => q.isExamQuestion), newCount - weakItems.length, "examMixed");
  }
  // Lấp đầy cuối cùng bằng bất kỳ câu nào còn lại (chặng thiếu câu...).
  if (weakItems.length < newCount) {
    takeByQuota(pool, newCount - weakItems.length, stageTaken < stageQuota ? "stage" : "examMixed");
  }

  const focusTopicNames = [...focusCount.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([tid]) => topicNameOf(tid));

  // --- Gợi ý đề thi thật: chỉ mức 7–8/9–10 (5–6 tập trung chắc nền). ---
  let suggestedPaper: CoachPaper | null = null;
  if (cfg.level !== "5-6") {
    const papers = listPapers(questions, subjectId);
    if (papers.length > 0) {
      const weakSet = new Set(weakest.slice(0, 3).map((r) => r.topicId));
      const scored = papers.map((p) => ({
        p,
        score: p.topicIds.filter((t) => weakSet.has(t)).length,
      }));
      scored.sort((a, b) => b.score - a.score);
      suggestedPaper = scored[0]?.score > 0 ? scored[0].p : papers[0];
    }
  }

  return {
    weakItems,
    dueReviewItems,
    suggestedPaper,
    weakestTopicName,
    targetLevel: cfg.level,
    dailyTotal: cfg.dailyCount,
    focusTopicNames,
    difficultyCounts,
    examCount,
    sections: {
      review: dueReviewItems.length,
      stage: stageTaken,
      examMixed: examMixedTaken,
    },
    stage: currentStage,
    totalStages: roadmap.totalStages,
    easeActive,
  };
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
    roadmap: { ...roadmapOf(prev) },
  };
  // Động lực: ghi ngày học (chuỗi ngày liên tục) ngay khi trả lời 1 câu.
  const todayStr = todayDateString(new Date(now));
  if (!next.roadmap!.studyDays.includes(todayStr)) {
    next.roadmap!.studyDays = [...next.roadmap!.studyDays, todayStr].slice(-120);
  }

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
      // Tốt nghiệp câu này — tính là 1 câu sai đã sửa xong.
      next.reviewQueue.splice(idx, 1);
      next.roadmap!.fixedWrongCount += 1;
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
    const excluded = new Set(def.excludeQuestionIds || []);
    const list = questions.filter(
      (q) =>
        q.isExamQuestion === true &&
        paperKeyFromId(q.id) === def.id &&
        !excluded.has(q.id)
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
  opts?: { shuffle?: boolean; practiceRetake?: boolean }
): MockExam | null {
  const shuffle = opts?.shuffle !== false;
  const excluded = new Set(week24PaperDef(paper.id)?.excludeQuestionIds || []);
  const list = questions
    .filter(
      (q) =>
        q.isExamQuestion === true &&
        paperKeyFromId(q.id) === paper.id &&
        !excluded.has(q.id)
    )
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
    isPracticeRetake: opts?.practiceRetake === true ? true : undefined,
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
  const excluded = new Set(week24PaperDef(paper.id)?.excludeQuestionIds || []);
  const list = questions
    .filter(
      (q) =>
        q.isExamQuestion === true &&
        paperKeyFromId(q.id) === paper.id &&
        !excluded.has(q.id)
    )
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
