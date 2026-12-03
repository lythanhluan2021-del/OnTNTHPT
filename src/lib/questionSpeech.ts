// Xây dựng văn bản ĐỌC ĐỀ cho giọng đọc SINO — phạm vi duy nhất của TTS:
// khi mở 1 câu hỏi, đọc to ĐỀ BÀI + CÁC PHƯƠNG ÁN (MC: A/B/C/D; TF: từng ý
// a/b/c/d...) để học sinh chỉ cần nghe rồi chọn đáp án.
// - KHÔNG đọc lời giải (explanation), KHÔNG đọc gợi ý (hints), KHÔNG đọc lý thuyết.
// - KHÔNG tiết lộ đáp án đúng: chỉ đọc nội dung các phương án/ý, không đọc
//   correctAnswer hay correctAnswer của từng ý TF.
// - Ngắt nhịp rõ ràng giữa đề và từng phương án/ý bằng dấu chấm (". ").
// - Ảnh (stem images, option imageUrl) không đọc được bằng giọng nói — chỉ thêm
//   câu "xem hình minh họa" để học sinh nhìn hình trên màn hình.
// Văn bản trả về vẫn đi qua normalizeTextForSpeech (ttsManager) trước khi gửi
// lên API TTS để làm sạch LaTeX/HTML/mã code.
import type { Question } from "@/types";

const TF_LABELS = ["a", "b", "c", "d", "e", "f"];

export function buildQuestionSpeechText(question: Question | undefined | null): string {
  if (!question?.content) return "";
  const parts: string[] = [question.content.trim()];

  const isTF = question.type === "true_false";
  // tfItems là chuẩn; statements là alias cùng hình dạng (id/content) dùng ở thi thử.
  const tfItems = question.tfItems?.length ? question.tfItems : question.statements;

  if (isTF && tfItems?.length) {
    tfItems.forEach((item, idx) => {
      const text = (item.content || "").trim();
      if (!text) return;
      const rawId = typeof (item as { id?: unknown }).id === "string" ? (item as { id: string }).id : "";
      const label = /^[a-f]$/.test(rawId) ? rawId : TF_LABELS[idx] || String(idx + 1);
      parts.push(`Ý ${label}: ${text}`);
    });
    parts.push("Hãy chọn Đúng hoặc Sai cho từng ý.");
  } else if (question.options?.length) {
    question.options.forEach((opt) => {
      const text = (opt.content || "").trim();
      const hasImage = Boolean(opt.imageUrl);
      if (!text && !hasImage) return;
      if (!text && hasImage) {
        parts.push(`Phương án ${opt.id}: xem hình minh họa.`);
        return;
      }
      parts.push(`Phương án ${opt.id}: ${text}${hasImage ? " Xem hình minh họa." : ""}`);
    });
  }

  return parts.join(" . ");
}
