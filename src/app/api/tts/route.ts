import { NextRequest, NextResponse } from "next/server";
import { synthesizeEdgeTTS } from "@/lib/edgeTts";
import { checkTtsRateLimit } from "@/lib/rateLimit";
import { requireAuth } from "@/lib/serverAuth";
import {
  GEMINI_VOICE_GENDERS,
  convertWavToMp3,
  isGeminiQuotaError,
  resolveGeminiKeys,
  resolveGeminiVoiceName,
  synthesizeGeminiAudio,
  tryGeminiTts,
} from "@/lib/geminiTts";
import {
  buildTtsCacheKey,
  getPersistentTtsAudio,
  getTtsStoreKey,
  recordGeminiTtsSuccess,
  setPersistentTtsAudio,
} from "@/lib/ttsAudioCache";

export const dynamic = "force-dynamic";
// Văn bản dài được chia đoạn + ghép WAV phía Gemini (tối đa 4 đoạn/request);
// cho function đủ thời gian hoàn thành trên Vercel serverless.
export const maxDuration = 60;

// (Giới hạn TTS: xem checkTtsRateLimit trong rateLimit.ts — user 30/phút
// kiểm tra trước, IP nới 120/phút.)

// Bộ đệm âm thanh RAM trên Server (lưu trữ 1000 tệp âm thanh gần nhất để phát ngay lập tức)
// Lưu ý: trên Vercel serverless mỗi instance có cache riêng nên cache này chỉ là
// tối ưu tạm thời, không được dựa vào để lưu trạng thái.
const serverAudioCache = new Map<
  string,
  { buffer: Buffer; mimeType: string; jsonUrl?: string; quotaFallback?: boolean }
>();

// Thông báo nhẹ khi key hết lượt miễn phí (429): app tự chuyển giọng mặc định,
// học sinh vẫn nghe được đề — không chặn màn hình, không bắt nạp key lại.
// Thông báo hết lượt (429): đúng câu chữ thầy dặn cho HS lớp 12 — không hiện
// mã lỗi kỹ thuật (429/quota). Bảng nhắc chi tiết (link + ô dán key + Lưu) nằm
// ở banner trong VoiceToggleSwitch.
const QUOTA_FALLBACK_NOTICE =
  "Giọng đọc chung đã hết lượt miễn phí hôm nay. Em bấm vào đây để lấy key miễn phí của riêng em (mất khoảng 2 phút), rồi dán vào ô dưới là nghe tiếp được.";
// Header HTTP chỉ chứa ký tự Latin-1 nên thông báo tiếng Việt phải mã hóa
// percent-encoding khi gửi (client giải mã lại) — nếu không NextResponse sẽ
// ném lỗi ByteString và cả chuỗi fallback coi như thất bại (kiểm chứng live
// 04/12/2026: lỗi "character at index 2 has a value of 7885" chính là chữ "ọ"
// trong "Giọng...").

// Hàm chia đoạn văn bản thông minh và tải âm thanh từ Google Audio Stream.
// lang: ngôn ngữ của câu ("vi" mặc định, "en" cho môn Tiếng Anh) — giọng
// đọc Google Stream phải đúng ngôn ngữ, không phải lúc nào cũng tl=vi.
async function fetchGoogleTranslateAudio(text: string, lang: "vi" | "en" = "vi"): Promise<Buffer> {
  const clean = text.replace(/[\r\n\t]+/g, " ").trim();
  const sentences = clean.split(/(?<=[.?!;,:])\s+/);
  const chunks: string[] = [];
  let currentChunk = "";

  for (const s of sentences) {
    if ((currentChunk + " " + s).trim().length <= 170) {
      currentChunk = (currentChunk + " " + s).trim();
    } else {
      if (currentChunk) chunks.push(currentChunk);
      if (s.length <= 170) {
        currentChunk = s;
      } else {
        const words = s.split(" ");
        let sub = "";
        for (const w of words) {
          if ((sub + " " + w).trim().length <= 170) {
            sub = (sub + " " + w).trim();
          } else {
            if (sub) chunks.push(sub);
            sub = w;
          }
        }
        currentChunk = sub;
      }
    }
  }
  if (currentChunk) chunks.push(currentChunk);
  if (chunks.length === 0) chunks.push(clean.slice(0, 170));

  const audioBuffers: Buffer[] = [];
  for (const chunk of chunks) {
    if (!chunk.trim()) continue;
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(chunk.trim())}&tl=${lang}&client=tw-ob`;
    const res = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36",
        Referer: "https://translate.google.com/",
      },
    });
    if (res.ok) {
      const buf = await res.arrayBuffer();
      audioBuffers.push(Buffer.from(buf));
    }
  }

  if (audioBuffers.length === 0) {
    throw new Error("Không thể tải âm thanh từ Google Audio Stream");
  }

  return Buffer.concat(audioBuffers);
}

// Chuẩn hóa lỗi cuối chuỗi fallback: client tự đọc bằng speechSynthesis của trình duyệt.
function browserFallbackResponse(message: string) {
  return NextResponse.json(
    { success: false, message, fallback: "browser" },
    { status: 503 }
  );
}

// Chuỗi dự phòng khi Gemini lỗi (07/12/2026 — Sửa giọng đọc): Edge Neural
// (thử lại 1 lần vì IP máy chủ dùng chung thỉnh thoảng bị Microsoft chặn
// 403) -> Google Translate Stream. Trả null khi mọi fallback máy chủ đều
// lỗi — khi đó route mới trả 400 để client đọc giọng trình duyệt + hiện rõ
// lý do. Dùng CHUNG cho cả lỗi hết lượt (429/quota) lẫn lỗi Gemini khác
// (400/model lỗi/mạng...): trước đây lỗi không-phải-quota trả 400 ngay nên
// học sinh mất luôn giọng máy chủ dù Edge vẫn chạy được.
// KHÔNG lưu giọng dự phòng vào cache (như nhánh quota cũ): giọng dự phòng
// (miễn phí, tạo nhanh) cứ tạo mới mỗi lần, kẻo lần sau trả nhầm giọng máy
// dù key đã có lượt lại.
async function geminiServerFallback(
  text: string,
  geminiVoiceName: string,
  ttsLang: "vi" | "en",
  speed: number
): Promise<NextResponse | null> {
  const gender = GEMINI_VOICE_GENDERS[geminiVoiceName] || "female";
  // Giọng Edge dự phòng theo ngôn ngữ của câu: câu tiếng Anh dùng Guy/Aria
  // thay vì Nam Minh/Hoài My.
  const edgeVoice =
    gender === "male"
      ? ttsLang === "en"
        ? "en-US-GuyNeural"
        : "vi-VN-NamMinhNeural"
      : ttsLang === "en"
        ? "en-US-AriaNeural"
        : "vi-VN-HoaiMyNeural";
  let edgeBuffer: Buffer | null = null;
  for (let attempt = 0; attempt < 2 && !edgeBuffer; attempt++) {
    try {
      edgeBuffer = await synthesizeEdgeTTS(text, {
        voice: edgeVoice,
        rate: typeof speed === "number" ? speed : 1.0,
      });
    } catch (edgeErr: any) {
      console.warn(
        `[TTS] Fallback Edge sau lỗi Gemini (lần ${attempt + 1}):`,
        edgeErr?.message
      );
    }
  }
  if (edgeBuffer) {
    return new NextResponse(new Uint8Array(edgeBuffer), {
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "public, max-age=86400",
        "X-TTS-Engine": "edge-quota-fallback",
        "X-TTS-Voice": edgeVoice,
        "X-TTS-Fallback": "edge-quota",
        "X-TTS-Notice": encodeURIComponent(QUOTA_FALLBACK_NOTICE),
      },
    });
  }
  try {
    const gtBuffer = await fetchGoogleTranslateAudio(text, ttsLang);
    return new NextResponse(new Uint8Array(gtBuffer), {
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "public, max-age=86400",
        "X-TTS-Engine": "google-stream-quota-fallback",
        "X-TTS-Voice": edgeVoice,
        "X-TTS-Fallback": "edge-quota",
        "X-TTS-Notice": encodeURIComponent(QUOTA_FALLBACK_NOTICE),
      },
    });
  } catch (gtErr: any) {
    console.warn("[TTS] Fallback Google Translate sau lỗi Gemini cũng lỗi:", gtErr?.message);
    return null;
  }
}

export async function POST(req: NextRequest) {
  // M18: yêu cầu đăng nhập — người lạ không dùng được quota/key của thầy
  // (trước đây mở hoàn toàn, key máy chủ đứng đầu danh sách thử).
  const auth = await requireAuth(req);
  if (!auth.ok) {
    return NextResponse.json(
      { success: false, message: auth.message },
      { status: auth.status }
    );
  }

  // 07/12/2026 — Sửa giọng đọc: giới hạn USER (30/phút) kiểm tra TRƯỚC,
  // giới hạn IP nới 120/phút (xem checkTtsRateLimit). Cả trường dùng chung
  // một IP NAT: kiểm tra IP 30/phút trước như cũ thì giờ cao điểm cả trường
  // cùng 429 dù mỗi em chỉ đọc vài câu.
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
      provider = "edge",
      voice = "vi-VN-HoaiMyNeural",
      speed = 1.0,
      apiKey = "",
      // Ngôn ngữ của câu hỏi ("vi" mặc định, "en" cho môn Tiếng Anh): máy chủ
      // dùng để chọn giọng Edge/Google Stream đúng ngôn ngữ khi phải dự phòng.
      lang = "vi",
      // Chỉ thị phong cách giọng đọc cho Gemini 3.8 TTS (speechMetadata.style),
      // vd "Speak with a Northern Vietnamese accent, newsreader tone, moderate pace".
      style = "",
    } = body;
    const ttsLang: "vi" | "en" = lang === "en" ? "en" : "vi";

    if (!text || typeof text !== "string") {
      return NextResponse.json(
        { success: false, message: "Thiếu nội dung văn bản cần chuyển thành giọng nói." },
        { status: 400 }
      );
    }

    // 0. Kiểm tra Server-side Memory Cache để trả kết quả ngay tức thì (< 5ms)
    // Cache theo cả ngôn ngữ: cùng 1 câu mà tiếng Anh với tiếng Việt là 2
    // file âm thanh khác nhau (style Gemini khác, giọng Edge khác).
    // Khóa gồm cả `style` (vùng miền/nhịp độ của Gemini): 2 học sinh khác
    // vùng miền không được nhận nhầm giọng của nhau (khóa cũ thiếu style).
    const cacheKey = buildTtsCacheKey({
      provider,
      voice,
      speed,
      lang: ttsLang,
      text,
      style: typeof style === "string" ? style : "",
    });
    // Khóa kho bền vững (Redis): SHA-256 của khóa trên — an toàn làm key.
    const storeKey = getTtsStoreKey(cacheKey);
    if (serverAudioCache.has(cacheKey)) {
      const cached = serverAudioCache.get(cacheKey)!;
      if (cached.jsonUrl) {
        return NextResponse.json({
          success: true,
          provider,
          voice,
          audioUrl: cached.jsonUrl,
          cached: true,
        });
      }
      return new NextResponse(new Uint8Array(cached.buffer), {
        headers: {
          "Content-Type": cached.mimeType,
          "Cache-Control": "public, max-age=86400",
          "X-Cache": "HIT",
          ...(cached.quotaFallback
            ? { "X-TTS-Fallback": "edge-quota", "X-TTS-Notice": encodeURIComponent(QUOTA_FALLBACK_NOTICE) }
            : {}),
        },
      });
    }

    // 0b. Cache BỀN VỮNG (Redis): cùng câu + cùng giọng Gemini đã tạo rồi
    // thì trả ngay, 0 lượt Gemini — kể cả sau cold start / deploy mới
    // (Map RAM ở trên mất khi instance bị thu hồi). Chỉ áp dụng cho
    // provider gemini (giọng đắt lượt); Edge/Google Stream/FPT/OpenAI
    // không lưu bền. Mục hỏng được bỏ qua trong getPersistentTtsAudio.
    // Tính sẵn tên giọng Gemini để trả đúng header khi trúng cache.
    const geminiVoiceName =
      provider === "gemini" || provider === "google"
        ? resolveGeminiVoiceName(voice)
        : "";
    if (geminiVoiceName) {
      const persisted = await getPersistentTtsAudio(storeKey);
      if (persisted) {
        if (serverAudioCache.size > 1000) {
          const firstKey = serverAudioCache.keys().next().value;
          if (firstKey) serverAudioCache.delete(firstKey);
        }
        serverAudioCache.set(cacheKey, {
          buffer: persisted.buffer,
          mimeType: persisted.mimeType,
        });
        return new NextResponse(new Uint8Array(persisted.buffer), {
          headers: {
            "Content-Type": persisted.mimeType,
            "Cache-Control": "public, max-age=86400",
            "X-Cache": "HIT",
            "X-TTS-Cache": "persistent",
            "X-TTS-Engine": "gemini-audio",
            "X-TTS-Voice": geminiVoiceName,
          },
        });
      }
    }

    // 1. NHÀ CUNG CẤP: MICROSOFT EDGE NEURAL TTS (100% Miễn phí, chất lượng phòng thu đỉnh cao)
    if (provider === "edge") {
      // Giọng Edge theo ngôn ngữ của câu: câu tiếng Anh dùng Aria (nữ) /
      // Guy (nam), câu tiếng Việt dùng Hoài My / Nam Minh. Tên giọng đầy đủ
      // đã đúng ngôn ngữ (vd "en-US-AriaNeural") thì giữ nguyên.
      const enMale = "en-US-GuyNeural";
      const enFemale = "en-US-AriaNeural";
      const viMale = "vi-VN-NamMinhNeural";
      const viFemale = "vi-VN-HoaiMyNeural";
      let edgeVoice = ttsLang === "en" ? enFemale : viFemale;
      const vLower = (voice || "").toLowerCase();
      if (voice.startsWith("en-US-")) {
        edgeVoice = voice;
      } else if (voice.startsWith("vi-VN-")) {
        edgeVoice = voice;
      } else if (vLower.includes("namminh") || vLower.includes("male") || vLower.includes("nam")) {
        edgeVoice = ttsLang === "en" ? enMale : viMale;
      } else if (vLower.includes("hoaimy") || vLower.includes("female") || vLower.includes("nu")) {
        edgeVoice = ttsLang === "en" ? enFemale : viFemale;
      }

      try {
        const audioBuffer = await synthesizeEdgeTTS(text, {
          voice: edgeVoice,
          rate: typeof speed === "number" ? speed : 1.0,
        });

        if (serverAudioCache.size > 1000) {
          const firstKey = serverAudioCache.keys().next().value;
          if (firstKey) serverAudioCache.delete(firstKey);
        }
        serverAudioCache.set(cacheKey, { buffer: audioBuffer, mimeType: "audio/mpeg" });

        return new NextResponse(new Uint8Array(audioBuffer), {
          headers: {
            "Content-Type": "audio/mpeg",
            "Cache-Control": "public, max-age=86400",
            "X-TTS-Engine": "edge-neural",
            "X-TTS-Voice": edgeVoice,
          },
        });
      } catch (err: any) {
        console.error("[Edge TTS Error]:", err);
        // Chuỗi fallback: Gemini TTS (nếu có key) -> Google Translate Stream
        // -> báo client tự đọc bằng giọng trình duyệt (fallback: "browser").
        const geminiKeys = resolveGeminiKeys(apiKey);
        if (geminiKeys.length > 0) {
          const geminiBuffer = await tryGeminiTts(
            text,
            resolveGeminiVoiceName(
              voice,
              edgeVoice.includes("NamMinh") || edgeVoice.includes("Guy") ? "male" : "female"
            ),
            geminiKeys,
            typeof style === "string" ? style : ""
          );
          if (geminiBuffer) {
            // Gemini trả WAV — nén thành MP3 như nhánh chính để tải nhanh
            // trên mạng chậm (fallback này không qua cache).
            const { buffer: mp3Buffer, mimeType } = convertWavToMp3(geminiBuffer);
            return new NextResponse(new Uint8Array(mp3Buffer), {
              headers: {
                "Content-Type": mimeType,
                "Cache-Control": "public, max-age=86400",
                "X-TTS-Engine": "gemini-fallback",
              },
            });
          }
        }
        try {
          const fallbackBuffer = await fetchGoogleTranslateAudio(text, ttsLang);
          return new NextResponse(new Uint8Array(fallbackBuffer), {
            headers: {
              "Content-Type": "audio/mpeg",
              "Cache-Control": "public, max-age=86400",
              "X-TTS-Engine": "google-stream-fallback",
            },
          });
        } catch {
          return browserFallbackResponse(
            `Giọng đọc Edge tạm thời lỗi (${err.message || "không rõ nguyên nhân"}). Đang chuyển sang giọng đọc của trình duyệt.`
          );
        }
      }
    }

    // 2. NHÀ CUNG CẤP: MIỄN PHÍ DỰ PHÒNG (Google Stream MP3 / Microsoft Edge)
    if (provider === "free") {
      const vLower = (voice || "").toLowerCase();
      const rate = typeof speed === "number" ? speed : 1.0;
      // Nếu chọn giọng Nam -> Edge Nam Minh (câu tiếng Anh: Guy); lỗi thì thử
      // Hoài My (câu tiếng Anh: Aria), rồi Google Stream, cuối cùng báo client
      // tự đọc bằng giọng trình duyệt (không trả 400 "Native Engine" nữa).
      if (vLower.includes("nam") || vLower.includes("male")) {
        const maleFirst =
          ttsLang === "en"
            ? ["en-US-GuyNeural", "en-US-AriaNeural"]
            : ["vi-VN-NamMinhNeural", "vi-VN-HoaiMyNeural"];
        for (const edgeVoice of maleFirst) {
          try {
            const audioBuffer = await synthesizeEdgeTTS(text, { voice: edgeVoice, rate });
            return new NextResponse(new Uint8Array(audioBuffer), {
              headers: {
                "Content-Type": "audio/mpeg",
                "Cache-Control": "public, max-age=86400",
                "X-TTS-Engine": edgeVoice.includes("NamMinh") ? "edge-neural-male" : "edge-neural-female",
              },
            });
          } catch {
            // thử giọng Edge còn lại
          }
        }
        try {
          const audioBuffer = await fetchGoogleTranslateAudio(text, ttsLang);
          return new NextResponse(new Uint8Array(audioBuffer), {
            headers: {
              "Content-Type": "audio/mpeg",
              "Cache-Control": "public, max-age=86400",
              "X-TTS-Engine": "google-stream",
            },
          });
        } catch {
          return browserFallbackResponse(
            "Giọng đọc miễn phí tạm thời lỗi. Đang chuyển sang giọng đọc của trình duyệt."
          );
        }
      }

      // Giọng Nữ -> Ưu tiên Hoài My Neural (câu tiếng Anh: Aria), fallback Google Stream, rồi giọng trình duyệt
      try {
        const audioBuffer = await synthesizeEdgeTTS(text, {
          voice: ttsLang === "en" ? "en-US-AriaNeural" : "vi-VN-HoaiMyNeural",
          rate: typeof speed === "number" ? speed : 1.0,
        });
        return new NextResponse(new Uint8Array(audioBuffer), {
          headers: {
            "Content-Type": "audio/mpeg",
            "Cache-Control": "public, max-age=86400",
            "X-TTS-Engine": "edge-neural-female",
          },
        });
      } catch {
        try {
          const audioBuffer = await fetchGoogleTranslateAudio(text, ttsLang);
          return new NextResponse(new Uint8Array(audioBuffer), {
            headers: {
              "Content-Type": "audio/mpeg",
              "Cache-Control": "public, max-age=86400",
              "X-TTS-Engine": "google-stream",
            },
          });
        } catch (err: any) {
          return browserFallbackResponse(
            "Giọng đọc miễn phí tạm thời lỗi" +
              (err?.message ? `: ${err.message}` : ".") +
              " Đang chuyển sang giọng đọc của trình duyệt."
          );
        }
      }
    }

    // 2. NHÀ CUNG CẤP: Google Gemini AI Audio (model -tts chuyên dụng)
    // Model: gemini-3.8-flash-lite-tts (chính) -> gemini-3.8-flash-tts (dự phòng).
    // Văn bản dài được chia đoạn (<= 600 ký tự/đoạn, tối đa 4 đoạn) rồi ghép WAV.
    // `style` (nếu có) truyền qua speechMetadata.style để điều khiển vùng miền/cảm xúc.
    if (provider === "gemini" || provider === "google") {
      const keys = resolveGeminiKeys(apiKey);

      if (keys.length === 0) {
        return NextResponse.json(
          {
            success: false,
            message:
              "Chưa có Google Gemini API Key. Vui lòng nhập API Key trong phần Cài đặt giọng đọc hoặc kích hoạt Trợ lý AI (miễn phí tại aistudio.google.com).",
          },
          { status: 400 }
        );
      }

      // (geminiVoiceName đã tính sẵn ở bước 0b để phục vụ cache bền vững.)
      try {
        const wavBuffer = await synthesizeGeminiAudio(text, geminiVoiceName, keys, {
          style: typeof style === "string" ? style : "",
        });
        // Nén WAV -> MP3 (~12 lần nhỏ hơn) TRƯỚC khi lưu cache + trả về:
        // mạng chậm (~1,5 KB/s) tải MP3 ~8KB trong ~5 giây thay vì WAV ~88KB
        // trong ~1 phút — lần đọc đầu kịp giọng Gemini thay vì rơi vào
        // cầu chì giọng trình duyệt. Cache lưu MP3 (không lưu WAV).
        const { buffer: audioBuffer, mimeType } = convertWavToMp3(wavBuffer);

        if (serverAudioCache.size > 1000) {
          const firstKey = serverAudioCache.keys().next().value;
          if (firstKey) serverAudioCache.delete(firstKey);
        }
        serverAudioCache.set(cacheKey, { buffer: audioBuffer, mimeType });
        // Lưu BỀN VỮNG (Redis): lần sau cùng câu + cùng giọng trả ngay,
        // 0 lượt Gemini. Ghi hỏng không làm hỏng response (hàm không ném lỗi).
        // KHÔNG lưu mục dự phòng khi hết lượt (nhánh quota bên dưới) — nếu
        // không sau khi có lượt lại, lần sau sẽ trả nhầm giọng Edge.
        await setPersistentTtsAudio(storeKey, audioBuffer, mimeType);
        // 07/12/2026: đếm 1 lượt Gemini dùng chung hôm nay (chỉ hiển thị
        // số lượt còn lại ở /api/tts/status; lỗi đếm thì no-op, không chặn TTS).
        void recordGeminiTtsSuccess();

        return new NextResponse(new Uint8Array(audioBuffer), {
          headers: {
            "Content-Type": mimeType,
            "Cache-Control": "public, max-age=86400",
            "X-Cache": "MISS",
            "X-TTS-Engine": "gemini-audio",
            "X-TTS-Voice": geminiVoiceName,
          },
        });
      } catch (err: any) {
        // Key hết lượt miễn phí (429) sau khi đã thử key máy chủ -> key học sinh:
        // TỰ ĐỘNG chuyển sang giọng mặc định Edge (không cần key) cho lượt đọc này
        // để học sinh vẫn nghe được đề; chỉ báo nhẹ qua header X-TTS-Fallback.
        // Nhận diện cả trường hợp mã lỗi bị mất trên đường ném lỗi (chỉ còn
        // lại thông điệp): kiểm chứng live 04/12/2026 — lỗi quota trả 400
        // thay vì fallback Edge vì isGeminiQuotaError chỉ nhìn err.code.
        const errMsg = err?.message || "";
        const looksQuota =
          isGeminiQuotaError(err) ||
          errMsg.includes("nghẽn") ||
          errMsg.includes("vượt giới hạn") ||
          errMsg.includes("RESOURCE_EXHAUSTED") ||
          errMsg.includes("429") ||
          errMsg.toLowerCase().includes("quota");
        if (looksQuota) {
          console.warn(
            "[TTS] Cả key máy chủ và key học sinh đều hết lượt miễn phí (429) — chuyển giọng mặc định Edge."
          );
        } else {
          // 07/12/2026 — Sửa giọng đọc: lỗi Gemini KHÔNG-phải-quota (model
          // lỗi, mạng, 400...) cũng thử fallback Edge/Google Stream như
          // đường quota — trước đây trả 400 ngay nên học sinh mất luôn giọng
          // máy chủ dù Edge vẫn chạy được. Chỉ trả 400 khi mọi fallback
          // máy chủ đều lỗi (khi đó client đọc giọng trình duyệt + hiện rõ lý do).
          console.warn("[TTS] Gemini lỗi không-phải-quota — thử fallback Edge/Google Stream:", errMsg);
        }
        const fallback = await geminiServerFallback(
          text,
          geminiVoiceName,
          ttsLang,
          typeof speed === "number" ? speed : 1.0
        );
        if (fallback) return fallback;
        return NextResponse.json(
          { success: false, message: err?.message || "Lỗi Google Gemini AI." },
          { status: 400 }
        );
      }
    }

    // 3. NHÀ CUNG CẤP: FPT.AI (Chuyên gia giọng Miền Tây & MC Bắc chuẩn - Yêu cầu Key)
    if (provider === "fpt") {
      const activeKey = apiKey?.trim() || process.env.FPT_AI_API_KEY || "";
      if (!activeKey) {
        return NextResponse.json(
          {
            success: false,
            message:
              "Chưa có API Key FPT.AI. Vui lòng nhập API Key cá nhân trong cài đặt giọng đọc (miễn phí 100.000 ký tự/tháng tại console.fpt.ai) hoặc chọn nhóm giọng Miễn Phí.",
          },
          { status: 400 }
        );
      }

      // Cảnh báo nếu dán nhầm key của Google hoặc OpenAI
      if (activeKey.startsWith("AQ.") || activeKey.startsWith("AIza")) {
        return NextResponse.json(
          {
            success: false,
            message:
              "Khóa bạn vừa dán là Google API Key, không phải khóa FPT.AI. Vui lòng chuyển sang tab 'Google Gemini AI' để sử dụng.",
          },
          { status: 400 }
        );
      }
      if (activeKey.startsWith("sk-")) {
        return NextResponse.json(
          {
            success: false,
            message:
              "Khóa bạn vừa dán là OpenAI API Key. Vui lòng chuyển sang tab 'OpenAI Studio' để sử dụng giọng Nova / Echo.",
          },
          { status: 400 }
        );
      }

      let fptSpeed = "";
      if (speed < 0.95) fptSpeed = "-1";
      else if (speed > 1.1) fptSpeed = "1";

      const fptRes = await fetch("https://api.fpt.ai/hmi/tts/v5", {
        method: "POST",
        headers: {
          api_key: activeKey,
          "api-key": activeKey,
          voice: voice || "thuminh",
          speed: fptSpeed,
          "Cache-Control": "no-cache",
        },
        body: text,
      });

      if (!fptRes.ok) {
        const errorText = await fptRes.text();
        let errMsg = `Lỗi kết nối FPT.AI (${fptRes.status}): Vui lòng kiểm tra lại API Key hoặc hạn mức gói cước.`;
        if (errorText.includes("Invalid authentication")) {
          errMsg = "API Key FPT.AI không hợp lệ. Vui lòng sao chép lại mã API Key tại console.fpt.ai.";
        }
        return NextResponse.json(
          {
            success: false,
            message: errMsg,
            detail: errorText,
          },
          { status: fptRes.status }
        );
      }

      const fptData = await fptRes.json();
      if (
        (fptData.error !== 0 && fptData.error !== undefined) ||
        fptData.message?.toLowerCase().includes("invalid authentication")
      ) {
        return NextResponse.json(
          {
            success: false,
            message:
              fptData.message === "Invalid authentication credentials"
                ? "API Key FPT.AI không hợp lệ. Vui lòng kiểm tra lại mã key trên trang console.fpt.ai."
                : fptData.message || "FPT.AI từ chối tạo giọng đọc. Vui lòng kiểm tra API key.",
          },
          { status: 400 }
        );
      }

      const audioUrl = fptData.async;

      // Chờ nhẹ tối đa 4 lần để CDN FPT sẵn sàng tệp mp3
      if (audioUrl) {
        for (let i = 0; i < 4; i++) {
          try {
            const headCheck = await fetch(audioUrl, { method: "HEAD" });
            if (headCheck.ok) break;
          } catch {}
          await new Promise((r) => setTimeout(r, 450));
        }
      }

      return NextResponse.json({
        success: true,
        provider: "fpt",
        voice,
        audioUrl,
      });
    }

    // 4. NHÀ CUNG CẤP: OpenAI Audio Speech API (tts-1)
    if (provider === "openai") {
      const activeKey = apiKey?.trim() || process.env.OPENAI_API_KEY || "";
      if (!activeKey) {
        return NextResponse.json(
          {
            success: false,
            message:
              "Chưa có API Key OpenAI. Vui lòng nhập API Key trong cài đặt giọng đọc hoặc chọn nhóm giọng Miễn Phí.",
          },
          { status: 400 }
        );
      }

      const openaiVoice = voice || "nova";
      const clampedSpeed = Math.max(0.7, Math.min(1.3, speed));

      const openaiRes = await fetch("https://api.openai.com/v1/audio/speech", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${activeKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "tts-1",
          input: text,
          voice: openaiVoice,
          speed: clampedSpeed,
        }),
      });

      if (!openaiRes.ok) {
        const errJson = await openaiRes.json().catch(() => ({}));
        return NextResponse.json(
          {
            success: false,
            message:
              errJson.error?.message ||
              `Lỗi OpenAI TTS (${openaiRes.status}): Vui lòng kiểm tra API Key hoặc số dư tài khoản.`,
          },
          { status: openaiRes.status }
        );
      }

      const audioBuffer = await openaiRes.arrayBuffer();
      return new NextResponse(audioBuffer, {
        headers: {
          "Content-Type": "audio/mpeg",
          "Cache-Control": "public, max-age=86400",
        },
      });
    }

    return NextResponse.json(
      {
        success: false,
        message: `Nhà cung cấp giọng đọc "${provider}" không được hỗ trợ.`,
      },
      { status: 400 }
    );
  } catch (error: any) {
    console.error("[TTS API Server Error]:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Lỗi máy chủ phát âm thanh." },
      { status: 500 }
    );
  }
}
