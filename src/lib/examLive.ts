/**
 * Giám sát trực tiếp thi thử Tuần 24–25 — mức 1 (14/12/2026).
 *
 * Trước đây exam-live chỉ sống trong Redis; Redis tạm ngưng vượt băng
 * thông là bảng giám thị trống mà không báo lỗi (thầy báo 14/12/2026:
 * HS đang thi mà admin không thấy em nào). Nay nhịp tim HS ghi đồng thời:
 *  1. Bộ nhớ máy chủ (Map toàn cục, ấm theo instance Vercel) — tức thì.
 *  2. Redis nếu còn sống — chia sẻ giữa các instance.
 *  3. Ảnh chụp Drive `ontn_exam_live.json` ghi thưa (storageAdapter lo,
 *     tối đa 1 lần/20s/instance, đọc-gộp trước khi ghi) — bền và chia sẻ
 *     giữa các instance khi Redis chết.
 * Đọc gộp cả 3 nguồn, bản mới nhất theo userId thắng. GIỚI HẠN thật:
 * nhịp từ instance khác có thể trễ tới ~20–30s qua ảnh chụp Drive; cùng
 * instance thì thấy ngay nhịp 12s của HS. File Drive phải được tạo sẵn
 * bằng tài khoản thầy (Service Account không tạo được file mới) — chưa
 * có file thì hệ thống chạy bộ nhớ + Redis và báo rõ trong sức khỏe.
 */

export interface ExamLiveSession {
  userId: string;
  paperId: string;
  examId: string;
  startedAt: number;
  /** Mốc hết giờ (ms) — bảng giám thị hiện "còn X phút". */
  deadline?: number;
  tabSwitchCount: number;
  /** Số câu đã trả lời / tổng số câu của đề (28 với Tuần 24–25). */
  answeredCount?: number;
  totalQuestions?: number;
  fullName: string;
  className: string;
  school?: string;
  /** Tab HS đang hiển thị hay đang ẩn (rời màn hình) ở nhịp gần nhất. */
  visible?: boolean;
  updatedAt: number;
}

export type ExamLiveStatus = "dang-thi" | "mat-ket-noi";

/** Mất nhịp quá 30s coi như mất kết nối (nhịp chuẩn 12s). */
export const EXAM_LIVE_LOST_MS = 30_000;
/** Giữ phiên tối đa 10 phút sau nhịp cuối để thầy còn thấy HS mất kết nối. */
export const EXAM_LIVE_KEEP_MS = 10 * 60_000;

export function examLiveStatus(s: ExamLiveSession, now: number): ExamLiveStatus {
  return now - s.updatedAt > EXAM_LIVE_LOST_MS ? "mat-ket-noi" : "dang-thi";
}

/** Gộp nhiều nguồn, mỗi userId giữ bản updatedAt mới nhất, bỏ phiên quá cũ. */
export function mergeExamLiveSessions(
  sources: ExamLiveSession[][],
  now: number
): ExamLiveSession[] {
  const byUser = new Map<string, ExamLiveSession>();
  for (const list of sources) {
    for (const s of list || []) {
      if (!s || !s.userId || !s.paperId || typeof s.updatedAt !== "number") continue;
      if (now - s.updatedAt > EXAM_LIVE_KEEP_MS) continue;
      const prev = byUser.get(s.userId);
      if (!prev || s.updatedAt >= prev.updatedAt) byUser.set(s.userId, s);
    }
  }
  return [...byUser.values()].sort((a, b) => a.fullName.localeCompare(b.fullName, "vi"));
}

// --- Bộ nhớ máy chủ (theo instance, giữ qua các request ấm) ---
const globalForLive = globalThis as unknown as {
  ontnExamLiveMemory?: Map<string, ExamLiveSession>;
};

export function recordExamLiveMemory(session: ExamLiveSession): void {
  if (!globalForLive.ontnExamLiveMemory) globalForLive.ontnExamLiveMemory = new Map();
  globalForLive.ontnExamLiveMemory.set(session.userId, session);
}

export function listExamLiveMemory(now: number): ExamLiveSession[] {
  const map = globalForLive.ontnExamLiveMemory;
  if (!map) return [];
  const out: ExamLiveSession[] = [];
  for (const [userId, s] of map) {
    if (now - s.updatedAt > EXAM_LIVE_KEEP_MS) map.delete(userId);
    else out.push(s);
  }
  return out;
}

export interface ExamLiveHealth {
  /** Giám sát có đang nhận được dữ liệu không (ít nhất 1 nguồn sống). */
  ok: boolean;
  memory: boolean;
  redis: "song" | "loi" | "chua-cau-hinh";
  driveSnapshot: "song" | "chua-co-file" | "loi" | "chua-cau-hinh";
  /** Mốc ảnh chụp Drive gần nhất đọc/ghi được (ms), 0 nếu chưa có. */
  driveSnapshotAt: number;
  note: string;
}
