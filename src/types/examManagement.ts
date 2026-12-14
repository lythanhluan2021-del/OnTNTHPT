import { Question, QuestionType, DifficultyLevel, MockExamQuestion, ShuffleMap } from "./index";

export type ExamStatus = "draft" | "published" | "closed";
export type ExamSourceType = "uploaded_file" | "matrix_bank" | "manual";
export type ExamType = "giua_ky" | "cuoi_ky" | "khao_sat" | "danh_gia" | "thu_nghiem";

export interface AntiCheatConfig {
  enableFullscreen: boolean; // Bắt buộc chế độ toàn màn hình
  maxViolations: number; // Số lần vi phạm (chuyển tab/thoát màn hình) tối đa trước khi tự đình chỉ/nộp bài (mặc định: 3)
  blockCopyPaste: boolean; // Khóa chuột phải, bôi đen văn bản, Ctrl+C, Ctrl+V, F12 DevTools
  autoSubmitOnTimeout: boolean; // Tự động nộp bài khi hết giờ đếm ngược
  gracePeriodSeconds?: number; // Thời gian ân hạn (giây) trước khi tính vi phạm thật (mặc định: 4s)
  allowProctorUnlock?: boolean; // Cho phép thí sinh gửi yêu cầu giám thị mở khóa khi bị tạm khóa
  enableWebcamProctor?: boolean; // Bật Camera giám sát thí sinh (Webcam PiP)
  dynamicPerStudentExam?: boolean; // Sinh đề ma trận ngẫu nhiên riêng cho từng học sinh
}

export interface ProctorUnlockRequest {
  id: string;
  examId: string;
  studentId: string;
  studentName: string;
  className: string;
  candidateNumber?: string;
  violationCount: number;
  reason: string;
  timestamp: number;
  status: "pending" | "approved" | "rejected";
}

export interface ExamMatrixLevelConfig {
  NhanBiet: number;
  ThongHieu: number;
  VanDung: number;
  VanDungCao: number;
}

export interface ExamMatrixConfig {
  selectedTopicIds: string[];
  /** Lọc đề theo môn (vd "tin-hoc-12"). Để trống = lấy mọi môn (hành vi cũ). */
  subjectId?: string;
  mcCountByLevel: ExamMatrixLevelConfig;
  tfCountByLevel: ExamMatrixLevelConfig;
  /**
   * Suất câu trả lời ngắn (Phần III) theo 4 mức độ. Không bắt buộc: cấu hình
   * ma trận đã lưu từ trước không có trường này vẫn chạy (coi như 0 suất SA).
   * Chỉ nhập > 0 cho môn có Phần III (Vật lí: chuẩn Bộ 6 câu); môn Tin/Anh
   * không có câu trả lời ngắn trong ngân hàng nên để 0.
   */
  saCountByLevel?: ExamMatrixLevelConfig;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
}

export interface ExamVariant {
  code: string; // "101", "102", "103", "104"
  questions: MockExamQuestion[];
  answerKeyMap: Record<string, any>; // Lưu đáp án đúng tương ứng của mã đề này
}

export interface ExamDefinition {
  id: string;
  title: string;
  subjectId: string;
  examType?: ExamType;
  academicYear?: string;
  description?: string;
  durationMinutes: number; // 15, 45, 50, 90...
  targetClasses: string[]; // ["12A1", "12A2"] hoặc ["all"]
  status: ExamStatus;
  sourceType: ExamSourceType;
  examPassword?: string; // Mật khẩu vào phòng thi (nếu có)
  antiCheatConfig: AntiCheatConfig;
  matrixConfig?: ExamMatrixConfig;
  totalQuestions: number;
  mcCount: number;
  tfCount: number;
  /** Số câu trả lời ngắn (Phần III). Không bắt buộc: đề đã lưu từ trước không có trường này (coi như 0). */
  saCount?: number;
  questions: MockExamQuestion[]; // Đề gốc (hoặc mã đề chính)
  variants?: ExamVariant[]; // Các mã đề hoán vị (101, 102, 103, 104)
  /**
   * Mã đề server đã gán cho HS (việc 19, M15): chỉ có trong bản đề đã lược
   * trả cho HS qua GET /api/exams / POST /api/exams/unlock. Admin không
   * dùng trường này; đề không có variants thì mặc định "101".
   */
  assignedVariantCode?: string;
  classRosters?: Record<string, string[]>; // Danh sách thí sinh từng lớp
  createdAt: number;
  updatedAt: number;
  publishedAt?: number;
  closedAt?: number;
}

export interface ViolationEvent {
  timestamp: number;
  type: "tab_switch" | "fullscreen_exit" | "window_blur" | "copy_attempt" | "devtools_attempt" | "grace_recovered" | "webcam_warning";
  description: string;
}

export interface ExamSubmissionDetail {
  questionId: string;
  type: "multiple_choice" | "true_false" | "short_answer";
  studentAnswer: any;
  correctAnswer: any;
  isCorrect: boolean;
  earnedScore: number;
  maxScore: number;
  // Bản đồ đảo của câu này (thi thử: từ gradeMockExam; xem ShuffleMap).
  // Đề nghiêm ngặt không cần — answerKeyMap của mã đề đã ở không gian nhãn
  // đã đảo. Không có map thì server giữ điểm client cho câu đó.
  shuffleMap?: ShuffleMap;
  /** Lời giải từ ngân hàng máy chủ; API học sinh lược khi chưa mở đáp án. */
  explanation?: string;
}

export interface ExamSubmission {
  id: string;
  examId: string;
  examTitle: string;
  /** Mã đề gốc (CoachPaper id) khi bài nộp là 1 đề thi thật (thi thử Tuần 24–25). Dùng để kiểm tra 1 lần làm/đề và thống kê theo đề. */
  paperId?: string;
  /** Loại đề — quyết định thang chấm server dùng khi chấm lại: "mock" = thi
   * thử (MC 0.25/câu...), "strict" = thi nghiêm ngặt (MC tỉ lệ ×6.0/×4.5,
   * SA tỉ lệ ×1.5). Thiếu thì mặc định "mock" (tương thích client cũ). */
  examKind?: "mock" | "strict";
  /** Client khai thi lại để luyện (Tuần 24–25). Máy chủ tự quyết định lại
   * theo kho bài nộp và KHÔNG lưu bài luyện lại vào kho chính thức. */
  isPracticeRetake?: boolean;
  variantCode?: string; // Mã đề thí sinh làm (101, 102...)
  candidateNumber?: string; // Số báo danh (SBD)
  studentId: string;
  studentName: string;
  className: string;
  startTime: number;
  submitTime: number;
  timeSpentSeconds: number;
  tabSwitchCount: number;
  violations: ViolationEvent[];
  isDisqualified: boolean; // Bị đình chỉ thi do vi phạm quy chế
  disqualifiedReason?: string;
  isAutoSubmitted: boolean; // Nộp bài do hết giờ hoặc do vi phạm
  mcScore: number; // Điểm phần 1
  tfScore: number; // Điểm phần 2
  // Điểm Phần III + số câu trả lời ngắn đúng (không có khi đề không có Phần III;
  // để optional vì dữ liệu mẫu/bài nộp cũ không có 2 trường này).
  saScore?: number;
  totalScore: number; // Thang điểm 10 chuẩn Bộ GD&ĐT
  totalCorrectMc: number;
  totalCorrectTfStatements: number;
  totalCorrectSa?: number;
  details: ExamSubmissionDetail[];
  /** Mốc sửa bản ghi gần nhất — gộp nhiều nguồn lấy bản mới nhất thắng. */
  updatedAt?: number;
  /** Tombstone: bài đã mở lại lượt/đã xóa. Giữ bản ghi (details rỗng) để
   * nguồn cũ không làm hồi sinh bài khi gộp; danh sách hiển thị lọc bỏ. */
  deletedAt?: number;
  /** Bản tóm tắt khôi phục từ Sheet BaiNop vì JSON mất bài (14/12/2026):
   * có điểm + số câu đúng, KHÔNG có chi tiết từng câu (details rỗng). */
  recoveredFromSheet?: boolean;
  detailsMissing?: boolean;
  recoveryNote?: string;
}

export interface ItemDifficultyStat {
  questionIndex: number;
  questionId: string;
  content: string;
  // Dùng QuestionType thay vì union hẹp: thống kê độ khó phải nhận cả câu
  // trả lời ngắn ("short_answer") nếu sau này loại câu này vào đề thi.
  type: QuestionType;
  correctCount: number;
  totalAttempts: number;
  accuracyRate: number; // % HS làm đúng
  topicName?: string;
  difficulty: DifficultyLevel;
  wrongRate: number; // % HS làm sai
}

export interface AtRiskStudent {
  studentId: string;
  studentName: string;
  className: string;
  candidateNumber?: string;
  score: number;
  reason: "diem_liet" | "duoi_tb" | "nop_qua_nhanh" | "vi_pham_nhieu";
  reasonLabel: string;
}

export interface ExamStatsReport {
  examId: string;
  examTitle: string;
  totalParticipants: number;
  submittedCount: number;
  disqualifiedCount: number;
  averageScore: number;
  highestScore: number;
  lowestScore: number;
  passRate: number; // Tỷ lệ >= 5.0đ
  excellentRate: number; // Tỷ lệ >= 8.0đ
  scoreDistribution: {
    under5: number;
    from5to65: number;
    from65to8: number;
    from8to10: number;
  };
  itemAnalysis: ItemDifficultyStat[];
  atRiskStudents?: AtRiskStudent[];
}
