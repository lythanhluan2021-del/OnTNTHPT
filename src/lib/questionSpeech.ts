// Xây dựng văn bản ĐỌC ĐỀ cho giọng đọc SINO — phạm vi do thầy chốt 21:50
// ngày 03/12/2026: CHỈ ĐỌC ĐÚNG PHẦN CÂU HỎI (đề bài), không đọc đáp án,
// không đọc các phương án/ý, KHÔNG thêm bất kỳ từ nào ngoài nội dung câu hỏi
// (không "Câu số N", không "Phương án A", không câu kết).
// - KHÔNG đọc lời giải (explanation), KHÔNG đọc gợi ý (hints), KHÔNG đọc lý thuyết.
// - Văn bản trả về vẫn đi qua normalizeTextForSpeech (ttsManager) trước khi gửi
//   lên API TTS để làm sạch LaTeX/HTML/mã code — chỉ làm nội dung đọc được thành
//   tiếng (vd "*" thành "nhân"), không thêm nội dung mới.
// - Đọc CHỈ đề bài còn làm văn bản ngắn lại (thường 1 đoạn ≤600 ký tự = 1 lượt
//   gọi Gemini thay vì 2–4 đoạn nối tiếp như khi đọc cả phương án) nên giọng
//   đọc lên nhanh hơn hẳn.
import type { Question } from "@/types";

export function buildQuestionSpeechText(question: Question | undefined | null): string {
  if (!question?.content) return "";
  return question.content.trim();
}
