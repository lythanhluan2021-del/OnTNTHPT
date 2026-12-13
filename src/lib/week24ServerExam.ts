/**
 * Dựng đề thi thử Tuần 24–25 phía máy chủ (13/12/2026).
 *
 * Trước đây client tự dựng đề từ INITIAL_QUESTIONS nên correctAnswer,
 * tfItems[].correctAnswer, explanation và hints nằm trong state/localStorage
 * của học sinh suốt buổi thi. Nay API gọi hàm này: trộn câu/phương án bằng
 * logic cũ, sau đó lược mọi trường đáp án/lời giải/gợi ý trước khi trả về.
 * Chỉ giữ shuffleMap (bản đồ nhãn hiển thị -> nhãn gốc) để máy chủ gỡ đảo
 * khi chấm; bản đồ này tự nó không cho biết nhãn nào đúng.
 *
 * LƯU Ý: module này chỉ được import từ API route. Import từ client sẽ kéo
 * ngân hàng đầy đủ đáp án vào bundle trình duyệt.
 */
import { INITIAL_QUESTIONS } from "@/data/sampleBank";
import { buildWeek24Exam, listWeek24Papers } from "@/lib/coachEngine";
import { stripQuestionForStudent } from "@/lib/examStrip";
import type { MockExam } from "@/types";

export function buildWeek24ExamForStudent(
  paperId: string,
  practiceRetake: boolean
): MockExam | null {
  const paper = listWeek24Papers(INITIAL_QUESTIONS).find((p) => p.id === paperId);
  if (!paper || paper.total === 0) return null;
  const exam = buildWeek24Exam(INITIAL_QUESTIONS, paper, "Tin học", {
    practiceRetake,
  });
  if (!exam) return null;
  return {
    ...exam,
    questions: exam.questions.map((q) =>
      stripQuestionForStudent(q, { keepShuffleMap: true })
    ),
  };
}
