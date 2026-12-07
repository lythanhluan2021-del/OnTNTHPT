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
): { allowed: boolean; retryAfterSeconds: number } {  const key = keySuffix ? `${getClientIp(req)}:${keySuffix}` : getClientIp(req);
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

// ---------------------------------------------------------------------------
// Giới hạn riêng cho /api/tts + /api/tts/preview (07/12/2026 — Sửa giọng đọc).
//
// Vấn đề: trước đây giới hạn IP 30/phút được kiểm tra TRƯỚC giới hạn user,
// mà cả trường dùng chung một IP NAT nên giờ cao điểm cả trường cùng chạm
// 429 dù mỗi em chỉ đọc vài câu. Nay /api/tts yêu cầu đăng nhập nên giới
// hạn theo user mới là giới hạn chính:
// - Kiểm tra giới hạn USER trước (30 yêu cầu/phút/user): em nào spam thì
//   chỉ em đó bị chặn, không khóa chéo cả trường.
// - Giới hạn IP nới lên 120/phút/IP (chống bot dùng chùa, vẫn đủ rộng cho
//   cả trường cùng đọc trong 1 phút).
// Trả kèm `scope` để route biết em bị chặn vì spam cá nhân hay vì IP chung.
// ---------------------------------------------------------------------------
export const TTS_USER_RATE_LIMIT = 30;
export const TTS_IP_RATE_LIMIT = 120;

export function checkTtsRateLimit(
  req: NextRequest,
  userId: string
): { allowed: boolean; retryAfterSeconds: number; scope: "user" | "ip" } {
  const userRl = checkRateLimit(req, TTS_USER_RATE_LIMIT, 60_000, `tts-user:${userId}`);
  if (!userRl.allowed) {
    return { allowed: false, retryAfterSeconds: userRl.retryAfterSeconds, scope: "user" };
  }
  const ipRl = checkRateLimit(req, TTS_IP_RATE_LIMIT, 60_000);
  if (!ipRl.allowed) {
    return { allowed: false, retryAfterSeconds: ipRl.retryAfterSeconds, scope: "ip" };
  }
  return { allowed: true, retryAfterSeconds: 0, scope: "user" };
}
