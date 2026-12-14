// Gộp bài nộp từ nhiều nguồn (Redis + cache + Apps Script/Drive + file)
// theo id — bản mới nhất thắng (14/12/2026, khắc phục mất bài nộp khi
// các instance Vercel ghi đè chéo toàn bộ mảng submissions).
//
// Trước đây getSubmissions trả về nguồn ĐẦU TIÊN đọc được (Redis sống thì
// bỏ qua Drive, cache có thì bỏ qua Apps Script...) và persistSubmissions
// ghi đè toàn bộ mảng bằng bản của instance mình (Apps Script còn
// fire-and-forget). Instance A ghi bài HS1, instance B (cache cũ) ghi bài
// HS2 đè lên -> bài HS1 biến khỏi JSON Drive dù Sheet BaiNop vẫn có dòng.
//
// Quy tắc chọn bản thắng cho cùng 1 id:
//  1. Mốc thời gian mới hơn thắng: max(deletedAt, updatedAt, submitTime).
//     Tombstone (deletedAt) mới hơn bài gốc nên bài đã mở lại lượt/xóa
//     không bị nguồn cũ làm hồi sinh.
//  2. Cùng mốc: bản có nhiều details hơn thắng — bản đầy đủ chi tiết
//     thắng bản tóm tắt khôi phục từ Sheet (details rỗng).
//  3. Vẫn hòa: giữ bản gặp sau (nguồn đọc sau trong danh sách).
import type { ExamSubmission } from "@/types/examManagement";

export function submissionVersionTime(s: ExamSubmission): number {
  return Math.max(s.deletedAt || 0, s.updatedAt || 0, s.submitTime || 0);
}

function submissionKey(s: ExamSubmission): string {
  if (s && typeof s.id === "string" && s.id) return `id:${s.id}`;
  // Dữ liệu cũ/hỏng thiếu id: khóa theo examId + studentId để không nhân đôi.
  return `exam:${s?.examId || ""}|student:${s?.studentId || ""}`;
}

function pickWinner(a: ExamSubmission, b: ExamSubmission): ExamSubmission {
  const ta = submissionVersionTime(a);
  const tb = submissionVersionTime(b);
  if (tb !== ta) return tb > ta ? b : a;
  const da = Array.isArray(a.details) ? a.details.length : 0;
  const db = Array.isArray(b.details) ? b.details.length : 0;
  if (db !== da) return db > da ? b : a;
  return b;
}

/** Gộp nhiều danh sách bài nộp thành 1, mới nhất trước, gồm cả tombstone. */
export function mergeSubmissions(
  lists: Array<ExamSubmission[] | null | undefined>
): ExamSubmission[] {
  const byKey = new Map<string, ExamSubmission>();
  for (const list of lists) {
    if (!Array.isArray(list)) continue;
    for (const s of list) {
      if (!s || typeof s !== "object") continue;
      const key = submissionKey(s);
      const existing = byKey.get(key);
      byKey.set(key, existing ? pickWinner(existing, s) : s);
    }
  }
  return [...byKey.values()].sort(
    (a, b) => (b.submitTime || 0) - (a.submitTime || 0)
  );
}

/** Danh sách hiển thị: bỏ tombstone (bài đã mở lại lượt / đã xóa). */
export function visibleSubmissions(
  list: ExamSubmission[]
): ExamSubmission[] {
  return list.filter((s) => !s.deletedAt);
}
