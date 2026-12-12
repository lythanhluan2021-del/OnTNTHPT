import { Question, MockExam, MockExamQuestion, ExamResult, ExamAnswerState } from "@/types";
import { shuffleQuestionOptions } from "@/lib/questionShuffler";

/**
 * Sinh một đề thi thử Tốt nghiệp THPT chuẩn ma trận Bộ GD&ĐT
 * Cấu trúc: 24 câu MC (Phần 1) + 4 câu TF (Phần 2)
 * (Hàm này chỉ dùng cho môn Tin học — subjectId ghi cứng "tin-hoc-12" — mà
 * Tin không có câu trả lời ngắn trong ngân hàng nên Phần III không áp ở đây;
 * đề thi thử theo môn có Phần III nằm ở generateMockExamForSubject.)
 */
export function generateMockExam(
  allQuestions: Question[],
  customTitle: string = "Đề thi thử Tốt nghiệp THPT 2027 - Môn Tin học (Đề số 1)"
): MockExam {
  // Lọc riêng MC và TF (mọi câu TF từ 4 ý trở lên đều được vào đề thi thử —
  // trước đây chỉ lấy đúng 4 ý nên TF-017 (5 ý) và CD3 TF-154 (6 ý) không bao giờ vào đề).
  // Câu trả lời ngắn (short_answer, Phần III) không vào hàm này vì hàm chỉ
  // phục vụ môn Tin (không có câu trả lời ngắn) — xem generateMockExamForSubject.
  const mcPool = allQuestions.filter((q) => q.type !== "true_false" && q.type !== "short_answer");
  const tfPool = allQuestions.filter((q) => q.type === "true_false" && q.tfItems && q.tfItems.length >= 4);

  // Hàm xáo trộn ngẫu nhiên Fisher-Yates
  const shuffle = <T>(arr: T[]): T[] => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const shuffledMc = shuffle(mcPool);
  const shuffledTf = shuffle(tfPool);

  // Chọn 24 câu MC và đảo ngẫu nhiên phương án A, B, C, D
  const selectedMc: MockExamQuestion[] = shuffledMc.slice(0, 24).map((q, idx) => ({
    ...shuffleQuestionOptions(q),
    examIndex: idx + 1,
    part: "mc",
  }));

  // Chọn 4 câu TF và đảo ngẫu nhiên các ý a, b, c, d (câu 5–6 ý: a–e, a–f)
  const selectedTf: MockExamQuestion[] = shuffledTf.slice(0, 4).map((q, idx) => ({
    ...shuffleQuestionOptions(q),
    examIndex: selectedMc.length + idx + 1,
    part: "tf",
  }));

  const allExamQuestions = [...selectedMc, ...selectedTf];

  return {
    id: "exam-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
    title: customTitle,
    subjectId: "tin-hoc-12",
    durationMinutes: 50,
    totalQuestions: allExamQuestions.length,
    questions: allExamQuestions,
    createdAt: Date.now(),
  };
}

/**
 * Thang điểm cho dạng câu hỏi Đúng/Sai (Phần 2) — HÀM DÙNG CHUNG cho cả
 * thi thử (mockExamGenerator), thi chính thức (StrictExamRunner) và luyện
 * tập (QuestionCard) để không lệch nhau.
 * - Câu 4 ý: thang chuẩn Bộ GD&ĐT — Đúng 1 ý: 0.1đ | 2 ý: 0.25đ | 3 ý: 0.5đ | 4 ý: 1.0đ.
 * - Câu 5–6 ý (vd TF-017 5 ý, CD3 TF-154 6 ý): Bộ chưa ban hành thang riêng
 *   nên tính theo tỉ lệ (số ý đúng / tổng số ý, làm tròn 2 chữ số; đúng hết = 1.0đ).
 *   Ví dụ: 5 ý đúng 3 = 0.6; 6 ý đúng 5 ≈ 0.83.
 */
export function calculateTrueFalseItemScore(correctCount: number, totalItems = 4): number {
  const total = Math.max(1, Math.floor(totalItems) || 4);
  const correct = Math.max(0, Math.min(correctCount, total));

  if (total === 4) {
    switch (correct) {
      case 1:
        return 0.1;
      case 2:
        return 0.25;
      case 3:
        return 0.5;
      case 4:
        return 1.0;
      default:
        return 0.0;
    }
  }

  // Câu 5 ý, 6 ý (và các trường hợp khác): tỉ lệ, làm tròn 2 chữ số
  return Math.round((correct / total) * 100) / 100;
}

/** Câu Đúng/Sai được tính là "đúng" khi đúng hết số ý của câu đó (4, 5 hay 6 ý). */
export function isTrueFalseFullyCorrect(correctCount: number, totalItems: number): boolean {
  return correctCount === Math.max(1, Math.floor(totalItems) || 4);
}

/**
 * Chấm câu trả lời ngắn (Phần III: Toán/Lí/Hóa/Sinh) — HÀM DÙNG CHUNG cho
 * luyện tập (page.tsx) để không lệch nhau. Quy tắc chấm (thầy chốt 04/12/2026):
 * - Chuẩn hóa cả 2 phía: cắt khoảng trắng 2 đầu, dấu phẩy thập phân kiểu Việt
 *   (",") đổi thành dấu chấm ("."), bỏ khoảng trắng trong số.
 * - Nếu cả đáp án đúng và đáp án học sinh đều đọc được thành số thì chấp nhận
 *   khi |học sinh − đáp án| ≤ 0.01 (cho phép sai số làm tròn ở chữ số thập
 *   phân thứ 2, vd đề yêu cầu làm tròn 2 chữ số như Q-LY-T13-SA-01 "2,67").
 * - Còn lại (đáp án không phải số): yêu cầu khớp chính xác sau khi chuẩn hóa.
 */
export function normalizeShortAnswer(value: string | undefined | null): string {
  return (value ?? "").trim().replace(/,/g, ".").replace(/\s+/g, "");
}

export function checkShortAnswer(expected: string | undefined | null, given: string | undefined | null): boolean {
  const exp = normalizeShortAnswer(expected);
  const got = normalizeShortAnswer(given);
  if (!exp || !got) return false;
  const expNum = Number(exp);
  const gotNum = Number(got);
  if (Number.isFinite(expNum) && Number.isFinite(gotNum)) {
    // +1e-9: tranh sai so so thuc nhi phan (vd |2.68 - 2.67| = 0.010000000000000009
    // vuot 0.01 neu so thang) — dung sai cho phep van la 0.01 nhu thay da chot.
    return Math.abs(gotNum - expNum) <= 0.01 + 1e-9;
  }
  return got === exp;
}

/**
 * Chấm điểm toàn diện bài thi thử THPT theo thang điểm 10.0
 * - Môn không có Phần III: MC 24×0.25 + TF 4×1.0 = 6.0 + 4.0 = 10.0 (như trước).
 * - Môn có Phần III (chuẩn Bộ): MC 18×0.25 + TF 4×1.0 + SA 6×0.25 = 4.5 + 4.0 + 1.5 = 10.0.
 * Mỗi nhánh chấm theo đúng `part` của câu — câu trả lời ngắn KHÔNG BAO GIỜ
 * rơi vào nhánh TF (nhánh TF chỉ chạy khi part === "tf").
 */
export function gradeMockExam(
  exam: MockExam,
  answers: ExamAnswerState,
  studentName: string,
  className?: string,
  startTime: number = Date.now(),
  endTime: number = Date.now(),
  tabSwitchCount: number = 0
): ExamResult {
  let mcScore = 0;
  let tfScore = 0;
  let saScore = 0;
  let totalCorrectMc = 0;
  let totalCorrectTfStatements = 0;
  let totalCorrectSa = 0;

  const details: ExamResult["details"] = [];

  exam.questions.forEach((q) => {
    if (q.part === "mc") {
      const studentAns = answers.mcAnswers[q.id] || null;
      const isCorrect = studentAns === q.correctAnswer;
      const earned = isCorrect ? 0.25 : 0;
      if (isCorrect) totalCorrectMc++;
      mcScore += earned;

      details.push({
        questionId: q.id,
        type: "multiple_choice",
        studentAnswer: studentAns,
        correctAnswer: q.correctAnswer,
        isCorrect,
        earnedScore: earned,
        maxScore: 0.25,
        // Việc (18): mang theo bản đồ đảo để server gỡ đảo khi chấm lại
        // bài thi thử (q đã đảo bởi generateMockExam qua shuffleQuestionOptions).
        shuffleMap: q.shuffleMap,
      });
    } else if (q.part === "sa") {
      // Phần 3: Trả lời ngắn — chấm bằng checkShortAnswer (cùng quy tắc với
      // luyện tập: chuẩn hóa dấu phẩy/dấu chấm, số thì sai số ≤ 0.01).
      const studentAns = answers.saAnswers?.[q.id] ?? "";
      const isCorrect = checkShortAnswer(q.shortAnswer, studentAns);
      const earned = isCorrect ? 0.25 : 0;
      if (isCorrect) totalCorrectSa++;
      saScore += earned;

      details.push({
        questionId: q.id,
        type: "short_answer",
        studentAnswer: studentAns,
        correctAnswer: q.shortAnswer,
        isCorrect,
        earnedScore: earned,
        maxScore: 0.25,
        shuffleMap: q.shuffleMap,
      });
    } else {
      // Phần 2: Đúng / Sai
      const studentTf = answers.tfAnswers[q.id] || {};
      const tfItems = q.tfItems || [];
      let correctInThisQuestion = 0;

      tfItems.forEach((it) => {
        if (studentTf[it.id] === it.correctAnswer) {
          correctInThisQuestion++;
          totalCorrectTfStatements++;
        }
      });

      const earned = calculateTrueFalseItemScore(correctInThisQuestion, tfItems.length);
      tfScore += earned;

      details.push({
        questionId: q.id,
        type: "true_false",
        studentAnswer: studentTf,
        correctAnswer: tfItems.reduce((acc, it) => ({ ...acc, [it.id]: it.correctAnswer }), {}),
        isCorrect: isTrueFalseFullyCorrect(correctInThisQuestion, tfItems.length),
        earnedScore: earned,
        maxScore: 1.0,
        shuffleMap: q.shuffleMap,
      });
    }
  });

  const rawTotal = mcScore + tfScore + saScore;
  const roundedTotal = Math.round(rawTotal * 100) / 100;

  return {
    examId: exam.id,
    examTitle: exam.title,
    // Mã đề gốc để tra 1 lần làm/đề + trạng thái mở đáp án (Tuần 24–25).
    paperId: exam.paperId,
    isPracticeRetake: exam.isPracticeRetake === true ? true : undefined,
    studentName,
    className,
    startTime,
    endTime,
    timeSpentSeconds: Math.max(1, Math.round((endTime - startTime) / 1000)),
    tabSwitchCount,
    mcScore: Math.round(mcScore * 100) / 100,
    tfScore: Math.round(tfScore * 100) / 100,
    saScore: Math.round(saScore * 100) / 100,
    totalScore: roundedTotal,
    totalCorrectMc,
    totalCorrectTfStatements,
    totalCorrectSa,
    details,
  };
}
