// =================== "HÔM NAY" — HUẤN LUYỆN VIÊN CÁ NHÂN (07/12/2026) ===================
// Trạng thái huấn luyện viên lưu theo từng học sinh. Điểm kiến thức = chuyên
// đề (topicId). Nguồn dữ liệu chính vẫn là attempts cũ — coach state chỉ lưu
// thêm: kết quả chẩn đoán, hàng đợi ôn lại, danh sách topic đã "tốt nghiệp",
// việc đã xong trong ngày. KHÔNG sửa dữ liệu attempts cũ.
// Lưu trữ: Redis key thpt:coach:<studentId> (kho chính) + file
// ontn_coach.json trên Drive (bản sao dự phòng, đồng bộ tiết chế 60s) +
// file cục bộ — cùng mẫu storageAdapter (xem src/lib/db/coachStorage.ts).

export type MasteryStatus = "vung" | "chua-chac" | "yeu" | "chua-co-du-lieu";

export interface WeaknessRow {
  topicId: string;
  topicName: string;
  chapterName: string;
  answered: number;
  correct: number;
  /** Tỉ lệ đúng 0–100, null khi chưa có dữ liệu. */
  accuracy: number | null;
  status: MasteryStatus;
  /** Đã "tốt nghiệp" điểm kiến thức này (máy ngừng đưa câu ở phần đó). */
  isMastered: boolean;
  /** Chênh lệch điểm % so với giai đoạn trước (null khi không đủ dữ liệu). */
  trend: number | null;
}

export interface CoachReviewItem {
  questionId: string;
  topicId: string;
  topicName: string;
  /** Lần đầu làm sai câu này. */
  firstWrongAt: number;
  /** Lần ôn gần nhất (0 = chưa ôn lần nào). */
  lastReviewedAt: number;
  /** Mốc đến hạn ôn (ms). */
  dueAt: number;
  /** Khoảng hẹn hiện tại: 1 → 3 → 7 ngày (xem coachEngine.applyCoachAnswer). */
  intervalDays: 1 | 3 | 7;
  /** Số lần ôn đúng liên tiếp (đủ 3 lần thì tốt nghiệp, rời khỏi hàng đợi). */
  correctStreak: number;
  /** Tổng số lần đã ôn. */
  reviewCount: number;
}

export interface CoachDiagnosticResult {
  completedAt: number;
  questionIds: string[];
  perTopic: Record<string, { answered: number; correct: number }>;
}

export type CoachTaskId = "weak" | "review" | "mock";

/** Mức điểm mục tiêu HS tự chọn (thầy chốt 12/12/2026): 5–6 / 7–8 / 9–10. */
export type CoachTargetLevel = "5-6" | "7-8" | "9-10";

/** Một lần làm mốc kiểm tra cuối chặng (đề mini 14 câu của chặng). */
export interface CoachCheckpointRecord {
  at: number;
  stageIndex: number;
  /** Tỉ lệ đúng 0–100. */
  scorePct: number;
  passed: boolean;
}

/**
 * Trạng thái lộ trình theo chặng (thầy duyệt kế hoạch 12/12/2026).
 * Danh sách chặng suy ra từ bản đồ yếu điểm (mỗi chặng 1–2 chuyên đề,
 * yếu + dễ ăn điểm trước); ở đây chỉ lưu vị trí hiện tại + lịch sử mốc
 * + động lực, để đổi máy/đăng nhập lại vẫn giữ nguyên tiến độ.
 */
export interface CoachRoadmapState {
  /** Chặng đang học (0-based) trong danh sách chặng suy ra từ weakness. */
  stageIndex: number;
  /** Số lần đạt mốc liên tiếp ở chặng hiện tại (đủ 2 → qua chặng). */
  checkpointPassStreak: number;
  checkpointHistory: CoachCheckpointRecord[];
  /** Giảm độ khó một bậc tới thời điểm này (ms) sau khi dưới mốc. */
  easeUntil: number;
  /** Ngày đã học "yyyy-mm-dd" (tối đa giữ 120 ngày gần nhất). */
  studyDays: string[];
  /** Số câu sai đã sửa xong (tốt nghiệp khỏi hàng đợi ôn 1–3–7). */
  fixedWrongCount: number;
  /** Mốc điểm ước lượng cao nhất đã chạm (0–10, null = chưa có). */
  bestScore: number | null;
  /** Lần thi thử Tuần 24–25 gần nhất + điểm (nếu lấy được từ lịch sử). */
  lastMockAt: number;
  lastMockScore: number | null;
}

export function emptyRoadmapState(): CoachRoadmapState {
  return {
    stageIndex: 0,
    checkpointPassStreak: 0,
    checkpointHistory: [],
    easeUntil: 0,
    studyDays: [],
    fixedWrongCount: 0,
    bestScore: null,
    lastMockAt: 0,
    lastMockScore: null,
  };
}

export interface CoachState {
  studentId: string;
  updatedAt: number;
  diagnostic?: CoachDiagnosticResult | null;
  reviewQueue: CoachReviewItem[];
  masteredTopicIds: string[];
  /** Việc đã xong trong ngày (kèm ngày, để tự reset sang ngày mới). */
  completedTasks: CoachTaskId[];
  completedTaskDate: string; // "yyyy-mm-dd" (Asia/Ho_Chi_Minh)
  /** Mức điểm mục tiêu HS đã chọn; null/chưa có = chưa chọn. */
  targetLevel?: CoachTargetLevel | null;
  /** Lộ trình theo chặng + mốc kiểm tra + động lực (12/12/2026). */
  roadmap?: CoachRoadmapState | null;
}

export function emptyCoachState(studentId: string): CoachState {
  return {
    studentId,
    updatedAt: Date.now(),
    diagnostic: null,
    reviewQueue: [],
    masteredTopicIds: [],
    completedTasks: [],
    completedTaskDate: "",
    targetLevel: null,
    roadmap: emptyRoadmapState(),
  };
}

/** Một câu trong kế hoạch hôm nay, kèm lý do máy chọn + nguồn đề thật. */
export interface CoachPlanItem {
  questionId: string;
  /** Vì sao máy chọn câu này (hiện cho học sinh xem). */
  reason: string;
  /** Nguồn đề thật, vd "Đề thi thử TN THPT 2025 — Đề 6" hoặc "Câu luyện tập". */
  sourceLabel: string;
}

export interface CoachPaper {
  /** vd "TS25-B20-D06", "TS26-L1". */
  id: string;
  title: string;
  mcCount: number;
  tfCount: number;
  total: number;
  durationMinutes: number;
  /** Các topic có trong đề (để gợi ý đề theo điểm yếu). */
  topicIds: string[];
  /** Số câu còn thiếu so với đề gốc (0 = đủ chuẩn). Chỉ có với đề Tuần 24–25. */
  missingCount?: number;
}

export interface ClassHeatmapCell {
  studentId: string;
  fullName: string;
  className: string;
  /** accuracy 0–100 theo từng topic, null khi HS chưa làm câu nào ở topic đó. */
  perTopic: Record<string, number | null>;
  estimatedScore: number;
  totalAnswered: number;
  /** Ngày làm bài gần nhất (ms, 0 = chưa tham gia). */
  lastActiveAt: number;
}

export interface ClassHeatmap {
  className: string;
  topics: { topicId: string; topicName: string }[];
  students: ClassHeatmapCell[];
  /** Trung bình cả lớp theo từng topic. */
  classAverage: Record<string, number | null>;
  /** Điểm yếu nhất lớp (topic có trung bình thấp nhất, có dữ liệu). */
  weakestTopicId: string | null;
  weakestTopicAccuracy: number | null;
  /** HS tụt lại: quá 5 ngày chưa học và điểm ước lượng < 5. */
  atRiskStudents: { fullName: string; estimatedScore: number; daysInactive: number }[];
  averageScore: number;
  activeIn7Days: number;
  totalStudents: number;
}
