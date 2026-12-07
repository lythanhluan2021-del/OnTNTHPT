import { Question, MockExam, MockExamQuestion, DifficultyLevel } from "@/types";
import { ExamMatrixConfig } from "@/types/examManagement";
import { shuffleArray, shuffleQuestionOptions } from "@/lib/questionShuffler";

export interface MatrixGenerationResult {
  questions: MockExamQuestion[];
  totalMc: number;
  totalTf: number;
  totalSa: number;
  warnings: string[];
}

/**
 * Sinh đề thi trắc nghiệm chuẩn ma trận từ các chủ đề được chọn và 4 mức độ kiến thức
 */
export function generateExamFromMatrix(
  allQuestions: Question[],
  config: ExamMatrixConfig
): MatrixGenerationResult {
  const warnings: string[] = [];
  const {
    selectedTopicIds,
    mcCountByLevel,
    tfCountByLevel,
    saCountByLevel,
    shuffleQuestions = true,
    shuffleOptions = true,
  } = config;

  // 1. Lọc ngân hàng câu hỏi theo môn (nếu có) rồi theo các chủ đề được giáo viên chọn
  const pool = allQuestions.filter((q) => {
    if (config.subjectId && q.subjectId !== config.subjectId) return false;
    if (selectedTopicIds.length === 0) return true; // Nếu không chọn thì lấy tất cả
    return selectedTopicIds.includes(q.topicId);
  });

  // Tách riêng MC (Phần 1) và TF (Phần 2) một cách chuẩn xác
  const isTfQuestion = (q: Question) =>
    q.type === "true_false" ||
    (q.tfItems && q.tfItems.length > 0) ||
    (q.statements && q.statements.length > 0);

  // Câu trả lời ngắn (short_answer, Phần III) bốc theo suất SA của ma trận
  // (config.saCountByLevel). Không có suất SA trong cấu hình (ma trận cũ đã
  // lưu, hoặc môn Tin/Anh không có Phần III) thì không bốc câu nào — hành vi
  // cũ được giữ nguyên. Câu SA chỉ hợp lệ khi có đáp án ngắn rõ ràng.
  const saPool = pool.filter(
    (q) =>
      q.type === "short_answer" &&
      typeof q.shortAnswer === "string" &&
      q.shortAnswer.trim() !== ""
  );
  const mcPool = pool.filter((q) => !isTfQuestion(q) && q.type !== "short_answer");
  const tfPool = pool.filter((q) => isTfQuestion(q));

  // Phân nhóm câu hỏi theo 4 mức độ nhận thức
  const groupQuestionsByLevel = (questions: Question[]) => {
    const map: Record<DifficultyLevel, Question[]> = {
      NhanBiet: [],
      ThongHieu: [],
      VanDung: [],
      VanDungCao: [],
    };

    questions.forEach((q) => {
      const diff = (q.difficulty as DifficultyLevel) || "ThongHieu";
      if (map[diff]) {
        map[diff].push(q);
      } else {
        map.ThongHieu.push(q);
      }
    });

    return map;
  };

  const mcByLevel = groupQuestionsByLevel(mcPool);
  const tfByLevel = groupQuestionsByLevel(tfPool);
  const saByLevel = groupQuestionsByLevel(saPool);

  const selectedMcQuestions: Question[] = [];
  const selectedTfQuestions: Question[] = [];
  const selectedSaQuestions: Question[] = [];

  const levels: DifficultyLevel[] = ["NhanBiet", "ThongHieu", "VanDung", "VanDungCao"];

  const totalMcRequested =
    (mcCountByLevel.NhanBiet || 0) +
    (mcCountByLevel.ThongHieu || 0) +
    (mcCountByLevel.VanDung || 0) +
    (mcCountByLevel.VanDungCao || 0);

  const totalTfRequested =
    (tfCountByLevel.NhanBiet || 0) +
    (tfCountByLevel.ThongHieu || 0) +
    (tfCountByLevel.VanDung || 0) +
    (tfCountByLevel.VanDungCao || 0);

  // Suất SA: cấu hình cũ không có trường này thì = 0 (không bốc câu SA).
  const totalSaRequested =
    (saCountByLevel?.NhanBiet || 0) +
    (saCountByLevel?.ThongHieu || 0) +
    (saCountByLevel?.VanDung || 0) +
    (saCountByLevel?.VanDungCao || 0);

  // Bốc câu hỏi Trắc nghiệm nhiều lựa chọn (Phần 1) theo từng mức độ
  levels.forEach((lvl) => {
    const needed = mcCountByLevel[lvl] || 0;
    if (needed <= 0) return;

    const available = shuffleArray(mcByLevel[lvl]);
    const taken = available.slice(0, needed);
    selectedMcQuestions.push(...taken);
  });

  // Cơ chế bù thông minh cho Phần 1 nếu một mức độ bị thiếu câu
  if (selectedMcQuestions.length < totalMcRequested) {
    const pickedIds = new Set(selectedMcQuestions.map((q) => q.id));
    const remaining = shuffleArray(mcPool.filter((q) => !pickedIds.has(q.id)));
    const needed = totalMcRequested - selectedMcQuestions.length;
    const backup = remaining.slice(0, needed);
    selectedMcQuestions.push(...backup);
    if (backup.length > 0) {
      warnings.push(
        `Đã tự động lấy thêm ${backup.length} câu trắc nghiệm từ mức độ khả dụng khác để đảm bảo đủ ${totalMcRequested} câu theo yêu cầu.`
      );
    }
  }

  // Bốc câu hỏi Đúng / Sai (Phần 2) theo từng mức độ
  levels.forEach((lvl) => {
    const needed = tfCountByLevel[lvl] || 0;
    if (needed <= 0) return;

    const available = shuffleArray(tfByLevel[lvl]);
    const taken = available.slice(0, needed);
    selectedTfQuestions.push(...taken);
  });

  // Cơ chế bù thông minh cho Phần 2 nếu một mức độ bị thiếu câu
  if (selectedTfQuestions.length < totalTfRequested) {
    const pickedIds = new Set(selectedTfQuestions.map((q) => q.id));
    const remaining = shuffleArray(tfPool.filter((q) => !pickedIds.has(q.id)));
    const needed = totalTfRequested - selectedTfQuestions.length;
    const backup = remaining.slice(0, needed);
    selectedTfQuestions.push(...backup);
    if (backup.length > 0) {
      warnings.push(
        `Đã tự động lấy thêm ${backup.length} câu Đúng/Sai từ mức độ khả dụng khác để đảm bảo đủ ${totalTfRequested} câu theo yêu cầu.`
      );
    }
  }

  // Bốc câu trả lời ngắn (Phần III) theo từng mức độ — cùng cơ chế như MC/TF.
  // Ngân hàng Vật lí hiện chỉ có 6 câu SA (tuần 13: 1 Thông hiểu + 5 Vận dụng)
  // nên suất SA phải nằm trong topic có câu SA thật; cơ chế bù chỉ lấy từ
  // mức độ khác, không bao giờ bịa câu hỏi mới.
  levels.forEach((lvl) => {
    const needed = saCountByLevel?.[lvl] || 0;
    if (needed <= 0) return;

    const available = shuffleArray(saByLevel[lvl]);
    const taken = available.slice(0, needed);
    selectedSaQuestions.push(...taken);
  });

  // Cơ chế bù thông minh cho Phần III nếu một mức độ bị thiếu câu
  if (selectedSaQuestions.length < totalSaRequested) {
    const pickedIds = new Set(selectedSaQuestions.map((q) => q.id));
    const remaining = shuffleArray(saPool.filter((q) => !pickedIds.has(q.id)));
    const needed = totalSaRequested - selectedSaQuestions.length;
    const backup = remaining.slice(0, needed);
    selectedSaQuestions.push(...backup);
    if (backup.length > 0) {
      warnings.push(
        `Đã tự động lấy thêm ${backup.length} câu trả lời ngắn từ mức độ khả dụng khác để đảm bảo đủ ${totalSaRequested} câu theo yêu cầu.`
      );
    }
  }
  if (selectedSaQuestions.length < totalSaRequested) {
    warnings.push(
      `Ngân hàng chỉ đủ ${selectedSaQuestions.length}/${totalSaRequested} câu trả lời ngắn — đề thi sẽ thiếu câu Phần III, cần bổ sung ngân hàng.`
    );
  }

  // Cảnh báo khi cấu trúc ma trận chưa đủ thang 10 chuẩn Bộ
  // (MC 0,25đ + TF 1,0đ + SA 0,25đ): vd đề Lí chuẩn 18×0,25 + 4×1,0 + 6×0,25 = 10,0.
  const maxScore =
    totalMcRequested * 0.25 + totalTfRequested * 1.0 + totalSaRequested * 0.25;
  if (totalMcRequested + totalTfRequested + totalSaRequested > 0 && Math.abs(maxScore - 10) > 0.001) {
    warnings.push(
      `Cấu trúc ma trận hiện tại tối đa ${maxScore.toFixed(2).replace(".", ",")} điểm (MC ${totalMcRequested}×0,25 + Đ/S ${totalTfRequested}×1,0 + TLN ${totalSaRequested}×0,25), chưa đủ thang 10 chuẩn Bộ — kiểm tra lại số câu mỗi phần.`
    );
  }

  // Đảo thứ tự câu hỏi nếu bật shuffleQuestions
  const finalMc = shuffleQuestions ? shuffleArray(selectedMcQuestions) : selectedMcQuestions;
  const finalTf = shuffleQuestions ? shuffleArray(selectedTfQuestions) : selectedTfQuestions;
  const finalSa = shuffleQuestions ? shuffleArray(selectedSaQuestions) : selectedSaQuestions;

  // Gán examIndex và xáo trộn các phương án A,B,C,D nếu bật shuffleOptions
  const examQuestions: MockExamQuestion[] = [];

  finalMc.forEach((q, idx) => {
    const preparedQ = shuffleOptions ? shuffleQuestionOptions(q) : q;
    examQuestions.push({
      ...preparedQ,
      examIndex: idx + 1,
      part: "mc",
      type: "multiple_choice",
    });
  });

  const mcCount = examQuestions.length;

  finalTf.forEach((q, idx) => {
    const preparedQ = shuffleOptions ? shuffleQuestionOptions(q) : q;
    const tfItems = preparedQ.tfItems || (preparedQ.statements ? preparedQ.statements.map((s) => ({ id: s.id as any, content: s.content, correctAnswer: s.isCorrect })) : []);
    const statements = preparedQ.statements || tfItems.map((it) => ({ id: it.id, content: it.content, isCorrect: it.correctAnswer }));
    examQuestions.push({
      ...preparedQ,
      examIndex: mcCount + idx + 1,
      part: "tf",
      type: "true_false",
      tfItems,
      statements,
    });
  });

  // Phần III: câu trả lời ngắn không có phương án để đảo, chỉ đảo thứ tự câu.
  const tfEndIndex = examQuestions.length;
  finalSa.forEach((q, idx) => {
    examQuestions.push({
      ...q,
      examIndex: tfEndIndex + idx + 1,
      part: "sa",
      type: "short_answer",
    });
  });

  return {
    questions: examQuestions,
    totalMc: finalMc.length,
    totalTf: finalTf.length,
    totalSa: finalSa.length,
    warnings,
  };
}

/**
 * Đếm số lượng câu hỏi khả dụng theo từng chủ đề và 4 mức độ nhận thức
 */
export function getTopicStatsMatrix(
  questions: Question[],
  topicIds: string[]
): Record<
  string,
  {
    topicId: string;
    total: number;
    mc: Record<DifficultyLevel, number>;
    tf: Record<DifficultyLevel, number>;
    sa: Record<DifficultyLevel, number>;
  }
> {
  const result: Record<string, any> = {};

  topicIds.forEach((tId) => {
    result[tId] = {
      topicId: tId,
      total: 0,
      mc: { NhanBiet: 0, ThongHieu: 0, VanDung: 0, VanDungCao: 0 },
      tf: { NhanBiet: 0, ThongHieu: 0, VanDung: 0, VanDungCao: 0 },
      sa: { NhanBiet: 0, ThongHieu: 0, VanDung: 0, VanDungCao: 0 },
    };
  });

  questions.forEach((q) => {
    if (!result[q.topicId]) return;
    const diff = (q.difficulty as DifficultyLevel) || "ThongHieu";
    result[q.topicId].total++;
    const isTf = q.type === "true_false" || (q.tfItems && q.tfItems.length > 0) || (q.statements && q.statements.length > 0);
    // Câu trả lời ngắn tính riêng vào sa (đề tạo từ ma trận bốc theo suất
    // saCountByLevel — xem generateExamFromMatrix).
    if (q.type === "short_answer") {
      result[q.topicId].sa[diff] = (result[q.topicId].sa[diff] || 0) + 1;
      return;
    }
    if (isTf) {
      result[q.topicId].tf[diff] = (result[q.topicId].tf[diff] || 0) + 1;
    } else {
      result[q.topicId].mc[diff] = (result[q.topicId].mc[diff] || 0) + 1;
    }
  });

  return result;
}

// ============================================================================
// ĐỀ THI THỬ THEO MÔN + TỈ LỆ CHUYÊN ĐỀ (dùng cho nút "Thi Thử" của học sinh)
// ============================================================================

export interface SubjectMockExamResult {
  exam: MockExam;
  warnings: string[];
  topicBreakdown: { topicId: string; topicName: string; mc: number; tf: number; sa: number }[];
}

function isTfQuestionShape(q: Question): boolean {
  return (
    q.type === "true_false" ||
    (q.tfItems !== undefined && q.tfItems.length > 0) ||
    (q.statements !== undefined && q.statements.length > 0)
  );
}

/** Câu MC hợp lệ để đưa vào đề: có đủ phương án và đáp án đúng trỏ tới 1 phương án có thật. */
function isValidMcQuestion(q: Question): boolean {
  if (isTfQuestionShape(q)) return false;
  if (!q.options || q.options.length < 2) return false;
  const key = q.correctOptionId || q.correctAnswer;
  if (!key) return false;
  return q.options.some((opt) => opt.id === key);
}

/**
 * Câu Đ/S hợp lệ để đưa vào đề: có từ 4 ý trở lên và mỗi ý đều có đáp án Đ/S rõ ràng.
 * (Câu 5–6 ý được chấm theo thang tỉ lệ — xem calculateTrueFalseItemScore.)
 */
function isValidTfQuestion(q: Question): boolean {
  if (!isTfQuestionShape(q)) return false;
  const items = q.tfItems || q.statements || [];
  if (items.length < 4) return false;
  return items.every((it: any) => typeof it.correctAnswer === "boolean" || typeof it.isCorrect === "boolean");
}

/** Câu trả lời ngắn hợp lệ để đưa vào đề: đúng loại và có đáp án ngắn rõ ràng. */
function isValidSaQuestion(q: Question): boolean {
  return (
    q.type === "short_answer" &&
    typeof q.shortAnswer === "string" &&
    q.shortAnswer.trim() !== ""
  );
}

/**
 * Chia `total` suất theo tỉ lệ số câu của từng chuyên đề (phương pháp phần dư lớn nhất
 * — largest remainder: lấy phần nguyên trước, suất còn lại chia cho chuyên đề có
 * phần lẻ lớn nhất). Tổng các suất trả về luôn đúng bằng `total`.
 */
function allocateProportionalQuotas(
  counts: Record<string, number>,
  total: number
): Record<string, number> {
  const ids = Object.keys(counts);
  const grand = ids.reduce((sum, id) => sum + counts[id], 0);
  const quotas: Record<string, number> = {};
  if (grand === 0 || total <= 0) return quotas;
  let assigned = 0;
  const remainders = ids.map((id) => {
    const exact = (counts[id] / grand) * total;
    const base = Math.floor(exact);
    quotas[id] = base;
    assigned += base;
    return { id, frac: exact - base, count: counts[id] };
  });
  remainders.sort((a, b) => b.frac - a.frac || b.count - a.count);
  let i = 0;
  while (assigned < total && remainders.length > 0) {
    quotas[remainders[i % remainders.length].id] += 1;
    assigned += 1;
    i += 1;
  }
  return quotas;
}

/**
 * Sinh đề thi thử chuẩn Bộ (50 phút, thang 10 điểm) CHỈ từ câu hỏi của đúng
 * 1 môn, với số câu mỗi chuyên đề chia theo tỉ lệ số câu của chuyên đề đó
 * trong ngân hàng môn đó — chuyên đề lớn không lấn át, chuyên đề nhỏ vẫn có mặt.
 * Câu thiếu đáp án đúng bị loại khỏi pool (không bao giờ gán mặc định đáp án A).
 *
 * CẤU TRÚC ĐỀ THEO MÔN (thang 10 điểm luôn được giữ):
 * - Môn KHÔNG có câu trả lời ngắn trong ngân hàng (Tin học, Tiếng Anh):
 *   MC 24×0.25 + TF 4×1.0 = 6.0 + 4.0 = 10.0 — đúng như trước, không đổi.
 * - Môn CÓ câu trả lời ngắn trong ngân hàng (Vật lí): theo đúng cấu trúc
 *   chuẩn Bộ — MC 18×0.25 + TF 4×1.0 + SA 6×0.25 = 4.5 + 4.0 + 1.5 = 10.0.
 *   (totalSa = "auto": tự nhận 6 khi môn có câu SA hợp lệ, 0 khi không có;
 *   khi đó totalMc tự đổi 24 → 18 để tổng vẫn 10 điểm. Gọi hàm với số cụ thể
 *   sẽ dùng đúng số đó thay vì tự nhận.)
 */
export function generateMockExamForSubject(
  allQuestions: Question[],
  subjectId: string,
  subjectName: string,
  customTitle?: string,
  totalMc: number = 24,
  totalTf: number = 4,
  durationMinutes: number = 50,
  totalSa: number | "auto" = "auto"
): SubjectMockExamResult {
  const warnings: string[] = [];

  // 1. Chỉ lấy câu đúng môn + hợp lệ (có đáp án đúng rõ ràng)
  const subjectPool = allQuestions.filter((q) => q.subjectId === subjectId);
  // Câu trả lời ngắn KHÔNG phải câu MC thiếu đáp án: loại ra khỏi danh sách
  // "MC thiếu đáp án" (trước đây 6 câu SA của Vật lí bị tính nhầm vào đây
  // và đề thi thử Vật lí luôn hiện cảnh báo oan).
  const invalidMc = subjectPool.filter(
    (q) => !isTfQuestionShape(q) && q.type !== "short_answer" && !isValidMcQuestion(q)
  );
  const invalidTf = subjectPool.filter(
    (q) => isTfQuestionShape(q) && !isValidTfQuestion(q)
  );
  const invalidSa = subjectPool.filter(
    (q) => q.type === "short_answer" && !isValidSaQuestion(q)
  );
  if (invalidMc.length > 0 || invalidTf.length > 0 || invalidSa.length > 0) {
    const badIds = [...invalidMc, ...invalidTf, ...invalidSa].map((q) => q.id).join(", ");
    warnings.push(
      `Đã loại ${invalidMc.length + invalidTf.length + invalidSa.length} câu thiếu đáp án đúng khỏi đề thi thử (${badIds}).`
    );
    console.warn(`[Thi thử ${subjectId}] Loại câu thiếu đáp án đúng: ${badIds}`);
  }
  const mcPool = subjectPool.filter((q) => isValidMcQuestion(q));
  const tfPool = subjectPool.filter((q) => isValidTfQuestion(q));
  const saPool = subjectPool.filter((q) => isValidSaQuestion(q));

  // Cấu trúc đề: môn có câu trả lời ngắn thì dùng thang chuẩn Bộ
  // (MC 18 + TF 4 + SA 6), môn không có thì giữ nguyên MC 24 + TF 4.
  const hasSaPool = saPool.length > 0;
  const effectiveTotalSa = totalSa === "auto" ? (hasSaPool ? 6 : 0) : totalSa;
  const effectiveTotalMc = totalSa === "auto" && hasSaPool ? 18 : totalMc;
  const effectiveTotalTf = totalTf;

  // 2. Chia suất theo tỉ lệ chuyên đề (cả 3 phần dùng chung phương pháp
  // phần dư lớn nhất; suất SA bị chặn bởi số câu SA có thật trong ngân hàng)
  const mcCounts: Record<string, number> = {};
  const tfCounts: Record<string, number> = {};
  const saCounts: Record<string, number> = {};
  const topicNames: Record<string, string> = {};
  mcPool.forEach((q) => {
    mcCounts[q.topicId] = (mcCounts[q.topicId] || 0) + 1;
    topicNames[q.topicId] = q.topicName;
  });
  tfPool.forEach((q) => {
    tfCounts[q.topicId] = (tfCounts[q.topicId] || 0) + 1;
    topicNames[q.topicId] = q.topicName;
  });
  saPool.forEach((q) => {
    saCounts[q.topicId] = (saCounts[q.topicId] || 0) + 1;
    topicNames[q.topicId] = q.topicName;
  });
  const mcQuotas = allocateProportionalQuotas(mcCounts, effectiveTotalMc);
  const tfQuotas = allocateProportionalQuotas(tfCounts, effectiveTotalTf);
  const saQuotas = allocateProportionalQuotas(saCounts, effectiveTotalSa);

  // 3. Bốc câu theo từng chuyên đề (xáo trộn trong chuyên đề rồi lấy đủ suất)
  const pickByTopic = (pool: Question[], quotas: Record<string, number>, total: number) => {
    const picked: Question[] = [];
    const pickedIds = new Set<string>();
    const byTopic: Record<string, Question[]> = {};
    pool.forEach((q) => {
      (byTopic[q.topicId] = byTopic[q.topicId] || []).push(q);
    });
    Object.keys(quotas).forEach((topicId) => {
      const shuffled = shuffleArray(byTopic[topicId] || []);
      const taken = shuffled.slice(0, quotas[topicId]);
      taken.forEach((q) => {
        picked.push(q);
        pickedIds.add(q.id);
      });
    });
    // Bù từ chuyên đề khác nếu có chuyên đề thiếu câu
    if (picked.length < total) {
      const remaining = shuffleArray(pool.filter((q) => !pickedIds.has(q.id)));
      const backup = remaining.slice(0, total - picked.length);
      backup.forEach((q) => {
        picked.push(q);
        pickedIds.add(q.id);
      });
      if (backup.length > 0) {
        warnings.push(
          `Đã lấy thêm ${backup.length} câu từ chuyên đề khác để đủ ${total} câu (có chuyên đề thiếu câu).`
        );
      }
    }
    if (picked.length < total) {
      warnings.push(
        `Ngân hàng môn này chỉ đủ ${picked.length}/${total} câu — đề thi sẽ thiếu câu, cần bổ sung ngân hàng.`
      );
    }
    return picked;
  };

  const pickedMc = pickByTopic(mcPool, mcQuotas, effectiveTotalMc);
  const pickedTf = pickByTopic(tfPool, tfQuotas, effectiveTotalTf);
  const pickedSa = pickByTopic(saPool, saQuotas, effectiveTotalSa);

  // 4. Đảo thứ tự câu + phương án, gán số thứ tự và phần thi
  const finalMc = shuffleArray(pickedMc);
  const finalTf = shuffleArray(pickedTf);
  const finalSa = shuffleArray(pickedSa);
  const examQuestions: MockExamQuestion[] = [];
  finalMc.forEach((q, idx) => {
    examQuestions.push({
      ...shuffleQuestionOptions(q),
      examIndex: idx + 1,
      part: "mc",
    });
  });
  const mcCount = examQuestions.length;
  finalTf.forEach((q, idx) => {
    examQuestions.push({
      ...shuffleQuestionOptions(q),
      examIndex: mcCount + idx + 1,
      part: "tf",
    });
  });
  const tfEndIndex = examQuestions.length;
  // Phần III: câu trả lời ngắn không có phương án để đảo, chỉ đảo thứ tự câu.
  finalSa.forEach((q, idx) => {
    examQuestions.push({
      ...q,
      examIndex: tfEndIndex + idx + 1,
      part: "sa",
      type: "short_answer",
    });
  });

  const topicBreakdown = Object.keys(topicNames)
    .map((topicId) => ({
      topicId,
      topicName: topicNames[topicId],
      mc: examQuestions.filter((q) => q.topicId === topicId && q.part === "mc").length,
      tf: examQuestions.filter((q) => q.topicId === topicId && q.part === "tf").length,
      sa: examQuestions.filter((q) => q.topicId === topicId && q.part === "sa").length,
    }))
    .filter((row) => row.mc > 0 || row.tf > 0 || row.sa > 0)
    .sort((a, b) => b.mc + b.tf + b.sa - (a.mc + a.tf + a.sa));

  const exam: MockExam = {
    id: "exam-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
    title:
      customTitle ||
      `Đề thi thử Tốt nghiệp THPT 2027 - Môn ${subjectName}`,
    subjectId,
    durationMinutes,
    totalQuestions: examQuestions.length,
    questions: examQuestions,
    createdAt: Date.now(),
  };

  return { exam, warnings, topicBreakdown };
}
