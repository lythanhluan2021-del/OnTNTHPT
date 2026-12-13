export type DifficultyLevel = "NhanBiet" | "ThongHieu" | "VanDung" | "VanDungCao";
export type CognitiveLevel = DifficultyLevel | "NB" | "TH" | "VD" | "VDC";

export type QuestionType = "multiple_choice" | "true_false" | "short_answer";

export interface TrueFalseItem {
  id: "a" | "b" | "c" | "d" | "e" | "f"; // đề gốc có câu Đúng/Sai tới 6 ý (a–f), VD CD3 TF-154
  content: string;
  correctAnswer: boolean; // true: Đúng, false: Sai
}

/**
 * Bản đồ đảo phương án (việc 18, GĐ3 M14-chấm-server):
 * - mc: nhãn hiển thị → nhãn gốc (vd sau khi đảo, phương án hiển thị "B"
 *   vốn là phương án gốc "D" thì mc = { B: "D", ... }).
 * - tf: id ý hiển thị → id ý gốc (vd ý hiển thị "a" vốn là ý gốc "c").
 * Chỉ có khi câu hỏi thực sự bị đảo (shuffleQuestionOptions gắn vào); câu
 * không đảo thì không có map. Server dùng map này để gỡ đảo rồi mới so với
 * đáp án gốc trong ngân hàng — KHÔNG so theo nội dung phương án (câu có 2
 * phương án trùng nội dung như Q-TIN-12F-MC-103 sẽ khớp nhầm).
 */
export interface ShuffleMap {
  mc?: Record<string, string>;
  tf?: Record<string, string>;
}

export interface MockExamOption {
  id: "A" | "B" | "C" | "D";
  content: string;
}

export interface MockExamStatement {
  id: string;
  content: string;
  isCorrect: boolean;
}

export interface Question {
  id: string;
  subjectId: string;
  topicId: string;
  topicName: string;
  chapterName: string;
  difficulty: DifficultyLevel;
  type?: QuestionType; // 'multiple_choice' (mặc định), 'true_false' hoặc 'short_answer' (trả lời ngắn, Phần III: Toán/Lí/Hóa/Sinh)
  content: string; // Đề bài hoặc ngữ cảnh tình huống
  images?: { src: string; alt?: string }[]; // Ảnh minh họa gắn với đề bài (stem); src là đường dẫn trong public/, ví dụ "/images/cd3/mc-143-router.png"
  // Dành cho dạng trắc nghiệm 4 lựa chọn
  options?: {
    id: "A" | "B" | "C" | "D";
    content: string;
    imageUrl?: string; // Phương án là ảnh (trường hợp đề gốc dùng ảnh thay chữ)
  }[];
  correctAnswer?: "A" | "B" | "C" | "D";
  correctOptionId?: string; // alias for correctAnswer
  // Dành cho dạng trắc nghiệm Đúng / Sai (Phần 2)
  tfItems?: TrueFalseItem[];
  statements?: MockExamStatement[]; // alias for tfItems
  // Dành cho dạng trả lời ngắn (Phần 3: Toán/Lí/Hóa/Sinh) — đáp án là giá
  // trị ngắn, thường là số, ghi đúng như trong đề gốc (vd "2,67")
  shortAnswer?: string;
  hints: {
    level1_concept: string; // Lý thuyết, định lý cốt lõi
    level2_formula: string; // Công thức và phương pháp tiếp cận
    level3_steps: string;   // Dẫn dắt từng bước suy luận (không nêu kết quả)
  };
  explanation?: string; // Lời giải chi tiết (chỉ mở sau khi học sinh đã hoàn thành)
  sourceDocId?: string; // ID tài liệu Google Drive cung cấp
  sourceDocTitle?: string;
  isExamQuestion?: boolean; // Câu đề thi thật ("Thử sức") — nằm chung topic cha, chỉ hiện ở tab Thử sức
  /**
   * Bản đồ đảo phương án của câu hỏi ĐÃ ĐẢO này (shuffleQuestionOptions gắn
   * vào; xem ShuffleMap). Câu chưa đảo thì không có trường này. Dùng để
   * server gỡ đảo khi chấm lại; client chấm bằng correctAnswer/tfItems đã
   * đảo nên không cần dùng tới.
   */
  shuffleMap?: ShuffleMap;
}

export interface Topic {
  id: string;
  name: string;
  subjectId: string;
  chapter: string;
  totalQuestions: number;
  mcCount?: number;
  tfCount?: number;
  saCount?: number; // Số câu trả lời ngắn (Phần III: Toán/Lí/Hóa/Sinh)
  hasTheory?: boolean;
}

export interface Subject {
  id: string;
  name: string;
  icon: string;
  driveUrl?: string; // Link file Google Sheets nằm trong thư mục môn đó
  topics: Topic[];
}

export interface StudentAttempt {
  id: string;
  studentId?: string;
  studentName?: string;
  className?: string;
  questionId: string;
  subjectId: string;
  topicId: string;
  selectedOption: "A" | "B" | "C" | "D" | null;
  selectedTF?: Record<string, boolean>; // Lưu đáp án học sinh chọn cho từng ý a, b, c, d
  shortAnswer?: string; // Câu trả lời ngắn học sinh đã nhập (dạng trả lời ngắn, Phần III)
  isCorrect: boolean;
  /**
   * Bản đồ đảo phương án lúc học sinh làm câu này (xem ShuffleMap). Chỉ có
   * khi câu bị đảo; không có map thì server KHÔNG chấm lại MC/TF (không phân
   * biệt được câu không đảo với client cũ đảo mà không gửi map — chấm bừa
   * sẽ sai), chỉ chấm lại được câu trả lời ngắn.
   */
  shuffleMap?: ShuffleMap;
  /**
   * Ai chấm ra isCorrect đang lưu: "server" = server đã chấm lại từ ngân
   * hàng; "client" = giữ nguyên isCorrect client gửi (câu lạ không có trong
   * bank, hoặc MC/TF không có shuffleMap để gỡ đảo). Attempt cũ không có
   * trường này được hiểu như "client".
   */
  gradedBy?: "server" | "client";
  hintsViewed: number; // 0, 1, 2, 3
  socraticQuestionsAsked: number;
  timeSpentSeconds: number;
  timestamp: number;
}

export interface TopicAnalytics {
  topicId: string;
  topicName: string;
  chapterName: string;
  totalAnswered: number;
  correctCount: number;
  accuracyRate: number; // 0 -> 100
  averageHintsUsed: number;
  weakPoints: string[]; // Các dạng kiến thức chưa đạt
  status: "Dat" | "CanLuyenTap" | "ChuaDat";
  lastAttemptAt?: number; // Lần làm bài gần nhất ở chuyên đề này
}

export interface SocraticMessage {
  id: string;
  sender: "student" | "tutor" | "system";
  text: string;
  timestamp: number;
}

export interface DriveSyncStatus {
  lastSyncedAt?: number;
  sheetUrl?: string;
  totalImported: number;
  status: "idle" | "syncing" | "success" | "error";
  message?: string;
}

// =================== AUTH & QUẢN LÝ HỌC SINH ===================
export type UserRole = "admin" | "teacher" | "student";
export type AccountType = "official" | "free"; // "official": Chính khóa (Excel/Trường cấp) | "free": Tự do (Google/Vãng lai)

export interface User {
  id: string;
  username: string;
  fullName: string;
  role: UserRole;
  // Trường của người dùng (phân quyền giáo viên theo trường, 12/12/2026):
  // giáo viên chỉ quản lý HS có cùng school; HS cũ chưa gán thì để trống,
  // chỉ admin quản lý cho tới khi admin gán trường.
  school?: string;
  className?: string;
  schoolYear?: string;
  isActive: boolean;
  createdAt: number;
  lastLoginAt?: number;
  lastSeenAt?: number; // Mốc hiện diện thật (heartbeat 60s, việc 21): lần cuối client gửi
  // nhịp /api/auth/heartbeat. KHÁC lastLoginAt (lần đăng nhập/mở app). Chỉ sống
  // trong Redis key thpt:presence:<userId> (TTL 180s), KHÔNG lưu vào users.json
  // hay thpt:users — tránh ghi đè toàn mảng + upload Drive mỗi nhịp (xem
  // StorageAdapter.recordPresenceHeartbeat). Khi không có Redis thì trường này
  // vắng mặt, dashboard tự rơi về logic cũ (lastLoginAt/lastAttempt).
  password?: string; // Lưu ý chỉ dùng nội bộ server
  mustChangePassword?: boolean; // true = bắt buộc đổi mật khẩu trước khi cấp phiên (GĐ1)
  googleId?: string; // Google sub (định danh ổn định cho đăng nhập Google, GĐ1)
  authProvider?: "credentials" | "google";
  email?: string;
  avatarUrl?: string;
  accountType?: AccountType;
}

export interface StudentProgressSummary {
  studentId: string;
  username: string;
  fullName: string;
  school?: string;
  className: string;
  accountType?: AccountType;
  authProvider?: "credentials" | "google";
  email?: string;
  totalQuestionsAttempted: number;
  correctAnswers: number;
  accuracyRate: number; // 0 - 100%
  estimatedScore: number; // Thang điểm 10 THPT
  totalTimeMinutes: number;
  socraticHintsUsed: number;
  weakTopics: string[]; // Tên chuyên đề có tỷ lệ đúng < 50% (đã map sang tên hiển thị)
  topicStats: TopicAnalytics[]; // Thống kê theo từng chuyên đề (sắp xếp yếu nhất trước)
  activityStatus: "online" | "recent" | "inactive"; // online: làm bài trong 5 phút; recent: trong 60 phút; inactive: còn lại
  isActive: boolean; // Tài khoản còn được mở hay đã bị khóa
  completedWeeks: number[]; // Các tuần học đã làm bài
  lastActiveAt?: number;
  lastLoginAt?: number; // Lần đăng nhập gần nhất (để cột "Đăng nhập gần nhất" + trạng thái online)
  status: "XuatSac" | "Dat" | "CanCoGang" | "NguyCoYeu" | "ChuaThamGia";
}

export interface AdminDashboardOverview {
  totalStudents: number;
  officialStudentsCount?: number; // Số học sinh chính khóa (Excel)
  freeStudentsCount?: number;     // Số người dùng tự do (Google/Vãng lai)
  activeStudents: number;
  averageScore: number;
  passRate: number; // Tỷ lệ >= 5.0đ
  targetPassRate: number; // 73% theo KH GD1
  targetAverageScore: number; // 6.00 theo KH GD1
  atRiskCount: number; // Số học sinh < 5.0đ
  filteredOfficialCount: number; // Số HS chính khóa theo bộ lọc lớp đang chọn
  filteredFreeCount: number; // Số HS tự do theo bộ lọc lớp đang chọn
  classTopicStats: TopicAnalytics[]; // Thống kê cả lớp theo từng chuyên đề (yếu nhất trước)
  classes: string[];
  recentActivities: {
    studentName: string;
    className: string;
    topicName: string;
    isCorrect: boolean;
    timestamp: number;
  }[];
  recentLogins: {
    username: string;
    fullName: string;
    className: string;
    lastLoginAt: number;
    authProvider?: "credentials" | "google";
  }[]; // 10 lần đăng nhập mới nhất của học sinh (để khối "Đăng nhập gần đây")
  isCloudConnected?: boolean;
  cloudProvider?: "redis" | "google_drive" | "local";
  driveFolderId?: string;
}

// =================== KẾ HOẠCH ÔN TẬP THEO TUẦN (GD1) ===================
export interface WeekPlanItem {
  id: string; // e.g. "tuan-02-06", "tuan-07", etc.
  weekDisplay: string; // "Tuần 2 – 6", "Tuần 7", ...
  weekNumber: number; // Tuần bắt đầu (2, 7, 8, ...)
  weekNumbers: number[]; // [2, 3, 4, 5, 6] hoặc [7]
  title: string; // "Luyện tập NNLT Python", "Giới thiệu Trí tuệ Nhân tạo", ...
  chapter: string; // "Ôn tập lớp 10/11"
  periods: number; // Số tiết (ví dụ: 10, 2, 6)
  topicIds: string[]; // ['tin-lap-trinh-python']
  subjectId: string; // 'tin-hoc-12'
  semester: 1 | 2;
  totalTargetQuestions: number; // Tổng số câu hỏi chỉ tiêu của tuần
  /** Mã các đề thi thật giao cho tuần này (vd Tuần 24–25: 2 đề 2026). Không có = tuần luyện tập thường. */
  paperIds?: string[];
}

export interface StudentWeeklyProgress {
  studentId: string;
  username: string;
  fullName: string;
  className: string;
  weekId: string;
  questionsAttempted: number;
  totalWeekQuestions: number;
  correctAnswers: number;
  accuracyRate: number; // 0 - 100%
  score: number; // Thang điểm 10
  timeSpentMinutes: number;
  hintsUsed: number;
  status: "HoanThanh" | "DangLam" | "ChuaThamGia";
  lastActiveAt?: number;
}

export interface WeeklyProgressOverview {
  week: WeekPlanItem;
  totalStudents: number;
  participatedCount: number; // Số HS đã làm ít nhất 1 câu
  completedCount: number; // Số HS đã hoàn thành >= 80% câu hỏi tuần
  completionRate: number; // (completedCount / totalStudents) * 100
  averageScore: number; // Điểm trung bình tuần của các HS đã tham gia
  passRate: number; // Tỷ lệ HS đạt >= 5.0đ trong tuần
  atRiskCount: number; // Số HS < 5.0đ trong tuần
  notStartedCount: number; // Số HS chưa làm câu nào của tuần
  students: StudentWeeklyProgress[];
}

export interface WeeklyMatrixRow {
  studentId: string;
  username: string;
  fullName: string;
  className: string;
  weeks: Record<
    string,
    {
      status: "HoanThanh" | "DangLam" | "ChuaThamGia";
      score: number;
      completedCount: number;
      totalCount: number;
    }
  >;
  totalCompletedWeeks: number;
}

export type ThemeMode = "light" | "dark";

export interface MockExamQuestion extends Question {
  examIndex: number;
  // "sa" = Phần III trả lời ngắn (Toán/Lí/Hóa/Sinh). Môn không có câu trả lời
  // ngắn trong ngân hàng (Tin/Anh) thì đề thi chỉ có "mc" + "tf" như trước.
  part: "mc" | "tf" | "sa";
}

export interface MockExam {
  id: string;
  title: string;
  subjectId: string;
  durationMinutes: number;
  totalQuestions: number;
  questions: MockExamQuestion[];
  createdAt: number;
  /** Mã đề gốc (CoachPaper id) khi dựng từ 1 đề thi thật; không có với đề trộn ngẫu nhiên. Dùng để kiểm tra 1 lần làm/đề và tra trạng thái mở đáp án (Tuần 24–25). */
  paperId?: string;
  /** Thi lại để luyện (Tuần 24–25, 12/12/2026): không tính điểm chính thức,
   * điểm chính thức giữ nguyên lần đầu. Máy chủ không lưu bài luyện lại. */
  isPracticeRetake?: boolean;
}

export interface ExamAnswerState {
  mcAnswers: Record<string, "A" | "B" | "C" | "D" | null>;
  tfAnswers: Record<string, Record<string, boolean | null>>;
  // Đáp án học sinh đã gõ cho câu trả lời ngắn (Phần III), key theo questionId.
  saAnswers: Record<string, string>;
  flaggedQuestions: Record<string, boolean>;
}

export interface ExamResult {
  examId: string;
  examTitle: string;
  /** Mã đề gốc (CoachPaper id) khi thi 1 đề thi thật; không có với đề trộn ngẫu nhiên. */
  paperId?: string;
  /** Kết quả thi lại để luyện: không tính điểm chính thức/báo cáo/xếp hạng/
   * điểm ước lượng; không lưu vào lịch sử chính thức. */
  isPracticeRetake?: boolean;
  /** Nộp tự động: "timeout" = hết giờ, "leaves" = rời màn hình quá giới hạn. Không có = nộp tay. */
  autoSubmittedReason?: "timeout" | "leaves";
  studentName: string;
  className?: string;
  startTime: number;
  endTime: number;
  timeSpentSeconds: number;
  tabSwitchCount: number;
  mcScore: number;
  tfScore: number;
  // Điểm Phần III (0 khi đề không có câu trả lời ngắn). Môn có Phần III theo
  // thang chuẩn Bộ: MC 18×0.25 + TF 4×1.0 + SA 6×0.25 = 4.5 + 4.0 + 1.5 = 10.0.
  saScore: number;
  totalScore: number;
  totalCorrectMc: number;
  totalCorrectTfStatements: number;
  totalCorrectSa: number;
  details: {
    questionId: string;
    type: "multiple_choice" | "true_false" | "short_answer";
    studentAnswer: any;
    correctAnswer: any;
    isCorrect: boolean;
    earnedScore: number;
    maxScore: number;
    // Bản đồ đảo của câu này trong đề thi thử (để server gỡ đảo khi chấm
    // lại bài thi thử; xem ShuffleMap). Không có map thì server giữ điểm
    // client cho câu đó.
    shuffleMap?: ShuffleMap;
    /** Lời giải máy chủ chỉ trả khi đáp án đã mở (thi thử Tuần 24–25). */
    explanation?: string;
  }[];
}

// =================== ĐÁNH GIÁ NĂNG LỰC TIN HỌC GDPT 2018 ===================
export type CompetencyCode = "NLa" | "NLb" | "NLc" | "NLd" | "NLe";

export interface CompetencyScore {
  code: CompetencyCode;
  shortName: string;
  fullName: string;
  description: string;
  score: number; // 0 - 100%
  totalAttempted: number;
  correctCount: number;
  status: "XuatSac" | "Dat" | "CanLuyenTap" | "ChuaThamGia";
  recommendedTopicId: string;
  recommendedTopicName: string;
  actionAdvice: string;
}

export * from "./examManagement";



