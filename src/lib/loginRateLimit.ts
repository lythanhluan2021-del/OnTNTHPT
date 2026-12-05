import { NextRequest } from "next/server";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

/**
 * Giới hạn số lần đăng nhập: tối đa 10 lần / 10 phút cho mỗi cặp (IP, tên đăng nhập).
 * - Có Upstash Redis: dùng @upstash/ratelimit slidingWindow(10, "10 m").
 * - Không có Redis: dùng bộ đếm trong bộ nhớ với cùng giới hạn và cùng khóa
 *   `login:<ip>:<username>` — đăng nhập không bao giờ gãy chỉ vì thiếu Redis.
 *   (Không dùng checkRateLimit trong src/lib/rateLimit.ts vì hàm đó chỉ khóa
 *   theo IP; cả trường dùng chung một IP NAT sẽ bị khóa chéo lẫn nhau.)
 * Lưu ý: trên Vercel serverless, bộ đếm bộ nhớ sống theo từng instance
 * (best-effort), đủ chặn spam cơ bản; Redis mới là giới hạn cứng toàn cục.
 */

const LOGIN_LIMIT = 10;
const LOGIN_WINDOW_MS = 10 * 60 * 1000; // 10 phút
const LOGIN_WINDOW_LABEL = "10 m";

export const LOGIN_RATE_LIMIT_MESSAGE =
  "Đăng nhập sai quá nhiều lần, vui lòng thử lại sau ít phút.";

/** Dò thông tin Redis theo cùng quy ước tiền tố như StorageAdapter (KV_ / UPSTASH_ / STORAGE_). */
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

const globalForLoginLimit = globalThis as unknown as {
  ontnLoginRatelimit?: Ratelimit | null;
};

function getUpstashLimiter(): Ratelimit | null {
  if (globalForLoginLimit.ontnLoginRatelimit !== undefined) {
    return globalForLoginLimit.ontnLoginRatelimit;
  }
  const { url, token } = getRedisCredentials();
  if (!url || !token) {
    globalForLoginLimit.ontnLoginRatelimit = null;
    return null;
  }
  globalForLoginLimit.ontnLoginRatelimit = new Ratelimit({
    redis: new Redis({ url, token }),
    limiter: Ratelimit.slidingWindow(LOGIN_LIMIT, LOGIN_WINDOW_LABEL),
    analytics: false,
    prefix: "ontn-login",
  });
  return globalForLoginLimit.ontnLoginRatelimit;
}

// --- Bộ đếm dự phòng trong bộ nhớ (khóa theo login:<ip>:<username>) ---
interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();

function checkInMemory(key: string): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  // Dọn dẹp định kỳ để Map không phình vô hạn (khi vượt 10.000 khóa)
  if (buckets.size > 10_000) {
    for (const [k, v] of buckets) {
      if (now > v.resetAt) buckets.delete(k);
    }
  }
  const entry = buckets.get(key);
  if (!entry || now > entry.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
    return { allowed: true, retryAfterSeconds: 0 };
  }
  if (entry.count >= LOGIN_LIMIT) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }
  entry.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

/** Lấy IP client theo cùng cách như src/lib/rateLimit.ts (x-forwarded-for đầu tiên). */
export function getLoginClientIp(req: NextRequest): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

/**
 * Kiểm tra giới hạn đăng nhập cho một (IP, username).
 * Trả { allowed: false, retryAfterSeconds } khi vượt 10 lần/10 phút.
 */
export async function checkLoginRateLimit(
  req: NextRequest,
  username: string
): Promise<{ allowed: boolean; retryAfterSeconds: number }> {
  const key = `login:${getLoginClientIp(req)}:${username.trim().toLowerCase()}`;
  const limiter = getUpstashLimiter();
  if (limiter) {
    try {
      const { success, reset } = await limiter.limit(key);
      if (!success) {
        return {
          allowed: false,
          retryAfterSeconds: Math.max(1, Math.ceil((reset - Date.now()) / 1000)),
        };
      }
      return { allowed: true, retryAfterSeconds: 0 };
    } catch (e) {
      // Redis lỗi giữa chừng: rớt xuống bộ đếm bộ nhớ thay vì chặn đăng nhập.
      console.warn("[loginRateLimit] Upstash lỗi, dùng giới hạn bộ nhớ:", e);
      return checkInMemory(key);
    }
  }
  return checkInMemory(key);
}
