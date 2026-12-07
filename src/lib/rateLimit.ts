import { NextRequest } from "next/server";

/**
 * Rate limit nhẹ theo IP, lưu trong bộ nhớ (in-memory).
 * Mục đích: tránh bị dùng chùa quota API miễn phí (Gemini/TTS).
 * Lưu ý: trên Vercel serverless, bộ đếm sống theo từng instance (best-effort),
 * không phải giới hạn cứng toàn cục — đủ để chặn spam cơ bản mà không cần
 * thêm hạ tầng (không đụng tới hệ thống auth đang được đánh giá riêng).
 */

interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();

function getClientIp(req: NextRequest): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

export function checkRateLimit(
  req: NextRequest,
  limit = 30,
  windowMs = 60_000,
  // Khóa phụ (vd `user:<id>`) để giới hạn theo người dùng thay vì chỉ theo
  // IP — trường dùng chung một IP NAT thì mỗi HS vẫn có hạn mức riêng.
  keySuffix?: string
): { allowed: boolean; retryAfterSeconds: number } {
  const key = keySuffix ? `${getClientIp(req)}:${keySuffix}` : getClientIp(req);
  const now = Date.now();

  // Dọn dẹp định kỳ để Map không phình vô hạn (khi vượt 10.000 IP)
  if (buckets.size > 10_000) {
    for (const [k, v] of buckets) {
      if (now > v.resetAt) buckets.delete(k);
    }
  }

  const entry = buckets.get(key);
  if (!entry || now > entry.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSeconds: 0 };
  }
  if (entry.count >= limit) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }
  entry.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}
