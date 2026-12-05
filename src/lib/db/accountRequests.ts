import { Redis } from "@upstash/redis";
import { GoogleDriveStorage } from "./googleDriveStorage";

/**
 * Yêu cầu cấp tài khoản (học sinh gửi từ form "Nhận tài khoản mới" trên
 * trang đăng nhập, thầy duyệt trong trang Quản trị).
 *
 * Lưu trữ bền vững qua các lần khởi động lại của Vercel:
 * - Kho chính: Upstash Redis, key `ontn_account_requests` (nhận diện env
 *   theo cùng mẫu tiền tố KV_/UPSTASH_/STORAGE_ như storageAdapter).
 * - Sao lưu: file `ontn_account_requests.json` trên Google Drive
 *   (qua GoogleDriveStorage.readJsonFile/writeJsonFile) khi Drive đã
 *   cấu hình; nếu Drive chưa cấu hình thì chỉ dùng Redis.
 * - Nếu cả Redis lẫn Drive đều chưa cấu hình (môi trường dev cục bộ):
 *   dùng bộ nhớ trong tiến trình (mất khi restart) — chỉ để dev/test.
 *
 * Module được cấu trúc quanh interface AccountRequestStore để harness
 * có thể tiêm store in-memory cho test logic mà không chạm kho thật.
 */

export type AccountRequestStatus = "pending" | "approved" | "rejected";

export interface AccountRequest {
  id: string;
  fullName: string;
  className: string;
  email?: string;
  requestedAt: number;
  status: AccountRequestStatus;
}

export interface AccountRequestStore {
  load(): Promise<AccountRequest[]>;
  save(list: AccountRequest[]): Promise<void>;
}

export const ACCOUNT_REQUESTS_REDIS_KEY = "ontn_account_requests";
export const ACCOUNT_REQUESTS_DRIVE_FILE = "ontn_account_requests.json";

/** Store in-memory dùng cho test logic (harness tiêm qua constructor). */
export class MemoryAccountRequestStore implements AccountRequestStore {
  private items: AccountRequest[] = [];
  async load(): Promise<AccountRequest[]> {
    return [...this.items];
  }
  async save(list: AccountRequest[]): Promise<void> {
    this.items = [...list];
  }
}

// --- Nhận diện Redis: cùng mẫu tiền tố KV_/UPSTASH_/STORAGE_ như storageAdapter ---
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

const globalForAccountRequests = globalThis as unknown as {
  ontnAccountRequestsRedis?: Redis | null;
  ontnAccountRequestsCache?: AccountRequest[];
};

function getRedisClient(): Redis | null {
  if (globalForAccountRequests.ontnAccountRequestsRedis !== undefined) {
    return globalForAccountRequests.ontnAccountRequestsRedis;
  }
  const { url, token } = getRedisCredentials();
  if (url && token) {
    try {
      globalForAccountRequests.ontnAccountRequestsRedis = new Redis({
        url: url.trim(),
        token: token.trim(),
      });
    } catch (e) {
      console.warn("[AccountRequests] ⚠️ Khởi tạo Upstash Redis thất bại:", e);
      globalForAccountRequests.ontnAccountRequestsRedis = null;
    }
  } else {
    globalForAccountRequests.ontnAccountRequestsRedis = null;
  }
  return globalForAccountRequests.ontnAccountRequestsRedis;
}

/** Kho mặc định: Redis là chính, Drive là sao lưu, bộ nhớ tiến trình là dự phòng. */
export class DefaultAccountRequestStore implements AccountRequestStore {
  async load(): Promise<AccountRequest[]> {
    // 1. Redis (kho chính)
    const redis = getRedisClient();
    if (redis) {
      try {
        const remote = await redis.get<AccountRequest[]>(ACCOUNT_REQUESTS_REDIS_KEY);
        if (remote && Array.isArray(remote)) {
          globalForAccountRequests.ontnAccountRequestsCache = remote;
          return [...remote];
        }
      } catch (err) {
        console.warn("[AccountRequests] ⚠️ Lỗi đọc từ Upstash Redis:", err);
      }
    }

    // 2. Google Drive (sao lưu — dùng khi Redis trống/chưa có, ví dụ Redis
    //    vừa được tạo mới hoặc bị xóa key)
    if (GoogleDriveStorage.isConfigured()) {
      try {
        const token = await GoogleDriveStorage.getAccessToken();
        if (token) {
          const fromDrive = await GoogleDriveStorage.readJsonFile<AccountRequest[]>(
            token,
            ACCOUNT_REQUESTS_DRIVE_FILE
          );
          if (fromDrive && Array.isArray(fromDrive)) {
            globalForAccountRequests.ontnAccountRequestsCache = fromDrive;
            // Khôi phục lại lên Redis để lần sau đọc nhanh
            if (redis) {
              await redis.set(ACCOUNT_REQUESTS_REDIS_KEY, fromDrive).catch(() => {});
            }
            return [...fromDrive];
          }
        }
      } catch (err) {
        console.warn("[AccountRequests] ⚠️ Lỗi đọc sao lưu từ Google Drive:", err);
      }
    }

    // 3. Bộ nhớ trong tiến trình (chỉ có ý nghĩa trong cùng 1 instance)
    return [...(globalForAccountRequests.ontnAccountRequestsCache || [])];
  }

  async save(list: AccountRequest[]): Promise<void> {
    globalForAccountRequests.ontnAccountRequestsCache = [...list];

    const redis = getRedisClient();
    if (redis) {
      try {
        await redis.set(ACCOUNT_REQUESTS_REDIS_KEY, list);
      } catch (err) {
        console.warn("[AccountRequests] ⚠️ Lỗi lưu lên Upstash Redis:", err);
      }
    }

    if (GoogleDriveStorage.isConfigured()) {
      try {
        const token = await GoogleDriveStorage.getAccessToken();
        if (token) {
          await GoogleDriveStorage.writeJsonFile(token, ACCOUNT_REQUESTS_DRIVE_FILE, list);
        }
      } catch (err) {
        console.warn("[AccountRequests] ⚠️ Lỗi sao lưu lên Google Drive:", err);
      }
    }
  }
}

function isValidRequest(r: unknown): r is AccountRequest {
  if (!r || typeof r !== "object") return false;
  const x = r as Record<string, unknown>;
  return (
    typeof x.id === "string" &&
    typeof x.fullName === "string" &&
    typeof x.className === "string" &&
    typeof x.requestedAt === "number" &&
    (x.status === "pending" || x.status === "approved" || x.status === "rejected")
  );
}

/** Khóa ghi nối tiếp trong cùng 1 tiến trình (tránh 2 lần ghi song song làm mất yêu cầu). */
let writeChain: Promise<void> = Promise.resolve();
function withWriteLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = writeChain.then(fn, fn);
  writeChain = run.then(
    () => undefined,
    () => undefined
  );
  return run;
}

export class AccountRequestService {
  private store: AccountRequestStore;

  constructor(store?: AccountRequestStore) {
    this.store = store || new DefaultAccountRequestStore();
  }

  /** Cho harness/test tiêm store khác sau khi khởi tạo. */
  setStore(store: AccountRequestStore): void {
    this.store = store;
  }

  /** Danh sách mới nhất lên trước. */
  async list(): Promise<AccountRequest[]> {
    const all = (await this.store.load()).filter(isValidRequest);
    return all.sort((a, b) => b.requestedAt - a.requestedAt);
  }

  async create(input: {
    fullName: string;
    className: string;
    email?: string;
  }): Promise<AccountRequest> {
    const fullName = input.fullName.trim();
    const className = input.className.trim();
    const email = input.email?.trim() || undefined;
    if (!fullName || !className) {
      throw new Error("Thiếu họ tên hoặc lớp.");
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error("Email không hợp lệ.");
    }
    const req: AccountRequest = {
      id: `req-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
      fullName,
      className,
      email,
      requestedAt: Date.now(),
      status: "pending",
    };
    await withWriteLock(async () => {
      const all = (await this.store.load()).filter(isValidRequest);
      all.push(req);
      await this.store.save(all);
    });
    return req;
  }

  async updateStatus(id: string, status: AccountRequestStatus): Promise<AccountRequest> {
    if (status !== "approved" && status !== "rejected") {
      throw new Error("Trạng thái không hợp lệ (chỉ nhận approved/rejected).");
    }
    return withWriteLock(async () => {
      const all = (await this.store.load()).filter(isValidRequest);
      const idx = all.findIndex((r) => r.id === id);
      if (idx === -1) {
        throw new Error("Không tìm thấy yêu cầu cấp tài khoản.");
      }
      const updated: AccountRequest = { ...all[idx], status };
      all[idx] = updated;
      await this.store.save(all);
      return updated;
    });
  }
}

/** Singleton dùng bởi route /api/account-requests (kho mặc định). */
export const accountRequests = new AccountRequestService();
