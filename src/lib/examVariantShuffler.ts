import { MockExamQuestion, MockExamOption, MockExamStatement, TrueFalseItem } from "../types";
import { ExamVariant } from "../types/examManagement";
import { remapExplanationAnswerLabels } from "./questionShuffler";

/**
 * Thuật toán xáo trộn mảng chuẩn Fisher-Yates
 */
function shuffleArray<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Sinh các mã đề hoán vị ngẫu nhiên (VD: Mã 101, 102, 103, 104)
 * - Đảo ngẫu nhiên vị trí các câu hỏi trong Phần 1 (Nhiều lựa chọn)
 * - Đảo ngẫu nhiên vị trí các phương án A, B, C, D và bảo toàn chính xác đáp án đúng
 * - Đảo ngẫu nhiên vị trí các câu hỏi trong Phần 2 (Đúng/Sai)
 * - Tạo Bảng đáp án ma trận (Answer Key Map) cho từng mã đề
 */
export function generateExamVariants(
  baseQuestions: MockExamQuestion[],
  variantCodes: string[] = ["101", "102", "103", "104"]
): ExamVariant[] {
  // Câu thiếu đáp án đúng KHÔNG được đưa vào mã đề nào cả (không gán mặc định
  // đáp án A — gán mặc định sẽ chấm sai âm thầm). Ghi log để giáo viên sửa gốc.
  const invalidQuestions = baseQuestions.filter((q) => {
    if (q.part === "mc" || q.type === "multiple_choice") {
      if (!q.options || q.options.length < 2) return true;
      const key = q.correctOptionId || q.correctAnswer;
      return !key || !q.options.some((opt) => opt.id === key);
    }
    if (q.part === "tf" || q.type === "true_false") {
      const items = q.statements || q.tfItems || [];
      return (
        items.length === 0 ||
        items.some((st: any) => typeof st.isCorrect !== "boolean" && typeof st.correctAnswer !== "boolean")
      );
    }
    // Phần III: câu trả lời ngắn chỉ hợp lệ khi có đáp án ngắn rõ ràng.
    if (q.part === "sa" || q.type === "short_answer") {
      return !q.shortAnswer || String(q.shortAnswer).trim() === "";
    }
    return false;
  });
  if (invalidQuestions.length > 0) {
    console.warn(
      `[Mã đề] Loại ${invalidQuestions.length} câu thiếu đáp án đúng khỏi mọi mã đề: ${invalidQuestions
        .map((q) => q.id)
        .join(", ")}`
    );
  }
  const validQuestions = baseQuestions.filter((q) => !invalidQuestions.includes(q));

  const mcQuestions = validQuestions.filter((q) => q.part === "mc" || q.type === "multiple_choice");
  const tfQuestions = validQuestions.filter((q) => q.part === "tf" || q.type === "true_false");
  // Phần III đi kèm mọi mã đề (không có phương án để đảo, chỉ đảo thứ tự câu).
  const saQuestions = validQuestions.filter((q) => q.part === "sa" || q.type === "short_answer");

  return variantCodes.map((code, variantIdx) => {
    // Nếu là mã đề đầu tiên (101), giữ nguyên thứ tự gốc để làm đề tham chiếu
    const shouldShuffle = variantIdx > 0;

    // 1. Xáo trộn câu hỏi Phần 1
    const shuffledMc = shouldShuffle ? shuffleArray(mcQuestions) : [...mcQuestions];

    // Xáo trộn phương án A, B, C, D của từng câu Phần 1
    // (Câu thiếu đáp án đã bị loại ở đầu hàm; nếu ở đây vẫn không xác định
    // được đáp án đúng thì bỏ câu khỏi mã đề thay vì gán mặc định "A".)
    const processedMc: MockExamQuestion[] = shuffledMc
      .map((q): MockExamQuestion | null => {
        if (!q.options || q.options.length < 2) return null;

        const currentCorrect = q.correctOptionId || q.correctAnswer;
        const originalCorrectOption = q.options.find((opt) => opt.id === currentCorrect);
        const originalCorrectText = originalCorrectOption?.content;

        // Xáo trộn các phương án
        const shuffledOptions = shouldShuffle ? shuffleArray(q.options) : [...q.options];
        const standardLabels: ("A" | "B" | "C" | "D")[] = ["A", "B", "C", "D"];

        const labelMap: Record<string, string> = {};
        const relabeledOptions: MockExamOption[] = shuffledOptions.map((opt, optIdx) => {
          const newId: "A" | "B" | "C" | "D" = standardLabels[optIdx] || "A";
          labelMap[opt.id] = newId;
          return {
            id: newId,
            content: opt.content,
          };
        });
        // Xác định đáp án đúng mới theo id gốc, không so theo nội dung:
        // với câu có 2 phương án trùng nội dung, so theo nội dung sẽ khớp
        // nhầm phương án trùng, làm đáp án đúng lệch với lời giải đã đổi nhãn.
        let newCorrectOptionId: "A" | "B" | "C" | "D" | null = null;
        if (currentCorrect && labelMap[currentCorrect]) {
          newCorrectOptionId = labelMap[currentCorrect] as "A" | "B" | "C" | "D";
        } else if (originalCorrectText) {
          const byContent = relabeledOptions.find((opt) => opt.content === originalCorrectText);
          if (byContent) newCorrectOptionId = byContent.id;
        }
        if (!newCorrectOptionId) {
          console.warn(`[Mã đề] Bỏ câu ${q.id} khỏi mã ${code}: không xác định được đáp án đúng sau khi đảo.`);
          return null;
        }

        return {
          ...q,
          options: relabeledOptions,
          correctOptionId: newCorrectOptionId,
          correctAnswer: newCorrectOptionId,
          // Lời giải ghi cứng chữ cái đáp án đúng gốc; đổi theo nhãn mới để
          // các mã đề 102–104 không hiển thị chữ cái của đề gốc.
          explanation: remapExplanationAnswerLabels(
            q.explanation,
            labelMap,
            currentCorrect as "A" | "B" | "C" | "D" | undefined
          ),
        };
      })
      .filter((q): q is MockExamQuestion => q !== null);

    // 2. Xáo trộn câu hỏi Phần 2 (Giữ nguyên thứ tự các ý a, b, c, d vì tính logic ngữ cảnh)
    const shuffledTf = shouldShuffle ? shuffleArray(tfQuestions) : [...tfQuestions];

    // 3. Xáo trộn thứ tự câu hỏi Phần 3 (trả lời ngắn không có phương án để đảo)
    const shuffledSa = shouldShuffle ? shuffleArray(saQuestions) : [...saQuestions];

    // Gộp cả 3 phần thành bộ đề của mã này
    const variantQuestions = [...processedMc, ...shuffledTf, ...shuffledSa];

    // Tạo bảng tra cứu đáp án đúng
    const answerKeyMap: Record<string, string | Record<string, boolean>> = {};
    variantQuestions.forEach((q) => {
      if (q.part === "mc" || q.type === "multiple_choice") {
        answerKeyMap[q.id] = q.correctOptionId || q.correctAnswer || "";
      } else if (q.part === "sa" || q.type === "short_answer") {
        answerKeyMap[q.id] = q.shortAnswer || "";
      } else if (q.statements || q.tfItems) {
        const stmtMap: Record<string, boolean> = {};
        const items: (MockExamStatement | TrueFalseItem)[] = q.statements || q.tfItems || [];
        items.forEach((st) => {
          const value =
            "isCorrect" in st ? st.isCorrect : (st as TrueFalseItem).correctAnswer;
          stmtMap[st.id] = value;
        });
        answerKeyMap[q.id] = stmtMap;
      }
    });

    return {
      code,
      questions: variantQuestions,
      answerKeyMap,
    };
  });
}
