import { NextRequest, NextResponse } from "next/server";
import { checkTtsRateLimit } from "@/lib/rateLimit";
import { requireAuth } from "@/lib/serverAuth";
import {
  convertWavToMp3,
  resolveGeminiKeys,
  resolveGeminiVoiceName,
  synthesizeGeminiAudio,
} from "@/lib/geminiTts";
import {
  buildTtsCacheKey,
  getPersistentTtsAudio,
  getTtsStoreKey,
  recordGeminiTtsSuccess,
  setPersistentTtsAudio,
} from "@/lib/ttsAudioCache";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Nghe thử giọng mẫu trước khi chọn (kế hoạch "Thanh Âm Studio").
// (Giới hạn: xem checkTtsRateLimit trong rateLimit.ts — user 30/phút
// kiểm tra trước, IP nới 120/phút.)
// POST /api/tts/preview { voice, style?, text?, apiKey? }
// - voice: tên giọng Gemini (vd "Kore") hoặc id giọng client ("gemini_kore").
// - style: chỉ thị phong cách (speechMetadata.style), vd giọng Bắc/đọc tin tức.
// - text: câu mẫu tùy chọn (tối đa 300 ký tự); mặc định dùng câu mẫu SINO.
// Trả về file âm thanh (MP3 sau khi nén WAV, WAV gốc nếu nén lỗi).
// Key máy chủ làm chính, key học sinh làm dự phòng.
const SAMPLE_TEXT =
  "Xin chào! Đây là giọng đọc mẫu của SINO. Chúc em ôn thi thật tốt và đạt kết quả cao trong kỳ thi tốt nghiệp trung học phổ thông.";

export async function POST(req: NextRequest) {
  // M18: nghe thử cũng dùng key máy chủ nên yêu cầu đăng nhập như /api/tts
  // (trước đây mở hoàn toàn).
  const auth = await requireAuth(req);
  if (!auth.ok) {
    return NextResponse.json(
      { success: false, message: auth.message },
      { status: auth.status }
    );
  }

  // 07/12/2026 — Sửa giọng đọc: giới hạn USER (30/phút) kiểm tra TRƯỚC,
  // giới hạn IP nới 120/phút (xem checkTtsRateLimit trong rateLimit.ts).
  const rl = checkTtsRateLimit(req, auth.user.id);
  if (!rl.allowed) {
    const scopeNote =
      rl.scope === "user"
        ? "Bạn đã nghe thử quá nhiều lần."
        : "Trường đang có quá nhiều bạn cùng nghe thử một lúc.";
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
    const body = await req.json().catch(() => ({}));
    const { voice = "Aoede", style = "", text, apiKey = "" } = body;

    const keys = resolveGeminiKeys(typeof apiKey === "string" ? apiKey : "");
    if (keys.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Chưa có Google Gemini API Key. Vui lòng nhập API Key trong phần Cài đặt giọng đọc (miễn phí tại aistudio.google.com) để nghe thử giọng Gemini.",
        },
        { status: 400 }
      );
    }

    const voiceName = resolveGeminiVoiceName(typeof voice === "string" ? voice : undefined);
    const sample =
      typeof text === "string" && text.trim() ? text.trim().slice(0, 300) : SAMPLE_TEXT;

    // Cache bền vững (Redis): câu mẫu cố định nên trúng rất cao — nghe thử
    // lần sau trả ngay, 0 lượt Gemini. Khóa gồm cả style (vùng miền/nhịp độ).
    const previewCacheKey = buildTtsCacheKey({
      provider: "gemini",
      voice: voiceName,
      speed: 1,
      lang: "vi",
      text: sample,
      style: typeof style === "string" ? style : "",
    });
    const previewStoreKey = getTtsStoreKey(previewCacheKey);
    const persisted = await getPersistentTtsAudio(previewStoreKey);
    if (persisted) {
      return new NextResponse(new Uint8Array(persisted.buffer), {
        headers: {
          "Content-Type": persisted.mimeType,
          "Cache-Control": "no-store",
          "X-Cache": "HIT",
          "X-TTS-Cache": "persistent",
          "X-TTS-Engine": "gemini-preview",
          "X-TTS-Voice": voiceName,
        },
      });
    }

    const wav = await synthesizeGeminiAudio(sample, voiceName, keys, {
      style: typeof style === "string" ? style : "",
    });
    // Nén WAV -> MP3 như /api/tts chính (nhỏ hơn ~12 lần, tải nhanh trên mạng chậm).
    const { buffer: audio, mimeType } = convertWavToMp3(wav);
    // Lưu bền vững: lần nghe thử sau cùng giọng + cùng style trả ngay.
    await setPersistentTtsAudio(previewStoreKey, audio, mimeType);
    // 07/12/2026: nghe thử cũng tốn 1 lượt Gemini nên đếm vào quota chung
    // hôm nay (chỉ hiển thị; lỗi đếm thì no-op, không chặn TTS).
    void recordGeminiTtsSuccess();

    return new NextResponse(new Uint8Array(audio), {
      headers: {
        "Content-Type": mimeType,
        "Cache-Control": "no-store",
        "X-Cache": "MISS",
        "X-TTS-Engine": "gemini-preview",
        "X-TTS-Voice": voiceName,
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, message: err?.message || "Không tạo được giọng mẫu, vui lòng thử lại." },
      { status: 400 }
    );
  }
}
