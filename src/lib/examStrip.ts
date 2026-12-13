/**
 * Lược đề thi nghiêm ngặt cho học sinh — việc (19), GĐ3 M15.
 *
 * Vấn đề: GET /api/exams trước đây trả nguyên đề cho HS, gồm `examPassword`,
 * `correctAnswer`/`correctOptionId`, `shortAnswer`, `explanation`,
 * `tfItems[].correctAnswer`, `statements[].isCorrect` và toàn bộ
 * `variants[].answerKeyMap`. HS mở DevTools là thấy đáp án + mật khẩu.
 *
 * Cách làm (module thuần, không import StorageAdapter — dùng được cả phía
 * server lẫn client cho đường dự phòng localStorage ở page.tsx):
 * - Gán mã đề phía server theo đúng công thức băm client cũ dùng
 *   (`studentId % variants.length`) để HS nhận đúng mã đề như trước.
 * - Chỉ trả 1 variant đã gán: `questions` là câu hỏi của đúng variant đó,
 *   đã lược mọi trường đáp án/lời giải; kèm `assignedVariantCode`.
 * - Đề không có variants thì lược trực tiếp `questions` của đề.
 * - Admin KHÔNG dùng module này (GET admin giữ nguyên đầy đủ).
 *
 * Thi thử Tuần 24–25 (13/12/2026) cũng dùng module này: API máy chủ dựng
 * đề đã trộn rồi lược đáp án/lời giải/gợi ý trước khi gửi học sinh, chấm
 * phía máy chủ. Luyện tập/Thử sức thường vẫn dùng ngân hàng phía client nên
 * đáp án của các câu đó vẫn nằm trong bundle — phạm vi chưa sạch, xem
 * prosess.md.
 */
import type { MockExamQuestion } from "@/types";
import type { ExamDefinition, ExamVariant } from "@/types/examManagement";

/**
 * Cùng công thức StrictExamRunner + submissions route dùng để gán mã đề
 * (băm studentId rồi chia dư theo số mã đề). Giữ nguyên để HS nhận đúng mã
 * đề như trước khi chuyển bước gán sang server.
 */
export function pickVariantForStudent(
  variants: ExamVariant[],
  studentId: string
): ExamVariant | null {
  if (!variants || variants.length === 0) return null;
  let hash = 0;
  for (let i = 0; i < studentId.length; i++) {
    hash = (hash << 5) - hash + studentId.charCodeAt(i);
    hash |= 0;
  }
  return variants[Math.abs(hash) % variants.length];
}

/** Lược mọi trường lộ đáp án/lời giải khỏi 1 câu hỏi (giữ stem/phương án/ý). */
export function stripQuestionForStudent(
  q: MockExamQuestion,
  opts?: { keepShuffleMap?: boolean }
): MockExamQuestion {
  const {
    correctAnswer: _correctAnswer,
    correctOptionId: _correctOptionId,
    shortAnswer: _shortAnswer,
    explanation: _explanation,
    hints: _hints,
    shuffleMap,
    ...rest
  } = q as MockExamQuestion & {
    correctAnswer?: unknown;
    correctOptionId?: unknown;
    shortAnswer?: unknown;
    explanation?: unknown;
    hints?: unknown;
  };
  return {
    ...rest,
    // shuffleMap chỉ là bản đồ nhãn hiển thị -> nhãn gốc, không chứa đáp án;
    // thi thử Tuần 24–25 giữ lại để máy chủ gỡ đảo khi chấm. Đề nghiêm ngặt
    // không cần nên mặc định vẫn lược.
    ...(opts?.keepShuffleMap && shuffleMap ? { shuffleMap } : {}),
    // Phương án chỉ giữ nội dung hiển thị (id/content/ảnh).
    options: q.options?.map((opt) => ({
      id: opt.id,
      content: opt.content,
      ...(opt.imageUrl ? { imageUrl: opt.imageUrl } : {}),
    })),
    // Ý Đúng/Sai chỉ giữ nội dung — bỏ isCorrect/correctAnswer.
    statements: q.statements?.map((st) => ({ id: st.id, content: st.content })),
    tfItems: q.tfItems?.map((it) => ({ id: it.id, content: it.content })),
  } as MockExamQuestion;
}

/**
 * Lược 1 đề cho HS: bỏ `examPassword`, `classRosters`, toàn bộ `variants`
 * (+ `answerKeyMap`), chỉ trả câu hỏi (đã lược) của đúng variant đã gán
 * kèm `assignedVariantCode`. Đề không có variants thì lược trực tiếp
 * `questions` của đề, mã đề mặc định "101" như client cũ.
 */
export function stripExamForStudent(
  exam: ExamDefinition,
  studentId: string
): ExamDefinition {
  const {
    examPassword: _examPassword,
    classRosters: _classRosters,
    variants,
    ...rest
  } = exam;
  const assigned = pickVariantForStudent(variants ?? [], studentId);
  const sourceQuestions = assigned ? assigned.questions : exam.questions;
  return {
    ...rest,
    assignedVariantCode: assigned ? assigned.code : "101",
    questions: (sourceQuestions ?? []).map((q) => stripQuestionForStudent(q)),
  };
}
