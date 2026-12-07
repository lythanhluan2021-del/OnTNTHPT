// Thư viện dùng chung cho Gemini TTS — dùng bởi /api/tts và /api/tts/preview.
// ĐÃ KIỂM CHỨNG 2026-12-03 trên trang model chính thức ai.google.dev/gemini-api/docs/models
// và tài liệu speech-generation của Google (aistudio.google.com/docs/speech-generation):
// - Model TTS hiện hành: gemini-3.8-flash-lite-tts (chính — nhanh, rẻ, trả WAV) và
//   gemini-3.8-flash-tts (dự phòng/nâng cao — voice design, multi-speaker, điều khiển
//   vùng miền/cảm xúc mạnh nhất). gemini-2.5-flash-preview-tts NGỪNG PHỤC VỤ 2026-12-18,
//   gemini-3.1-flash-tts-preview là legacy, gemini-2.0-flash-exp đã chết — KHÔNG dùng.
// - generateContent trả về 1 file WAV hoàn chỉnh (không phải PCM thô như model cũ).
// - Định hướng giọng vùng miền/cảm xúc: đặt `speechMetadata: { style }` ở MỨC PART
//   (cùng cấp với `text`), với chỉ thị tiếng Anh, vd
//   "Speak with a Northern Vietnamese accent, newsreader tone, moderate pace".
//   Payload speechConfig dạng mới: { voiceConfig: { voice: "Kore" } }
//   (KHÔNG còn prebuiltVoiceConfig.voiceName như API 2.5 cũ).
// - Key: key máy chủ (biến môi trường) làm chính, key học sinh gửi lên làm dự phòng.

// Nén WAV -> MP3: file WAV Gemini 24kHz 16-bit mono (~88KB/câu ngắn) tải
// mất ~1 phút trên mạng chậm (~1,5 KB/s) nên lần đọc đầu luôn rơi vào cầu
// chì giọng trình duyệt; MP3 32kbps chỉ ~8KB (nhỏ hơn ~12 lần, tải ~5 giây).
// Dùng bản fork @breezystack/lamejs (ESM) — gói gốc `lamejs` bị lỗi
// `MPEGMode is not defined` trên Node 24, KHÔNG dùng.
import { Mp3Encoder } from "@breezystack/lamejs";

export const GEMINI_TTS_MODELS = [
  "gemini-3.8-flash-lite-tts",
  "gemini-3.8-flash-tts",
] as const;

// 30 giọng prebuilt của Gemini TTS — ĐÃ KIỂM CHỨNG qua tài liệu Google.
// Google không gán giới tính chính thức; cột gender dưới đây theo cách dùng
// phổ biến trong cộng đồng, chỉ dùng để chọn giọng mặc định.
export const GEMINI_VOICE_GENDERS: Record<string, "female" | "male"> = {
  Aoede: "female",
  Kore: "female",
  Leda: "female",
  Zephyr: "female",
  Callirrhoe: "female",
  Autonoe: "female",
  Despina: "female",
  Erinome: "female",
  Laomedeia: "female",
  Achernar: "female",
  Umbriel: "female",
  Vindemiatrix: "female",
  Sadachbia: "female",
  Sulafat: "female",
  Pulcherrima: "female",
  Charon: "male",
  Puck: "male",
  Fenrir: "male",
  Orus: "male",
  Enceladus: "male",
  Iapetus: "male",
  Algieba: "male",
  Algenib: "male",
  Rasalgethi: "male",
  Gacrux: "male",
  Achird: "male",
  Zubenelgenubi: "male",
  Schedar: "male",
  Alnilam: "male",
  Sadaltager: "male",
};

// Ánh xạ 5 giọng phòng thu "Thanh Âm Studio" sang tên tiếng Việt
// (tên giọng Gemini đều thật, đã kiểm chứng; xem kế hoạch KE_HOACH_XAY_DUNG_GIONG_DOC.md).
export const GEMINI_VIETNAMESE_VOICES: Record<string, { name: string; desc: string }> = {
  Kore: { name: "Minh Anh", desc: "Nữ — trong trẻo, tròn vành rõ chữ" },
  Zephyr: { name: "Thảo Nguyên", desc: "Nữ — ấm áp, nhẹ nhàng, giàu cảm xúc" },
  Puck: { name: "Quốc Bảo", desc: "Nam — trẻ trung, linh hoạt" },
  Charon: { name: "Hoàng Nam", desc: "Nam — trầm ấm, điềm đạm" },
  Fenrir: { name: "Đức Minh", desc: "Nam — mạnh mẽ, dứt khoát" },
};

// Vùng miền + nhịp độ cho giọng đọc Gemini 3.8 TTS (speechMetadata.style).
// Phạm vi SINO: chỉ đọc đề thi — học sinh chọn giọng (5 tên Việt), vùng miền
// (Bắc/Trung/Nam) và nhịp độ; KHÔNG có chế độ phòng thu/hội thoại.
// Lưu ý: đây là điều khiển bằng chỉ thị cho AI — KHÔNG đảm bảo tuyệt đối như
// giọng thu sẵn; chọn "Mặc định" + "Vừa phải" thì không gửi chỉ thị style.
export type GeminiRegion = "" | "bac" | "trung" | "nam";
export type GeminiPace = "cham" | "vua" | "nhanh";

export const GEMINI_REGION_OPTIONS: { id: GeminiRegion; label: string }[] = [
  { id: "", label: "Mặc định (không chỉ thị vùng miền)" },
  { id: "bac", label: "Miền Bắc" },
  { id: "trung", label: "Miền Trung" },
  { id: "nam", label: "Miền Nam" },
];

export const GEMINI_PACE_OPTIONS: { id: GeminiPace; label: string }[] = [
  { id: "cham", label: "Chậm rãi" },
  { id: "vua", label: "Vừa phải" },
  { id: "nhanh", label: "Nhanh gọn" },
];

// Ghép chỉ thị style tiếng Anh từ vùng miền + nhịp độ đã chọn.
export function buildGeminiStyle(region: string, pace: string): string {
  const accent =
    region === "bac" ? "Northern" : region === "trung" ? "Central" : region === "nam" ? "Southern" : "";
  const paceText = pace === "cham" ? "slow pace" : pace === "nhanh" ? "fast pace" : "moderate pace";
  if (!accent && paceText === "moderate pace") return "";
  if (!accent) return `Speak with a clear and natural tone, ${paceText}`;
  return `Speak with a ${accent} Vietnamese accent, clear and natural tone, ${paceText}`;
}

// Chỉ thị style cho câu TIẾNG ANH (xem TtsLang trong ttsManager): đọc bằng
// tiếng Anh Mỹ rõ ràng, tự nhiên, đúng giới tính giọng đã chọn — KHÔNG dùng
// style vùng miền tiếng Việt (Bắc/Trung/Nam) cho câu tiếng Anh, vì Gemini sẽ
// đọc chen giọng Việt. Luôn trả chuỗi khác rỗng để client luôn gửi style
// tiếng Anh lên máy chủ (khác bản tiếng Việt: không vùng miền + nhịp vừa
// thì trả "" = không gửi style).
export function buildEnglishGeminiStyle(pace: string, gender?: string): string {
  const paceText = pace === "cham" ? "slow pace" : pace === "nhanh" ? "fast pace" : "moderate pace";
  const voice = gender === "male" ? "a warm male voice" : "a warm female voice";
  return `Speak in clear, natural American English, ${voice}, ${paceText}`;
}

// Chuẩn hóa tên giọng người dùng chọn về đúng tên giọng Gemini.
// Nhận cả tên đầy đủ ("Aoede"), id giọng của client ("gemini_aoede") và
// gợi ý theo giới tính ("female"/"nu" -> Aoede, "male"/"nam" -> Puck).
export function resolveGeminiVoiceName(voice: string | undefined, genderHint?: string): string {
  const vLower = (voice || "").toLowerCase();
  for (const name of Object.keys(GEMINI_VOICE_GENDERS)) {
    if (vLower.includes(name.toLowerCase())) return name;
  }
  if (vLower.includes("male") || vLower.includes("nam")) return "Puck";
  if (vLower.includes("female") || vLower.includes("nu")) return "Aoede";
  if (genderHint === "male") return "Puck";
  return "Aoede";
}

// Lấy Gemini API Key khả dụng: key máy chủ (biến môi trường) làm chính,
// key học sinh gửi lên làm dự phòng.
export function resolveGeminiKey(bodyKey?: string): string {
  return process.env.GEMINI_API_KEY || process.env.GOOGLE_TTS_API_KEY || bodyKey?.trim() || "";
}

// Thứ tự thử key cho mỗi yêu cầu TTS: key máy chủ -> key học sinh.
// Giới hạn miễn phí tính theo DỰ ÁN Google (TTS 3.8: 3 lượt/phút, 10 lượt/ngày
// theo số liệu đọc được từ AI Studio 10-11/2026; reset nửa đêm giờ Thái Bình
// Dương) nên 1 key chung của thầy KHÔNG đủ cho cả lớp — hết lượt thì route tự
// chuyển giọng mặc định Edge, không chặn học sinh.
// Key máy chủ vừa hết lượt (429): tạm bỏ qua trong 60 giây để các lượt đọc
// tiếp theo dùng thẳng key học sinh (nếu có) thay vì thử lại key đã hết lượt
// rồi mới chuyển — tránh mỗi lần đọc đều chậm vì backoff vô ích.
// Chỉ có tác dụng trong từng instance Vercel (best-effort).
// --- Danh sách key máy chủ (luân phiên tự động; thầy cung cấp 3–4 key khác
// project từ 04/12/2026): đọc từ GEMINI_API_KEYS (các key cách nhau bằng dấu
// phẩy) + key đơn cũ GEMINI_API_KEY / GOOGLE_TTS_API_KEY để tương thích ngược.
// Mỗi key thuộc một Google Cloud project khác nhau thì có riêng 10 lượt
// TTS/ngày — 4 key = 40 lượt/ngày. Key cùng project xài chung một pool nên
// luân phiên không thêm lượt.
// Chặn key theo từng key (Map) thay vì một mốc chung: key nào hết lượt (429)
// thì chỉ key đó bị bỏ qua 60 giây, các key khác vẫn dùng được. TTS và
// Socratic chặn riêng vì hạn mức chữ và hạn mức giọng đọc tính riêng.
// Xoay vòng điểm bắt đầu để các key được dùng đều nhau thay vì key đầu luôn
// cạn trước. Chỉ có tác dụng trong từng instance Vercel (best-effort).
export function getServerGeminiKeys(): string[] {
  const fromList = (process.env.GEMINI_API_KEYS || "")
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean);
  const legacy = [
    process.env.GEMINI_API_KEY || "",
    process.env.GOOGLE_TTS_API_KEY || "",
  ]
    .map((k) => k.trim())
    .filter(Boolean);
  return Array.from(new Set([...fromList, ...legacy]));
}

// 07/12/2026 — Sửa giọng đọc: MỌI key máy chủ có đang bị chặn 60s vì hết
// lượt (429) hay không. Chỉ đọc dữ liệu chặn key đã có trong bộ nhớ
// (ttsKeyBlockedUntil), KHÔNG đếm lượt, KHÔNG gọi Gemini. Trả false khi
// không có key máy chủ nào (đó là "chưa có key", không phải "tạm hết lượt").
// Dùng cho /api/tts/status -> client hiện rõ "đang tạm hết lượt".
export function areAllServerGeminiKeysBlocked(): boolean {
  const all = getServerGeminiKeys();
  if (all.length === 0) return false;
  const now = Date.now();
  return all.every((k) => (ttsKeyBlockedUntil.get(k) || 0) > now);
}

const ttsKeyBlockedUntil = new Map<string, number>();
const socraticKeyBlockedUntil = new Map<string, number>();
const keyRotation = { tts: 0, socratic: 0 };

function pickServerKeys(kind: "tts" | "socratic"): string[] {
  const blockedUntil = kind === "tts" ? ttsKeyBlockedUntil : socraticKeyBlockedUntil;
  const all = getServerGeminiKeys();
  if (all.length === 0) return [];
  const now = Date.now();
  const start = keyRotation[kind] % all.length;
  keyRotation[kind] += 1;
  const ordered = [...all.slice(start), ...all.slice(0, start)];
  return ordered.filter((k) => (blockedUntil.get(k) || 0) <= now);
}

// --- Thứ tự thử key cho Socratic (đặt ở đây vì file route Next.js không được
// export helper — export thêm hàm khỏi route sẽ làm tsc lỗi ở .next/types). ---
// Key máy chủ vừa hết lượt (429): tạm bỏ qua key đó trong 60 giây để các lượt
// hỏi tiếp theo dùng thẳng key khác (nếu có). Chỉ có tác dụng trong từng
// instance Vercel (best-effort).

export function resolveSocraticKeys(customApiKey?: string): string[] {
  const keys = [
    ...pickServerKeys("socratic"),
    (customApiKey || "").trim(),
  ].filter(Boolean);
  return Array.from(new Set(keys));
}

export function noteSocraticServerKeyQuotaExhausted(key?: string) {
  const target = (key || "").trim() || getServerGeminiKeys()[0] || "";
  if (target) socraticKeyBlockedUntil.set(target, Date.now() + 60_000);
}

// Phân loại lỗi Gemini cho Socratic: 429 (hết lượt) hoặc 401/403 (key lỗi) —
// dùng để quyết định thử key tiếp theo hay rơi về bộ máy ngoại tuyến.
export function isQuotaOrAuthError(err: any): boolean {
  if (!err) return false;
  if (err.code === "GEMINI_AUTH") return true;
  if (err.status === 429) return true;
  const msg = err.message || "";
  return msg.includes("RESOURCE_EXHAUSTED") || msg.includes("429");
}

export function resolveGeminiKeys(bodyKey?: string): string[] {
  const keys = [
    ...pickServerKeys("tts"),
    bodyKey?.trim() || "",
  ]
    .map((k) => k.trim())
    .filter(Boolean);
  return Array.from(new Set(keys));
}

// Mã lỗi gắn trên Error để route phân biệt hướng fallback:
// - GEMINI_QUOTA_EXHAUSTED: key hết lượt miễn phí (429/RESOURCE_EXHAUSTED)
//   -> thử key tiếp theo, hết key thì chuyển giọng mặc định Edge.
// - GEMINI_AUTH: key không hợp lệ/bị từ chối -> thử key tiếp theo.
export function isGeminiQuotaError(e: unknown): boolean {
  return (e as any)?.code === "GEMINI_QUOTA_EXHAUSTED";
}
export function isGeminiAuthError(e: unknown): boolean {
  return (e as any)?.code === "GEMINI_AUTH";
}

function quotaError(): Error & { code?: string } {
  const err = new Error(
    "Google Gemini API đang bị nghẽn (vượt giới hạn gói miễn phí). Vui lòng đợi vài giây và bấm thử lại."
  ) as Error & { code?: string };
  err.code = "GEMINI_QUOTA_EXHAUSTED";
  return err;
}

function authError(): Error & { code?: string } {
  const err = new Error(
    "Google Gemini API Key không hợp lệ. Vui lòng kiểm tra lại mã key tại aistudio.google.com."
  ) as Error & { code?: string };
  err.code = "GEMINI_AUTH";
  return err;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Gắn RIFF WAV Header cho dữ liệu thô PCM (model TTS cũ trả PCM).
// Model 3.8 trả WAV sẵn thì trả nguyên.
export function convertPcmToWav(pcmData: Buffer, sampleRate: number = 24000): Buffer {
  if (pcmData.length >= 4 && pcmData.toString("ascii", 0, 4) === "RIFF") {
    return pcmData;
  }
  const numChannels = 1;
  const bitsPerSample = 16;
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const dataSize = pcmData.length;
  const header = Buffer.alloc(44);

  header.write("RIFF", 0);
  header.writeUInt32LE(36 + dataSize, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16); // Subchunk1Size
  header.writeUInt16LE(1, 20); // AudioFormat: 1 (PCM)
  header.writeUInt16LE(numChannels, 22); // Mono
  header.writeUInt32LE(sampleRate, 24); // 24000Hz
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write("data", 36);
  header.writeUInt32LE(dataSize, 40);

  return Buffer.concat([header, pcmData]);
}

// Phân tích file WAV chuẩn RIFF -> lấy phần dữ liệu PCM thuần + thông số fmt.
// Trả null nếu buffer không phải WAV (vd PCM thô).
function parseWav(buffer: Buffer): {
  sampleRate: number;
  channels: number;
  bitsPerSample: number;
  data: Buffer;
} | null {
  if (buffer.length < 44 || buffer.toString("ascii", 0, 4) !== "RIFF") return null;
  if (buffer.toString("ascii", 8, 12) !== "WAVE") return null;
  let offset = 12;
  let sampleRate = 24000;
  let channels = 1;
  let bitsPerSample = 16;
  let data: Buffer | null = null;
  while (offset + 8 <= buffer.length) {
    const chunkId = buffer.toString("ascii", offset, offset + 4);
    const chunkSize = buffer.readUInt32LE(offset + 4);
    const chunkStart = offset + 8;
    if (chunkId === "fmt " && chunkSize >= 16) {
      channels = buffer.readUInt16LE(chunkStart + 2);
      sampleRate = buffer.readUInt32LE(chunkStart + 4);
      bitsPerSample = buffer.readUInt16LE(chunkStart + 14);
    } else if (chunkId === "data") {
      data = buffer.subarray(chunkStart, chunkStart + chunkSize);
    }
    offset = chunkStart + chunkSize + (chunkSize % 2); // chunk đệm theo word (2 byte)
  }
  if (!data) return null;
  return { sampleRate, channels, bitsPerSample, data };
}

// Nén 1 file WAV Gemini (24kHz 16-bit mono) thành MP3 32kbps để tải nhanh
// trên mạng chậm. Trả về { buffer, mimeType }: thành công thì MP3
// ("audio/mpeg"), thất bại (không phải WAV / không phải 16-bit mono / lỗi
// mã hóa) thì trả nguyên file WAV gốc để route vẫn phát được — không bao
// giờ ném lỗi ra ngoài làm hỏng lượt đọc.
export function convertWavToMp3(wavBuffer: Buffer): {
  buffer: Buffer;
  mimeType: "audio/mpeg" | "audio/wav";
} {
  try {
    const parsed = parseWav(wavBuffer);
    if (!parsed || parsed.channels !== 1 || parsed.bitsPerSample !== 16) {
      return { buffer: wavBuffer, mimeType: "audio/wav" };
    }
    // PCM 16-bit little-endian -> Int16Array (cắt phần dư nếu data lẻ byte).
    const pcm = parsed.data;
    const sampleCount = Math.floor(pcm.length / 2);
    const samples = new Int16Array(sampleCount);
    for (let i = 0; i < sampleCount; i++) {
      samples[i] = pcm.readInt16LE(i * 2);
    }
    const encoder = new Mp3Encoder(1, parsed.sampleRate, 32);
    const chunks: Buffer[] = [];
    const BLOCK = 1152; // 1 frame MP3
    for (let i = 0; i < samples.length; i += BLOCK) {
      const encoded = encoder.encodeBuffer(samples.subarray(i, i + BLOCK));
      if (encoded.length > 0) chunks.push(Buffer.from(encoded));
    }
    const tail = encoder.flush();
    if (tail.length > 0) chunks.push(Buffer.from(tail));
    const mp3 = Buffer.concat(chunks);
    // Mã hóa thất bại (vd ra 0 byte) thì giữ WAV gốc.
    if (mp3.length === 0) return { buffer: wavBuffer, mimeType: "audio/wav" };
    return { buffer: mp3, mimeType: "audio/mpeg" };
  } catch (err) {
    console.warn("[Gemini TTS] Nén WAV -> MP3 lỗi, giữ WAV gốc:", (err as Error)?.message);
    return { buffer: wavBuffer, mimeType: "audio/wav" };
  }
}

// Ghép nhiều file WAV (24kHz 16-bit mono) thành 1 file WAV duy nhất:
// trích phần PCM thuần, chèn khoảng nghỉ 220ms (PCM lặng) giữa các đoạn,
// ghi lại header RIFF/WAVE 44-byte với tổng kích thước chính xác.
// Đầu vào không phải WAV được coi là PCM thô 24kHz 16-bit mono.
export function mergeWavBuffers(buffers: Buffer[], sampleRate = 24000): Buffer {
  const silenceBytes = Math.round(sampleRate * 0.22) * 2; // 220ms * 16-bit mono
  const silence = Buffer.alloc(silenceBytes);
  const parts: Buffer[] = [];
  let totalData = 0;
  buffers.forEach((buf, i) => {
    const parsed = parseWav(buf);
    const data = parsed ? parsed.data : buf;
    if (i > 0) {
      parts.push(silence);
      totalData += silence.length;
    }
    parts.push(data);
    totalData += data.length;
  });
  const header = Buffer.alloc(44);
  const numChannels = 1;
  const bitsPerSample = 16;
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + totalData, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write("data", 36);
  header.writeUInt32LE(totalData, 40);
  return Buffer.concat([header, ...parts]);
}

// Chia văn bản tiếng Việt dài thành các đoạn <= maxChars ký tự.
// Ưu tiên tách theo câu (. ! ? …), rồi mệnh đề (, ; :), cuối cùng theo từ.
// (Kế hoạch "Thanh Âm Studio": tách đoạn -> câu -> mệnh đề -> từ.)
export function splitVietnameseText(text: string, maxChars = 600): string[] {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (!normalized) return [];
  if (normalized.length <= maxChars) return [normalized];

  const units: string[] = [];
  for (const sentence of normalized.split(/(?<=[.!?…])\s+/)) {
    if (sentence.length <= maxChars) {
      units.push(sentence);
      continue;
    }
    for (const clause of sentence.split(/(?<=[,;:])\s+/)) {
      if (clause.length <= maxChars) {
        units.push(clause);
        continue;
      }
      units.push(...clause.split(/\s+/));
    }
  }

  const chunks: string[] = [];
  let cur = "";
  for (const u of units) {
    const next = cur ? `${cur} ${u}` : u;
    if (next.length <= maxChars) {
      cur = next;
      continue;
    }
    if (cur) chunks.push(cur);
    if (u.length > maxChars) {
      // Một đơn vị đơn lẻ vẫn dài hơn ngưỡng: cắt cứng theo maxChars.
      for (let i = 0; i < u.length; i += maxChars) chunks.push(u.slice(i, i + maxChars));
      cur = "";
    } else {
      cur = u;
    }
  }
  if (cur) chunks.push(cur);
  return chunks;
}

// Chuẩn hóa audio trả về từ Gemini: WAV sẵn thì giữ nguyên,
// PCM thô thì gắn header WAV (đọc sample rate từ mimeType).
function normalizeGeminiAudio(buf: Buffer, mimeType: string): Buffer {
  if (buf.length >= 4 && buf.toString("ascii", 0, 4) === "RIFF") return buf;
  let sampleRate = 24000;
  const rateMatch = (mimeType || "").match(/rate=(\d+)/);
  if (rateMatch) sampleRate = parseInt(rateMatch[1], 10);
  return convertPcmToWav(buf, sampleRate);
}

// Tổng hợp 1 đoạn văn bản bằng Gemini TTS (model -tts chuyên dụng).
// Thử lần lượt các model trong GEMINI_TTS_MODELS; mỗi model tối đa 2 lần thử
// với exponential backoff (1s rồi 2s) khi gặp 429/5xx/timeout; mỗi lần tối đa 30 giây.
// Thứ tự key: key máy chủ -> key học sinh; key hết lượt (429) hoặc key lỗi thì
// thử key tiếp theo (có log console để thầy kiểm tra). Hết key mới ném lỗi.
// Ném Error với thông báo tiếng Việt thân thiện + mã code để route trả về cho client.
async function synthesizeGeminiChunk(
  text: string,
  voiceName: string,
  apiKeys: string | string[],
  style?: string
): Promise<Buffer> {
  // CHỈ gửi đúng nội dung câu hỏi vào phần text — KHÔNG kèm bất kỳ lời dặn nào.
  // (Lỗi cũ 22:01 ngày 03/12: promptInstruction "Bạn là một người đọc đề thi
  // tốt nghiệp THPT chuyên nghiệp..." được nhét chung vào text nên model ĐỌC TO
  // luôn cả câu dặn đó trước câu hỏi. Model TTS đọc mọi chữ trong part text;
  // chỉ thị vùng miền/nhịp độ đã có sẵn ở speechMetadata.style bên dưới.)
  const textToSpeak = text;

  const keys = (Array.isArray(apiKeys) ? apiKeys : [apiKeys])
    .map((k) => (k || "").trim())
    .filter(Boolean);
  if (keys.length === 0) throw authError();

  let lastError: (Error & { code?: string }) | null = null;

  for (let keyIdx = 0; keyIdx < keys.length; keyIdx++) {
    const apiKey = keys[keyIdx];
    const keyLabel = getServerGeminiKeys().includes(apiKey) ? "key máy chủ" : "key học sinh";
    let lastErrorText = "";
    let lastStatus = 0;

    for (const model of GEMINI_TTS_MODELS) {
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
          const part: Record<string, unknown> = { text: textToSpeak };
          if (style?.trim()) {
            // speechMetadata.style (API 3.8): chỉ thị vùng miền/cảm xúc/nhịp độ.
            part.speechMetadata = { style: style.trim() };
          }
          const res = await fetch(geminiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ role: "user", parts: [part] }],
              generationConfig: {
                responseModalities: ["AUDIO"],
                speechConfig: {
                  voiceConfig: { voice: voiceName },
                },
              },
            }),
            signal: AbortSignal.timeout(30_000),
          });

          if (!res.ok) {
            lastErrorText = await res.text().catch(() => "");
            lastStatus = res.status;
            if (res.status === 429 || res.status >= 500) {
              // Exponential backoff: 1s rồi 2s, rồi đổi model.
              await sleep(1000 * (attempt + 1));
              continue;
            }
            break; // Lỗi khác (400/404): đổi model ngay, không retry.
          }

          const geminiData = await res.json();
          const audioPart = geminiData.candidates?.[0]?.content?.parts?.find(
            (p: any) => p.inlineData && p.inlineData.data
          );
          if (!audioPart?.inlineData?.data) {
            throw new Error("Gemini không trả về dữ liệu âm thanh cho nội dung này.");
          }

          return normalizeGeminiAudio(
            Buffer.from(audioPart.inlineData.data, "base64"),
            audioPart.inlineData.mimeType || ""
          );
        } catch (e: any) {
          if (e?.message === "Gemini không trả về dữ liệu âm thanh cho nội dung này.") throw e;
          lastErrorText = e?.name === "TimeoutError" ? "Hết thời gian chờ (30 giây)" : e?.message || "";
          lastStatus = lastStatus || 0;
          // Lỗi mạng/timeout: backoff rồi thử lại 1 lần trong cùng model.
          await sleep(1000 * (attempt + 1));
        }
      }
    }

    // Hết model cho key này: phân loại lỗi để quyết định thử key tiếp theo hay dừng.
    if (
      lastErrorText.includes("RESOURCE_EXHAUSTED") ||
      lastErrorText.includes("429") ||
      lastStatus === 429
    ) {
      lastError = quotaError();
    } else if (lastErrorText.includes("API_KEY_INVALID") || lastErrorText.includes("API key not valid")) {
      lastError = authError();
    } else if (lastStatus === 404 || lastErrorText.includes("not found")) {
      lastError = new Error("Model TTS của Gemini hiện không khả dụng. Vui lòng thử lại sau hoặc chọn nhóm giọng Miễn phí.");
    } else {
      lastError = new Error(`Lỗi Google Gemini AI: ${lastErrorText || "không rõ nguyên nhân"}`);
    }

    // Hết lượt hoặc key lỗi: thử key tiếp theo (nếu còn); lỗi khác: dừng ngay.
    if (isGeminiQuotaError(lastError) || isGeminiAuthError(lastError)) {
      // Key này hết lượt: chặn riêng key đó 60 giây (các key khác trong danh
      // sách vẫn dùng được); lượt sau dùng thẳng key tiếp theo.
      if (isGeminiQuotaError(lastError) && getServerGeminiKeys().includes(apiKey)) {
        ttsKeyBlockedUntil.set(apiKey, Date.now() + 60_000);
        console.warn("[TTS] Key máy chủ hết lượt miễn phí (429) — tạm bỏ qua key này trong 60 giây.");
      }
      if (keyIdx < keys.length - 1) {
        console.warn(
          `[TTS] ${keyLabel} ${isGeminiQuotaError(lastError) ? "hết lượt miễn phí (429)" : "không hợp lệ"} — thử key tiếp theo.`
        );
        continue;
      }
    }
    throw lastError;
  }

  throw lastError || new Error("Không có API Key khả dụng.");
}

// Tổng hợp giọng đọc bằng Gemini TTS cho toàn bộ văn bản.
// Văn bản dài (> 600 ký tự) được chia đoạn rồi ghép WAV (nghỉ 220ms giữa các đoạn).
// Giới hạn tối đa 4 đoạn/request để tránh vượt giới hạn thời gian function Vercel serverless.
export async function synthesizeGeminiAudio(
  text: string,
  voiceName: string,
  apiKeys: string | string[],
  opts: { style?: string } = {}
): Promise<Buffer> {
  const chunks = splitVietnameseText(text, 600);
  if (chunks.length > 4) {
    throw new Error(
      "Nội dung cần đọc quá dài (trên 4 đoạn). Vui lòng rút ngắn nội dung rồi thử lại."
    );
  }
  const wavs: Buffer[] = [];
  for (const chunk of chunks) {
    wavs.push(await synthesizeGeminiChunk(chunk, voiceName, apiKeys, opts.style));
  }
  if (wavs.length === 1) return wavs[0];
  return mergeWavBuffers(wavs);
}

// Thử Gemini TTS nhưng không ném lỗi — dùng trong chuỗi fallback (Edge/Free lỗi).
export async function tryGeminiTts(
  text: string,
  voiceName: string,
  apiKeys: string | string[],
  style?: string
): Promise<Buffer | null> {
  try {
    return await synthesizeGeminiAudio(text, voiceName, apiKeys, { style });
  } catch (err) {
    console.warn("[Gemini TTS fallback thất bại]:", (err as Error)?.message);
    return null;
  }
}
