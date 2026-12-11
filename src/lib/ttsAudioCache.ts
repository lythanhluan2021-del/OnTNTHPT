// Cache giọng đọc BỀN VỮNG trên máy chủ (Upstash Redis) — 04/12/2026.
//
// Vấn đề: cache giọng đọc trước đây chỉ là Map trong RAM của từng instance
// Vercel (src/app/api/tts/route.ts: serverAudioCache), mất khi cold start /
// deploy mới. Mỗi lần tạo giọng Gemini tốn 1 lượt miễn phí (10 lượt/ngày/
// project, 4 key máy chủ = 40 lượt/ngày) — mà app tự đọc + tải trước nên
// mỗi câu xem qua có thể tốn ~2 lượt dù học sinh chưa nghe được chữ nào.
// Giải pháp: giọng Gemini đã tạo được lưu bền vững vào Redis (kho đám mây
// chính của app — xem src/lib/db/storageAdapter.ts) theo khóa băm SHA-256
// của (provider, voice, speed, lang, text, style). Lần sau cùng 1 câu +
// cùng giọng: trả ngay từ kho, 0 lượt Gemini, kể cả sau cold start/deploy.
//
// Thiết kế:
// - L1 (RAM, có sẵn trong route) giữ nguyên, đứng trước lớp này.
// - Giá trị Redis là JSON {"m": mimeType, "b": base64} — đọc lại phải kiểm
//   tra (JSON hợp lệ, base64 giải mã được, đủ dài, đúng magic MP3/WAV);
//   mục hỏng bị bỏ qua (rơi xuống tạo mới), không bao giờ làm hỏng request.
// - Ghi cache hỏng cũng không bao giờ làm hỏng response (log + tiếp tục).
// - Giới hạn: tối đa TTS_CACHE_MAX_ENTRIES mục (chỉ mục ZSET
//   "thpt:tts:index", score = thời gian ghi); vượt thì đuổi mục cũ nhất
//   (ZPOPMIN + DEL). Ước tính: MP3 trung bình ~7–30KB -> base64 ~9–40KB,
//   5000 mục ≈ 50–200MB — dưới giới hạn kho Redis của dự án; ngân hàng
//   ~1.200 câu x vài giọng/style dùng chung vẫn nằm gọn trong giới hạn.
// - Không có Redis (chưa cấu hình) thì mọi hàm thành no-op an toàn: app
//   vẫn tạo giọng như cũ, chỉ không lưu bền vững.
// - Chỉ cache giọng Gemini (đắt lượt). Không cache giọng Edge/Google
//   Translate/FPT/OpenAI và KHÔNG cache mục dự phòng khi hết lượt
//   (quotaFallback) — nếu không sau khi hết lượt, lần sau sẽ trả nhầm
//   giọng Edge thay vì Gemini khi đã có lượt lại.

import { createHash } from "crypto";
import { Redis } from "@upstash/redis";
import { getAppsScriptTtsStore } from "./db/appsScriptBridge";

// ---------------------------------------------------------------------------
// Client Redis (lười khởi tạo, singleton theo instance) — cùng cách dò biến
// môi trường như StorageAdapter (KV_ / UPSTASH_ / STORAGE_).
// ---------------------------------------------------------------------------
const globalForTtsCache = globalThis as unknown as {
  ontnTtsCacheRedis?: Redis | null;
};

function getTtsCacheRedisCredentials(): { url?: string; token?: string } {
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

export function getTtsCacheClient(): Redis | null {
  if (globalForTtsCache.ontnTtsCacheRedis !== undefined) {
    return globalForTtsCache.ontnTtsCacheRedis;
  }
  const { url, token } = getTtsCacheRedisCredentials();
  if (url && token) {
    try {
      globalForTtsCache.ontnTtsCacheRedis = new Redis({
        url: url.trim(),
        token: token.trim(),
      });
    } catch (e) {
      console.warn("[TTS Cache] Khởi tạo Redis thất bại, bỏ qua cache bền vững:", e);
      globalForTtsCache.ontnTtsCacheRedis = null;
    }
  } else {
    globalForTtsCache.ontnTtsCacheRedis = null;
  }
  return globalForTtsCache.ontnTtsCacheRedis;
}

// ---------------------------------------------------------------------------
// Khóa cache — dùng chung cho L1 (RAM) và kho bền vững (Redis).
// LƯU Ý: khóa cũ trong route.ts chưa có `style` (giọng Gemini đổi theo vùng
// miền/nhịp độ qua style) — 2 học sinh khác vùng miền có thể nhận nhầm
// giọng của nhau. Khóa mới gồm cả style nên không còn nhầm được.
// ---------------------------------------------------------------------------
export interface TtsCacheKeyParts {
  provider: string;
  voice: string;
  speed: number | string;
  lang: "vi" | "en" | string;
  text: string;
  style?: string;
}

export function buildTtsCacheKey(parts: TtsCacheKeyParts): string {
  const style = (parts.style || "").trim();
  return `${parts.provider}_${parts.voice}_${parts.speed}_${parts.lang}_${parts.text.trim()}__style__${style}`;
}

const TTS_CACHE_KEY_PREFIX = "thpt:tts:";
const TTS_CACHE_INDEX_KEY = "thpt:tts:index";
export const TTS_CACHE_MAX_ENTRIES = 5000;
const TTS_CACHE_MAX_BYTES = 2_000_000; // không lưu clip > 2MB (clip Gemini thường 7–100KB)
const TTS_CACHE_MIN_BYTES = 128; // file âm thanh thật không thể ngắn hơn thế

export function getTtsStoreKey(cacheKey: string): string {
  return `${TTS_CACHE_KEY_PREFIX}${createHash("sha256").update(cacheKey).digest("hex")}`;
}

// ---------------------------------------------------------------------------
// Kiểu client tối thiểu để test được bằng fake (không cần Redis thật).
// ---------------------------------------------------------------------------
export interface TtsCacheStore {
  get(key: string): Promise<unknown>;
  set(key: string, value: string): Promise<unknown>;
  zadd(key: string, entry: { score: number; member: string }): Promise<unknown>;
  zcard(key: string): Promise<number>;
  zpopmin(key: string, count: number): Promise<unknown>;
  del(...keys: string[]): Promise<unknown>;
  incr(key: string): Promise<number>;
  expire(key: string, seconds: number): Promise<unknown>;
}

function resolveStore(client?: TtsCacheStore | null): TtsCacheStore | null {
  if (client !== undefined) return client;
  const redis = getTtsCacheClient();
  if (!redis) return null;
  // @upstash/redis: zadd nhận { score, member }; zpopmin trả mảng member/score.
  return redis as unknown as TtsCacheStore;
}

// ---------------------------------------------------------------------------
// Đọc: trả null khi không có / hỏng / không có Redis — KHÔNG bao giờ ném lỗi.
// ---------------------------------------------------------------------------
export async function getPersistentTtsAudio(
  storeKey: string,
  client?: TtsCacheStore | null
): Promise<{ buffer: Buffer; mimeType: string } | null> {
  const store = resolveStore(client);
  if (!store) return null;
  try {
    const raw = await store.get(storeKey);
    if (raw == null) return null;
    // @upstash/redis tự parse JSON khi đọc — nhận cả chuỗi lẫn object.
    const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (!parsed || typeof parsed !== "object") return null;
    const mimeType = (parsed as { m?: unknown }).m;
    const b64 = (parsed as { b?: unknown }).b;
    if (typeof mimeType !== "string" || typeof b64 !== "string" || b64.length === 0) {
      return null;
    }
    const buffer = Buffer.from(b64, "base64");
    if (buffer.length < TTS_CACHE_MIN_BYTES) return null;
    // Magic: MP3 (frame sync FF FB/F3/F2 hoặc tag ID3) hoặc WAV (RIFF).
    const isMp3 =
      (buffer[0] === 0xff && (buffer[1] & 0xe0) === 0xe0) ||
      buffer.toString("ascii", 0, 3) === "ID3";
    const isWav = buffer.toString("ascii", 0, 4) === "RIFF";
    if (!isMp3 && !isWav) {
      // Mục hỏng: dọn luôn để lần sau tạo mới (await để chắc chắn dọn
      // xong; lỗi dọn cũng bỏ qua). Đường này hiếm nên thêm 1 round-trip
      // cũng không ảnh hưởng.
      try {
        await store.del(storeKey);
      } catch {
        // bỏ qua
      }
      return null;
    }
    return { buffer, mimeType };
  } catch (e) {
    console.warn("[TTS Cache] Đọc cache bền vững lỗi, bỏ qua:", e);
    return null;
  }
}

// ---------------------------------------------------------------------------
// Ghi: KHÔNG bao giờ ném lỗi, KHÔNG bao giờ làm hỏng response.
// ---------------------------------------------------------------------------
export async function setPersistentTtsAudio(
  storeKey: string,
  buffer: Buffer,
  mimeType: string,
  client?: TtsCacheStore | null
): Promise<void> {
  const store = resolveStore(client);
  if (!store) return;
  try {
    if (!Buffer.isBuffer(buffer) || buffer.length < TTS_CACHE_MIN_BYTES) return;
    if (buffer.length > TTS_CACHE_MAX_BYTES) return;
    const value = JSON.stringify({ m: mimeType, b: buffer.toString("base64") });
    await store.set(storeKey, value);
    // Ghi chỉ mục để giới hạn tổng số mục: score = thời điểm ghi.
    try {
      await store.zadd(TTS_CACHE_INDEX_KEY, { score: Date.now(), member: storeKey });
      const count = await store.zcard(TTS_CACHE_INDEX_KEY);
      if (typeof count === "number" && count > TTS_CACHE_MAX_ENTRIES) {
        const excess = count - TTS_CACHE_MAX_ENTRIES;
        const evicted = await store.zpopmin(TTS_CACHE_INDEX_KEY, excess);
        const members: string[] = [];
        if (Array.isArray(evicted)) {
          for (const item of evicted) {
            if (typeof item === "string") members.push(item);
            else if (item && typeof (item as { member?: unknown }).member === "string") {
              members.push((item as { member: string }).member);
            }
          }
        }
        if (members.length > 0) {
          await store.del(...members);
        }
      }
    } catch (indexErr) {
      // Lỗi chỉ mục không ảnh hưởng âm thanh đã lưu.
      console.warn("[TTS Cache] Cập nhật chỉ mục cache lỗi (bỏ qua):", indexErr);
    }
  } catch (e) {
    console.warn("[TTS Cache] Ghi cache bền vững lỗi, bỏ qua:", e);
  }
}

// ---------------------------------------------------------------------------
// Bộ đếm lượt Gemini dùng chung theo ngày (07/12/2026 — Sửa giọng đọc).
//
// Vấn đề: quota chung 5 key ≈ 50 lượt/ngày, nhưng app không biết đã dùng
// bao nhiêu — học sinh chỉ thấy giọng máy im lặng khi hết lượt. Bộ đếm này
// cho /api/tts/status biết còn khoảng bao nhiêu lượt để client hiện rõ.
// - Khóa: thpt:tts:quota:<YYYY-MM-DD> (ngày giờ Việt Nam), INCR +1 mỗi lần
//   tạo audio Gemini THÀNH CÔNG (route /api/tts nhánh Gemini + /api/tts/preview).
// - Giới hạn = số key máy chủ × 10 lượt/ngày/key (đọc số key lúc chạy).
// - Chỉ là số liệu HIỂN THỊ (best-effort, theo instance Redis dùng chung):
//   bộ đếm lỗi / không có Redis thì no-op, TRẢ null, KHÔNG BAO GIỜ chặn TTS
//   (luôn cho tạo audio dù đếm sai). Cache trúng (0 lượt Gemini) không đếm.
// - Không có Redis (chưa cấu hình) thì mọi hàm thành no-op an toàn.
// ---------------------------------------------------------------------------
export const TTS_QUOTA_KEY_PREFIX = "thpt:tts:quota:";
export const TTS_QUOTA_PER_KEY_PER_DAY = 10;

export function getTtsQuotaDateString(now = new Date()): string {
  try {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Ho_Chi_Minh",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(now);
  } catch {
    return now.toISOString().slice(0, 10);
  }
}

export function getTtsQuotaKey(dateStr = getTtsQuotaDateString()): string {
  return `${TTS_QUOTA_KEY_PREFIX}${dateStr}`;
}

// Tăng 1 mỗi lần tạo audio Gemini thành công. Lỗi -> no-op, không ném.
// Thứ tự: Redis trước (khi sống lại); Redis lỗi/không có -> rơi xuống bộ
// đếm Apps Script (tab TTSQuota). Chỉ là số liệu HIỂN THỊ, không chặn TTS.
// Lưu ý: client Redis vẫn được tạo khi biến môi trường còn (dù DB đang bị
// tạm ngưng) nên phải thử Redis rồi bắt lỗi rơi xuống, không chỉ kiểm null.
export async function recordGeminiTtsSuccess(
  client?: TtsCacheStore | null
): Promise<void> {
  const explicitClient = client !== undefined;
  const store = resolveStore(client);
  if (store) {
    try {
      const key = getTtsQuotaKey();
      const count = await store.incr(key);
      // Lượt đầu tiên trong ngày: đặt hạn 48h để khóa cũ tự dọn (ngày mai
      // dùng khóa mới; hạn 48h thay vì 24h để không xóa nhầm khi lệch múi giờ).
      if (count === 1) {
        try {
          await store.expire(key, 48 * 3600);
        } catch {
          // bỏ qua
        }
      }
      return;
    } catch (e) {
      console.warn(
        "[TTS Quota] Tăng bộ đếm lượt Gemini trên Redis lỗi, thử Apps Script:",
        e
      );
      if (explicitClient) return;
    }
  }
  // Fallback: bộ đếm Apps Script (không có Redis hoặc Redis lỗi).
  try {
    const scriptStore = getAppsScriptTtsStore();
    if (!scriptStore) return;
    await scriptStore.incr(getTtsQuotaKey());
  } catch (e) {
    console.warn("[TTS Quota] Tăng bộ đếm lượt Gemini lỗi (bỏ qua):", e);
  }
}

// Số lượt Gemini đã dùng hôm nay, hoặc null khi không đếm được (không Redis / lỗi).
export async function readGeminiTtsDailyCount(
  client?: TtsCacheStore | null
): Promise<number | null> {
  const explicitClient = client !== undefined;
  const store = resolveStore(client);
  if (store) {
    try {
      const raw = await store.get(getTtsQuotaKey());
      if (raw == null) return 0;
      const n = typeof raw === "number" ? raw : parseInt(String(raw), 10);
      if (Number.isFinite(n) && n >= 0) return n;
      if (explicitClient) return null;
    } catch (e) {
      console.warn(
        "[TTS Quota] Đọc bộ đếm lượt Gemini trên Redis lỗi, thử Apps Script:",
        e
      );
      if (explicitClient) return null;
    }
  }
  // Fallback: bộ đếm Apps Script (tab TTSQuota).
  try {
    const scriptStore = getAppsScriptTtsStore();
    if (!scriptStore) return null;
    const raw = await scriptStore.get(getTtsQuotaKey());
    if (raw == null) return 0;
    const n = typeof raw === "number" ? raw : parseInt(String(raw), 10);
    return Number.isFinite(n) && n >= 0 ? n : null;
  } catch (e) {
    console.warn("[TTS Quota] Đọc bộ đếm lượt Gemini lỗi (bỏ qua):", e);
    return null;
  }
}
