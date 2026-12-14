import fs from "fs";
import path from "path";
import os from "os";
import { Redis } from "@upstash/redis";
import { hashSync } from "bcryptjs";
import { isHashedPassword } from "@/lib/passwords";
import {
  User,
  StudentAttempt,
  StudentProgressSummary,
  AdminDashboardOverview,
  TopicAnalytics,
  WeekPlanItem,
  StudentWeeklyProgress,
  WeeklyProgressOverview,
  WeeklyMatrixRow,
} from "@/types";
import { ExamDefinition, ExamSubmission, ProctorUnlockRequest } from "@/types/examManagement";
import { WEEKLY_PLAN, getAllWeeklyPlans, getWeeklyPlanById } from "@/data/weeklyPlan";
import { INITIAL_QUESTIONS } from "@/data/sampleBank";
import { calculateTrueFalseItemScore } from "@/data/mockExamGenerator";
import { unshuffleSelectedTF } from "@/lib/serverGrading";
import { GoogleDriveStorage } from "./googleDriveStorage";
import {
  saveKindToScript,
  loadKindFromScript,
  logSubmissionRow,
  buildSubmissionLogRow,
} from "./appsScriptBridge";
import { getTopicDisplayName, getTopicChapter } from "@/lib/topicMap";
import { sameSchool } from "@/lib/permissions";
import {
  Week24Settings,
  normalizeWeek24Settings,
} from "@/lib/week24Reveal";
import {
  ExamLiveSession,
  ExamLiveHealth,
  mergeExamLiveSessions,
  recordExamLiveMemory,
  listExamLiveMemory,
} from "@/lib/examLive";
import { mergeSubmissions, visibleSubmissions } from "@/lib/submissionMerge";

/**
 * Khóa ghi attempts trong cùng 1 instance (chuỗi promise nối tiếp).
 * Trước đây saveAttempt/saveAttemptsBatch đọc toàn bộ mảng rồi ghi đè:
 * 2 lần ghi song song đọc cùng mảng cũ -> lần ghi sau ghi đè mất bài của lần trước.
 * Khóa này buộc các lần ghi trong cùng 1 tiến trình phải nối tiếp nhau.
 * Lưu ý: khóa chỉ có tác dụng trong 1 instance Vercel; ghi đồng thời ở 2 instance
 * khác nhau vẫn có thể xung đột (ghi chú trong báo cáo, hướng xử lý triệt để: Redis List).
 */
let attemptsWriteChain: Promise<void> = Promise.resolve();
function withAttemptsWriteLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = attemptsWriteChain.then(fn, fn);
  attemptsWriteChain = run.then(
    () => undefined,
    () => undefined
  );
  return run;
}

/**
 * Khóa ghi exams / submissions / users trong cùng 1 instance (chuỗi promise
 * nối tiếp) — cùng mẫu với withAttemptsWriteLock (07/12/2026, việc 20).
 * Trước đây saveExams/saveExam/deleteExam/saveSubmission/
 * resetStudentSubmission/saveUsers đọc toàn bộ mảng rồi ghi đè, không khóa
 * nào: 2 lần ghi song song đọc cùng mảng cũ -> lần ghi sau ghi đè mất dữ
 * liệu của lần trước. Ba khóa này buộc các lần ghi cùng loại trong cùng 1
 * tiến trình phải nối tiếp nhau.
 * GIỚI HẠN (ghi rõ, không thổi phồng): khóa chỉ có tác dụng trong 1
 * instance Vercel; ghi đồng thời ở 2 instance khác nhau vẫn có thể xung
 * đột — chống triệt để cần Redis List / khóa phân tán (xem prosess.md
 * mục việc 20, phần B). Khóa users đã khép kín cho createUser/updateUser/
 * createUsersBatch/saveUsers (đọc-kiểm tra-ghi trong cùng 1 khóa — test
 * việc 20 từng đo 5 PUT song song chỉ giữ được 1/5 trước khi sửa); riêng
 * deleteUser vẫn đọc-sửa-ghi users ngoài khóa (ghi tombstone + dọn
 * attempts/submissions xen kẽ) nên vẫn có thể xung đột với updateUser
 * song song — chưa sửa, ghi nhận ở prosess.md.
 * QUY TẮC CHỐNG TREO: hàm ghi lá (persistExams/persistSubmissions) KHÔNG
 * tự bọc khóa; hàm ngoài (saveExam/deleteExam/...) bọc 1 lần duy nhất rồi
 * gọi hàm lá — bọc lồng cùng 1 chuỗi promise sẽ treo (khóa trong đợi
 * khóa ngoài, khóa ngoài đợi khóa trong).
 */
let examsWriteChain: Promise<void> = Promise.resolve();
function withExamsWriteLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = examsWriteChain.then(fn, fn);
  examsWriteChain = run.then(
    () => undefined,
    () => undefined
  );
  return run;
}

let submissionsWriteChain: Promise<void> = Promise.resolve();
function withSubmissionsWriteLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = submissionsWriteChain.then(fn, fn);
  submissionsWriteChain = run.then(
    () => undefined,
    () => undefined
  );
  return run;
}

let usersWriteChain: Promise<void> = Promise.resolve();
function withUsersWriteLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = usersWriteChain.then(fn, fn);
  usersWriteChain = run.then(
    () => undefined,
    () => undefined
  );
  return run;
}

/**
 * Đồng bộ attempts lên Google Drive KHÔNG còn chạy mỗi lần trả lời 1 câu.
 * Trước đây mỗi saveAttempt upload toàn bộ file ontn_attempts.json (16k+ lượt,
 * vài MB) lên Drive -> chậm, hay timeout trên Vercel, bài làm mất mà client
 * không retry nên dashboard thiếu số liệu. Giờ chỉ đồng bộ tối đa 1 lần/60 giây
 * (luôn đồng bộ toàn bộ mảng hiện tại nên không mất dữ liệu, chỉ chậm hơn tối
 * đa 60 giây); Redis vẫn là kho chính và được ghi ngay mỗi lần.
 */
let lastDriveAttemptsSyncAt = 0;
const DRIVE_ATTEMPTS_SYNC_MIN_INTERVAL_MS = 60_000;
async function syncAttemptsToDriveThrottled(
  attempts: StudentAttempt[],
  force = false
): Promise<void> {
  if (!GoogleDriveStorage.isConfigured()) return;
  const now = Date.now();
  if (!force && now - lastDriveAttemptsSyncAt < DRIVE_ATTEMPTS_SYNC_MIN_INTERVAL_MS) return;
  try {
    await GoogleDriveStorage.syncAttempts(attempts);
    lastDriveAttemptsSyncAt = now;
  } catch (err) {
    console.warn("[StorageAdapter] ⚠️ Lỗi đồng bộ attempt lên Google Drive:", err);
  }
}

/**
 * Đồng bộ users lên Google Drive tiết chế tối đa 1 lần/60 giây — đúng mẫu
 * syncAttemptsToDriveThrottled (07/12/2026, việc 20). Trước đây saveUsers
 * sync Drive MỖI LẦN (khác attempts đã throttle từ trước): mỗi lần HS đổi
 * mật khẩu / đăng nhập lần đầu / admin sửa user đều upload toàn bộ file
 * ontn_users.json, vừa chậm vừa dễ timeout trên Vercel. Redis + file vẫn
 * ghi ngay mỗi lần; Drive chỉ là bản sao dự phòng nên chậm tối đa 60 giây
 * là chấp nhận được. Chỉ tính thời gian khi sync THÀNH CÔNG (sync lỗi thì
 * lần ghi sau thử lại ngay, như attempts).
 */
let lastDriveUsersSyncAt = 0;
const DRIVE_USERS_SYNC_MIN_INTERVAL_MS = 60_000;
async function syncUsersToDriveThrottled(users: User[], force = false): Promise<void> {
  if (!GoogleDriveStorage.isConfigured()) return;
  const now = Date.now();
  if (!force && now - lastDriveUsersSyncAt < DRIVE_USERS_SYNC_MIN_INTERVAL_MS) return;
  try {
    await GoogleDriveStorage.syncUsers(users);
    lastDriveUsersSyncAt = now;
  } catch (err) {
    console.warn("[StorageAdapter] ⚠️ Lỗi đồng bộ users lên Google Drive:", err);
  }
}

/**
 * Tài khoản + lượt làm bài mock thử nghiệm cũ (2025) — dọn khỏi kho attempts.
 * Dùng chung 1 định nghĩa cho cả đường đọc lẫn đường ghi (trước đây Set này
 * viết lặp lại ở getAttempts và resetMockData, dễ lệch nhau).
 */
const MOCK_ATTEMPT_USER_IDS = new Set([
  "hs-12a1-01", "hs-12a1-02", "hs-12a1-03", "hs-12a1-04", "hs-12a1-05",
  "hs-12a2-01", "hs-12a2-02", "hs-12a3-01", "hs-12a3-02",
]);
function isMockAttempt(a: StudentAttempt): boolean {
  return (
    a.id.startsWith("att-mock-") ||
    (a.studentId ? MOCK_ATTEMPT_USER_IDS.has(a.studentId) : false)
  );
}
function stripMockAttempts(attempts: StudentAttempt[]): StudentAttempt[] {
  if (!attempts.some(isMockAttempt)) return attempts;
  return attempts.filter((a) => !isMockAttempt(a));
}

const IS_SERVERLESS = Boolean(
  process.env.VERCEL ||
  process.env.AWS_LAMBDA_FUNCTION_NAME ||
  (typeof process.cwd === "function" && process.cwd().startsWith("/var/task"))
);

const TMP_DB_DIR = path.join(os.tmpdir(), "ontnthpt-db");
const LOCAL_DB_DIR = path.join(process.cwd(), "src", "data", "db");

// Bộ nhớ đệm toàn cục duy trì dữ liệu trên Serverless và kết nối Redis
const globalForStorage = globalThis as unknown as {
  ontnUsersCache?: User[];
  ontnAttemptsCache?: StudentAttempt[];
  ontnExamsCache?: ExamDefinition[];
  ontnSubmissionsCache?: ExamSubmission[];
  ontnSubmissionsScriptCache?: ExamSubmission[];
  ontnSubmissionsScriptCacheAt?: number;
  ontnSubmissionsScriptInFlight?: Promise<ExamSubmission[] | null>;
  ontnUnlockRequestsCache?: ProctorUnlockRequest[];
  ontnWeek24SettingsCache?: Week24Settings;
  ontnRedisClient?: Redis | null;
};

// --- Hiện diện thật (heartbeat, việc 21, 07/12/2026) ---
// Mỗi nhịp heartbeat của HS chỉ ghi 1 key riêng, KHÔNG qua saveUsers:
//   SET thpt:presence:<userId> <timestamp ms> EX 180
// Key tự hết hạn sau 180s nên không cần job dọn; admin đọc gộp 1 lần bằng
// MGET cho tất cả HS (xem getPresenceMap). Khi không có Redis client
// (getRedisClient() = null) thì không ghi/đọc gì — dashboard tự rơi về logic
// cũ (lastLoginAt/lastAttempt), xem buildStudentProgressSummaries.
// TUYỆT ĐỐI KHÔNG dùng lastLoginAt làm trường heartbeat: sẽ nhiễu cột
// "Đăng nhập gần nhất" + top-10 recent logins, và updateUser/saveUsers ghi
// đè toàn bộ mảng users + upload Drive mỗi nhịp (với ~100 HS × 1 nhịp/phút
// = 100 lần ghi toàn mảng + 100 lần upload Drive/phút).
const PRESENCE_KEY_PREFIX = "thpt:presence:";
const PRESENCE_TTL_SECONDS = 180;
function getPresenceKey(userId: string): string {
  return `${PRESENCE_KEY_PREFIX}${userId}`;
}

// Tự động nhận diện linh hoạt mọi tiền tố do Vercel sinh ra (KV_, STORAGE_, UPSTASH_)
function getRedisCredentials(): { url?: string; token?: string } {
  let url =
    process.env.KV_REST_API_URL ||
    process.env.UPSTASH_REDIS_REST_URL ||
    process.env.STORAGE_REST_API_URL ||
    process.env.STORAGE_KV_REST_API_URL ||
    process.env.STORAGE_URL;

  let token =
    process.env.KV_REST_API_TOKEN ||
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    process.env.STORAGE_REST_API_TOKEN ||
    process.env.STORAGE_KV_REST_API_TOKEN ||
    process.env.STORAGE_TOKEN;

  if (!url || !token) {
    for (const [k, v] of Object.entries(process.env)) {
      if (typeof v === "string" && v.startsWith("https://")) {
        if (k.includes("REST_API_URL") || k.includes("REDIS_REST_URL") || k.includes("KV_REST_URL")) {
          url = url || v.trim();
        }
      }
      if (typeof v === "string" && (k.includes("REST_API_TOKEN") || k.includes("REDIS_TOKEN") || k.includes("KV_TOKEN"))) {
        if (!k.includes("READ_ONLY")) {
          token = token || v.trim();
        }
      }
    }
  }

  return { url, token };
}

// Khởi tạo Upstash Redis Client
function getRedisClient(): Redis | null {
  if (globalForStorage.ontnRedisClient !== undefined) {
    return globalForStorage.ontnRedisClient;
  }

  const { url, token } = getRedisCredentials();

  if (url && token) {
    try {
      globalForStorage.ontnRedisClient = new Redis({
        url: url.trim(),
        token: token.trim(),
      });
      console.log("[StorageAdapter] 🟢 Đã kết nối thành công tới Đám mây Upstash Redis!");
    } catch (e) {
      console.warn("[StorageAdapter] ⚠️ Khởi tạo Upstash Redis thất bại, chuyển về fallback:", e);
      globalForStorage.ontnRedisClient = null;
    }
  } else {
    globalForStorage.ontnRedisClient = null;
  }

  return globalForStorage.ontnRedisClient;
}

function safeReadJson<T>(filePath: string): T | null {
  try {
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, "utf-8");
      return JSON.parse(data) as T;
    }
  } catch {
    // Bỏ qua lỗi đọc file
  }
  return null;
}

function safeWriteJson(dirPath: string, filePath: string, data: any): boolean {
  try {
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
    return true;
  } catch {
    // Bỏ qua lỗi ghi trên hệ thống tệp Read-Only (Vercel /var/task), dữ liệu vẫn duy trì ở in-memory
    return false;
  }
}

// Dữ liệu khởi tạo mặc định cho Admin (Không tạo học sinh giả lập)
const INITIAL_USERS: User[] = [
  {
    id: "usr-admin",
    username: "admin",
    fullName: "Quản trị viên hệ thống",
    role: "admin",
    isActive: true,
    // GĐ1: mật khẩu admin "admin" chỉ lưu dưới dạng bcrypt hash; giá trị
    // không đổi cho tới khi admin tự đổi — bắt buộc đổi ở lần đăng nhập sau.
    password: hashSync("admin", 10),
    mustChangePassword: true,
    createdAt: 1726000000000,
    lastLoginAt: Date.now(),
  },
];

// Dữ liệu làm bài mặc định ban đầu (rỗng, sẵn sàng đón học sinh làm bài thật)
const INITIAL_ATTEMPTS: StudentAttempt[] = [];

// Helper so khớp lượt làm bài với học sinh linh hoạt và chính xác
export function matchStudentAttempt(attempt: StudentAttempt, student: User): boolean {
  if (attempt.studentId) {
    if (
      attempt.studentId === student.id ||
      attempt.studentId.toLowerCase() === student.username.toLowerCase()
    ) {
      return true;
    }
  }
  if (attempt.studentName && student.fullName) {
    if (attempt.studentName.trim().toLowerCase() === student.fullName.trim().toLowerCase()) {
      if (!attempt.className || !student.className || attempt.className === student.className) {
        return true;
      }
    }
  }
  return false;
}

// Helper phân loại học sinh chính khóa và người dùng tự do
export function getUserAccountType(student: Partial<User>): "official" | "free" {
  if (student.accountType === "official" || student.accountType === "free") {
    return student.accountType;
  }
  if (student.authProvider === "google") {
    return "free";
  }
  const cls = (student.className || "").toLowerCase();
  if (
    cls.includes("tự do") ||
    cls.includes("tu do") ||
    cls.includes("vang lai") ||
    cls.includes("vãng lai")
  ) {
    return "free";
  }
  return "official";
}

// Bản đồ tra cứu nhanh câu hỏi theo id để tính điểm ước tính theo thang Bộ
// (07/12/2026, việc 12a) và để chấm lại phía server (việc 18): loại câu hỏi
// + đáp án đúng MC (correctAnswer) + đáp án đúng từng ý Đ/S + đáp án trả
// lời ngắn (shortAnswer). Xây lười 1 lần cho mỗi instance (bank tĩnh theo
// bản deploy) để không dựng lại Map ~2.700 câu hỏi mỗi lần tính điểm cho
// 1 học sinh.
const QUESTION_SCORE_MAP: Map<
  string,
  {
    type: string | undefined;
    correctAnswer?: "A" | "B" | "C" | "D";
    shortAnswer?: string;
    tfItems?: { id: string; correctAnswer: boolean }[];
  }
> = new Map(
  INITIAL_QUESTIONS.map((q) => [
    q.id,
    {
      type: q.type,
      correctAnswer: q.correctAnswer,
      shortAnswer: q.shortAnswer,
      tfItems: q.tfItems?.map((item) => ({
        id: item.id,
        correctAnswer: item.correctAnswer,
      })),
    },
  ])
);


// --- Ảnh chụp giám sát trực tiếp trên Drive (mức 1, 14/12/2026) ---
// File ontn_exam_live.json phải tạo sẵn bằng tài khoản thầy trong thư mục
// SINO (Service Account không tạo được file mới, bài học 12/12/2026).
// Ghi thưa tối đa 1 lần/20s/instance; TRƯỚC KHI GHI luôn đọc lại file và
// gộp với bộ nhớ instance này (quy tắc sau sự cố ghi đè file góp ý
// 13/12/2026) — đọc lỗi thì KHÔNG ghi, tránh xóa phiên của instance khác.
const EXAM_LIVE_DRIVE_FILE = "ontn_exam_live.json";
const examLiveHealthState: {
  redis: ExamLiveHealth["redis"];
  driveSnapshot: ExamLiveHealth["driveSnapshot"];
  driveSnapshotAt: number;
} = { redis: "chua-cau-hinh", driveSnapshot: "chua-cau-hinh", driveSnapshotAt: 0 };
let examLiveSnapshotCache: { at: number; sessions: ExamLiveSession[] } = { at: 0, sessions: [] };
let examLiveLastSnapshotWriteAt = 0;
let examLiveSnapshotWriting = false;

async function loadExamLiveDriveSnapshot(): Promise<ExamLiveSession[]> {
  const now = Date.now();
  if (now - examLiveSnapshotCache.at < 10_000) return examLiveSnapshotCache.sessions;
  try {
    const token = await GoogleDriveStorage.getAccessToken();
    if (!token) {
      examLiveHealthState.driveSnapshot = "chua-cau-hinh";
      examLiveSnapshotCache = { at: now, sessions: [] };
      return [];
    }
    const data = await GoogleDriveStorage.readJsonFileStrict<{
      sessions?: ExamLiveSession[];
      savedAt?: number;
    }>(token, EXAM_LIVE_DRIVE_FILE);
    if (!data) {
      examLiveHealthState.driveSnapshot = "chua-co-file";
      examLiveSnapshotCache = { at: now, sessions: [] };
      return [];
    }
    const sessions = Array.isArray(data.sessions) ? data.sessions : [];
    examLiveHealthState.driveSnapshot = "song";
    examLiveHealthState.driveSnapshotAt = typeof data.savedAt === "number" ? data.savedAt : now;
    examLiveSnapshotCache = { at: now, sessions };
    return sessions;
  } catch (e) {
    examLiveHealthState.driveSnapshot = "loi";
    console.warn("[StorageAdapter] ⚠️ Đọc ảnh chụp exam-live Drive thất bại (bỏ qua):", (e as Error)?.message || e);
    examLiveSnapshotCache = { at: now, sessions: examLiveSnapshotCache.sessions };
    return examLiveSnapshotCache.sessions;
  }
}

async function maybeSnapshotExamLiveToDrive(): Promise<void> {
  const now = Date.now();
  if (examLiveSnapshotWriting || now - examLiveLastSnapshotWriteAt < 20_000) return;
  examLiveSnapshotWriting = true;
  examLiveLastSnapshotWriteAt = now;
  try {
    const token = await GoogleDriveStorage.getAccessToken();
    if (!token) {
      examLiveHealthState.driveSnapshot = "chua-cau-hinh";
      return;
    }
    // Đọc lại ngay trước khi ghi; file chưa có thì không tạo (quota SA),
    // đọc lỗi thì không ghi đè.
    const current = await GoogleDriveStorage.readJsonFileStrict<{
      sessions?: ExamLiveSession[];
    }>(token, EXAM_LIVE_DRIVE_FILE);
    if (!current) {
      examLiveHealthState.driveSnapshot = "chua-co-file";
      return;
    }
    const merged = mergeExamLiveSessions(
      [Array.isArray(current.sessions) ? current.sessions : [], listExamLiveMemory(now)],
      now
    );
    const savedAt = Date.now();
    await GoogleDriveStorage.writeJsonFile(token, EXAM_LIVE_DRIVE_FILE, {
      savedAt,
      sessions: merged,
    });
    examLiveHealthState.driveSnapshot = "song";
    examLiveHealthState.driveSnapshotAt = savedAt;
    examLiveSnapshotCache = { at: savedAt, sessions: merged };
  } catch (e) {
    examLiveHealthState.driveSnapshot = "loi";
    console.warn("[StorageAdapter] ⚠️ Ghi ảnh chụp exam-live Drive thất bại (bỏ qua):", (e as Error)?.message || e);
  } finally {
    examLiveSnapshotWriting = false;
  }
}

export class StorageAdapter {
  static getDeletedUserIdentifiers(): Set<string> {
    const localTombstones = safeReadJson<string[]>(path.join(LOCAL_DB_DIR, "deleted_users.json")) || [];
    const tmpTombstones = safeReadJson<string[]>(path.join(TMP_DB_DIR, "deleted_users.json")) || [];
    return new Set<string>([...localTombstones, ...tmpTombstones].map((s) => s.trim().toLowerCase()));
  }

  static recordDeletedUser(identifier: string): void {
    if (!identifier) return;
    const clean = identifier.trim().toLowerCase();
    const set = this.getDeletedUserIdentifiers();
    set.add(clean);
    const list = Array.from(set);
    safeWriteJson(TMP_DB_DIR, path.join(TMP_DB_DIR, "deleted_users.json"), list);
    if (!IS_SERVERLESS) {
      safeWriteJson(LOCAL_DB_DIR, path.join(LOCAL_DB_DIR, "deleted_users.json"), list);
    }
  }

  static clearDeletedTombstone(identifier: string): void {
    if (!identifier) return;
    const clean = identifier.trim().toLowerCase();
    const set = this.getDeletedUserIdentifiers();
    if (set.has(clean)) {
      set.delete(clean);
      const list = Array.from(set);
      safeWriteJson(TMP_DB_DIR, path.join(TMP_DB_DIR, "deleted_users.json"), list);
      if (!IS_SERVERLESS) {
        safeWriteJson(LOCAL_DB_DIR, path.join(LOCAL_DB_DIR, "deleted_users.json"), list);
      }
    }
  }

  static isCloudConnected(): boolean {
    return Boolean(getRedisClient()) || GoogleDriveStorage.isConfigured();
  }

  static getCloudProvider(): "redis" | "google_drive" | "local" {
    if (Boolean(getRedisClient())) return "redis";
    if (GoogleDriveStorage.isConfigured()) return "google_drive";
    return "local";
  }

  /**
   * Tự động quét và nạp tài khoản từ file Excel TKHS.xlsx trên máy nếu có dòng mới
   */
  static syncUsersWithLocalExcel(
    currentUsers: User[],
    deletedSet: Set<string>
  ): { users: User[]; addedCount: number; skippedNoPasswordCount?: number } {
    try {
      const excelCandidates = [
        path.join(process.cwd(), "TKHS.xlsx"),
        path.join(process.cwd(), "src", "data", "TKHS.xlsx"),
      ];
      let excelPath: string | null = null;
      for (const p of excelCandidates) {
        if (fs.existsSync(p)) {
          excelPath = p;
          break;
        }
      }

      if (!excelPath) {
        return { users: currentUsers, addedCount: 0 };
      }

      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const xlsx = require("xlsx");
      // Dùng fs.readFileSync để tránh lỗi Windows file-lock (EBUSY) khi file đang được mở trong Excel
      const fileBuffer = fs.readFileSync(excelPath);
      const wb = xlsx.read(fileBuffer, { type: "buffer" });
      if (!wb.SheetNames || wb.SheetNames.length === 0) {
        return { users: currentUsers, addedCount: 0 };
      }

      const sheet = wb.Sheets[wb.SheetNames[0]];
      const rawRows: any[] = xlsx.utils.sheet_to_json(sheet);
      let added = 0;
      let skippedNoPassword = 0;
      const list = [...currentUsers];

      for (const row of rawRows) {
        const username = String(
          row["TK đăng nhập"] || row["Tên đăng nhập"] || row["Mã HS"] || row["username"] || ""
        )
          .trim()
          .toLowerCase();
        const fullName = String(
          row["Tên"] || row["Họ và tên"] || row["Họ tên"] || row["fullName"] || ""
        ).trim();
        const className = String(row["Lớp"] || row["className"] || "12A1").trim();
        // GĐ1: không còn mật khẩu mặc định "123" — hàng Excel thiếu cột
        // mật khẩu sẽ bị bỏ qua (xem skippedNoPassword) thay vì tạo tài
        // khoản với mật khẩu ai cũng đoán được.
        const password = String(row["Mật khẩu"] || row["password"] || "").trim();

        if (!username || !fullName) continue;
        if (!password) {
          skippedNoPassword++;
          continue;
        }

        // Nếu tài khoản đã bị gạch tên vĩnh viễn (Tombstone) thì không hồi sinh lại
        if (deletedSet.has(username)) continue;

        const existingIdx = list.findIndex((u) => u.username.toLowerCase() === username);
        if (existingIdx === -1) {
          const isFreeCls =
            className.toLowerCase().includes("tự do") ||
            className.toLowerCase().includes("tu do") ||
            className.toLowerCase().includes("vang lai");

          const newUser: User = {
            id: `usr-${username}`,
            username,
            fullName,
            className: className || "12A1",
            // GĐ1: mật khẩu từ Excel không bao giờ lưu plaintext; tài khoản
            // mới bắt buộc đổi mật khẩu ở lần đăng nhập đầu.
            password: hashSync(password, 10),
            mustChangePassword: true,
            role: "student",
            schoolYear: "2026-2027",
            accountType: isFreeCls ? "free" : "official",
            isActive: true,
            createdAt: Date.now(),
          };
          list.push(newUser);
          added++;
        }
      }

      if (skippedNoPassword > 0) {
        console.warn(
          `[StorageAdapter] Bỏ qua ${skippedNoPassword} hàng Excel thiếu cột mật khẩu (không tạo tài khoản với mật khẩu mặc định).`
        );
      }
      return { users: list, addedCount: added, skippedNoPasswordCount: skippedNoPassword };
    } catch (e: any) {
      console.warn("[StorageAdapter] Lỗi quét file TKHS.xlsx:", e.message);
      return { users: currentUsers, addedCount: 0 };
    }
  }

  static async getUsers(): Promise<User[]> {
    const deletedSet = this.getDeletedUserIdentifiers();
    const isDeleted = (u: User | undefined | null) => {
      if (!u) return true;
      if (u.id && deletedSet.has(u.id.toLowerCase())) return true;
      if (u.username && deletedSet.has(u.username.trim().toLowerCase())) return true;
      if (u.email && deletedSet.has(u.email.trim().toLowerCase())) return true;
      return false;
    };

    const redis = getRedisClient();

    // 1. Nếu có Upstash Redis, ưu tiên đọc trực tiếp từ Đám Mây thời gian thực
    if (redis) {
      try {
        const remoteUsers = await redis.get<User[]>("thpt:users");
        if (remoteUsers && Array.isArray(remoteUsers) && remoteUsers.length > 0) {
          const mockUserIds = new Set([
            "hs-12a1-01", "hs-12a1-02", "hs-12a1-03", "hs-12a1-04", "hs-12a1-05",
            "hs-12a2-01", "hs-12a2-02", "hs-12a3-01", "hs-12a3-02",
          ]);
          const cleanedUsers = remoteUsers.filter(
            (u) =>
              !mockUserIds.has(u.id) &&
              !(u.username.startsWith("hs12a") && u.createdAt === 1726000000000) &&
              !isDeleted(u)
          );
          if (!cleanedUsers.some((u) => u.role === "admin")) {
            cleanedUsers.unshift(INITIAL_USERS[0]);
          }

          // Tự động kiểm tra thêm dòng mới từ file Excel TKHS.xlsx
          const { users: syncedUsers, addedCount } = this.syncUsersWithLocalExcel(cleanedUsers, deletedSet);
          if (syncedUsers.length !== remoteUsers.length || addedCount > 0) {
            await redis.set("thpt:users", syncedUsers);
          }
          globalForStorage.ontnUsersCache = syncedUsers;
          return syncedUsers;
        } else {
          const { users: initSynced } = this.syncUsersWithLocalExcel(INITIAL_USERS, deletedSet);
          await redis.set("thpt:users", initSynced);
          globalForStorage.ontnUsersCache = initSynced;
          return initSynced;
        }
      } catch (err) {
        console.warn("[StorageAdapter] ⚠️ Lỗi đọc từ Upstash Redis, dùng bộ nhớ đệm:", err);
      }
    }

    // Đọc danh sách người dùng từ Local và Temp trước để làm nền tảng
    const localUsers = safeReadJson<User[]>(path.join(LOCAL_DB_DIR, "users.json")) || [];
    const tmpUsers = safeReadJson<User[]>(path.join(TMP_DB_DIR, "users.json")) || [];
    let baseUsers = (localUsers.length >= tmpUsers.length ? localUsers : tmpUsers).filter((u) => !isDeleted(u));
    if (globalForStorage.ontnUsersCache && globalForStorage.ontnUsersCache.length > 0) {
      baseUsers = globalForStorage.ontnUsersCache.filter((u) => !isDeleted(u));
    }
    if (baseUsers.length === 0) {
      baseUsers = [...INITIAL_USERS];
    }

    // Helper hợp nhất hai danh sách người dùng thông minh theo username
    const mergeUserLists = (listA: User[], listB: User[]): User[] => {
      const map = new Map<string, User>();
      for (const u of listB) {
        if (u && u.username && !isDeleted(u)) {
          map.set(u.username.trim().toLowerCase(), {
            ...u,
            accountType: getUserAccountType(u),
          });
        }
      }
      for (const u of listA) {
        if (u && u.username && !isDeleted(u)) {
          const key = u.username.trim().toLowerCase();
          const existing = map.get(key);
          if (!existing) {
            map.set(key, {
              ...u,
              accountType: getUserAccountType(u),
            });
          } else {
            map.set(key, {
              ...existing,
              ...u,
              fullName: u.fullName || existing.fullName,
              className: u.className || existing.className,
              role: u.role || existing.role,
              accountType: u.accountType || existing.accountType || getUserAccountType(u),
            });
          }
        }
      }
      return Array.from(map.values());
    };

    // 2. Nếu có cấu hình Google Drive, đọc tệp ontn_users.json trên Google Drive và HỢP NHẤT
    if (GoogleDriveStorage.isConfigured()) {
      try {
        const driveUsers = await GoogleDriveStorage.loadUsers();
        if (driveUsers && Array.isArray(driveUsers)) {
          const activeDriveUsers = driveUsers.filter((u) => !isDeleted(u));
          let merged = mergeUserLists(activeDriveUsers, baseUsers);

          // Tự động kiểm tra thêm dòng mới từ file Excel TKHS.xlsx
          const { users: syncedMerged, addedCount } = this.syncUsersWithLocalExcel(merged, deletedSet);
          merged = syncedMerged;

          globalForStorage.ontnUsersCache = merged;
          safeWriteJson(TMP_DB_DIR, path.join(TMP_DB_DIR, "users.json"), merged);
          if (!IS_SERVERLESS) {
            safeWriteJson(LOCAL_DB_DIR, path.join(LOCAL_DB_DIR, "users.json"), merged);
          }
          // Nếu Drive chứa tài khoản đã bị xóa hoặc có tài khoản mới từ Excel, dọn sạch / đồng bộ ngay trên Drive
          if (
            activeDriveUsers.length < driveUsers.length ||
            merged.length > driveUsers.length ||
            addedCount > 0
          ) {
            GoogleDriveStorage.syncUsers(merged).catch((e) =>
              console.warn("[StorageAdapter] Lỗi đồng bộ users lên Drive:", e)
            );
          }
          return merged;
        }
      } catch (err) {
        console.warn("[StorageAdapter] ⚠️ Lỗi đọc users từ Google Drive:", err);
      }
    }

    // 3. Nếu chưa đồng bộ được từ Drive, trả về baseUsers đã nạp và quét thêm Excel
    let finalUsers: User[] = baseUsers.filter((u) => !isDeleted(u)).map((u) => ({
      ...u,
      accountType: getUserAccountType(u),
    }));

    const { users: syncedFinal, addedCount } = this.syncUsersWithLocalExcel(finalUsers, deletedSet);
    finalUsers = syncedFinal;

    globalForStorage.ontnUsersCache = finalUsers;
    safeWriteJson(TMP_DB_DIR, path.join(TMP_DB_DIR, "users.json"), finalUsers);
    if (!IS_SERVERLESS) {
      safeWriteJson(LOCAL_DB_DIR, path.join(LOCAL_DB_DIR, "users.json"), finalUsers);
    }
    if (addedCount > 0 && GoogleDriveStorage.isConfigured()) {
      GoogleDriveStorage.syncUsers(finalUsers).catch(() => {});
    }
    return finalUsers;
  }

  /**
   * Ghi lá users: cache + Redis + Drive (tiết chế) + file. KHÔNG tự bọc
   * khóa — caller bọc withUsersWriteLock 1 lần rồi gọi hàm này (bọc lồng
   * cùng chuỗi sẽ treo, xem ghi chú ở withExamsWriteLock).
   */
  private static async persistUsers(users: User[]): Promise<void> {
    globalForStorage.ontnUsersCache = [...users];

    // 1. Lưu vào Đám Mây Upstash Redis nếu có kết nối
    const redis = getRedisClient();
    if (redis) {
      try {
        await redis.set("thpt:users", users);
      } catch (err) {
        console.warn("[StorageAdapter] ⚠️ Lỗi lưu users lên Upstash Redis:", err);
      }
    }

    // 2. Lưu vào Google Drive Cloud nếu có kết nối (tiết chế: tối đa 1 lần/60 giây)
    await syncUsersToDriveThrottled(users);

    // 3. Ghi dự phòng vào /tmp
    safeWriteJson(TMP_DB_DIR, path.join(TMP_DB_DIR, "users.json"), users);

    // 4. Ghi vào LOCAL_DB_DIR nếu không phải serverless
    if (!IS_SERVERLESS) {
      safeWriteJson(LOCAL_DB_DIR, path.join(LOCAL_DB_DIR, "users.json"), users);
    }
  }

  static async saveUsers(users: User[]): Promise<void> {
    // Việc (20): ghi users nối tiếp trong-instance (xem ghi chú ở
    // withUsersWriteLock) + sync Drive tiết chế 1 lần/60s.
    return withUsersWriteLock(() => this.persistUsers(users));
  }

  static async getUserByUsername(username: string): Promise<User | undefined> {
    const users = await this.getUsers();
    return users.find((u) => u.username.toLowerCase() === username.trim().toLowerCase());
  }

  static async getUserById(id: string): Promise<User | undefined> {
    const users = await this.getUsers();
    return users.find((u) => u.id === id);
  }

  static async createUser(user: Omit<User, "id" | "createdAt">): Promise<User> {
    // Việc (20): đọc-kiểm tra trùng-ghi TRONG CÙNG 1 khóa với saveUsers.
    // Trước đây getUsers + kiểm trùng ở ngoài khóa: 2 lần tạo cùng username
    // song song đều thấy "chưa tồn tại" rồi ghi đè nhau (test việc 20: 5
    // PUT sửa song song chỉ giữ được 1/5 thay đổi). Ghi qua hàm lá, không
    // gọi saveUsers ở đây (bọc lồng sẽ treo).
    return withUsersWriteLock(async () => {
      const users = await this.getUsers();
      const existing = users.find((u) => u.username.toLowerCase() === user.username.toLowerCase());
      if (existing) {
        throw new Error(`Tên đăng nhập "${user.username}" đã tồn tại trên hệ thống.`);
      }

      // GĐ1: hash mật khẩu trước khi lưu; tài khoản mới có mật khẩu
      // credentials thì bắt buộc đổi ở lần đăng nhập đầu (trừ khi caller
      // đã chỉ định rõ mustChangePassword, vd. tài khoản Google-only
      // không có mật khẩu thì không ép đổi).
      const storedPassword = user.password
        ? isHashedPassword(user.password)
          ? user.password
          : hashSync(user.password, 10)
        : user.password;
      const newUser: User = {
        ...user,
        password: storedPassword,
        mustChangePassword: storedPassword
          ? user.mustChangePassword !== undefined
            ? user.mustChangePassword
            : true
          : user.mustChangePassword,
        id: `usr-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: Date.now(),
        isActive: user.isActive !== undefined ? user.isActive : true,
      };

      users.push(newUser);
      await this.persistUsers(users);
      return newUser;
    });
  }

  static async createUsersBatch(
    newUsersData: Omit<User, "id" | "createdAt">[]
  ): Promise<{ created: User[]; updated: User[]; errors: string[] }> {
    // Việc (20): như createUser — đọc-sửa-ghi trong cùng 1 khóa.
    return withUsersWriteLock(async () => {
      const users = await this.getUsers();
      const created: User[] = [];
      const updated: User[] = [];
      const errors: string[] = [];

      for (const item of newUsersData) {
        const cleanUsername = item.username.trim().toLowerCase();
        const existingIdx = users.findIndex((u) => u.username.toLowerCase() === cleanUsername);

        if (existingIdx !== -1) {
          // Cập nhật tài khoản đã tồn tại
          const oldUser = users[existingIdx];
          // GĐ1: mật khẩu mới từ import phải được hash; cấp lại mật khẩu
          // qua import thì bắt buộc đổi ở lần đăng nhập sau.
          const incomingPassword = item.password ? item.password.trim() : "";
          const updatedUser: User = {
            ...oldUser,
            fullName: item.fullName.trim(),
            className: item.className ? item.className.trim() : oldUser.className,
            school: item.school ? item.school.trim() : oldUser.school,
            role: item.role || oldUser.role,
            password: incomingPassword
              ? isHashedPassword(incomingPassword)
                ? incomingPassword
                : hashSync(incomingPassword, 10)
              : oldUser.password,
            mustChangePassword: incomingPassword ? true : oldUser.mustChangePassword,
            isActive: item.isActive !== undefined ? item.isActive : oldUser.isActive,
          };
          users[existingIdx] = updatedUser;
          updated.push(updatedUser);
        } else {
          // Tạo tài khoản mới
          const incomingPassword = item.password ? item.password.trim() : "";
          // GĐ1: không tạo tài khoản mới nếu thiếu mật khẩu (không còn
          // mật khẩu mặc định "123"); hàng import cập nhật thì vẫn cho qua
          // vì nhánh cập nhật giữ nguyên mật khẩu cũ khi không có mật khẩu mới.
          if (!incomingPassword) {
            errors.push(`Bỏ qua ${cleanUsername}: thiếu mật khẩu — tài khoản mới phải có mật khẩu.`);
            continue;
          }
          const newUser: User = {
            ...item,
            username: cleanUsername,
            // GĐ1: hash mật khẩu trước khi lưu; tài khoản mới bắt buộc
            // đổi mật khẩu ở lần đăng nhập đầu.
            password: incomingPassword
              ? isHashedPassword(incomingPassword)
                ? incomingPassword
                : hashSync(incomingPassword, 10)
              : item.password,
            mustChangePassword: incomingPassword
              ? item.mustChangePassword !== undefined
                ? item.mustChangePassword
                : true
              : item.mustChangePassword,
            id: `usr-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
            createdAt: Date.now(),
            isActive: item.isActive !== undefined ? item.isActive : true,
          };
          users.push(newUser);
          created.push(newUser);
        }
      }

      if (created.length > 0 || updated.length > 0) {
        await this.persistUsers(users);
      }

      return { created, updated, errors };
    });
  }

  static async updateUser(id: string, updates: Partial<User>): Promise<User> {
    // Việc (20): như createUser — đọc-kiểm tra-ghi trong cùng 1 khóa.
    // Đồng bộ attempts ở dưới chạy NGOÀI khóa (đọc/ghi kho khác).
    const { updated, oldUser } = await withUsersWriteLock(async () => {
      const users = await this.getUsers();
      const idx = users.findIndex((u) => u.id === id);
      if (idx === -1) {
        throw new Error(`Không tìm thấy người dùng có ID: ${id}`);
      }

      // Không cho phép trùng username
      if (updates.username) {
        const dup = users.find(
          (u) => u.id !== id && u.username.toLowerCase() === updates.username!.toLowerCase()
        );
        if (dup) {
          throw new Error(`Tên đăng nhập "${updates.username}" đã được sử dụng.`);
        }
      }

      const oldUser = users[idx];

      // GĐ1: mật khẩu trong patch phải được hash trước khi lưu. Nếu patch
      // đổi mật khẩu mà không chỉ định rõ mustChangePassword thì mặc định
      // ép đổi ở lần đăng nhập sau (admin reset mật khẩu). Nếu patch chỉ
      // định rõ mustChangePassword (vd. route đổi mật khẩu tự xóa cờ, hoặc
      // migration đăng nhập giữ nguyên cờ) thì tôn trọng giá trị đó.
      const patch: Partial<User> = { ...updates };
      if (patch.password !== undefined && patch.password) {
        patch.password = isHashedPassword(patch.password)
          ? patch.password
          : hashSync(patch.password, 10);
        if (!("mustChangePassword" in updates)) {
          patch.mustChangePassword = true;
        }
      }

      const updated = { ...oldUser, ...patch };
      users[idx] = updated;
      await this.persistUsers(users);
      return { updated, oldUser };
    });
    // Đồng bộ thông tin học sinh trong các bài làm nếu có đổi họ tên, username hoặc lớp
    if (
      (updates.username && updates.username !== oldUser.username) ||
      (updates.fullName && updates.fullName !== oldUser.fullName) ||
      (updates.className && updates.className !== oldUser.className)
    ) {
      try {
        // Đường ghi (đồng bộ attempts khi đổi user): được dọn mock (việc 20).
        const attempts = await this.getAttempts(undefined, { allowMockCleanup: true });
        let changed = false;
        const updatedAttempts = attempts.map((a) => {
          if (matchStudentAttempt(a, oldUser)) {
            changed = true;
            return {
              ...a,
              studentId: updated.id,
              studentName: updated.fullName,
              className: updated.className,
            };
          }
          return a;
        });

        if (changed) {
          globalForStorage.ontnAttemptsCache = updatedAttempts;
          const redis = getRedisClient();
          if (redis) {
            await redis.set("thpt:attempts", updatedAttempts);
          }
          safeWriteJson(TMP_DB_DIR, path.join(TMP_DB_DIR, "attempts.json"), updatedAttempts);
          if (!IS_SERVERLESS) {
            safeWriteJson(LOCAL_DB_DIR, path.join(LOCAL_DB_DIR, "attempts.json"), updatedAttempts);
          }
        }
      } catch (err) {
        console.warn("[StorageAdapter] Lỗi đồng bộ attempts khi cập nhật user:", err);
      }
    }

    return updated;
  }

  static async deleteUser(id: string): Promise<boolean> {
    const cleanId = id.trim().toLowerCase();

    // N14 — Lấy thông tin user TRƯỚC khi ghi tombstone: getUsers() lọc bỏ
    // user đã tombstone, nên ghi tombstone trước sẽ làm targetUser luôn
    // undefined và khối dọn attempts phía dưới không bao giờ chạy (phát
    // hiện khi test thật ngày 06/12/2026: xóa user xong attempts vẫn còn
    // nguyên trong file). Tombstone vẫn được ghi ngay sau đó, trước mọi
    // lần ghi danh sách user, nên user đã xóa không bị merge lại.
    const users = await this.getUsers();
    const targetUser = users.find(
      (u) =>
        u.id.toLowerCase() === cleanId ||
        u.username.toLowerCase() === cleanId ||
        (u.email && u.email.toLowerCase() === cleanId)
    );

    // 1. Ghi nhận xóa vĩnh viễn (Tombstone) ngay lập tức để không bao giờ bị merge lại
    this.recordDeletedUser(cleanId);

    if (targetUser) {
      this.recordDeletedUser(targetUser.id);
      this.recordDeletedUser(targetUser.username);
      if (targetUser.email) this.recordDeletedUser(targetUser.email);
    }

    const filtered = users.filter(
      (u) =>
        u.id.toLowerCase() !== cleanId &&
        u.username.toLowerCase() !== cleanId &&
        (!u.email || u.email.toLowerCase() !== cleanId)
    );

    // Cập nhật RAM cache ngay lập tức
    globalForStorage.ontnUsersCache = filtered;

    // Ghi tức thời xuống file local và temp
    safeWriteJson(TMP_DB_DIR, path.join(TMP_DB_DIR, "users.json"), filtered);
    if (!IS_SERVERLESS) {
      safeWriteJson(LOCAL_DB_DIR, path.join(LOCAL_DB_DIR, "users.json"), filtered);
    }

    // Ghi đồng bộ lên Google Drive và chờ kết quả
    if (GoogleDriveStorage.isConfigured()) {
      try {
        await GoogleDriveStorage.syncUsers(filtered);
      } catch (err) {
        console.warn("[StorageAdapter] Lỗi đồng bộ xóa users lên Google Drive:", err);
      }
    }

    // Ghi lên Redis nếu có kết nối
    const redis = getRedisClient();
    if (redis) {
      try {
        await redis.set("thpt:users", filtered);
      } catch (err) {
        console.warn("[StorageAdapter] Lỗi xóa users trên Redis:", err);
      }
    }

    // Dọn sạch các bài làm liên quan để tránh bài thi mồ côi
    // (ghi qua khóa chung để không xung đột với lượt làm bài đang lưu cùng lúc)
    if (targetUser) {
      try {
        await withAttemptsWriteLock(async () => {
          // Đường ghi (dọn attempts khi xóa user): được dọn mock (việc 20).
          const attempts = await this.getAttempts(undefined, { allowMockCleanup: true });
          const cleanedAttempts = attempts.filter((a) => !matchStudentAttempt(a, targetUser));
          if (cleanedAttempts.length !== attempts.length) {
            globalForStorage.ontnAttemptsCache = cleanedAttempts;
            if (redis) {
              await redis.set("thpt:attempts", cleanedAttempts);
            }
            await syncAttemptsToDriveThrottled(cleanedAttempts, true);
            safeWriteJson(TMP_DB_DIR, path.join(TMP_DB_DIR, "attempts.json"), cleanedAttempts);
            if (!IS_SERVERLESS) {
              safeWriteJson(LOCAL_DB_DIR, path.join(LOCAL_DB_DIR, "attempts.json"), cleanedAttempts);
            }
          }
        });
      } catch (err) {
        console.warn("[StorageAdapter] Lỗi dọn attempts khi xóa user:", err);
      }

      // Dọn sạch các bài nộp thi trực tuyến (thpt:submissions) của user này
      // (07/12/2026, việc 12c): trước đây deleteUser chỉ dọn attempts nên
      // bài thi của học sinh đã xóa vẫn còn trong Redis + file
      // submissions.json — mồ côi, vẫn hiện trong bảng điểm thi. Khớp theo
      // studentId hoặc username như matchStudentAttempt (không khớp theo
      // tên để tránh xóa nhầm bài của người trùng tên). Submissions không
      // đồng bộ lên Drive nên chỉ cần dọn Redis + file local/temp như
      // resetStudentSubmission.
      try {
        // 14/12/2026: dọn qua khóa + persistSubmissions (đọc-gộp, chờ
        // ghi, tombstone) thay vì ghi đè trực tiếp Redis/file như trước
        // — ghi đè trực tiếp là mẫu lỗi làm mất bài nộp chéo instance.
        await withSubmissionsWriteLock(async () => {
          const allSubmissions = await this.getSubmissions();
          const now = Date.now();
          let changed = false;
          const cleanedSubmissions = allSubmissions.map((s) => {
            const mine =
              s.studentId === targetUser.id ||
              s.studentId.toLowerCase() === targetUser.username.toLowerCase();
            if (!mine) return s;
            changed = true;
            return { ...s, details: [], deletedAt: now, updatedAt: now };
          });
          if (changed) {
            await this.persistSubmissions(cleanedSubmissions);
          }
        });
      } catch (err) {
        console.warn("[StorageAdapter] Lỗi dọn submissions khi xóa user:", err);
      }
    }

    return true;
  }

  // =================== ATTEMPTS / TIẾN ĐỘ HỌC TẬP ===================

  /**
   * Đọc attempts. Mặc định là hàm đọc THUẦN — không ghi gì lên Redis/file.
   * (07/12/2026, việc 20): trước đây nhánh dọn mock data ghi `redis.set`
   * ngay trong hàm đọc, nên mỗi lần admin mở dashboard / HS tải tiến độ
   * đều có thể ghi đè toàn bộ mảng attempts — đúng mẫu lỗi đọc-sửa-ghi
   * toàn cục, và 2 instance đọc cùng lúc thì lần ghi sau đè mất bài của
   * lần trước. Giờ: hàm đọc LUÔN trả về danh sách đã lọc mock (kết quả
   * đọc không đổi), nhưng chỉ GHI mảng đã dọn lên Redis khi caller truyền
   * `allowMockCleanup: true` — tức chỉ các đường ghi đã giữ khóa
   * (saveAttempt/saveAttemptsBatch/...) mới dọn thật. LƯU Ý: nhánh khởi
   * tạo key rỗng khi Redis chưa có key (`redis.set(INITIAL_ATTEMPTS)`)
   * vẫn giữ nguyên — ghi `[]` vào key CHƯA TỒN TẠI là lũy đẳng (ghi lại
   * cùng 1 giá trị), không mất dữ liệu nào, và chỉ xảy ra 1 lần khi kho
   * mới tinh.
   */
  static async getAttempts(
    studentId?: string,
    opts?: { allowMockCleanup?: boolean }
  ): Promise<StudentAttempt[]> {
    const redis = getRedisClient();
    let allAttempts: StudentAttempt[] | null = null;

    // 1. Đọc từ Upstash Redis nếu có kết nối
    if (redis) {
      try {
        const remoteAttempts = await redis.get<StudentAttempt[]>("thpt:attempts");
        if (remoteAttempts && Array.isArray(remoteAttempts)) {
          // Lọc các lượt làm bài mock data cũ khỏi KẾT QUẢ TRẢ VỀ (không
          // ghi gì ở đây). Chỉ ghi mảng đã dọn lên Redis khi caller là
          // đường ghi đã giữ khóa (allowMockCleanup) — dọn trong lúc ghi,
          // không dọn trong lúc đọc.
          const cleanedAttempts = stripMockAttempts(remoteAttempts);
          if (
            opts?.allowMockCleanup &&
            cleanedAttempts.length !== remoteAttempts.length
          ) {
            await redis.set("thpt:attempts", cleanedAttempts);
          }
          allAttempts = cleanedAttempts;
        } else {
          // Khởi tạo attempts rỗng lên Redis
          await redis.set("thpt:attempts", INITIAL_ATTEMPTS);
          allAttempts = INITIAL_ATTEMPTS;
        }
        globalForStorage.ontnAttemptsCache = allAttempts;
      } catch (err) {
        console.warn("[StorageAdapter] ⚠️ Lỗi đọc attempts từ Upstash Redis:", err);
      }
    }

    // 2. Đọc từ Google Drive nếu có kết nối và chưa có dữ liệu từ Redis
    if (!allAttempts && GoogleDriveStorage.isConfigured()) {
      try {
        const driveAttempts = await GoogleDriveStorage.loadAttempts();
        if (driveAttempts && Array.isArray(driveAttempts)) {
          allAttempts = driveAttempts;
          globalForStorage.ontnAttemptsCache = allAttempts;
          safeWriteJson(TMP_DB_DIR, path.join(TMP_DB_DIR, "attempts.json"), allAttempts);
        }
      } catch (err) {
        console.warn("[StorageAdapter] ⚠️ Lỗi đọc attempts từ Google Drive:", err);
      }
    }

    if (!allAttempts) {
      if (globalForStorage.ontnAttemptsCache) {
        allAttempts = globalForStorage.ontnAttemptsCache;
      } else {
        const tmpAttempts = safeReadJson<StudentAttempt[]>(path.join(TMP_DB_DIR, "attempts.json"));
        if (tmpAttempts && Array.isArray(tmpAttempts)) {
          allAttempts = tmpAttempts;
        } else {
          const localAttempts = safeReadJson<StudentAttempt[]>(path.join(LOCAL_DB_DIR, "attempts.json"));
          if (localAttempts && Array.isArray(localAttempts)) {
            allAttempts = localAttempts;
          } else {
            allAttempts = [...INITIAL_ATTEMPTS];
          }
        }
        globalForStorage.ontnAttemptsCache = allAttempts;
      }
    }

    return studentId
      ? allAttempts.filter(
          (a) =>
            a.studentId === studentId ||
            (a.studentName && a.studentName.toLowerCase() === studentId.toLowerCase())
        )
      : allAttempts;
  }

  /**
   * Đọc tươi mảng attempts để nối + ghi — CHỈ dùng trong saveAttempt /
   * saveAttemptsBatch, bên trong withAttemptsWriteLock (07/12/2026, việc 20).
   * getAttempts() đã đọc Redis trước, nhưng khi Redis lỗi thoáng qua nó
   * lặng lẽ rơi về cache RAM / file — có thể là mảng CŨ HƠN Redis. Ghi đè
   * Redis bằng mảng đó sẽ xóa mất bài làm mới hơn đã có trên Redis. Nên:
   * - Redis đọc được -> dùng đúng mảng tươi đó (đồng thời dọn mock — dọn
   *   trong lúc ghi, xem ghi chú ở getAttempts), ghi Redis như thường.
   * - Redis đọc LỖI -> dùng dữ liệu dự phòng qua getAttempts() NHƯNG bỏ
   *   qua lần ghi Redis này (`redisWriteSafe: false`): bài mới vẫn được
   *   lưu vào cache/file/Drive, còn mảng trên Redis được giữ nguyên thay
   *   vì bị ghi đè bằng cache cũ. Thiệt hại giới hạn ở tối đa batch hiện
   *   tại vắng mặt trên Redis (vẫn còn trong file/Drive), thay vì xóa
   *   mất bài của người khác. Không throw: hành vi suy giảm như cũ (route
   *   vẫn trả 200, client không retry vô ích khi Redis chập chờn).
   * - Không có Redis (local/dev) -> như cũ: getAttempts() + không ghi Redis.
   */
  private static async readAttemptsForWrite(): Promise<{
    attempts: StudentAttempt[];
    redisWriteSafe: boolean;
  }> {
    const redis = getRedisClient();
    if (redis) {
      try {
        const fresh = await redis.get<StudentAttempt[]>("thpt:attempts");
        if (fresh && Array.isArray(fresh)) {
          const cleaned = stripMockAttempts(fresh);
          globalForStorage.ontnAttemptsCache = cleaned;
          return { attempts: cleaned, redisWriteSafe: true };
        }
        // Key chưa có -> mảng rỗng (getAttempts cũng khởi tạo
        // INITIAL_ATTEMPTS); lần ghi sau sẽ tạo key cùng bài mới.
        globalForStorage.ontnAttemptsCache = [...INITIAL_ATTEMPTS];
        return { attempts: [...INITIAL_ATTEMPTS], redisWriteSafe: true };
      } catch (err) {
        console.warn(
          "[StorageAdapter] ⚠️ Đọc tươi attempts từ Redis lỗi, dùng dữ liệu dự phòng và BỎ QUA ghi Redis lần này để không ghi đè mảng mới hơn bằng cache cũ:",
          err
        );
        return {
          attempts: await this.getAttempts(undefined, { allowMockCleanup: true }),
          redisWriteSafe: false,
        };
      }
    }
    return {
      attempts: await this.getAttempts(undefined, { allowMockCleanup: true }),
      redisWriteSafe: false,
    };
  }

  static async saveAttempt(attempt: StudentAttempt): Promise<void> {
    // Khóa ghi + chống trùng id: client retry (mất mạng gửi lại) không tạo 2 bản ghi.
    return withAttemptsWriteLock(async () => {
      // Đọc-lại-trước-khi-ghi: mảng tươi từ Redis, trong khóa (việc 20).
      const { attempts, redisWriteSafe } = await this.readAttemptsForWrite();
      if (attempts.some((a) => a.id === attempt.id)) return;
      const updated = [...attempts, attempt];
      globalForStorage.ontnAttemptsCache = updated;

      // 1. Lưu vào Upstash Redis (kho chính, ghi ngay) — bỏ qua khi lần
      // đọc tươi vừa lỗi, để không ghi đè mảng mới hơn bằng cache cũ.
      const redis = getRedisClient();
      if (redis && redisWriteSafe) {
        try {
          await redis.set("thpt:attempts", updated);
        } catch (err) {
          console.warn("[StorageAdapter] ⚠️ Lỗi lưu attempt lên Upstash Redis:", err);
        }
      }

      // 2. Đồng bộ lên Google Drive (đã tiết chế: tối đa 1 lần/60 giây)
      await syncAttemptsToDriveThrottled(updated);

      // 3. Dự phòng /tmp và cục bộ
      safeWriteJson(TMP_DB_DIR, path.join(TMP_DB_DIR, "attempts.json"), updated);
      if (!IS_SERVERLESS) {
        safeWriteJson(LOCAL_DB_DIR, path.join(LOCAL_DB_DIR, "attempts.json"), updated);
      }
    });
  }

  static async saveAttemptsBatch(newAttempts: StudentAttempt[]): Promise<void> {
    return withAttemptsWriteLock(async () => {
      // Đọc-lại-trước-khi-ghi: mảng tươi từ Redis, trong khóa (việc 20).
      const { attempts, redisWriteSafe } = await this.readAttemptsForWrite();
      // Chống trùng cả với dữ liệu cũ lẫn trùng nhau trong chính batch này
      // (trước đây 2 mục cùng id trong 1 batch đều được ghi -> trùng lặp)
      const seenIds = new Set(attempts.map((a) => a.id));
      const toAdd = newAttempts.filter((a) => {
        if (!a.id || seenIds.has(a.id)) return false;
        seenIds.add(a.id);
        return true;
      });
      if (toAdd.length > 0) {
        const updated = [...attempts, ...toAdd];
        globalForStorage.ontnAttemptsCache = updated;

        const redis = getRedisClient();
        if (redis && redisWriteSafe) {
          try {
            await redis.set("thpt:attempts", updated);
          } catch (err) {
            console.warn("[StorageAdapter] ⚠️ Lỗi lưu attempts batch lên Upstash Redis:", err);
          }
        }

        await syncAttemptsToDriveThrottled(updated);

        safeWriteJson(TMP_DB_DIR, path.join(TMP_DB_DIR, "attempts.json"), updated);
        if (!IS_SERVERLESS) {
          safeWriteJson(LOCAL_DB_DIR, path.join(LOCAL_DB_DIR, "attempts.json"), updated);
        }
      }
    });
  }

  /**
   * N14 — Xóa các bài làm cũ hơn mốc thời gian cho trước (chính sách lưu trữ:
   * attempts giữ trong suốt năm học, tối đa 12 tháng kể từ lần làm bài cuối).
   * CHỈ chạy khi admin bấm xác nhận ở trang quản trị — không có job tự động
   * nào gọi hàm này. Bài làm không có timestamp được giữ lại (phòng thủ).
   * Trả về số bài đã xóa + số bài còn lại.
   */
  static async deleteAttemptsOlderThan(
    cutoffMs: number
  ): Promise<{ deletedCount: number; remainingCount: number }> {
    return withAttemptsWriteLock(async () => {
      // Đường ghi (dọn bài cũ): được dọn mock (việc 20).
      const attempts = await this.getAttempts(undefined, { allowMockCleanup: true });
      const kept = attempts.filter((a) => !a.timestamp || a.timestamp >= cutoffMs);
      const deletedCount = attempts.length - kept.length;
      if (deletedCount === 0) {
        return { deletedCount: 0, remainingCount: attempts.length };
      }
      globalForStorage.ontnAttemptsCache = kept;

      const redis = getRedisClient();
      if (redis) {
        try {
          await redis.set("thpt:attempts", kept);
        } catch (err) {
          console.warn("[StorageAdapter] ⚠️ Lỗi lưu attempts sau dọn bài cũ lên Redis:", err);
        }
      }

      await syncAttemptsToDriveThrottled(kept, true);

      safeWriteJson(TMP_DB_DIR, path.join(TMP_DB_DIR, "attempts.json"), kept);
      if (!IS_SERVERLESS) {
        safeWriteJson(LOCAL_DB_DIR, path.join(LOCAL_DB_DIR, "attempts.json"), kept);
      }
      return { deletedCount, remainingCount: kept.length };
    });
  }

  // =================== RESET & DỌN DẸP DỮ LIỆU ===================

  /**
   * Dọn sạch toàn bộ dữ liệu học sinh & bài làm thử nghiệm, bảo lưu tài khoản Quản trị viên (Admin)
   */
  static async resetMockData(purgeAllStudents: boolean = true): Promise<{ success: boolean; message: string; remainingUsers: number }> {
    const currentUsers = await this.getUsers();
    // Luôn bảo lưu tài khoản admin
    let adminUsers = currentUsers.filter((u) => u.role === "admin");
    if (adminUsers.length === 0) {
      adminUsers = [INITIAL_USERS[0]];
    }

    let finalUsers: User[];
    let finalAttempts: StudentAttempt[];

    if (purgeAllStudents) {
      // Xóa toàn bộ học sinh để thầy nạp lại từ đầu
      finalUsers = adminUsers;
      finalAttempts = [];
    } else {
      // Chỉ dọn các học sinh mẫu mock data cũ
      const mockIds = new Set([
        "hs-12a1-01", "hs-12a1-02", "hs-12a1-03", "hs-12a1-04", "hs-12a1-05",
        "hs-12a2-01", "hs-12a2-02", "hs-12a3-01", "hs-12a3-02",
      ]);
      finalUsers = currentUsers.filter(
        (u) => u.role === "admin" || !mockIds.has(u.id)
      );
      // Đường ghi (reset/dọn mock): được dọn mock (việc 20).
      const allAttempts = await this.getAttempts(undefined, { allowMockCleanup: true });
      finalAttempts = allAttempts.filter(
        (a) => !a.id.startsWith("att-mock-") && !(a.studentId && mockIds.has(a.studentId))
      );
    }

    // Ghi đè RAM cache (phần users) + ghi users lên các kho
    globalForStorage.ontnUsersCache = finalUsers;

    // Ghi đè Upstash Redis nếu có kết nối (phần users)
    const redis = getRedisClient();
    if (redis) {
      try {
        await redis.set("thpt:users", finalUsers);
      } catch (err) {
        console.warn("[StorageAdapter] ⚠️ Lỗi ghi reset lên Upstash Redis:", err);
      }
    }

    // Ghi dự phòng vào /tmp (phần users)
    safeWriteJson(TMP_DB_DIR, path.join(TMP_DB_DIR, "users.json"), finalUsers);

    // Ghi vào local nếu đang ở môi trường phát triển cục bộ (phần users)
    if (!IS_SERVERLESS) {
      safeWriteJson(LOCAL_DB_DIR, path.join(LOCAL_DB_DIR, "users.json"), finalUsers);
    }

    // Ghi attempts qua khóa chung (reset là thao tác admin chủ động -> đồng bộ Drive ngay)
    await withAttemptsWriteLock(async () => {
      globalForStorage.ontnAttemptsCache = finalAttempts;
      if (redis) {
        try {
          await redis.set("thpt:attempts", finalAttempts);
        } catch (err) {
          console.warn("[StorageAdapter] ⚠️ Lỗi ghi reset attempts lên Upstash Redis:", err);
        }
      }
      await syncAttemptsToDriveThrottled(finalAttempts, true);
      safeWriteJson(TMP_DB_DIR, path.join(TMP_DB_DIR, "attempts.json"), finalAttempts);
      if (!IS_SERVERLESS) {
        safeWriteJson(LOCAL_DB_DIR, path.join(LOCAL_DB_DIR, "attempts.json"), finalAttempts);
      }
    });

    return {
      success: true,
      message: purgeAllStudents
        ? "Đã dọn sạch toàn bộ dữ liệu học sinh và bài làm mẫu. Hệ thống sẵn sàng tiếp nhận tài khoản học sinh mới!"
        : "Đã dọn dẹp các tài khoản học sinh mẫu thử nghiệm thành công.",
      remainingUsers: finalUsers.length,
    };
  }

  // =================== AGGREGATIONS & PROGRESS ===================

  /**
   * Điểm THPT ước tính theo thang Bộ (07/12/2026, việc 12a) — HÀM DÙNG CHUNG
   * cho bảng tiến độ học sinh và điểm theo tuần.
   *
   * Công thức cũ (sai): tỉ lệ đúng phẳng × 10 — mọi câu hỏi tính bằng nhau
   * nên học sinh chỉ làm trắc nghiệm nhiều lựa chọn vẫn được 10.0đ, dù
   * Phần I thi thật chỉ tối đa 6.0đ; câu Đúng/Sai chỉ tính 0đ khi sai 1 ý
   * dù thang Bộ cho 0.1–0.5đ từng phần.
   *
   * Công thức mới: cộng điểm theo trọng số Bộ của từng câu đã làm rồi quy
   * về thang 10 — (điểm đạt được / điểm tối đa) × 10:
   * - Trắc nghiệm nhiều lựa chọn: tối đa 0.25đ (đúng được 0.25đ).
   * - Đúng/Sai: tối đa 1.0đ, tính điểm từng phần theo thang Bộ qua
   *   calculateTrueFalseItemScore (4 ý: 1→0.1, 2→0.25, 3→0.5, 4→1.0;
   *   5–6 ý: theo tỉ lệ); attempt cũ không lưu đáp án từng ý thì dự phòng
   *   theo isCorrect (đúng hết 1.0đ, sai 0đ).
   * - Trả lời ngắn: tối đa 0.25đ (đúng được 0.25đ).
   * - Câu không còn trong bank (đã xóa khi rà soát) hoặc môn chưa có trong
   *   bank Tin (vd Tiếng Anh): tính như trắc nghiệm 0.25đ — đúng với thang
   *   thi thật của Tiếng Anh (40 câu × 0.25đ) và Vật lí Phần III (0.25đ).
   */
  static computeWeightedThptScore(attempts: StudentAttempt[]): number {
    let earned = 0;
    let max = 0;
    for (const a of attempts) {
      const q = QUESTION_SCORE_MAP.get(a.questionId);
      if (q?.type === "true_false" && q.tfItems && q.tfItems.length > 0) {
        max += 1.0;
        if (a.selectedTF) {
          // Việc (18): selectedTF lưu theo id ý ĐÃ ĐẢO — phải gỡ đảo bằng
          // shuffleMap của attempt rồi mới so với tfItems gốc trong bank.
          // Attempt cũ không có map (đảo mà không gửi map) vẫn chấm như
          // trước — có thể sai với câu TF bị đảo, không sửa được ngược.
          const originalTF = unshuffleSelectedTF(a.shuffleMap, a.selectedTF);
          let correctItems = 0;
          for (const item of q.tfItems) {
            if (originalTF[item.id] === item.correctAnswer) correctItems++;
          }
          earned += calculateTrueFalseItemScore(correctItems, q.tfItems.length);
        } else {
          earned += a.isCorrect ? 1.0 : 0;
        }
      } else {
        max += 0.25;
        earned += a.isCorrect ? 0.25 : 0;
      }
    }
    return max > 0 ? Number(((earned / max) * 10).toFixed(1)) : 0;
  }

  /**
   * Ghi 1 nhịp heartbeat của HS vào key presence riêng (việc 21).
   * Chỉ 1 lệnh SET với TTL 180s — KHÔNG chạm users (không saveUsers, không
   * upload Drive, không đổi lastLoginAt). Trả false (không throw) khi không
   * có Redis hoặc ghi lỗi: heartbeat là best-effort, không được chặn HS học.
   */
  static async recordPresenceHeartbeat(userId: string): Promise<boolean> {
    const redis = getRedisClient();
    if (!redis) return false;
    try {
      await redis.set(getPresenceKey(userId), Date.now(), { ex: PRESENCE_TTL_SECONDS });
      return true;
    } catch (e) {
      console.warn(
        "[StorageAdapter] ⚠️ Ghi heartbeat presence thất bại (bỏ qua):",
        (e as Error)?.message || e
      );
      return false;
    }
  }

  /**
   * Đọc gộp mốc hiện diện của nhiều HS trong 1 lần MGET (việc 21).
   * Key đã hết TTL (HS rớt >2 nhịp) thì Redis trả null -> vắng mặt trong map.
   * Không có Redis hoặc đọc lỗi -> trả map rỗng: caller rơi về logic cũ
   * (lastLoginAt/lastAttempt), KHÔNG throw, KHÔNG vỡ dashboard.
   */
  static async getPresenceMap(userIds: string[]): Promise<Map<string, number>> {
    const presence = new Map<string, number>();
    if (userIds.length === 0) return presence;
    const redis = getRedisClient();
    if (!redis) return presence;
    try {
      const keys = userIds.map((id) => getPresenceKey(id));
      const values = await redis.mget<number[]>(...keys);
      values.forEach((v, i) => {
        const ts = Number(v);
        if (Number.isFinite(ts) && ts > 0) presence.set(userIds[i], ts);
      });
    } catch (e) {
      console.warn(
        "[StorageAdapter] ⚠️ Đọc presence thất bại, dùng logic cũ (bỏ qua):",
        (e as Error)?.message || e
      );
      return new Map();
    }
    return presence;
  }

  // =================== THI THỬ TUẦN 24–25 (08/12/2026) ===================
  // Cài đặt nhỏ của kỳ thi thử: đề nào đã mở đáp án (mặc định khóa).
  // Từ 12/12/2026 mở được theo trường: `revealedPaperIds` = mở toàn hệ
  // thống (admin, trường cũ giữ nguyên để tương thích ngược dữ liệu đã
  // lưu), `revealedBySchool` = mở riêng từng trường (giáo viên trường đó
  // hoặc admin). Xem src/lib/week24Reveal.ts.
  // Kho: Redis `thpt:week24:settings` + cache toàn cục + Apps Script/Drive
  // + file tmp (cùng mẫu submissions).
  static async getWeek24Settings(): Promise<Week24Settings> {
    if (globalForStorage.ontnWeek24SettingsCache) {
      return globalForStorage.ontnWeek24SettingsCache;
    }
    const redis = getRedisClient();
    if (redis) {
      try {
        const remote = await redis.get<unknown>("thpt:week24:settings");
        if (remote && typeof remote === "object") {
          const settings = normalizeWeek24Settings(remote);
          globalForStorage.ontnWeek24SettingsCache = settings;
          return settings;
        }
      } catch (e) {
        console.warn("[StorageAdapter] ⚠️ Lỗi đọc week24 settings từ Redis:", (e as Error)?.message || e);
      }
    }
    // Cầu nối Apps Script (08/12/2026): nạp lại từ file JSON trên Drive
    // khi cache + Redis đều không có (cold start). Lỗi thì rơi xuống
    // file /tmp, không ném.
    try {
      const scriptSettings = await loadKindFromScript<unknown>("week24");
      if (scriptSettings && typeof scriptSettings === "object") {
        const settings = normalizeWeek24Settings(scriptSettings);
        globalForStorage.ontnWeek24SettingsCache = settings;
        return settings;
      }
    } catch (e) {
      console.warn(
        "[StorageAdapter] ⚠️ Lỗi đọc week24 settings từ Apps Script (bỏ qua):",
        (e as Error)?.message || e
      );
    }
    const tmp = safeReadJson<unknown>(path.join(TMP_DB_DIR, "week24-settings.json"));
    if (tmp && typeof tmp === "object") {
      const settings = normalizeWeek24Settings(tmp);
      globalForStorage.ontnWeek24SettingsCache = settings;
      return settings;
    }
    return { revealedPaperIds: [], revealedBySchool: {} };
  }

  static async saveWeek24Settings(settings: Week24Settings): Promise<void> {
    const clean = normalizeWeek24Settings(settings);
    globalForStorage.ontnWeek24SettingsCache = clean;
    const redis = getRedisClient();
    if (redis) {
      try {
        await redis.set("thpt:week24:settings", clean);
      } catch (e) {
        console.warn("[StorageAdapter] ⚠️ Lỗi lưu week24 settings lên Redis:", (e as Error)?.message || e);
      }
    }
    // Cầu nối Apps Script: ghi bền vững lên Drive (fire-and-forget).
    void saveKindToScript("week24", clean);
    safeWriteJson(TMP_DB_DIR, path.join(TMP_DB_DIR, "week24-settings.json"), clean);
    if (!IS_SERVERLESS) {
      safeWriteJson(LOCAL_DB_DIR, path.join(LOCAL_DB_DIR, "week24-settings.json"), clean);
    }
  }

  /**
   * Phiên thi đang diễn ra (giám sát trực tiếp mức 1, 14/12/2026).
   * Nhịp tim HS ghi đồng thời bộ nhớ máy chủ + Redis (nếu sống) + ảnh
   * chụp Drive ghi thưa — Redis chết không còn làm bảng giám thị trống.
   * Xem src/lib/examLive.ts cho giới hạn thật của từng nguồn.
   */
  static async recordExamPresence(
    userId: string,
    info: {
      paperId: string;
      examId: string;
      startedAt: number;
      deadline?: number;
      tabSwitchCount: number;
      answeredCount?: number;
      totalQuestions?: number;
      fullName: string;
      className: string;
      school?: string;
      visible?: boolean;
    }
  ): Promise<boolean> {
    const session: ExamLiveSession = { ...info, userId, updatedAt: Date.now() };
    recordExamLiveMemory(session);
    let redisOk = false;
    const redis = getRedisClient();
    if (redis) {
      try {
        await redis.set(`thpt:exam-live:${userId}`, session, { ex: 600 });
        redisOk = true;
        examLiveHealthState.redis = "song";
      } catch (e) {
        examLiveHealthState.redis = "loi";
        console.warn("[StorageAdapter] ⚠️ Ghi exam-live Redis thất bại (đã có bộ nhớ/Drive):", (e as Error)?.message || e);
      }
    } else {
      examLiveHealthState.redis = "chua-cau-hinh";
    }
    void maybeSnapshotExamLiveToDrive();
    return true;
  }

  /** Liệt kê phiên thi đang diễn ra + sức khỏe giám sát (admin/giáo viên poll). */
  static async getExamLiveSessions(): Promise<{
    sessions: ExamLiveSession[];
    health: ExamLiveHealth;
  }> {
    const now = Date.now();
    const memory = listExamLiveMemory(now);
    let redisSessions: ExamLiveSession[] = [];
    const redis = getRedisClient();
    if (redis) {
      try {
        const keys = await redis.keys("thpt:exam-live:*");
        if (keys && keys.length > 0) {
          const values = await redis.mget<any[]>(...keys);
          redisSessions = values.filter(
            (v) => v && typeof v === "object" && v.userId && v.paperId
          );
        }
        examLiveHealthState.redis = "song";
      } catch (e) {
        examLiveHealthState.redis = "loi";
        console.warn("[StorageAdapter] ⚠️ Đọc exam-live Redis thất bại (dùng bộ nhớ/Drive):", (e as Error)?.message || e);
      }
    } else {
      examLiveHealthState.redis = "chua-cau-hinh";
    }
    const driveSessions = await loadExamLiveDriveSnapshot();
    const sessions = mergeExamLiveSessions([memory, redisSessions, driveSessions], now);
    const health: ExamLiveHealth = {
      ok: true,
      memory: true,
      redis: examLiveHealthState.redis,
      driveSnapshot: examLiveHealthState.driveSnapshot,
      driveSnapshotAt: examLiveHealthState.driveSnapshotAt,
      note:
        examLiveHealthState.redis === "song"
          ? "Giám sát trực tiếp đang hoạt động (Redis + bộ nhớ máy chủ)."
          : examLiveHealthState.driveSnapshot === "song"
            ? "Redis không dùng được — giám sát chạy bằng bộ nhớ máy chủ + ảnh chụp Drive, nhịp từ máy chủ khác có thể trễ 20–30 giây."
            : "Redis không dùng được và chưa có file ảnh chụp Drive ontn_exam_live.json — giám sát chạy bằng bộ nhớ máy chủ, học sinh ở máy chủ khác có thể chưa hiện.",
    };
    return { sessions, health };
  }

  /** Thầy mở lại lượt làm: xóa mọi bài nộp thi thử của HS ở 1 đề Tuần 24–25.
   * Xóa bằng tombstone (deletedAt) để đọc-gộp nhiều nguồn không làm
   * hồi sinh bài từ cache/Drive cũ (14/12/2026). */
  static async resetStudentPaperSubmission(paperId: string, studentId: string): Promise<void> {
    return withSubmissionsWriteLock(async () => {
      const all = await this.getSubmissions();
      const now = Date.now();
      const updated = all.map((s) =>
        s.paperId === paperId && s.studentId === studentId
          ? { ...s, details: [], deletedAt: now, updatedAt: now }
          : s
      );
      await this.persistSubmissions(updated);
    });
  }

  /**
   * Tính bảng tổng hợp tiến độ từng học sinh từ dữ liệu đã nạp sẵn.
   * Tách riêng để dashboard chỉ đọc users + attempts 1 lần rồi dùng chung
   * cho cả bảng học sinh lẫn tổng quan (trước đây mỗi lần poll đọc 3 lần).
   */
  static buildStudentProgressSummaries(
    allUsers: User[],
    allAttempts: StudentAttempt[],
    className?: string,
    accountTypeFilter?: "all" | "official" | "free",
    presence?: Map<string, number>
  ): StudentProgressSummary[] {
    let users = allUsers.filter((u) => u.role === "student");

    // Lọc theo lớp
    if (className && className !== "all") {
      users = users.filter((u) => u.className === className);
    }

    // Lọc theo loại tài khoản: official (chính khóa) hoặc free (tự do)
    if (accountTypeFilter && accountTypeFilter !== "all") {
      users = users.filter((u) => getUserAccountType(u) === accountTypeFilter);
    }

    const now = Date.now();

    return users.map((student) => {
      const studentAttempts = allAttempts.filter((a) => matchStudentAttempt(a, student));
      const totalQuestionsAttempted = studentAttempts.length;
      const correctAnswers = studentAttempts.filter((a) => a.isCorrect).length;
      const accuracyRate =
        totalQuestionsAttempted > 0
          ? Math.round((correctAnswers / totalQuestionsAttempted) * 100)
          : 0;

      // Tính điểm THPT ước tính trên thang điểm 10 — theo trọng số Bộ
      // (MC 0.25đ, Đ/S 1.0đ có điểm từng phần, trả lời ngắn 0.25đ),
      // không dùng tỉ lệ đúng phẳng × 10 như trước (xem computeWeightedThptScore).
      const estimatedScore = StorageAdapter.computeWeightedThptScore(studentAttempts);

      const totalTimeMinutes = Math.round(
        studentAttempts.reduce((sum, a) => sum + (a.timeSpentSeconds || 0), 0) / 60
      );

      const socraticHintsUsed = studentAttempts.reduce(
        (sum, a) => sum + (a.hintsViewed || 0) + (a.socraticQuestionsAsked || 0),
        0
      );

      // Thống kê theo từng chuyên đề (join topicId -> tên hiển thị qua topicMap)
      const topicBuckets = new Map<
        string,
        { total: number; correct: number; hints: number; lastAttemptAt: number }
      >();
      studentAttempts.forEach((a) => {
        const tid = a.topicId || "chung";
        const bucket = topicBuckets.get(tid) || { total: 0, correct: 0, hints: 0, lastAttemptAt: 0 };
        bucket.total++;
        if (a.isCorrect) bucket.correct++;
        bucket.hints += a.hintsViewed || 0;
        if (a.timestamp > bucket.lastAttemptAt) bucket.lastAttemptAt = a.timestamp;
        topicBuckets.set(tid, bucket);
      });

      const topicStats: TopicAnalytics[] = Array.from(topicBuckets.entries()).map(([tid, st]) => {
        const acc = st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0;
        return {
          topicId: tid,
          topicName: getTopicDisplayName(tid),
          chapterName: getTopicChapter(tid),
          totalAnswered: st.total,
          correctCount: st.correct,
          accuracyRate: acc,
          averageHintsUsed: st.total > 0 ? Number((st.hints / st.total).toFixed(1)) : 0,
          weakPoints: [],
          status: acc >= 80 ? "Dat" : acc >= 50 ? "CanLuyenTap" : "ChuaDat",
          lastAttemptAt: st.lastAttemptAt || undefined,
        };
      });
      // Yếu nhất lên trước để thầy nhìn thấy ngay chuyên đề cần giao bài
      topicStats.sort((a, b) => a.accuracyRate - b.accuracyRate || b.totalAnswered - a.totalAnswered);

      // Phân tích chủ đề yếu (< 50% đúng, tối thiểu 2 câu) — trả TÊN chuyên đề để hiển thị
      const weakTopics: string[] = [];
      topicStats.forEach((t) => {
        if (t.totalAnswered >= 2 && t.accuracyRate < 50) {
          weakTopics.push(t.topicName);
        }
      });

      const lastAttempt = studentAttempts.sort((a, b) => b.timestamp - a.timestamp)[0];
      // Hoạt động gần nhất = nhịp heartbeat mới nhất (hiện diện thật, việc 21)
      // HOẶC lần làm bài HOẶC lần đăng nhập mới nhất. `presence` là map đọc gộp
      // 1 lần MGET từ Redis (key thpt:presence:<id>, TTL 180s); khi Redis vắng
      // (map rỗng) thì tự rơi về 2 mốc cũ — chế độ suy giảm, không vỡ dashboard.
      // Ngưỡng online ≤5 phút / recent ≤60 phút GIỮ NGUYÊN: nhịp 60s + TTL 180s
      // nên HS rớt 2 nhịp vẫn online, quá 3 phút mới rớt.
      const lastSeenAt = presence?.get(student.id) ?? student.lastSeenAt ?? 0;
      const lastActiveMs =
        Math.max(lastAttempt?.timestamp || 0, student.lastLoginAt || 0, lastSeenAt) || undefined;

      // Trạng thái hoạt động theo thời gian thực (tính từ lần đăng nhập/làm bài gần nhất)
      let activityStatus: StudentProgressSummary["activityStatus"] = "inactive";
      if (lastActiveMs) {
        const ageMs = now - lastActiveMs;
        if (ageMs <= 5 * 60 * 1000) activityStatus = "online";
        else if (ageMs <= 60 * 60 * 1000) activityStatus = "recent";
      }

      // Đánh giá xếp loại trạng thái
      let status: StudentProgressSummary["status"] = "ChuaThamGia";
      if (totalQuestionsAttempted === 0) {
        status = "ChuaThamGia";
      } else if (estimatedScore >= 8.0) {
        status = "XuatSac";
      } else if (estimatedScore >= 5.0) {
        status = "Dat";
      } else if (estimatedScore >= 3.5) {
        status = "CanCoGang";
      } else {
        status = "NguyCoYeu";
      }

      // Tính toán các tuần học sinh đã hoàn thành bài tập thực tế
      const completedWeeks: number[] = [];
      WEEKLY_PLAN.forEach((w) => {
        const weekAttempts = studentAttempts.filter((a) => w.topicIds.includes(a.topicId));
        if (weekAttempts.length > 0) {
          const correct = weekAttempts.filter((a) => a.isCorrect).length;
          const score = (correct / weekAttempts.length) * 10;
          if (score >= 5.0 || weekAttempts.length >= Math.min(w.totalTargetQuestions, 5)) {
            w.weekNumbers.forEach((wn) => {
              if (!completedWeeks.includes(wn)) completedWeeks.push(wn);
            });
          }
        }
      });
      completedWeeks.sort((a, b) => a - b);

      return {
        studentId: student.id,
        username: student.username,
        fullName: student.fullName,
        school: student.school,
        className: student.className || "12A1",
        accountType: getUserAccountType(student),
        authProvider: student.authProvider || "credentials",
        email: student.email,
        totalQuestionsAttempted,
        correctAnswers,
        accuracyRate,
        estimatedScore,
        totalTimeMinutes,
        socraticHintsUsed,
        weakTopics,
        topicStats,
        activityStatus,
        isActive: student.isActive !== false,
        completedWeeks,
        lastActiveAt: lastActiveMs,
        lastLoginAt: student.lastLoginAt,
        status,
      };
    });
  }

  static async getStudentProgressSummaries(
    className?: string,
    accountTypeFilter?: "all" | "official" | "free"
  ): Promise<StudentProgressSummary[]> {
    const allUsers = await this.getUsers();
    const allAttempts = await this.getAttempts();
    // Đọc presence 1 lần gộp trước vòng tính từng HS (việc 21).
    const presence = await this.getPresenceMap(allUsers.map((u) => u.id));
    return this.buildStudentProgressSummaries(allUsers, allAttempts, className, accountTypeFilter, presence);
  }

  static buildAdminDashboardOverview(
    allUsers: User[],
    allAttempts: StudentAttempt[],
    students: StudentProgressSummary[],
    className?: string,
    accountTypeFilter?: "all" | "official" | "free"
  ): AdminDashboardOverview {
    const studentUsers = allUsers.filter((u) => u.role === "student");

    // Đếm sĩ số chính khóa và tự do toàn diện (không lọc lớp, để tab lọc hiển thị đúng)
    const officialStudentsCount = studentUsers.filter((u) => getUserAccountType(u) === "official").length;
    const freeStudentsCount = studentUsers.filter((u) => getUserAccountType(u) === "free").length;

    let filteredUsers =
      className && className !== "all"
        ? studentUsers.filter((u) => u.className === className)
        : studentUsers;

    if (accountTypeFilter && accountTypeFilter !== "all") {
      filteredUsers = filteredUsers.filter((u) => getUserAccountType(u) === accountTypeFilter);
    }

    // Tổng sĩ số theo bộ lọc đang chọn (đúng bằng số dòng trong bảng học sinh)
    const totalStudents = filteredUsers.length;
    const filteredOfficialCount = filteredUsers.filter(
      (u) => getUserAccountType(u) === "official"
    ).length;
    const filteredFreeCount = filteredUsers.filter(
      (u) => getUserAccountType(u) === "free"
    ).length;

    const activeStudents = students.filter((s) => s.totalQuestionsAttempted > 0).length;

    const participated = students.filter((s) => s.totalQuestionsAttempted > 0);
    const averageScore =
      participated.length > 0
        ? Number((participated.reduce((sum, s) => sum + s.estimatedScore, 0) / participated.length).toFixed(2))
        : 0;

    const passed = participated.filter((s) => s.estimatedScore >= 5.0).length;
    const passRate =
      participated.length > 0 ? Math.round((passed / participated.length) * 100) : 0;

    const atRiskCount = participated.filter((s) => s.estimatedScore < 5.0).length;

    // Lấy danh sách lớp duy nhất từ tất cả người dùng và dữ liệu học sinh
    const classSet = new Set<string>();
    studentUsers.forEach((u) => {
      if (u.className) classSet.add(u.className);
    });
    students.forEach((s) => {
      if (s.className) classSet.add(s.className);
    });
    const classes = Array.from(classSet).sort();

    // Thống kê cả lớp theo từng chuyên đề (gộp topicStats của các em đã lọc)
    const classTopicBuckets = new Map<string, { total: number; correct: number }>();
    students.forEach((s) => {
      s.topicStats.forEach((t) => {
        const bucket = classTopicBuckets.get(t.topicId) || { total: 0, correct: 0 };
        bucket.total += t.totalAnswered;
        bucket.correct += t.correctCount;
        classTopicBuckets.set(t.topicId, bucket);
      });
    });
    const classTopicStats: TopicAnalytics[] = Array.from(classTopicBuckets.entries()).map(
      ([tid, st]) => {
        const acc = st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0;
        return {
          topicId: tid,
          topicName: getTopicDisplayName(tid),
          chapterName: getTopicChapter(tid),
          totalAnswered: st.total,
          correctCount: st.correct,
          accuracyRate: acc,
          averageHintsUsed: 0,
          weakPoints: [],
          status: acc >= 80 ? "Dat" : acc >= 50 ? "CanLuyenTap" : "ChuaDat",
        };
      }
    );
    classTopicStats.sort((a, b) => a.accuracyRate - b.accuracyRate || b.totalAnswered - a.totalAnswered);

    // Lấy hoạt động gần đây (tên chuyên đề đã map, không còn hiện topicId thô)
    const attempts = [...allAttempts].sort((a, b) => b.timestamp - a.timestamp).slice(0, 10);
    const recentActivities = attempts.map((a) => ({
      studentName: a.studentName || "Học sinh",
      className: a.className || "12A1",
      topicName: getTopicDisplayName(a.topicId || "chung"),
      isCorrect: a.isCorrect,
      timestamp: a.timestamp,
    }));

    // 10 lần đăng nhập mới nhất của học sinh (kể cả tài khoản Google) để thầy
    // thấy ai vừa vào lớp theo thời gian thực, không chỉ ai vừa làm bài.
    const recentLogins = studentUsers
      .filter((u) => typeof u.lastLoginAt === "number" && u.lastLoginAt > 0)
      .sort((a, b) => (b.lastLoginAt || 0) - (a.lastLoginAt || 0))
      .slice(0, 10)
      .map((u) => ({
        username: u.username,
        fullName: u.fullName,
        className: u.className || "12A1",
        lastLoginAt: u.lastLoginAt as number,
        authProvider: u.authProvider,
      }));

    return {
      totalStudents,
      officialStudentsCount,
      freeStudentsCount,
      filteredOfficialCount,
      filteredFreeCount,
      classTopicStats,
      activeStudents,
      averageScore,
      passRate,
      targetPassRate: 73, // 73% theo KH ON TAP GD1_MOI.docx
      targetAverageScore: 6.0, // 6.00 điểm theo KH ON TAP GD1_MOI.docx
      atRiskCount,
      classes,
      recentActivities,
      recentLogins,
      isCloudConnected: this.isCloudConnected(),
      cloudProvider: this.getCloudProvider(),
      driveFolderId: GoogleDriveStorage.getFolderId(),
    };
  }

  static async getAdminDashboardOverview(
    className?: string,
    accountTypeFilter?: "all" | "official" | "free"
  ): Promise<AdminDashboardOverview> {
    const { overview } = await this.getAdminDashboardData(className, accountTypeFilter);
    return overview;
  }

  /**
   * Điểm vào duy nhất cho route /api/admin/dashboard: chỉ đọc users + attempts
   * 1 lần rồi tính cả tổng quan lẫn bảng học sinh từ cùng 1 snapshot.
   * Trước đây route gọi 2 hàm riêng, mỗi hàm đọc lại toàn bộ 16k attempts
   * (tổng cộng 3 lần đọc users + 3 lần đọc attempts cho 1 lần poll).
   */
  static async getAdminDashboardData(
    className?: string,
    accountTypeFilter?: "all" | "official" | "free",
    // Phân quyền giáo viên: khi có schoolScope, chỉ tính HS trường đó
    // (kể cả hoạt động gần đây/đăng nhập gần đây trong overview).
    schoolScope?: string
  ): Promise<{ overview: AdminDashboardOverview; students: StudentProgressSummary[] }> {
    let allUsers = await this.getUsers();
    let allAttempts = await this.getAttempts();
    if (schoolScope !== undefined) {
      allUsers = allUsers.filter(
        (u) => u.role === "student" && sameSchool(u.school, schoolScope)
      );
      allAttempts = allAttempts.filter((a) =>
        allUsers.some((u) => matchStudentAttempt(a, u))
      );
    }
    // Đọc presence 1 lần gộp trước vòng tính từng HS (việc 21) — poll admin
    // 25s chỉ tốn thêm đúng 1 lệnh MGET, không GET từng HS trong vòng lặp.
    const presence = await this.getPresenceMap(allUsers.map((u) => u.id));
    const students = this.buildStudentProgressSummaries(allUsers, allAttempts, className, accountTypeFilter, presence);
    const overview = this.buildAdminDashboardOverview(allUsers, allAttempts, students, className, accountTypeFilter);
    return { overview, students };
  }

  // =================== TIẾN ĐỘ THEO KẾ HOẠCH TUẦN (GD1) ===================

  static async getWeeklyProgress(weekId?: string, className?: string, schoolScope?: string): Promise<WeeklyProgressOverview> {
    const allWeeks = getAllWeeklyPlans();
    const currentWeek = (weekId ? getWeeklyPlanById(weekId) : null) || allWeeks[0];

    const allUsers = await this.getUsers();
    const studentUsers = allUsers.filter(
      (u) => u.role === "student" && (schoolScope === undefined || sameSchool(u.school, schoolScope))
    );
    const filteredUsers =
      className && className !== "all"
        ? studentUsers.filter((u) => u.className === className)
        : studentUsers;

    const allAttempts = await this.getAttempts();

    const students: StudentWeeklyProgress[] = filteredUsers.map((student) => {
      const weekAttempts = allAttempts.filter(
        (a) => matchStudentAttempt(a, student) && currentWeek.topicIds.includes(a.topicId)
      );

      const questionsAttempted = weekAttempts.length;
      const correctAnswers = weekAttempts.filter((a) => a.isCorrect).length;
      const accuracyRate =
        questionsAttempted > 0 ? Math.round((correctAnswers / questionsAttempted) * 100) : 0;
      // Điểm tuần theo trọng số Bộ (xem computeWeightedThptScore).
      const score = StorageAdapter.computeWeightedThptScore(weekAttempts);
      const timeSpentMinutes = Math.round(
        weekAttempts.reduce((sum, a) => sum + (a.timeSpentSeconds || 0), 0) / 60
      );
      const hintsUsed = weekAttempts.reduce(
        (sum, a) => sum + (a.hintsViewed || 0) + (a.socraticQuestionsAsked || 0),
        0
      );

      let status: StudentWeeklyProgress["status"] = "ChuaThamGia";
      if (questionsAttempted === 0) {
        status = "ChuaThamGia";
      } else if (
        questionsAttempted >= Math.min(currentWeek.totalTargetQuestions, 5) &&
        score >= 5.0
      ) {
        status = "HoanThanh";
      } else {
        status = "DangLam";
      }

      const lastAttempt = weekAttempts.sort((a, b) => b.timestamp - a.timestamp)[0];

      return {
        studentId: student.id,
        username: student.username,
        fullName: student.fullName,
        className: student.className || "12A1",
        weekId: currentWeek.id,
        questionsAttempted,
        totalWeekQuestions: currentWeek.totalTargetQuestions,
        correctAnswers,
        accuracyRate,
        score,
        timeSpentMinutes,
        hintsUsed,
        status,
        lastActiveAt: lastAttempt ? lastAttempt.timestamp : undefined,
      };
    });

    const totalStudents = filteredUsers.length;
    const participatedStudents = students.filter((s) => s.questionsAttempted > 0);
    const participatedCount = participatedStudents.length;
    const completedCount = students.filter((s) => s.status === "HoanThanh").length;
    const completionRate = totalStudents > 0 ? Math.round((completedCount / totalStudents) * 100) : 0;

    const averageScore =
      participatedCount > 0
        ? Number(
            (
              participatedStudents.reduce((sum, s) => sum + s.score, 0) /
              participatedCount
            ).toFixed(2)
          )
        : 0;

    const passedCount = participatedStudents.filter((s) => s.score >= 5.0).length;
    const passRate = participatedCount > 0 ? Math.round((passedCount / participatedCount) * 100) : 0;
    const atRiskCount = participatedStudents.filter((s) => s.score < 5.0).length;
    const notStartedCount = students.filter((s) => s.status === "ChuaThamGia").length;

    return {
      week: currentWeek,
      totalStudents,
      participatedCount,
      completedCount,
      completionRate,
      averageScore,
      passRate,
      atRiskCount,
      notStartedCount,
      students,
    };
  }

  static async getWeeklyMatrix(className?: string, schoolScope?: string): Promise<{ weeks: WeekPlanItem[]; rows: WeeklyMatrixRow[] }> {
    const weeks = getAllWeeklyPlans();
    const allUsers = await this.getUsers();
    const studentUsers = allUsers.filter(
      (u) => u.role === "student" && (schoolScope === undefined || sameSchool(u.school, schoolScope))
    );
    const filteredUsers =
      className && className !== "all"
        ? studentUsers.filter((u) => u.className === className)
        : studentUsers;

    const allAttempts = await this.getAttempts();

    const rows: WeeklyMatrixRow[] = filteredUsers.map((student) => {
      const studentAttempts = allAttempts.filter((a) => matchStudentAttempt(a, student));
      const studentWeeks: WeeklyMatrixRow["weeks"] = {};
      let totalCompleted = 0;

      weeks.forEach((w) => {
        const wAttempts = studentAttempts.filter((a) => w.topicIds.includes(a.topicId));
        const questionsAttempted = wAttempts.length;
        const correctAnswers = wAttempts.filter((a) => a.isCorrect).length;
        // Điểm tuần theo trọng số Bộ (xem computeWeightedThptScore).
        const score = StorageAdapter.computeWeightedThptScore(wAttempts);

        let status: "HoanThanh" | "DangLam" | "ChuaThamGia" = "ChuaThamGia";
        if (questionsAttempted === 0) {
          status = "ChuaThamGia";
        } else if (
          questionsAttempted >= Math.min(w.totalTargetQuestions, 5) &&
          score >= 5.0
        ) {
          status = "HoanThanh";
          totalCompleted++;
        } else {
          status = "DangLam";
        }

        studentWeeks[w.id] = {
          status,
          score,
          completedCount: questionsAttempted,
          totalCount: w.totalTargetQuestions,
        };
      });

      return {
        studentId: student.id,
        username: student.username,
        fullName: student.fullName,
        className: student.className || "12A1",
        weeks: studentWeeks,
        totalCompletedWeeks: totalCompleted,
      };
    });

    return { weeks, rows };
  }

  // =========================================================================
  // EXAM & SUBMISSION MANAGEMENT (KHẢO THÍ & KIỂM TRA CHỐNG GIAN LẬN)
  // =========================================================================

  static async getExams(): Promise<ExamDefinition[]> {
    const redis = getRedisClient();
    if (redis) {
      try {
        const remote = await redis.get<ExamDefinition[]>("thpt:exams");
        if (remote && Array.isArray(remote)) {
          globalForStorage.ontnExamsCache = remote;
          return remote;
        }
      } catch (err) {
        console.warn("[StorageAdapter] ⚠️ Lỗi đọc exams từ Upstash Redis:", err);
      }
    }

    if (globalForStorage.ontnExamsCache && globalForStorage.ontnExamsCache.length > 0) {
      return globalForStorage.ontnExamsCache;
    }

    // Cầu nối Apps Script (08/12/2026): nạp lại từ file JSON trên Drive
    // khi cache trống (cold start) — chỉ gọi khi Redis + cache đều không
    // có, nên lần xem đầu sau deploy có thể chậm 1–3 giây, các lần sau
    // dùng cache. Lỗi thì rơi xuống file /tmp, không ném.
    try {
      const scriptExams = await loadKindFromScript<ExamDefinition[]>("exams");
      if (scriptExams && Array.isArray(scriptExams)) {
        globalForStorage.ontnExamsCache = scriptExams;
        safeWriteJson(TMP_DB_DIR, path.join(TMP_DB_DIR, "exams.json"), scriptExams);
        return scriptExams;
      }
    } catch (e) {
      console.warn(
        "[StorageAdapter] ⚠️ Lỗi đọc exams từ Apps Script (bỏ qua):",
        (e as Error)?.message || e
      );
    }

    const tmpExams = safeReadJson<ExamDefinition[]>(path.join(TMP_DB_DIR, "exams.json"));
    if (tmpExams && Array.isArray(tmpExams)) {
      globalForStorage.ontnExamsCache = tmpExams;
      return tmpExams;
    }

    const localExams = safeReadJson<ExamDefinition[]>(path.join(LOCAL_DB_DIR, "exams.json"));
    if (localExams && Array.isArray(localExams)) {
      globalForStorage.ontnExamsCache = localExams;
      safeWriteJson(TMP_DB_DIR, path.join(TMP_DB_DIR, "exams.json"), localExams);
      return localExams;
    }

    return globalForStorage.ontnExamsCache || [];
  }

  /**
   * Ghi lá exams: cache + Redis + file. KHÔNG tự bọc khóa — caller bọc
   * withExamsWriteLock 1 lần rồi gọi hàm này (bọc lồng cùng chuỗi sẽ treo,
   * xem ghi chú ở withExamsWriteLock).
   */
  private static async persistExams(exams: ExamDefinition[]): Promise<void> {
    globalForStorage.ontnExamsCache = [...exams];
    const redis = getRedisClient();
    if (redis) {
      try {
        await redis.set("thpt:exams", exams);
      } catch (err) {
        console.warn("[StorageAdapter] ⚠️ Lỗi lưu exams lên Redis:", err);
      }
    }
    // Cầu nối Apps Script: ghi bền vững lên Drive (fire-and-forget —
    // không chờ, không chặn luồng ghi chính; lỗi chỉ ghi cảnh báo trong
    // module cầu nối, không ném ra ngoài).
    void saveKindToScript("exams", exams);
    safeWriteJson(TMP_DB_DIR, path.join(TMP_DB_DIR, "exams.json"), exams);
    if (!IS_SERVERLESS) {
      safeWriteJson(LOCAL_DB_DIR, path.join(LOCAL_DB_DIR, "exams.json"), exams);
    }
  }

  static async saveExams(exams: ExamDefinition[]): Promise<void> {
    // Việc (20): ghi nối tiếp trong-instance (xem ghi chú ở withExamsWriteLock).
    return withExamsWriteLock(() => this.persistExams(exams));
  }

  static async saveExam(exam: ExamDefinition): Promise<void> {
    // Việc (20): đọc-sửa-ghi TRONG CÙNG 1 khóa với saveExams, rồi ghi qua
    // hàm lá — không gọi saveExams ở đây (bọc lồng sẽ treo).
    return withExamsWriteLock(async () => {
      const current = await this.getExams();
      const idx = current.findIndex((e) => e.id === exam.id);
      let updated: ExamDefinition[];
      if (idx >= 0) {
        updated = current.map((e) => (e.id === exam.id ? exam : e));
      } else {
        updated = [exam, ...current];
      }
      await this.persistExams(updated);
    });
  }

  static async deleteExam(examId: string): Promise<void> {
    // Việc (20): như saveExam — đọc-sửa-ghi trong khóa, ghi qua hàm lá.
    return withExamsWriteLock(async () => {
      const current = await this.getExams();
      const updated = current.filter((e) => e.id !== examId);
      await this.persistExams(updated);
    });
  }

  /**
   * Đọc submissions từ Apps Script/Drive, đệm 10 giây + gộp request trùng
   * (admin poll 15s, HS nộp bài...). force=true bỏ qua đệm — đường ghi
   * dùng để thấy bài instance khác vừa ghi trước khi gộp-ghi.
   * Lỗi/chưa cấu hình: trả bản đệm gần nhất nếu có, không ném.
   */
  private static async loadSubmissionsFromScript(
    force = false
  ): Promise<ExamSubmission[] | null> {
    const now = Date.now();
    if (
      !force &&
      globalForStorage.ontnSubmissionsScriptCache &&
      now - (globalForStorage.ontnSubmissionsScriptCacheAt || 0) < 10_000
    ) {
      return globalForStorage.ontnSubmissionsScriptCache;
    }
    if (!force && globalForStorage.ontnSubmissionsScriptInFlight) {
      return globalForStorage.ontnSubmissionsScriptInFlight;
    }
    const run = (async (): Promise<ExamSubmission[] | null> => {
      try {
        const scriptSubs =
          await loadKindFromScript<ExamSubmission[]>("submissions");
        if (scriptSubs && Array.isArray(scriptSubs)) {
          globalForStorage.ontnSubmissionsScriptCache = scriptSubs;
          globalForStorage.ontnSubmissionsScriptCacheAt = Date.now();
          return scriptSubs;
        }
      } catch (e) {
        console.warn(
          "[StorageAdapter] ⚠️ Lỗi đọc submissions từ Apps Script (bỏ qua):",
          (e as Error)?.message || e
        );
      }
      return globalForStorage.ontnSubmissionsScriptCache || null;
    })();
    if (!force) {
      globalForStorage.ontnSubmissionsScriptInFlight = run;
      void run.finally(() => {
        if (globalForStorage.ontnSubmissionsScriptInFlight === run) {
          globalForStorage.ontnSubmissionsScriptInFlight = undefined;
        }
      });
    }
    return run;
  }

  /**
   * Đọc-gộp submissions từ MỌI nguồn theo id, bản mới nhất thắng
   * (14/12/2026): Redis + cache instance + Apps Script/Drive + file
   * /tmp + file local. Trước đây trả nguồn đầu tiên đọc được nên bài
   * instance khác ghi lên Drive bị cache/Redis cũ che mất — admin
   * không thấy HS đã nộp. Trả cả tombstone; getSubmissions lọc bỏ.
   */
  private static async readMergedSubmissions(
    forceScript = false
  ): Promise<ExamSubmission[]> {
    const redis = getRedisClient();
    const [redisSubs, scriptSubs] = await Promise.all([
      (async (): Promise<ExamSubmission[] | null> => {
        if (!redis) return null;
        try {
          const remote = await redis.get<ExamSubmission[]>("thpt:submissions");
          return Array.isArray(remote) ? remote : null;
        } catch (err) {
          console.warn("[StorageAdapter] ⚠️ Lỗi đọc submissions từ Redis:", err);
          return null;
        }
      })(),
      this.loadSubmissionsFromScript(forceScript),
    ]);
    const tmpSubs = safeReadJson<ExamSubmission[]>(
      path.join(TMP_DB_DIR, "submissions.json")
    );
    const localSubs = safeReadJson<ExamSubmission[]>(
      path.join(LOCAL_DB_DIR, "submissions.json")
    );
    const merged = mergeSubmissions([
      Array.isArray(tmpSubs) ? tmpSubs : null,
      Array.isArray(localSubs) ? localSubs : null,
      scriptSubs,
      redisSubs,
      globalForStorage.ontnSubmissionsCache,
    ]);
    globalForStorage.ontnSubmissionsCache = merged;
    return merged;
  }

  static async getSubmissions(examId?: string): Promise<ExamSubmission[]> {
    const merged = visibleSubmissions(await this.readMergedSubmissions());
    return examId ? merged.filter((s) => s.examId === examId) : merged;
  }

  /**
   * Ghi lá submissions — CHỜ ghi xong, đọc-gộp trước khi ghi
   * (14/12/2026, khắc phục ghi đè chéo mất bài):
   *  1. Đọc lại mọi nguồn (Apps Script ép tươi) rồi gộp với `updated`
   *     theo id, bản mới nhất thắng — bài instance khác vừa nộp không
   *     bị mảng cũ của instance này đè mất. Xóa bài đi qua tombstone
   *     (deletedAt) nên gộp không làm hồi sinh bài đã mở lại lượt.
   *  2. Chờ ghi Redis + Apps Script/Drive (trước đây fire-and-forget:
   *     instance bị đóng băng trước khi ghi xong là mất bài).
   *  3. Đọc lại Drive kiểm chứng: thiếu id nào (instance khác ghi đè
   *     giữa chừng) thì gộp lại và ghi lại 1 lần nữa.
   * KHÔNG tự bọc khóa — caller bọc withSubmissionsWriteLock 1 lần.
   */
  private static async persistSubmissions(
    updated: ExamSubmission[]
  ): Promise<ExamSubmission[]> {
    let merged = mergeSubmissions([
      await this.readMergedSubmissions(true),
      updated,
    ]);

    for (let attempt = 0; attempt < 2; attempt++) {
      globalForStorage.ontnSubmissionsCache = merged;

      const redis = getRedisClient();
      if (redis) {
        try {
          await redis.set("thpt:submissions", merged);
        } catch (err) {
          console.warn("[StorageAdapter] ⚠️ Lỗi lưu submissions lên Redis:", err);
        }
      }

      const scriptOk = await saveKindToScript("submissions", merged);
      if (!scriptOk) {
        console.warn(
          "[StorageAdapter] ⚠️ Ghi submissions lên Apps Script/Drive chưa thành công (bài vẫn ở cache/Redis/file, lần ghi sau sẽ gộp-ghi lại)."
        );
      } else {
        globalForStorage.ontnSubmissionsScriptCache = merged;
        globalForStorage.ontnSubmissionsScriptCacheAt = Date.now();
      }

      safeWriteJson(TMP_DB_DIR, path.join(TMP_DB_DIR, "submissions.json"), merged);
      if (!IS_SERVERLESS) {
        safeWriteJson(
          LOCAL_DB_DIR,
          path.join(LOCAL_DB_DIR, "submissions.json"),
          merged
        );
      }

      if (!scriptOk || attempt === 1) break;
      // Kiểm chứng sau ghi: Drive phải chứa đủ id của bản đã gộp.
      const verify = await this.loadSubmissionsFromScript(true);
      if (!verify) break;
      const verifyIds = new Set(verify.map((s) => s.id));
      const missing = merged.filter((s) => s.id && !verifyIds.has(s.id));
      const regrown = mergeSubmissions([verify, merged]);
      if (missing.length === 0 && regrown.length === merged.length) break;
      console.warn(
        `[StorageAdapter] Drive submissions thiếu ${missing.length} bài sau ghi (ghi đè chéo) — gộp lại và ghi lại.`
      );
      merged = regrown;
    }

    globalForStorage.ontnSubmissionsCache = merged;
    return merged;
  }

  static async saveSubmission(submission: ExamSubmission): Promise<void> {
    // Việc (20): đọc-sửa-ghi trong khóa nối tiếp trong-instance (trước đây
    // 2 HS nộp cùng lúc có thể đọc cùng mảng cũ rồi ghi đè mất bài nhau).
    return withSubmissionsWriteLock(async () => {
      const all = await this.getSubmissions();
      // Chặn ghi đè điểm chính thức Tuần 24–25 (12/12/2026): đã có bài
      // chính thức cùng đề + cùng HS (khác examId) thì không lưu thêm/ghi
      // đè — bài thi lại để luyện do route chấm trả kết quả, không vào kho.
      // Giáo viên mở lại lượt sẽ xóa bài cũ trước nên không bị chặn nhầm.
      if (submission.paperId && (submission.examKind ?? "mock") === "mock") {
        const official = all.find(
          (s) =>
            s.paperId === submission.paperId &&
            s.studentId === submission.studentId &&
            (s.examKind ?? "mock") === "mock" &&
            s.isPracticeRetake !== true &&
            s.examId !== submission.examId
        );
        if (official) {
          console.warn(
            `[StorageAdapter] Bỏ qua lưu bài nộp trùng đề ${submission.paperId} của HS ${submission.studentId} — giữ nguyên bài chính thức.`
          );
          return;
        }
      }
      const stamped: ExamSubmission = {
        ...submission,
        updatedAt: Date.now(),
        deletedAt: undefined,
      };
      const existingIdx = all.findIndex(
        (s) => s.id === submission.id || (s.examId === submission.examId && s.studentId === submission.studentId)
      );
      let updated: ExamSubmission[];
      if (existingIdx >= 0) {
        const replaced = all[existingIdx];
        updated = all.map((s, i) => (i === existingIdx ? stamped : s));
        // Thay bản ghi khác id (cùng examId + HS): tombstone id cũ để
        // đọc-gộp không hồi sinh bản cũ thành bài trùng.
        if (replaced.id && replaced.id !== stamped.id) {
          const now = Date.now();
          updated = [
            ...updated,
            { ...replaced, details: [], deletedAt: now, updatedAt: now },
          ];
        }
      } else {
        updated = [stamped, ...all];
      }
      await this.persistSubmissions(updated);
      // Cầu nối Apps Script: ghi 1 dòng log vào tab BaiNop để thầy xem
      // trực tiếp trên Sheet. 14/12/2026: CHỜ ghi xong (trước đây
      // fire-and-forget) vì Sheet là nguồn khôi phục khi JSON mất bài;
      // hàm tự nuốt lỗi nên không làm hỏng lượt nộp.
      await logSubmissionRow(buildSubmissionLogRow(submission));
    });
  }

  static async resetStudentSubmission(examId: string, studentId: string): Promise<void> {
    // Việc (20): như saveSubmission — đọc-sửa-ghi trong khóa, ghi qua hàm lá.
    // Xóa bằng tombstone (deletedAt) như resetStudentPaperSubmission.
    return withSubmissionsWriteLock(async () => {
      const all = await this.getSubmissions();
      const now = Date.now();
      const updated = all.map((s) =>
        s.examId === examId && s.studentId === studentId
          ? { ...s, details: [], deletedAt: now, updatedAt: now }
          : s
      );
      await this.persistSubmissions(updated);
    });
  }
}
