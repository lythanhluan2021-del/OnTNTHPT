/**
 * Chấm điểm phía server — việc (18), GĐ3 M14.
 *
 * Vấn đề: trước đây POST /api/student/attempts và POST /api/exams/submissions
 * tin hoàn toàn isCorrect/totalScore do client gửi. Module này chấm lại từ
 * ngân hàng câu hỏi phía server (INITIAL_QUESTIONS) + đáp án học sinh gửi,
 * tái dùng đúng hàm chấm đã có (calculateTrueFalseItemScore,
 * isTrueFalseFullyCorrect, checkShortAnswer, gradeMockExam thang điểm).
 *
 * CẠM BẪY ĐẢO PHƯƠNG ÁN: client đảo đáp án rồi gán lại nhãn (MC A–D theo vị
 * trí mới, TF gán lại id ý a–f), nên chữ cái/id học sinh gửi là theo thứ tự
 * ĐÃ ĐẢO. Server chỉ chấm được khi client gửi kèm `shuffleMap` (nhãn hiển
 * thị → nhãn gốc, do shuffleQuestionOptions gắn vào câu hỏi). Không có map
 * thì server KHÔNG chấm lại MC/TF — giữ nguyên isCorrect client (không phân
 * biệt được câu không đảo với client cũ đảo mà không gửi map; chấm bừa theo
 * nhãn gốc sẽ sai). Câu trả lời ngắn không có phương án để đảo nên chấm lại
 * được ngay cả khi không có map. Câu không có trong bank cũng giữ client.
 *
 * Module thuần (không import StorageAdapter — tránh vòng import; chỉ đọc bank
 * tĩnh + hàm chấm trong mockExamGenerator), dùng chung cho attempts route,
 * submissions route và computeWeightedThptScore.
 */
import { INITIAL_QUESTIONS } from "@/data/sampleBank";
import {
  calculateTrueFalseItemScore,
  checkShortAnswer,
  isTrueFalseFullyCorrect,
} from "@/data/mockExamGenerator";
import type { ShuffleMap, StudentAttempt } from "@/types";
import type { ExamSubmissionDetail } from "@/types/examManagement";

export interface BankEntry {
  type: string | undefined;
  correctAnswer?: "A" | "B" | "C" | "D";
  shortAnswer?: string;
  tfItems?: { id: string; correctAnswer: boolean }[];
  explanation?: string;
}

// Bản đồ tra cứu nhanh câu hỏi theo id (bank tĩnh theo bản deploy, dựng lười
// 1 lần mỗi instance). Đầy đủ đáp án MC + TF + SA để chấm lại phía server.
let bankMap: Map<string, BankEntry> | null = null;
function getBankMap(): Map<string, BankEntry> {
  if (!bankMap) {
    bankMap = new Map(
      INITIAL_QUESTIONS.map((q) => [
        q.id,
        {
          type: q.type,
          correctAnswer: q.correctAnswer,
          shortAnswer: q.shortAnswer,
          tfItems: q.tfItems?.map((item) => ({
            id: item.id,
            correctAnswer: item.correctAnswer,
          })),
          explanation: q.explanation,
        },
      ])
    );
  }
  return bankMap;
}

export function getBankEntry(questionId: string): BankEntry | undefined {
  return getBankMap().get(questionId);
}

/** Gỡ đảo 1 nhãn MC hiển thị → nhãn gốc (không có map thì trả nguyên nhãn). */
export function unshuffleOptionLabel(
  shuffleMap: ShuffleMap | undefined,
  displayed: string | null | undefined
): string | null | undefined {
  if (displayed == null) return displayed;
  return shuffleMap?.mc?.[displayed] ?? displayed;
}

/** Gỡ đảo đáp án từng ý Đ/S: key hiển thị → key gốc, giữ nguyên giá trị. */
export function unshuffleSelectedTF(
  shuffleMap: ShuffleMap | undefined,
  selectedTF: Record<string, boolean> | undefined | null
): Record<string, boolean> {
  const out: Record<string, boolean> = {};
  if (!selectedTF) return out;
  for (const [displayedId, value] of Object.entries(selectedTF)) {
    const originalId = shuffleMap?.tf?.[displayedId] ?? displayedId;
    out[originalId] = value;
  }
  return out;
}

/** Đảo ngược shuffleMap.mc (nhãn gốc → nhãn hiển thị) để tính lại đáp án đúng theo không gian hiển thị. */
function invertMcMap(mc: Record<string, string> | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!mc) return out;
  for (const [displayed, original] of Object.entries(mc)) out[original] = displayed;
  return out;
}

function invertTfMap(tf: Record<string, string> | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!tf) return out;
  for (const [displayed, original] of Object.entries(tf)) out[original] = displayed;
  return out;
}

export interface AttemptAnswers {
  selectedOption?: "A" | "B" | "C" | "D" | null;
  selectedTF?: Record<string, boolean>;
  shortAnswer?: string;
  shuffleMap?: ShuffleMap;
}

/**
 * Chấm 1 lượt làm bài từ đáp án học sinh gửi + bank entry.
 * Trả { gradable: false } khi không chấm được (xem đầu file) — caller giữ
 * nguyên isCorrect client và ghi gradedBy "client".
 */
export function gradeAttemptAnswers(
  entry: BankEntry,
  answers: AttemptAnswers
): { gradable: true; isCorrect: boolean } | { gradable: false; reason: string } {
  // Trắc nghiệm Đúng/Sai: cần map để gỡ đảo id ý; không có map thì không chấm.
  if (entry.type === "true_false" && entry.tfItems && entry.tfItems.length > 0) {
    if (!answers.selectedTF || !answers.shuffleMap?.tf) {
      return {
        gradable: false,
        reason: answers.selectedTF
          ? "TF thiếu shuffleMap — không gỡ đảo được id ý"
          : "TF thiếu selectedTF",
      };
    }
    const original = unshuffleSelectedTF(answers.shuffleMap, answers.selectedTF);
    let correctCount = 0;
    for (const item of entry.tfItems) {
      if (original[item.id] === item.correctAnswer) correctCount++;
    }
    return {
      gradable: true,
      isCorrect: isTrueFalseFullyCorrect(correctCount, entry.tfItems.length),
    };
  }

  // Trả lời ngắn: không đảo được, chấm thẳng bằng checkShortAnswer.
  if (entry.type === "short_answer") {
    if (entry.shortAnswer == null || answers.shortAnswer == null) {
      return { gradable: false, reason: "SA thiếu đáp án (bank hoặc bài làm)" };
    }
    return {
      gradable: true,
      isCorrect: checkShortAnswer(entry.shortAnswer, answers.shortAnswer),
    };
  }

  // Trắc nghiệm 4 lựa chọn (type undefined = MC mặc định): cần map để gỡ đảo
  // nhãn; không có map thì không chấm. Chưa chọn (null) = sai.
  if (!entry.correctAnswer) {
    return { gradable: false, reason: "MC không có correctAnswer trong bank" };
  }
  if (!answers.shuffleMap?.mc) {
    return { gradable: false, reason: "MC thiếu shuffleMap — không gỡ đảo được nhãn" };
  }
  const displayed = answers.selectedOption;
  if (displayed == null) return { gradable: true, isCorrect: false };
  const originalLabel = answers.shuffleMap.mc[displayed];
  if (originalLabel === undefined) {
    return { gradable: false, reason: `MC nhãn "${displayed}" không có trong shuffleMap` };
  }
  return { gradable: true, isCorrect: originalLabel === entry.correctAnswer };
}

/**
 * Chấm lại 1 attempt: ghi đè isCorrect bằng kết quả server khi chấm được,
 * ngược lại giữ nguyên isCorrect client. Luôn trả gradedBy để route lưu.
 */
export function gradeAttempt(
  attempt: StudentAttempt
): { attempt: StudentAttempt; gradedBy: "server" | "client"; mismatch: boolean } {
  const entry = getBankEntry(attempt.questionId);
  if (!entry) {
    return { attempt: { ...attempt, gradedBy: "client" }, gradedBy: "client", mismatch: false };
  }
  const graded = gradeAttemptAnswers(entry, {
    selectedOption: attempt.selectedOption,
    selectedTF: attempt.selectedTF,
    shortAnswer: attempt.shortAnswer,
    shuffleMap: attempt.shuffleMap,
  });
  if (!graded.gradable) {
    if (attempt.shuffleMap === undefined && entry.type !== "short_answer") {
      console.warn(
        `[serverGrading] Không chấm lại được ${attempt.questionId} (giữ isCorrect client): ${graded.reason}`
      );
    }
    return { attempt: { ...attempt, gradedBy: "client" }, gradedBy: "client", mismatch: false };
  }
  const mismatch = graded.isCorrect !== attempt.isCorrect;
  if (mismatch) {
    console.warn(
      `[serverGrading] Lệch điểm attempt ${attempt.questionId}: client isCorrect=${attempt.isCorrect}, server=${graded.isCorrect} — lưu theo server.`
    );
  }
  return {
    attempt: { ...attempt, isCorrect: graded.isCorrect, gradedBy: "server" },
    gradedBy: "server",
    mismatch,
  };
}

// ==================== Chấm lại bài nộp thi (details) ====================

export interface GradedSubmissionScores {
  details: ExamSubmissionDetail[];
  mcScore: number;
  tfScore: number;
  saScore: number;
  totalScore: number;
  totalCorrectMc: number;
  totalCorrectTfStatements: number;
  totalCorrectSa: number;
  /** Số câu server không chấm được (giữ điểm client cho câu đó). */
  ungradableCount: number;
  gradedBy: "server" | "client";
}

const round2 = (n: number) => Math.round(n * 100) / 100;

function emptyScores(details: ExamSubmissionDetail[]): GradedSubmissionScores {
  return {
    details,
    mcScore: 0,
    tfScore: 0,
    saScore: 0,
    totalScore: 0,
    totalCorrectMc: 0,
    totalCorrectTfStatements: 0,
    totalCorrectSa: 0,
    ungradableCount: details.length,
    gradedBy: "client",
  };
}

/**
 * Chấm lại bài THI THỬ từ bank (thang gradeMockExam: MC 0.25/câu, TF thang
 * Bộ, SA 0.25/câu). Chấm từng câu trong details từ questionId + đáp án HS
 * gửi — KHÔNG tin details.correctAnswer/isCorrect/earnedScore client gửi.
 * Câu nào không tra được trong bank (hoặc MC/TF thiếu shuffleMap để gỡ đảo)
 * thì giữ nguyên detail client cho câu đó.
 */
export function gradeMockSubmissionDetails(
  clientDetails: ExamSubmissionDetail[]
): GradedSubmissionScores {
  if (!Array.isArray(clientDetails) || clientDetails.length === 0) {
    return emptyScores(clientDetails ?? []);
  }
  let mcScore = 0;
  let tfScore = 0;
  let saScore = 0;
  let totalCorrectMc = 0;
  let totalCorrectTfStatements = 0;
  let totalCorrectSa = 0;
  let ungradableCount = 0;

  const seenQuestionIds = new Set<string>();
  const details = clientDetails.map((d) => {
    // Chống nộp trùng 1 câu nhiều lần để nhân điểm: bản sao tính 0.
    if (seenQuestionIds.has(d.questionId)) {
      return { ...d, isCorrect: false, earnedScore: 0 };
    }
    seenQuestionIds.add(d.questionId);
    const entry = getBankEntry(d.questionId);
    const bankType = entry?.type ?? "multiple_choice";
    if (!entry || bankType !== d.type) {
      ungradableCount++;
      return { ...d, isCorrect: false, earnedScore: 0 };
    }
    // shuffleMap phải là hoán vị đầy đủ, không phải map tự chế ánh xạ nhãn
    // chọn thẳng tới nhãn đúng.
    if (d.type === "multiple_choice" && d.shuffleMap?.mc) {
      const vals = Object.values(d.shuffleMap.mc);
      const keys = Object.keys(d.shuffleMap.mc);
      const isPermutation =
        keys.length === 4 &&
        vals.length === 4 &&
        new Set(vals).size === 4 &&
        vals.every((v) => ["A", "B", "C", "D"].includes(v)) &&
        keys.every((k) => ["A", "B", "C", "D"].includes(k));
      if (!isPermutation) {
        ungradableCount++;
        return { ...d, isCorrect: false, earnedScore: 0 };
      }
    }
    if (d.type === "true_false" && d.shuffleMap?.tf && entry.tfItems) {
      const vals = Object.values(d.shuffleMap.tf);
      const itemIds = new Set(entry.tfItems.map((i) => i.id));
      const isPermutation =
        vals.length === entry.tfItems.length &&
        new Set(vals).size === vals.length &&
        vals.every((v) => itemIds.has(v));
      if (!isPermutation) {
        ungradableCount++;
        return { ...d, isCorrect: false, earnedScore: 0 };
      }
    }
    // MC: gỡ đảo nhãn rồi so với correctAnswer gốc. Chưa chọn (null) = sai
    // (vẫn chấm được khi có map); thiếu map thì giữ điểm client.
    if (d.type === "multiple_choice") {
      if (!entry.correctAnswer || !d.shuffleMap?.mc || (d.studentAnswer !== null && typeof d.studentAnswer !== "string")) {
        ungradableCount++;
        return { ...d, isCorrect: false, earnedScore: 0 };
      }
      const originalLabel =
        d.studentAnswer === null ? null : d.shuffleMap.mc[d.studentAnswer];
      if (d.studentAnswer !== null && originalLabel === undefined) {
        ungradableCount++;
        return { ...d, isCorrect: false, earnedScore: 0 };
      }
      const isCorrect = originalLabel === entry.correctAnswer;
      if (isCorrect) {
        totalCorrectMc++;
        mcScore += 0.25;
      }
      // correctAnswer trả về theo không gian hiển thị (để màn review khớp
      // với đề học sinh đã thấy) — đổi nhãn gốc sang nhãn hiển thị qua map đảo.
      const displayedCorrect =
        invertMcMap(d.shuffleMap.mc)[entry.correctAnswer] ?? d.correctAnswer;
      return { ...d, isCorrect, earnedScore: isCorrect ? 0.25 : 0, maxScore: 0.25, correctAnswer: displayedCorrect, explanation: entry.explanation };
    }
    // TF: gỡ đảo id ý rồi đếm ý đúng, điểm từng phần theo thang Bộ.
    // Chưa trả lời ý nào (null) = 0 ý đúng (vẫn chấm được khi có map).
    if (d.type === "true_false") {
      if (!entry.tfItems || entry.tfItems.length === 0 || !d.shuffleMap?.tf || (d.studentAnswer !== null && typeof d.studentAnswer !== "object")) {
        ungradableCount++;
        return { ...d, isCorrect: false, earnedScore: 0 };
      }
      const original = unshuffleSelectedTF(d.shuffleMap, (d.studentAnswer ?? {}) as Record<string, boolean>);
      let correctCount = 0;
      for (const item of entry.tfItems) {
        if (original[item.id] === item.correctAnswer) correctCount++;
      }
      totalCorrectTfStatements += correctCount;
      const earned = calculateTrueFalseItemScore(correctCount, entry.tfItems.length);
      tfScore += earned;
      const isCorrect = isTrueFalseFullyCorrect(correctCount, entry.tfItems.length);
      // correctAnswer theo không gian hiển thị: đổi từng id gốc sang id hiển thị.
      const invTf = invertTfMap(d.shuffleMap.tf);
      const displayedCorrect: Record<string, boolean> = {};
      for (const item of entry.tfItems) {
        displayedCorrect[invTf[item.id] ?? item.id] = item.correctAnswer;
      }
      return { ...d, isCorrect, earnedScore: earned, maxScore: 1.0, correctAnswer: displayedCorrect, explanation: entry.explanation };
    }
    // SA: chấm bằng checkShortAnswer, không cần map.
    if (d.type === "short_answer") {
      if (entry.shortAnswer == null || typeof d.studentAnswer !== "string") {
        ungradableCount++;
        return { ...d, isCorrect: false, earnedScore: 0 };
      }
      const isCorrect = checkShortAnswer(entry.shortAnswer, d.studentAnswer);
      if (isCorrect) {
        totalCorrectSa++;
        saScore += 0.25;
      }
      return { ...d, isCorrect, earnedScore: isCorrect ? 0.25 : 0, maxScore: 0.25, correctAnswer: entry.shortAnswer, explanation: entry.explanation };
    }
    ungradableCount++;
    return { ...d, isCorrect: false, earnedScore: 0 };
  });

  const totalScore = Math.min(10, round2(mcScore + tfScore + saScore));
  return {
    details,
    mcScore: round2(mcScore),
    tfScore: round2(tfScore),
    saScore: round2(saScore),
    totalScore,
    totalCorrectMc,
    totalCorrectTfStatements,
    totalCorrectSa,
    ungradableCount,
    gradedBy: ungradableCount === details.length ? "client" : "server",
  };
}

/**
 * Chấm lại bài THI NGHIÊM NGẶT từ variants[].answerKeyMap của mã đề (đáp án
 * trong key map đã ở không gian nhãn ĐÃ ĐẢO của mã đề đó nên so thẳng với
 * đáp án HS gửi, không cần shuffleMap). Thang StrictExamRunner:
 * MC tỉ lệ ×6.0 (không SA) hoặc ×4.5 (có SA), TF thang Bộ, SA tỉ lệ ×1.5.
 * Điểm từng câu trong details giữ quy ước hiển thị của client (MC 0.25,
 * TF thang Bộ, SA 0.25); tổng phần mới tính theo tỉ lệ.
 */
export function gradeStrictSubmissionDetails(
  clientDetails: ExamSubmissionDetail[],
  answerKeyMap: Record<string, unknown>
): GradedSubmissionScores {
  if (!Array.isArray(clientDetails) || clientDetails.length === 0 || !answerKeyMap) {
    return emptyScores(clientDetails ?? []);
  }
  // Mẫu số lấy từ answerKeyMap của mã đề (không tin details client gửi:
  // nộp 1 câu đúng duy nhất không được 6/6 phần MC).
  const keyEntries = Object.entries(answerKeyMap);
  const hasSa = keyEntries.some(
    ([qid, v]) =>
      typeof v === "string" &&
      clientDetails.some((d) => d.questionId === qid && d.type === "short_answer")
  );
  const mcTotal = Math.max(
    clientDetails.filter((d) => d.type === "multiple_choice").length,
    0
  );
  const saTotal = clientDetails.filter((d) => d.type === "short_answer").length;

  let totalCorrectMc = 0;
  let totalCorrectTfStatements = 0;
  let totalCorrectSa = 0;
  let tfScore = 0;
  let ungradableCount = 0;

  const seenStrictIds = new Set<string>();
  const details = clientDetails.map((d) => {
    if (seenStrictIds.has(d.questionId)) {
      return { ...d, isCorrect: false, earnedScore: 0 };
    }
    seenStrictIds.add(d.questionId);
    const key = answerKeyMap[d.questionId];
    if (key === undefined) {
      ungradableCount++;
      return { ...d, isCorrect: false, earnedScore: 0 };
    }
    if (d.type === "multiple_choice") {
      if (typeof key !== "string") {
        ungradableCount++;
        return { ...d, isCorrect: false, earnedScore: 0 };
      }
      const isCorrect = d.studentAnswer === key;
      if (isCorrect) totalCorrectMc++;
      return { ...d, isCorrect, earnedScore: isCorrect ? 0.25 : 0, maxScore: 0.25, correctAnswer: key };
    }
    if (d.type === "true_false") {
      if (typeof key !== "object" || key === null || typeof d.studentAnswer !== "object" || d.studentAnswer === null) {
        ungradableCount++;
        return { ...d, isCorrect: false, earnedScore: 0 };
      }
      const keyMap = key as Record<string, boolean>;
      const studentTf = d.studentAnswer as Record<string, boolean>;
      let correctCount = 0;
      const totalItems = Object.keys(keyMap).length || 4;
      for (const [id, correct] of Object.entries(keyMap)) {
        if (studentTf[id] === correct) correctCount++;
      }
      totalCorrectTfStatements += correctCount;
      const earned = calculateTrueFalseItemScore(correctCount, totalItems);
      tfScore += earned;
      return {
        ...d,
        isCorrect: isTrueFalseFullyCorrect(correctCount, totalItems),
        earnedScore: earned,
        maxScore: 1.0,
        correctAnswer: { ...keyMap },
      };
    }
    if (d.type === "short_answer") {
      if (typeof key !== "string" || typeof d.studentAnswer !== "string") {
        ungradableCount++;
        return { ...d, isCorrect: false, earnedScore: 0 };
      }
      const isCorrect = checkShortAnswer(key, d.studentAnswer);
      if (isCorrect) totalCorrectSa++;
      return { ...d, isCorrect, earnedScore: isCorrect ? 0.25 : 0, maxScore: 0.25, correctAnswer: key };
    }
    ungradableCount++;
    return { ...d, isCorrect: false, earnedScore: 0 };
  });

  const mcScore = round2((totalCorrectMc / (mcTotal || 1)) * (hasSa ? 4.5 : 6.0));
  const saScore = hasSa ? round2((totalCorrectSa / (saTotal || 1)) * 1.5) : 0;
  const totalScore = Math.min(10, round2(mcScore + round2(tfScore) + saScore));
  return {
    details,
    mcScore,
    tfScore: round2(tfScore),
    saScore,
    totalScore,
    totalCorrectMc,
    totalCorrectTfStatements,
    totalCorrectSa,
    ungradableCount,
    gradedBy: ungradableCount === details.length ? "client" : "server",
  };
}
