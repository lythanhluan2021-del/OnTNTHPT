import { NextRequest, NextResponse } from "next/server";
import { synthesizeEdgeTTS } from "@/lib/edgeTts";
import { checkTtsRateLimit } from "@/lib/rateLimit";
import { requireAuth } from "@/lib/serverAuth";

export const dynamic = "force-dynamic";
// Giọng Microsoft tạo trong ~1-2 giây; cho function đủ thời gian hoàn thành
// kể cả khi phải thử lại 1 lần.
export const maxDuration = 30;

/**
 * Đọc đề bài bằng giọng Microsoft Edge Neural — giọng duy nhất của hệ thống
 * (thầy chốt 11/12/2026): Hoài My (nữ) / Nam Minh (nam) cho câu tiếng Việt,
 * Aria / Guy cho câu tiếng Anh. Miễn phí, không giới hạn lượt, không key.
 * Mọi giọng khác (Gemini, Google Stream, FPT.AI, OpenAI) đã bị loại bỏ.
 */

// Bộ đệm âm thanh RAM trên Server (1000 tệp gần nhất để phát ngay).
// Trên Vercel serverless mỗi instance có cache riêng nên cache này chỉ là
// tối ưu tạm thời, không dựa vào để lưu trạng thái.
const serverAudioCache = new Map<string, Buffer>();

// Microsoft ngắt kết nối (WebSocket đóng 1006) khi cùng một IP máy chủ mở
// 2 kết nối tổng hợp song song — đã xảy ra 21:12 ngày 11/12/2026 khi câu
// hiện tại và câu tải trước cùng gọi một lúc, cả hai đều lỗi. Vì vậy mỗi
// instance chỉ tổng hợp MỘT câu tại một thời điểm, các yêu cầu sau xếp hàng;
// hai yêu cầu trùng nội dung dùng chung một lượt tổng hợp.
let edgeQueue: Promise<unknown> = Promise.resolve();
const inFlight = new Map<string, Promise<Buffer>>();

function synthesizeQueued(
  cacheKey: string,
  text: string,
  voice: string,
  rate: number
): Promise<Buffer> {
  const existing = inFlight.get(cacheKey);
  if (existing) return existing;

  const job = edgeQueue.then(async () => {
    const cached = serverAudioCache.get(cacheKey);
    if (cached) return cached;

    // Thử tối đa 4 lần, nghỉ giãn dần + ngẫu nhiên giữa các lần: IP máy chủ
    // dùng chung thỉnh thoảng bị Microsoft ngắt kết nối, nhất là khi nhiều
    // instance Vercel tổng hợp song song; nhịp ngẫu nhiên giúp các instance
    // không thử lại cùng một lúc rồi va nhau tiếp (banner lỗi đỏ 11/12/2026).
    let lastError: unknown = null;
    for (let attempt = 0; attempt < 4; attempt++) {
      try {
        const audioBuffer = await synthesizeEdgeTTS(text, { voice, rate });
        if (serverAudioCache.size > 1000) {
          const firstKey = serverAudioCache.keys().next().value;
          if (firstKey) serverAudioCache.delete(firstKey);
        }
        serverAudioCache.set(cacheKey, audioBuffer);
        return audioBuffer;
      } catch (err) {
        lastError = err;
        console.warn(
          `[TTS] Microsoft Edge lỗi (lần ${attempt + 1}):`,
          err instanceof Error ? err.message : err
        );
        if (attempt < 3) {
          const backoff = [500, 1200, 2500][attempt] + Math.random() * 400;
          await new Promise((r) => setTimeout(r, backoff));
        }
      }
    }
    console.error("[TTS] Microsoft Edge thất bại cả 4 lần:", lastError);
    throw lastError instanceof Error ? lastError : new Error("Edge TTS failed");
  });

  inFlight.set(cacheKey, job);
  edgeQueue = job.catch(() => undefined);
  void job
    .catch(() => undefined)
    .finally(() => {
      if (inFlight.get(cacheKey) === job) inFlight.delete(cacheKey);
    });
  return job;
}

const EDGE_VOICES = new Set([
  "vi-VN-HoaiMyNeural",
  "vi-VN-NamMinhNeural",
  "en-US-AriaNeural",
  "en-US-GuyNeural",
]);

// Chọn giọng Microsoft đúng ngôn ngữ + giới tính từ tên giọng client gửi:
// tên đầy đủ đã đúng thì giữ nguyên, còn lại suy từ gợi ý nam/nữ trong tên.
function resolveEdgeVoice(voice: string, lang: "vi" | "en"): string {
  if (EDGE_VOICES.has(voice)) {
    // Giọng đã chọn mà sai ngôn ngữ của câu (vd Hoài My cho câu tiếng Anh)
    // thì đổi sang giọng cùng giới tính, đúng ngôn ngữ.
    const isMale = voice.includes("NamMinh") || voice.includes("Guy");
    if (lang === "en") return isMale ? "en-US-GuyNeural" : "en-US-AriaNeural";
    return isMale ? "vi-VN-NamMinhNeural" : "vi-VN-HoaiMyNeural";
  }
  const vLower = (voice || "").toLowerCase();
  const isMale =
    vLower.includes("namminh") || vLower.includes("male") || vLower.includes("nam");
  if (lang === "en") return isMale ? "en-US-GuyNeural" : "en-US-AriaNeural";
  return isMale ? "vi-VN-NamMinhNeural" : "vi-VN-HoaiMyNeural";
}

export async function POST(req: NextRequest) {
  // Yêu cầu đăng nhập — người lạ không dùng được tài nguyên của trường.
  const auth = await requireAuth(req);
  if (!auth.ok) {
    return NextResponse.json(
      { success: false, message: auth.message },
      { status: auth.status }
    );
  }

  // Giới hạn USER (30/phút) kiểm tra TRƯỚC, giới hạn IP nới 120/phút (xem
  // checkTtsRateLimit): cả trường dùng chung một IP NAT nên kiểm tra IP
  // 30/phút trước thì giờ cao điểm cả trường cùng bị chặn.
  const rl = checkTtsRateLimit(req, auth.user.id);
  if (!rl.allowed) {
    const scopeNote =
      rl.scope === "user"
        ? "Bạn đã gửi quá nhiều yêu cầu đọc đề."
        : "Trường đang có quá nhiều bạn cùng đọc đề một lúc.";
    return NextResponse.json(
      {
        success: false,
        message: `${scopeNote} Vui lòng đợi ${rl.retryAfterSeconds} giây rồi thử lại.`,
        retryAfterSeconds: rl.retryAfterSeconds,
      },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSeconds) } }
    );
  }

  try {
    const body = await req.json();
    const {
      text,
      voice = "vi-VN-HoaiMyNeural",
      speed = 1.0,
      lang = "vi",
    } = body;
    const ttsLang: "vi" | "en" = lang === "en" ? "en" : "vi";

    if (!text || typeof text !== "string" || !text.trim()) {
      return NextResponse.json(
        { success: false, message: "Thiếu nội dung văn bản cần chuyển thành giọng nói." },
        { status: 400 }
      );
    }
    if (text.length > 4000) {
      return NextResponse.json(
        { success: false, message: "Nội dung câu hỏi quá dài để đọc." },
        { status: 400 }
      );
    }

    const edgeVoice = resolveEdgeVoice(
      typeof voice === "string" ? voice : "vi-VN-HoaiMyNeural",
      ttsLang
    );
    const rate =
      typeof speed === "number" && speed >= 0.5 && speed <= 2.0 ? speed : 1.0;
    const cacheKey = `${edgeVoice}|${rate}|${text}`;

    const cached = serverAudioCache.get(cacheKey);
    if (cached) {
      return new NextResponse(new Uint8Array(cached), {
        headers: {
          "Content-Type": "audio/mpeg",
          "Cache-Control": "public, max-age=86400",
          "X-Cache": "HIT",
          "X-TTS-Engine": "edge-neural",
          "X-TTS-Voice": edgeVoice,
        },
      });
    }

    let audioBuffer: Buffer;
    try {
      audioBuffer = await synthesizeQueued(cacheKey, text, edgeVoice, rate);
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Máy chủ đọc đề tạm lỗi, em bấm Đọc lại sau ít giây nhé.",
        },
        { status: 502 }
      );
    }

    return new NextResponse(new Uint8Array(audioBuffer), {
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "public, max-age=86400",
        "X-TTS-Engine": "edge-neural",
        "X-TTS-Voice": edgeVoice,
      },
    });
  } catch (err) {
    console.error("[TTS] Lỗi không mong đợi:", err);
    return NextResponse.json(
      {
        success: false,
        message: "Máy chủ đọc đề tạm lỗi, em bấm Đọc lại sau ít giây nhé.",
      },
      { status: 500 }
    );
  }
}
