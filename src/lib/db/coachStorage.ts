// =================== LƯU TRỮ "HÔM NAY" (HUẤN LUYỆN VIÊN) ===================
// Cùng mẫu storageAdapter (attempts): kho chính là Upstash Redis — mỗi học
// sinh 1 key riêng `thpt:coach:<studentId>` (ghi 1 HS không đọc/ghi toàn bộ
// mảng, khác attempts); bản sao dự phòng là file ontn_coach.json trên Drive
// (đồng bộ tiết chế tối đa 1 lần/60 giây) + file cục bộ /tmp + src/data/db.
// Khóa ghi trong instance (chuỗi promise) chống 2 lần ghi song song đọc cùng
// mảng cũ rồi ghi đè mất nhau — cùng giới hạn đã ghi ở việc (20): khóa chỉ
// có tác dụng trong 1 instance; chống triệt để cần Redis List (phần B).
// Khi không có Redis/Drive: đọc/ghi file cục bộ, tính năng vẫn chạy (dữ liệu
// chỉ sống trên instance đó — ghi rõ, không thổi phồng).

import fs from "fs";
import path from "path";
import os from "os";
import { Redis } from "@upstash/redis";
import { CoachRoadmapState, CoachState, emptyCoachState, emptyRoadmapState } from "@/types/coach";
import { GoogleDriveStorage } from "./googleDriveStorage";

const COACH_KEY_PREFIX = "thpt:coach:";
const IS_SERVERLESS = Boolean(
  process.env.VERCEL ||
    process.env.AWS_LAMBDA_FUNCTION_NAME ||
    (typeof process.cwd === "function" && process.cwd().startsWith("/var/task"))
);
const TMP_DB_DIR = path.join(os.tmpdir(), "ontnthpt-db");
const LOCAL_DB_DIR = path.join(process.cwd(), "src", "data", "db");
const COACH_LOCAL_FILE = "coach.json";

const globalForCoach = globalThis as unknown as {
  ontnRedisClient?: Redis | null;
  ontnCoachCache?: Record<string, CoachState>;
};

function getRedisCredentials(): { url?: string; token?: string } {
  const url =
    process.env.KV_REST_API_URL ||
    process.env.UPSTASH_REDIS_REST_URL ||
    process.env.STORAGE_REST_API_URL ||
    process.env.STORAGE_KV_REST_API_URL ||
    process.env.STORAGE_URL;
  const token =
    process.env.KV_REST_API_TOKEN ||
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    process.env.STORAGE_REST_API_TOKEN ||
    process.env.STORAGE_KV_REST_API_TOKEN ||
    process.env.STORAGE_TOKEN;
  return { url, token };
}

// Dùng chung client Redis với StorageAdapter qua cùng key globalThis
// (ontnRedisClient) — 2 module không tạo 2 kết nối.
function getRedisClient(): Redis | null {
  if (globalForCoach.ontnRedisClient !== undefined) {
    return globalForCoach.ontnRedisClient;
  }
  const { url, token } = getRedisCredentials();
  if (url && token) {
    try {
      globalForCoach.ontnRedisClient = new Redis({
        url: url.trim(),
        token: token.trim(),
      });
    } catch (e) {
      console.warn("[CoachStorage] ⚠️ Khởi tạo Upstash Redis thất bại:", e);
      globalForCoach.ontnRedisClient = null;
    }
  } else {
    globalForCoach.ontnRedisClient = null;
  }
  return globalForCoach.ontnRedisClient;
}

let coachWriteChain: Promise<void> = Promise.resolve();
function withCoachWriteLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = coachWriteChain.then(fn, fn);
  coachWriteChain = run.then(
    () => undefined,
    () => undefined
  );
  return run;
}

function safeReadJson<T>(filePath: string): T | null {
  try {
    if (!fs.existsSync(filePath)) return null;
    return JSON.parse(fs.readFileSync(filePath, "utf-8")) as T;
  } catch {
    return null;
  }
}

function safeWriteJson(dir: string, filePath: string, data: unknown): void {
  try {
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
  } catch {
    // Bỏ qua lỗi ghi file dự phòng — Redis/Drive mới là kho chính.
  }
}

// Đồng bộ toàn bộ mảng coach states lên Drive, tiết chế 1 lần/60 giây
// (cùng mẫu syncAttemptsToDriveThrottled).
let lastDriveCoachSyncAt = 0;
const DRIVE_COACH_SYNC_MIN_INTERVAL_MS = 60_000;
async function syncCoachToDriveThrottled(
  states: CoachState[],
  force = false
): Promise<void> {
  if (!GoogleDriveStorage.isConfigured()) return;
  const now = Date.now();
  if (!force && now - lastDriveCoachSyncAt < DRIVE_COACH_SYNC_MIN_INTERVAL_MS) return;
  try {
    // Hợp nhất với bản trên Drive trước khi ghi: cache của instance này có
    // thể chỉ chứa vài HS (đọc trúng Redis từng HS), ghi thẳng toàn mảng sẽ
    // xóa bản sao coach của mọi HS còn lại. Lỗi đọc Drive -> bỏ qua lần sync
    // này, không ghi đè mù.
    const token = await GoogleDriveStorage.getAccessToken();
    if (!token) return;
    const onDrive =
      (await GoogleDriveStorage.readJsonFileStrict<CoachState[]>(
        token,
        "ontn_coach.json"
      )) || [];
    const byId = new Map<string, CoachState>();
    for (const st of onDrive) {
      if (st?.studentId) byId.set(st.studentId, sanitizeState(st, st.studentId));
    }
    for (const st of states) {
      const prev = byId.get(st.studentId);
      if (!prev || (st.updatedAt || 0) >= (prev.updatedAt || 0)) {
        byId.set(st.studentId, st);
      }
    }
    const merged = [...byId.values()];
    // Nạp ngược vào cache để file dự phòng cục bộ cũng không bị thu hẹp.
    const cache = cacheAll();
    for (const st of merged) {
      const prev = cache[st.studentId];
      if (!prev || (st.updatedAt || 0) >= (prev.updatedAt || 0)) {
        cache[st.studentId] = st;
      }
    }
    const ok = await GoogleDriveStorage.syncCoachStates(merged);
    if (ok) lastDriveCoachSyncAt = now;
  } catch (err) {
    console.warn("[CoachStorage] ⚠️ Lỗi đồng bộ coach lên Google Drive:", err);
  }
}

function cacheAll(): Record<string, CoachState> {
  if (!globalForCoach.ontnCoachCache) globalForCoach.ontnCoachCache = {};
  return globalForCoach.ontnCoachCache;
}

function sanitizeState(raw: unknown, studentId: string): CoachState {
  const base = emptyCoachState(studentId);
  if (!raw || typeof raw !== "object") return base;
  const s = raw as Partial<CoachState>;
  return {
    studentId,
    updatedAt: typeof s.updatedAt === "number" ? s.updatedAt : Date.now(),
    diagnostic: s.diagnostic && typeof s.diagnostic === "object" ? s.diagnostic : null,
    reviewQueue: Array.isArray(s.reviewQueue) ? s.reviewQueue : [],
    masteredTopicIds: Array.isArray(s.masteredTopicIds) ? s.masteredTopicIds : [],
    completedTasks: Array.isArray(s.completedTasks) ? s.completedTasks : [],
    completedTaskDate: typeof s.completedTaskDate === "string" ? s.completedTaskDate : "",
    targetLevel:
      s.targetLevel === "5-6" || s.targetLevel === "7-8" || s.targetLevel === "9-10"
        ? s.targetLevel
        : null,
    roadmap: sanitizeRoadmap(s.roadmap),
  };
}

function sanitizeRoadmap(raw: unknown): CoachRoadmapState {
  const base = emptyRoadmapState();
  if (!raw || typeof raw !== "object") return base;
  const r = raw as Partial<CoachRoadmapState>;
  const num = (v: unknown, d: number) => (typeof v === "number" && Number.isFinite(v) ? v : d);
  return {
    stageIndex: Math.max(0, Math.floor(num(r.stageIndex, 0))),
    checkpointPassStreak: Math.max(0, Math.floor(num(r.checkpointPassStreak, 0))),
    checkpointHistory: Array.isArray(r.checkpointHistory)
      ? r.checkpointHistory
          .filter((h) => h && typeof h === "object")
          .slice(-50)
          .map((h) => ({
            at: num(h.at, 0),
            stageIndex: Math.max(0, Math.floor(num(h.stageIndex, 0))),
            scorePct: Math.min(100, Math.max(0, num(h.scorePct, 0))),
            passed: h.passed === true,
          }))
      : [],
    easeUntil: num(r.easeUntil, 0),
    studyDays: Array.isArray(r.studyDays)
      ? r.studyDays.filter((d): d is string => typeof d === "string").slice(-120)
      : [],
    fixedWrongCount: Math.max(0, Math.floor(num(r.fixedWrongCount, 0))),
    bestScore:
      typeof r.bestScore === "number" && Number.isFinite(r.bestScore)
        ? Math.min(10, Math.max(0, r.bestScore))
        : null,
    lastMockAt: num(r.lastMockAt, 0),
    lastMockScore:
      typeof r.lastMockScore === "number" && Number.isFinite(r.lastMockScore)
        ? Math.min(10, Math.max(0, r.lastMockScore))
        : null,
  };
}

export class CoachStorage {
  /** Đọc trạng thái của 1 HS (trả trạng thái rỗng nếu chưa có). */
  static async getCoachState(studentId: string): Promise<CoachState> {
    const cached = cacheAll()[studentId];
    if (cached) return cached;

    // 1. Redis (kho chính, key riêng từng HS).
    const redis = getRedisClient();
    if (redis) {
      try {
        const remote = await redis.get<CoachState>(`${COACH_KEY_PREFIX}${studentId}`);
        if (remote && typeof remote === "object") {
          const state = sanitizeState(remote, studentId);
          cacheAll()[studentId] = state;
          return state;
        }
      } catch (err) {
        console.warn("[CoachStorage] ⚠️ Lỗi đọc coach từ Redis:", err);
      }
    }

    // 2. Google Drive (file ontn_coach.json — mảng toàn bộ HS).
    if (GoogleDriveStorage.isConfigured()) {
      try {
        const states = await GoogleDriveStorage.loadCoachStates();
        if (states && Array.isArray(states)) {
          states.forEach((s) => {
            if (s?.studentId) cacheAll()[s.studentId] = sanitizeState(s, s.studentId);
          });
          const found = cacheAll()[studentId];
          if (found) return found;
        }
      } catch (err) {
        console.warn("[CoachStorage] ⚠️ Lỗi đọc coach từ Google Drive:", err);
      }
    }

    // 3. File cục bộ /tmp rồi src/data/db.
    const tmp = safeReadJson<Record<string, CoachState>>(
      path.join(TMP_DB_DIR, COACH_LOCAL_FILE)
    );
    if (tmp?.[studentId]) {
      const state = sanitizeState(tmp[studentId], studentId);
      cacheAll()[studentId] = state;
      return state;
    }
    const local = safeReadJson<Record<string, CoachState>>(
      path.join(LOCAL_DB_DIR, COACH_LOCAL_FILE)
    );
    if (local?.[studentId]) {
      const state = sanitizeState(local[studentId], studentId);
      cacheAll()[studentId] = state;
      return state;
    }

    const empty = emptyCoachState(studentId);
    cacheAll()[studentId] = empty;
    return empty;
  }

  /** Ghi trạng thái của 1 HS (Redis ngay + Drive tiết chế + file dự phòng). */
  static async saveCoachState(state: CoachState): Promise<void> {
    return withCoachWriteLock(async () => {
      const clean = sanitizeState(state, state.studentId);
      clean.updatedAt = Date.now();
      const cache = cacheAll();
      cache[clean.studentId] = clean;

      const redis = getRedisClient();
      if (redis) {
        try {
          await redis.set(`${COACH_KEY_PREFIX}${clean.studentId}`, clean);
        } catch (err) {
          console.warn("[CoachStorage] ⚠️ Lỗi lưu coach lên Redis:", err);
        }
      }

      const all = Object.values(cache);
      await syncCoachToDriveThrottled(all);

      safeWriteJson(TMP_DB_DIR, path.join(TMP_DB_DIR, COACH_LOCAL_FILE), cache);
      if (!IS_SERVERLESS) {
        safeWriteJson(LOCAL_DB_DIR, path.join(LOCAL_DB_DIR, COACH_LOCAL_FILE), cache);
      }
    });
  }

  /** Đọc toàn bộ trạng thái (dùng cho trang quản trị — hiện chưa dùng ở GĐ1). */
  static async getAllCoachStates(): Promise<CoachState[]> {
    const redis = getRedisClient();
    if (redis) {
      // Không có lệnh liệt kê key theo tiền tố trên REST client dùng chung ở
      // đây — đọc từ Drive/file dự phòng (đủ cho mục đích quản trị GĐ1).
    }
    if (GoogleDriveStorage.isConfigured()) {
      try {
        const states = await GoogleDriveStorage.loadCoachStates();
        if (states && Array.isArray(states)) return states;
      } catch {
        // Rơi xuống file cục bộ.
      }
    }
    const tmp = safeReadJson<Record<string, CoachState>>(
      path.join(TMP_DB_DIR, COACH_LOCAL_FILE)
    );
    if (tmp) return Object.values(tmp);
    return Object.values(cacheAll());
  }
}
