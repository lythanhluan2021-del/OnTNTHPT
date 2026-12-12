/**
 * Thi lại để luyện đề thi thử Tuần 24–25 (thầy duyệt 12/12/2026 tối).
 *
 * Quy tắc: điểm chính thức là bài nộp ĐẦU TIÊN của học sinh ở mỗi đề.
 * Học sinh được tự thi lại để luyện, nhưng lần luyện lại KHÔNG ghi đè
 * điểm chính thức, không vào báo cáo lớp / xếp hạng / điểm ước lượng.
 *
 * Cách an toàn nhất theo kiến trúc hiện tại: bài luyện lại chỉ được máy
 * chủ chấm và trả kết quả, KHÔNG lưu vào kho bài nộp (submissions) —
 * mọi thống kê chính thức đều tính từ kho đó nên tự động không bị ảnh
 * hưởng, và không có đường nào ghi đè bài chính thức.
 *
 * Máy chủ tự quyết định dựa trên kho bài nộp, KHÔNG tin cờ client gửi:
 * - Chưa có bài chính thức + client không khai luyện lại → chính thức.
 * - Đã có bài chính thức → mọi bài nộp tiếp theo đều là luyện lại
 *   (kể cả client gửi lén như bài chính thức, dùng lại examId cũ...).
 * - Chưa có bài chính thức mà client khai luyện lại → từ chối: không
 *   cho luyện xem trước đề rồi mới thi chính thức.
 * Giáo viên mở lại lượt chính thức (xóa bài cũ) thì bài nộp kế tiếp lại
 * là chính thức như cũ.
 */
import type { ExamSubmission } from "@/types/examManagement";

export type Week24SubmissionDecision =
  | { kind: "official" }
  | { kind: "practice"; officialScore: number; officialSubmitTime: number }
  | { kind: "reject-practice-before-official" };

/** Bài nộp chính thức của 1 HS ở 1 đề Tuần 24–25 (bài đầu tiên theo giờ nộp). */
export function findOfficialWeek24Submission(
  submissions: ExamSubmission[],
  paperId: string,
  studentId: string
): ExamSubmission | null {
  const mine = submissions
    .filter(
      (s) =>
        s.paperId === paperId &&
        s.studentId === studentId &&
        (s.examKind ?? "mock") === "mock" &&
        s.isPracticeRetake !== true
    )
    .sort((a, b) => a.submitTime - b.submitTime);
  return mine[0] ?? null;
}

export function decideWeek24Submission(
  submissions: ExamSubmission[],
  paperId: string,
  studentId: string,
  clientDeclaredPractice: boolean
): Week24SubmissionDecision {
  const official = findOfficialWeek24Submission(submissions, paperId, studentId);
  if (official) {
    return {
      kind: "practice",
      officialScore: official.totalScore,
      officialSubmitTime: official.submitTime,
    };
  }
  if (clientDeclaredPractice) {
    return { kind: "reject-practice-before-official" };
  }
  return { kind: "official" };
}
