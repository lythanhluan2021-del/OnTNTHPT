import { Question, Subject } from "@/types";

/**
 * M8 (06/12/2026) — Ẩn môn/chủ đề mẫu khỏi sidebar học sinh.
 *
 * Vấn đề: nhiều môn/chủ đề chỉ có 2–4 câu mẫu (thậm chí 0 câu thật) vẫn hiện
 * chung cây bài học với môn chính, HS tưởng có cả môn để ôn, bấm vào chỉ
 * được vài câu mẫu hoặc trắng trơn.
 *
 * Quy tắc ẩn (chỉ áp với HS — role student; admin/giáo viên vẫn thấy đủ):
 *  - Ẩn topic có 0 câu hỏi thật trong bank (đếm từ `questions`, gồm cả câu
 *    nhập thêm từ Drive qua localStorage). Khi thầy nhập thêm câu thật cho
 *    topic đó, topic tự hiện lại với HS mà không cần sửa code.
 *  - Ẩn thêm 5 topic "Chuyên đề bổ trợ" môn Anh: chỉ có 2–4 câu mẫu thật,
 *    không phải tuần học chính trong kế hoạch 36 tuần.
 *  - GIỮ LẠI anh-tuan-10 (Tuần 10: Cụm động từ): chỉ 2 câu thật nhưng là tuần
 *    học chính trong kế hoạch, số câu khai báo (2) khớp đúng số câu thật —
 *    không gây hiểu lầm; thầy quyết sau nếu muốn ẩn nốt.
 *  - GIỮ LẠI ly-tuan-13 (Tuần 13 Vật lí): 28 câu thật.
 *  - Môn nào bị ẩn hết topic thì ẩn luôn cả môn (vd: Toán học 12 — cả 3
 *    topic đều 0 câu thật).
 *
 * Danh sách ẩn đã kiểm chứng ngày 06/12/2026 (đếm thật từ bank, xem prosess.md):
 *  - Toán (toan-12): 3 topic, 0 câu thật → ẩn cả môn.
 *  - Vật lí (vat-ly-12): 35/36 tuần 0 câu thật → chỉ giữ tuần 13 (28 câu).
 *  - Tin: tin-bai-22-thiet-bi-so, tin-bai-23-28-tao-trang-web, tin-giai-de-tong-hop, tin-giai-de-mau (0 câu).
 *  - Anh: 5 topic bổ trợ mẫu (2–4 câu) + 24 tuần chưa có câu thật nào
 *    (T07, T08, T12–T15, T18–T27, T28–T33, T35 — khai 10–40 câu nhưng 0 câu thật).
 *
 * Không xóa topic khỏi bank, không đổi số câu, không động stem/key.
 */

// Các topic mẫu/bổ trợ chỉ có 2–4 câu thật: ẩn với HS dù đã có vài câu.
export const SAMPLE_ONLY_TOPIC_IDS: ReadonlySet<string> = new Set([
  "anh-phonetics",
  "anh-grammar-vocab",
  "anh-communication",
  "anh-sentence-order",
  "anh-reading-comprehension",
]);

export function countQuestionsByTopic(
  questions: Question[]
): Map<string, number> {
  const counts = new Map<string, number>();
  for (const q of questions) {
    counts.set(q.topicId, (counts.get(q.topicId) ?? 0) + 1);
  }
  return counts;
}

export function isTopicVisibleForStudent(
  topicId: string,
  counts: Map<string, number>,
  /** Topic có đề thi thật đăng ký (vd Tuần 24–25) thì hiện dù 0 câu lẻ — HS làm đề, không luyện câu lẻ. */
  paperTopicIds?: ReadonlySet<string>
): boolean {
  if (paperTopicIds?.has(topicId)) return true;
  const realCount = counts.get(topicId) ?? 0;
  if (realCount === 0) return false;
  if (SAMPLE_ONLY_TOPIC_IDS.has(topicId)) return false;
  return true;
}

/** Lọc cây môn học cho HS: bỏ topic mẫu/trống; bỏ luôn môn không còn topic nào. */
export function filterSubjectsForStudent(
  subjects: Subject[],
  questions: Question[],
  paperTopicIds?: ReadonlySet<string>
): Subject[] {
  const counts = countQuestionsByTopic(questions);
  const visible: Subject[] = [];
  for (const subj of subjects) {
    const topics = subj.topics.filter((t) =>
      isTopicVisibleForStudent(t.id, counts, paperTopicIds)
    );
    if (topics.length > 0) visible.push({ ...subj, topics });
  }
  return visible;
}
