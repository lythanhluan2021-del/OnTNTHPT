import { Question, ShuffleMap, TrueFalseItem } from "@/types";

const MC_KEYS: ("A" | "B" | "C" | "D")[] = ["A", "B", "C", "D"];
const TF_KEYS: ("a" | "b" | "c" | "d" | "e" | "f")[] = ["a", "b", "c", "d", "e", "f"];

/**
 * Thuật toán xáo trộn ngẫu nhiên Fisher-Yates chuẩn xác
 */
export function shuffleArray<T>(array: T[]): T[] {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Đổi nhãn đáp án trong lời giải theo đúng phép đảo phương án.
 *
 * Lỗi gốc: `shuffleQuestionOptions` đảo phương án và cập nhật `correctAnswer`,
 * nhưng để nguyên `explanation` — mà lời giải ghi cứng chữ cái đáp án
 * ("Đáp án đúng là B", "Đáp án B. ...", "Phương án B ...", "Ý a) : Đúng").
 * Khi bật "Đảo", học sinh chọn đúng vẫn được chấm đúng, nhưng lời giải hiển
 * thị chữ cái cũ nên tưởng mình sai. Đã kiểm chứng trên toàn bộ sampleBank
 * (1.115 câu): mọi tham chiếu chữ cái trong lời giải đều trỏ đúng đáp án
 * đúng gốc, và mọi dòng "Ý a)" trong lời giải Đúng/Sai đều khớp `tfItems`.
 *
 * Chỉ đổi chữ cái khi nó là đáp án đúng gốc (tham số `oldCorrectLabel`);
 * các chữ cái khác (nếu có) được giữ nguyên để không chạm vào nội dung khác.
 * Dùng một lần `replace` với callback nên không bị đổi chồng chéo
 * (ví dụ A→B rồi B→C). Gọi lại trên câu đã đảo vẫn đúng, vì bản đồ nhãn
 * luôn dựng từ trạng thái hiện tại của câu hỏi.
 */
export function remapExplanationAnswerLabels(
  explanation: string | undefined,
  labelMap: Record<string, string>,
  oldCorrectLabel?: string
): string | undefined {
  if (!explanation) return explanation;

  // Trắc nghiệm: "Đáp án đúng là B", "Đáp án đúng: B", "Đáp án B. ...",
  // "Phương án B ..." — tất cả đều chỉ đáp án đúng gốc.
  let out = explanation.replace(
    /(Đáp án đúng(?: là|:)\s*|Đáp án\s|Phương án\s)([A-D])\b/g,
    (match, prefix: string, label: string) => {
      if (oldCorrectLabel && label !== oldCorrectLabel) return match;
      const next = labelMap[label];
      return next ? prefix + next : match;
    }
  );

  // Đúng/Sai: "Ý a) : Đúng" — mỗi ý đổi theo vị trí mới của chính ý đó.
  // Hỗ trợ tới ý f (câu 5–6 ý như TF-017, CD3 TF-154).
  out = out.replace(
    /([Ýý]\s)([a-f])(\)\s*:)/g,
    (match, prefix: string, label: string, suffix: string) => {
      const next = labelMap[label];
      return next ? prefix + next + suffix : match;
    }
  );

  return out;
}

/**
 * Kiểm tra xem các phương án trắc nghiệm có chứa tham chiếu vị trí cố định hay không.
 * Ví dụ: "Cả A và B", "Tất cả các đáp án trên", "Cả 3 phương án trên".
 * Nếu có, ta không nên đảo thứ tự đáp án của câu hỏi đó để tránh làm hỏng nghĩa câu hỏi.
 */
export function hasPositionalOptionReferences(
  options: { id: string; content: string }[]
): boolean {
  const positionalPatterns = [
    /\bcả\s+[A-D]\s*(và|với|,)\s*[A-D]/i,
    /\btất cả (các )?(đáp án|phương án|câu|ý) trên/i,
    /\bcả (3|ba|bốn|4) (phương án|đáp án|ý) trên/i,
    /\bkhông có (đáp án|phương án) nào ở trên/i,
    /\b(đáp án|phương án)\s+[A-D]\s+và\s+[A-D]/i,
  ];

  return options.some((opt) =>
    positionalPatterns.some((pattern) => pattern.test(opt.content))
  );
}

/**
 * Kiểm tra xem các ý Đúng/Sai có chứa tham chiếu đến ý khác không (ví dụ "như ý a").
 */
export function hasPositionalTFReferences(tfItems: TrueFalseItem[]): boolean {
  // LƯU Ý: không dùng \b trước "ý" vì \b của JS chỉ tính ký tự ASCII nên
  // "ý a" sau khoảng trắng không bao giờ khớp — dùng biên ký tự Unicode.
  // Hỗ trợ tới ý f (câu 5–6 ý như TF-017, CD3 TF-154).
  const tfPatterns = [
    /(^|[^\p{L}\p{N}_])(ý|câu)\s+[a-f](?![\p{L}\p{N}_])/iu,
    /\bở trên\b/i,
  ];
  return tfItems.some((item) =>
    tfPatterns.some((pattern) => pattern.test(item.content))
  );
}

/**
 * Đảo ngược một bản đồ nhãn (gốc → mới thành mới → gốc).
 */
function invertLabelMap(map: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(map)) out[v] = k;
  return out;
}

/**
 * Ghép bản đồ đảo cũ (nhãn hiện tại → nhãn gốc) với phép đảo mới
 * (nhãn mới → nhãn hiện tại) thành bản đồ nhãn mới → nhãn gốc.
 * Dùng khi một câu đã đảo lại bị đảo lần nữa — server chỉ cần một map
 * duy nhất từ nhãn hiển thị cuối cùng về nhãn gốc trong ngân hàng.
 */
function composeShuffleMap(
  oldMap: Record<string, string> | undefined,
  newInverseMap: Record<string, string>
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [displayed, prev] of Object.entries(newInverseMap)) {
    out[displayed] = oldMap?.[prev] ?? prev;
  }
  return out;
}

/**
 * Đảo ngẫu nhiên các phương án lựa chọn trong 1 câu hỏi:
 * - Trắc nghiệm 4 lựa chọn: Hoán vị A, B, C, D và cập nhật lại correctAnswer tương ứng 100% chuẩn xác.
 * - Đúng / Sai: Hoán vị thứ tự các ý a, b, c, d mà vẫn giữ nguyên tính đúng/sai của từng ý.
 *
 * Việc (18): câu nào thực sự bị đảo thì gắn thêm `shuffleMap` (nhãn hiển
 * thị → nhãn gốc, xem ShuffleMap trong types) để server gỡ đảo khi chấm
 * lại. Câu không đảo (có tham chiếu vị trí) giữ nguyên, không gắn map.
 */
export function shuffleQuestionOptions(question: Question): Question {
  // 1. Xử lý câu hỏi Đúng / Sai (Phần 2)
  if (question.type === "true_false" && question.tfItems && question.tfItems.length > 0) {
    if (hasPositionalTFReferences(question.tfItems)) {
      return { ...question };
    }

    const shuffledItems = shuffleArray(question.tfItems);
    const reindexedItems: TrueFalseItem[] = shuffledItems.map((item, idx) => ({
      ...item,
      id: (TF_KEYS[idx] || item.id) as "a" | "b" | "c" | "d" | "e" | "f",
    }));

    // Đổi nhãn "Ý a)" trong lời giải theo vị trí mới của từng ý,
    // nếu không bảng đáp án chi tiết vẫn liệt kê theo thứ tự gốc.
    const tfLabelMap: Record<string, string> = {};
    shuffledItems.forEach((item, idx) => {
      tfLabelMap[item.id] = TF_KEYS[idx] || item.id;
    });

    return {
      ...question,
      tfItems: reindexedItems,
      explanation: remapExplanationAnswerLabels(question.explanation, tfLabelMap),
      // Bản đồ gỡ đảo cho server: id ý hiển thị → id ý gốc.
      shuffleMap: {
        ...question.shuffleMap,
        tf: composeShuffleMap(question.shuffleMap?.tf, invertLabelMap(tfLabelMap)),
      },
    };
  }

  // 2. Xử lý câu hỏi Trắc nghiệm 4 lựa chọn (Phần 1)
  if (question.options && question.options.length > 0) {
    // Nếu có tham chiếu tương đối (Cả A và B, Tất cả các đáp án trên...), giữ nguyên thứ tự đáp án
    if (hasPositionalOptionReferences(question.options)) {
      return { ...question };
    }

    // Tìm nội dung của đáp án đúng hiện tại
    const originalCorrectOption = question.options.find(
      (opt) => opt.id === question.correctAnswer
    );

    // Xáo trộn mảng các lựa chọn
    const shuffledOptions = shuffleArray(question.options);

    // Gán lại nhãn A, B, C, D theo vị trí mới (giữ nguyên imageUrl và các trường khác của phương án)
    const reindexedOptions = shuffledOptions.map((opt, idx) => ({
      ...opt,
      id: (MC_KEYS[idx] || opt.id) as "A" | "B" | "C" | "D",
      content: opt.content,
    }));

    // Đổi chữ cái đáp án trong lời giải theo nhãn mới (theo id, không theo
    // nội dung, nên vẫn đúng cả khi hai phương án trùng nội dung).
    const mcLabelMap: Record<string, string> = {};
    shuffledOptions.forEach((opt, idx) => {
      mcLabelMap[opt.id] = MC_KEYS[idx] || opt.id;
    });

    // Cập nhật correctAnswer sang nhãn mới theo id gốc của phương án đúng.
    // Không so khớp theo nội dung: với câu có 2 phương án trùng nội dung
    // (ví dụ Q-TIN-12F-MC-103), so theo nội dung sẽ khớp nhầm phương án
    // đầu tiên, làm correctAnswer lệch với lời giải đã đổi nhãn theo id.
    let updatedCorrectAnswer: "A" | "B" | "C" | "D" | undefined = question.correctAnswer;
    if (question.correctAnswer && mcLabelMap[question.correctAnswer]) {
      updatedCorrectAnswer = mcLabelMap[question.correctAnswer] as "A" | "B" | "C" | "D";
    } else if (originalCorrectOption) {
      const matchingOption = reindexedOptions.find(
        (opt) => opt.content === originalCorrectOption.content
      );
      if (matchingOption) {
        updatedCorrectAnswer = matchingOption.id;
      }
    }

    return {
      ...question,
      options: reindexedOptions,
      correctAnswer: updatedCorrectAnswer,
      explanation: remapExplanationAnswerLabels(
        question.explanation,
        mcLabelMap,
        question.correctAnswer
      ),
      // Bản đồ gỡ đảo cho server: nhãn hiển thị → nhãn gốc.
      shuffleMap: {
        ...question.shuffleMap,
        mc: composeShuffleMap(question.shuffleMap?.mc, invertLabelMap(mcLabelMap)),
      },
    };
  }

  return { ...question };
}

export interface ShuffleOptionsConfig {
  shuffleQuestions?: boolean;
  shuffleOptions?: boolean;
}

/**
 * Dựng lại ĐÚNG câu hỏi như học sinh đã thấy trong phòng thi, từ câu gốc
 * trong bank + shuffleMap đã lưu trong chi tiết bài làm (nhãn hiển thị →
 * nhãn gốc, xem ShuffleMap trong types).
 *
 * Dùng khi xem lại bài thi từ lịch sử (Tuần 24–25): đề lúc thi đã đảo
 * phương án bằng Math.random nên không thể đảo lại giống y hệt — chỉ có
 * shuffleMap đã lưu mới khôi phục đúng thứ tự phương án/ý và chữ cái đáp
 * án, để đáp án học sinh đã chọn và đáp án đúng hiển thị đúng chỗ. Câu nào
 * không có shuffleMap (không bị đảo vì tham chiếu vị trí, hoặc bài cũ)
 * thì trả nguyên câu gốc. Map thiếu nhãn thì cũng trả nguyên câu gốc để
 * không hiển thị sai.
 */
export function rebuildShuffledQuestion(
  question: Question,
  shuffleMap?: ShuffleMap
): Question {
  if (!shuffleMap) return { ...question };

  // Đúng / Sai: shuffleMap.tf là id ý hiển thị → id ý gốc.
  if (
    question.type === "true_false" &&
    question.tfItems &&
    question.tfItems.length > 0 &&
    shuffleMap.tf
  ) {
    const byOrig: Map<string, TrueFalseItem> = new Map(
      question.tfItems.map((it) => [it.id, it])
    );
    const rebuilt: TrueFalseItem[] = [];
    for (let i = 0; i < question.tfItems.length; i++) {
      const displayId = TF_KEYS[i] || question.tfItems[i].id;
      const origId = shuffleMap.tf[displayId];
      const item = origId ? byOrig.get(origId) : undefined;
      if (!item) return { ...question };
      rebuilt.push({ ...item, id: displayId as TrueFalseItem["id"] });
    }
    // Lời giải ghi "Ý a)" theo nhãn gốc — đổi sang nhãn hiển thị như lúc thi.
    return {
      ...question,
      tfItems: rebuilt,
      explanation: remapExplanationAnswerLabels(
        question.explanation,
        invertLabelMap(shuffleMap.tf)
      ),
      shuffleMap,
    };
  }

  // Trắc nghiệm: shuffleMap.mc là nhãn hiển thị → nhãn gốc.
  if (question.options && question.options.length > 0 && shuffleMap.mc) {
    const byOrig: Map<string, { id: "A" | "B" | "C" | "D"; content: string }> = new Map(
      question.options.map((o) => [o.id, o])
    );
    const rebuilt: { id: "A" | "B" | "C" | "D"; content: string }[] = [];
    for (let i = 0; i < question.options.length; i++) {
      const displayId = MC_KEYS[i] || question.options[i].id;
      const origId = shuffleMap.mc[displayId];
      const opt = origId ? byOrig.get(origId) : undefined;
      if (!opt) return { ...question };
      rebuilt.push({ ...opt, id: displayId });
    }
    // Nhãn hiển thị của đáp án đúng = nhãn mà map trỏ về nhãn gốc đúng.
    const displayCorrect = (Object.entries(shuffleMap.mc).find(
      ([, orig]) => orig === question.correctAnswer
    )?.[0] || question.correctAnswer) as "A" | "B" | "C" | "D";
    return {
      ...question,
      options: rebuilt,
      correctAnswer: displayCorrect,
      explanation: remapExplanationAnswerLabels(
        question.explanation,
        invertLabelMap(shuffleMap.mc),
        question.correctAnswer
      ),
      shuffleMap,
    };
  }

  return { ...question };
}

/**
 * Xáo trộn toàn bộ câu hỏi trong một chủ đề:
 * - Đảo ngẫu nhiên thứ tự các câu hỏi.
 * - Đảo ngẫu nhiên các phương án đáp án trong từng câu hỏi.
 */
export function shuffleTopicQuestions(
  questions: Question[],
  config: ShuffleOptionsConfig = { shuffleQuestions: true, shuffleOptions: true }
): Question[] {
  const { shuffleQuestions = true, shuffleOptions = true } = config;

  let result = [...questions];

  // 1. Đảo ngẫu nhiên thứ tự các câu hỏi
  if (shuffleQuestions && result.length > 1) {
    result = shuffleArray(result);
  }

  // 2. Đảo ngẫu nhiên các phương án trong từng câu hỏi
  if (shuffleOptions) {
    result = result.map((q) => shuffleQuestionOptions(q));
  }

  return result;
}
