/**
 * Thống kê thi thử Tuần 24–25 — hàm thuần, tính từ bài nộp server + bank.
 * Dùng chung cho bảng báo cáo của thầy (Week24AdminPanel) và bảng xếp hạng
 * công khai (route /api/exams/week24?view=leaderboard).
 */
import type { Question } from "@/types";
import type { ExamSubmission } from "@/types/examManagement";
import type { Week24PaperDef } from "./week24Papers";

export interface Week24PaperStats {
  paperId: string;
  title: string;
  participants: number;
  submittedCount: number;
  averageScore: number | null;
  highestScore: number | null;
  lowestScore: number | null;
  /** Phân bố điểm theo 4 mức thầy dùng: <5 / 5–6,5 / 6,5–8 / ≥8. */
  distribution: { under5: number; from5to65: number; from65to8: number; from8: number };
  /** 5 câu cả lớp sai nhiều nhất (theo bài nộp). */
  mostMissed: {
    questionId: string;
    content: string;
    topicName: string;
    wrongRate: number;
    totalAttempts: number;
  }[];
  /** Chuyên đề cả lớp yếu nhất trong đề này (tỉ lệ đúng thấp nhất). */
  weakestTopic: { topicId: string; topicName: string; accuracy: number } | null;
  /** Học sinh có nguy cơ: điểm < 5, rời màn hình ≥ 3 lần, hoặc bị đình chỉ. */
  atRisk: { studentId: string; studentName: string; className: string; score: number; reason: string }[];
}

export interface Week24LeaderboardRow {
  studentId: string;
  studentName: string;
  className: string;
  score: number;
  submitTime: number;
  tabSwitchCount: number;
}

/** Chỉ lấy bài nộp thi thử của 1 đề Tuần 24–25 (loại đề trộn ngẫu nhiên + đề nghiêm ngặt). */
export function week24SubmissionsForPaper(
  submissions: ExamSubmission[],
  paperId: string
): ExamSubmission[] {
  return submissions.filter(
    (s) =>
      s.paperId === paperId &&
      (s.examKind ?? "mock") === "mock" &&
      s.isPracticeRetake !== true
  );
}

/** Bài chính thức (lần đầu) mỗi học sinh ở 1 đề — thi lại để luyện không tính. */
export function buildWeek24Leaderboard(
  submissions: ExamSubmission[],
  paperId: string
): Week24LeaderboardRow[] {
  const best = new Map<string, Week24LeaderboardRow>();
  for (const s of week24SubmissionsForPaper(submissions, paperId)) {
    const prev = best.get(s.studentId);
    if (!prev || s.submitTime < prev.submitTime) {
      best.set(s.studentId, {
        studentId: s.studentId,
        studentName: s.studentName,
        className: s.className,
        score: s.totalScore,
        submitTime: s.submitTime,
        tabSwitchCount: s.tabSwitchCount,
      });
    }
  }
  return [...best.values()].sort((a, b) => b.score - a.score || a.submitTime - b.submitTime);
}

export function classAverageForPaper(
  submissions: ExamSubmission[],
  paperId: string
): number | null {
  const rows = buildWeek24Leaderboard(submissions, paperId);
  if (rows.length === 0) return null;
  return Math.round((rows.reduce((a, r) => a + r.score, 0) / rows.length) * 100) / 100;
}

export function buildWeek24PaperStats(
  submissions: ExamSubmission[],
  questions: Question[],
  def: Week24PaperDef
): Week24PaperStats {
  const list = week24SubmissionsForPaper(submissions, def.id);
  const byId = new Map(questions.map((q) => [q.id, q]));
  const board = buildWeek24Leaderboard(submissions, def.id);

  const distribution = { under5: 0, from5to65: 0, from65to8: 0, from8: 0 };
  for (const r of board) {
    if (r.score < 5) distribution.under5++;
    else if (r.score < 6.5) distribution.from5to65++;
    else if (r.score < 8) distribution.from65to8++;
    else distribution.from8++;
  }

  // Câu sai nhiều nhất + chuyên đề yếu nhất (tính trên mọi bài nộp, không chỉ bài cao nhất).
  const perQuestion = new Map<string, { wrong: number; total: number }>();
  const perTopic = new Map<string, { correct: number; total: number; name: string }>();
  for (const s of list) {
    for (const d of s.details || []) {
      const q = byId.get(d.questionId);
      const agg = perQuestion.get(d.questionId) || { wrong: 0, total: 0 };
      agg.total++;
      if (!d.isCorrect) agg.wrong++;
      perQuestion.set(d.questionId, agg);
      if (q) {
        const t = perTopic.get(q.topicId) || { correct: 0, total: 0, name: q.topicName };
        t.total++;
        if (d.isCorrect) t.correct++;
        perTopic.set(q.topicId, t);
      }
    }
  }
  const mostMissed = [...perQuestion.entries()]
    .filter(([, v]) => v.total > 0)
    .map(([questionId, v]) => {
      const q = byId.get(questionId);
      return {
        questionId,
        content: q ? q.content.slice(0, 80) : questionId,
        topicName: q ? q.topicName : "",
        wrongRate: Math.round((v.wrong / v.total) * 100),
        totalAttempts: v.total,
      };
    })
    .sort((a, b) => b.wrongRate - a.wrongRate || b.totalAttempts - a.totalAttempts)
    .slice(0, 5);

  let weakestTopic: Week24PaperStats["weakestTopic"] = null;
  for (const [topicId, v] of perTopic.entries()) {
    if (v.total < 3) continue;
    const acc = Math.round((v.correct / v.total) * 100);
    if (!weakestTopic || acc < weakestTopic.accuracy) {
      weakestTopic = { topicId, topicName: v.name, accuracy: acc };
    }
  }

  const atRisk = board
    .filter((r) => r.score < 5 || r.tabSwitchCount >= 3)
    .map((r) => ({
      studentId: r.studentId,
      studentName: r.studentName,
      className: r.className,
      score: r.score,
      reason:
        r.score < 5 && r.tabSwitchCount >= 3
          ? "Điểm dưới 5 và rời màn hình nhiều"
          : r.score < 5
            ? "Điểm dưới 5"
            : "Rời màn hình ≥ 3 lần",
    }));

  const scores = board.map((r) => r.score);
  return {
    paperId: def.id,
    title: def.title,
    participants: board.length,
    submittedCount: list.length,
    averageScore: scores.length
      ? Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 100) / 100
      : null,
    highestScore: scores.length ? Math.max(...scores) : null,
    lowestScore: scores.length ? Math.min(...scores) : null,
    distribution,
    mostMissed,
    weakestTopic,
    atRisk,
  };
}
