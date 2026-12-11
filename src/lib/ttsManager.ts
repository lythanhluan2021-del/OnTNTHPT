/**
 * Hệ thống Đọc đề bài thông minh (Smart Question Audio Reader 2.0)
 * Tích hợp 4 nhóm giọng đọc chuyên nghiệp:
 * 1. MIỄN PHÍ 100% (Không cần bất kỳ Key nào):
 *    - 🌸 Mai Linh (Nữ Tự Nhiên - Google Stream MP3)
 *    - 👔 Quốc Tuấn (Nam Trầm Ấm - Native Engine)
 *    - ✨ Nam Minh / Hoài My (Microsoft Neural AI - Tự động nhận diện trên Windows/Edge)
 * 2. GOOGLE GEMINI AI AUDIO (Gemini 3.8 Flash TTS — model -tts chuyên dụng):
 *    - ✨ Aoede, Kore, Leda, Zephyr, Sulafat, Callirrhoe (Nữ AI)
 *    - ✨ Puck, Charon, Fenrir, Orus (Nam AI)
 *    Giọng AI đa dạng theo phong cách (trầm, tươi sáng, truyền cảm...).
 *    Model 3.8 điều khiển được vùng miền/nhịp độ qua chỉ thị style
 *    (Bắc/Trung/Nam + chậm/vừa/nhanh). Cần key miễn phí Google AI Studio.
 * 3. FPT.AI (Gói Miễn Phí 100.000 ký tự/tháng):
 *    - 🌾 Giọng Miền Tây (Thu Minh / Minh Quang) & 🎙️ Giọng MC Bắc (Ban Mai / Lê Minh)
 * 4. OPENAI STUDIO: ✨ Nova & Echo chuẩn phòng thu quốc tế.
 */

import { buildEnglishGeminiStyle, buildGeminiStyle } from "@/lib/geminiTts";
import {
  getAudio as getIdbAudio,
  putAudio as putIdbAudio,
} from "@/lib/ttsAudioIdb";

export type TTSProvider = "edge" | "free" | "gemini" | "fpt" | "openai" | "google" | "browser";
export type VoiceGender = "female" | "male";

// Ngôn ngữ của câu hỏi đang đọc: "vi" (mặc định) hoặc "en" (môn Tiếng Anh).
// Nguồn chân lý DUY NHẤT là subjectId/topicId của câu hỏi — không đoán ngôn
// ngữ từ nội dung câu (classifier dễ sai với câu Tin có từ tiếng Anh).
// Mọi giọng dự phòng (Gemini style, Edge, Google Stream, giọng trình duyệt)
// đều đi theo ngôn ngữ này để câu tiếng Anh không bị đọc bằng giọng Việt.
export type TtsLang = "vi" | "en";

// Kết quả 1 lần lấy âm thanh máy chủ: url phát được + blob gốc (nếu có).
// blob chỉ có khi server trả file trực tiếp (không phải JSON audioUrl);
// dùng để lưu cache bền vững IndexedDB mà không cần tải lại. Đường
// waitForInFlightAudio chỉ trả url (cache RAM không giữ blob) nên blob
// là tùy chọn — nơi nào cần blob thì kiểm tra có mới dùng.
export type ServerAudioResult = {
  url: string;
  quotaNotice: string | null;
  blob?: Blob | null;
};

export function getQuestionLanguage(subjectId?: string, topicId?: string): TtsLang {
  if (subjectId === "tieng-anh-12") return "en";
  if (topicId && topicId.startsWith("anh-")) return "en";
  return "vi";
}

// Giọng Edge dự phòng theo ngôn ngữ của câu: câu tiếng Anh dùng giọng Anh
// (Aria nữ / Guy nam), câu tiếng Việt dùng Hoài My / Nam Minh. Giọng Edge đã
// đúng ngôn ngữ thì giữ nguyên (học sinh đã chọn giọng Anh thì không đổi).
export function resolveEdgeVoice(
  voiceKey: string | undefined,
  gender: VoiceGender,
  lang: TtsLang
): string {
  const key = (voiceKey || "").toLowerCase();
  if (lang === "en") {
    if (key.startsWith("en-us-")) return voiceKey as string;
    return gender === "male" ? "en-US-GuyNeural" : "en-US-AriaNeural";
  }
  if (key.startsWith("vi-vn-")) return voiceKey as string;
  return gender === "male" ? "vi-VN-NamMinhNeural" : "vi-VN-HoaiMyNeural";
}

export interface TTSVoiceOption {
  id: string;
  name: string;
  region: "mientay" | "mienbac" | "studio" | "standard";
  gender: VoiceGender;
  category: "edge" | "free" | "gemini" | "fpt" | "openai";
  provider: TTSProvider;
  apiVoiceKey: string;
  description: string;
  badge: string;
  recommended?: boolean;
}

export const BASE_VOICE_OPTIONS: TTSVoiceOption[] = [
  // 1. MICROSOFT EDGE NEURAL AI (100% MIỄN PHÍ - CHẤT LƯỢNG CAO NHẤT - KHÔNG CẦN KEY)
  {
    id: "edge_hoaimy",
    name: "Hoài My (Nữ Microsoft Edge AI)",
    region: "studio",
    gender: "female",
    category: "edge",
    provider: "edge",
    apiVoiceKey: "vi-VN-HoaiMyNeural",
    description: "Giọng Nữ Neural Microsoft Azure cực kỳ ngọt ngào, tự nhiên, chuẩn phòng thu (100% Miễn phí không cần Key)",
    badge: "🌸 Nữ Edge Neural",
    recommended: true,
  },
  {
    id: "edge_namminh",
    name: "Nam Minh (Nam Microsoft Edge AI)",
    region: "studio",
    gender: "male",
    category: "edge",
    provider: "edge",
    apiVoiceKey: "vi-VN-NamMinhNeural",
    description: "Giọng Nam Neural Microsoft Azure trầm ấm, rành mạch, phong thái sư phạm (100% Miễn phí không cần Key)",
    badge: "👔 Nam Edge Neural",
    recommended: true,
  },

  // 2. MIỄN PHÍ DỰ PHÒNG (Google Stream MP3 & Native Device Engine)
  {
    id: "free_female",
    name: "Mai Linh (Nữ Google Stream)",
    region: "standard",
    gender: "female",
    category: "free",
    provider: "free",
    apiVoiceKey: "google_stream_female",
    description: "Giọng Nữ chuẩn tiếng Việt, phát âm tức thì qua Google Stream (100% Miễn phí)",
    badge: "🌸 Nữ Google Stream",
  },
  {
    id: "free_male",
    name: "Quốc Tuấn (Nam Native Engine)",
    region: "standard",
    gender: "male",
    category: "free",
    provider: "free",
    apiVoiceKey: "native_male",
    description: "Giọng Nam trầm ấm phát âm trực tiếp qua Native Engine thiết bị (100% Miễn phí)",
    badge: "👔 Nam Native",
  },

  // 2. GOOGLE GEMINI AI AUDIO (Gemini 2.0 Flash Multimodal)
  {
    id: "gemini_aoede",
    name: "Aoede (Nữ Gemini AI)",
    region: "studio",
    gender: "female",
    category: "gemini",
    provider: "gemini",
    apiVoiceKey: "aoede",
    description: "Giọng Nữ AI đa phương thức thế hệ mới của Google, trong trẻo, biểu cảm tự nhiên",
    badge: "✨ Nữ Gemini AI",
    recommended: true,
  },
  {
    id: "gemini_kore",
    name: "Minh Anh (Nữ, trong trẻo)",
    region: "studio",
    gender: "female",
    category: "gemini",
    provider: "gemini",
    apiVoiceKey: "kore",
    description: "Giọng Nữ AI trong trẻo, tròn vành rõ chữ — giọng nền Gemini Kore (phòng thu Thanh Âm Studio)",
    badge: "✨ Nữ Gemini AI",
  },
  {
    id: "gemini_puck",
    name: "Quốc Bảo (Nam, trẻ trung)",
    region: "studio",
    gender: "male",
    category: "gemini",
    provider: "gemini",
    apiVoiceKey: "puck",
    description: "Giọng Nam AI trẻ trung, linh hoạt, tươi sáng — giọng nền Gemini Puck",
    badge: "✨ Nam Gemini AI",
    recommended: true,
  },
  {
    id: "gemini_charon",
    name: "Hoàng Nam (Nam, trầm ấm)",
    region: "studio",
    gender: "male",
    category: "gemini",
    provider: "gemini",
    apiVoiceKey: "charon",
    description: "Giọng Nam AI trầm ấm, điềm đạm — giọng nền Gemini Charon",
    badge: "✨ Nam Gemini AI",
  },
  {
    id: "gemini_leda",
    name: "Leda (Nữ Trẻ Trung)",
    region: "studio",
    gender: "female",
    category: "gemini",
    provider: "gemini",
    apiVoiceKey: "leda",
    description: "Giọng Nữ AI trẻ trung, trong sáng, giàu năng lượng",
    badge: "✨ Nữ Gemini AI",
  },
  {
    id: "gemini_zephyr",
    name: "Thảo Nguyên (Nữ, ấm áp)",
    region: "studio",
    gender: "female",
    category: "gemini",
    provider: "gemini",
    apiVoiceKey: "zephyr",
    description: "Giọng Nữ AI ấm áp, nhẹ nhàng, giàu cảm xúc — giọng nền Gemini Zephyr",
    badge: "✨ Nữ Gemini AI",
  },
  {
    id: "gemini_fenrir",
    name: "Đức Minh (Nam, mạnh mẽ)",
    region: "studio",
    gender: "male",
    category: "gemini",
    provider: "gemini",
    apiVoiceKey: "fenrir",
    description: "Giọng Nam AI mạnh mẽ, dứt khoát, cuốn hút — giọng nền Gemini Fenrir",
    badge: "✨ Nam Gemini AI",
  },
  {
    id: "gemini_orus",
    name: "Orus (Nam Vững Vàng)",
    region: "studio",
    gender: "male",
    category: "gemini",
    provider: "gemini",
    apiVoiceKey: "orus",
    description: "Giọng Nam AI vững vàng, rõ ràng, đáng tin cậy",
    badge: "✨ Nam Gemini AI",
  },
  {
    id: "gemini_sulafat",
    name: "Sulafat (Nữ Dịu Dàng)",
    region: "studio",
    gender: "female",
    category: "gemini",
    provider: "gemini",
    apiVoiceKey: "sulafat",
    description: "Giọng Nữ AI dịu dàng, ấm áp, dễ nghe trong thời gian dài",
    badge: "✨ Nữ Gemini AI",
  },
  {
    id: "gemini_callirrhoe",
    name: "Callirrhoe (Nữ Nhẹ Nhàng)",
    region: "studio",
    gender: "female",
    category: "gemini",
    provider: "gemini",
    apiVoiceKey: "callirrhoe",
    description: "Giọng Nữ AI nhẹ nhàng, thư thái, phù hợp nghe đề dài",
    badge: "✨ Nữ Gemini AI",
  },

  // 3. FPT.AI - Chuyên gia Tiếng Việt (Miễn phí 100.000 ký tự/tháng)
  {
    id: "fpt_thuminh",
    name: "Thu Minh (Nữ Miền Tây)",
    region: "mientay",
    gender: "female",
    category: "fpt",
    provider: "fpt",
    apiVoiceKey: "thuminh",
    description: "Giọng Nữ Nam Bộ Miền Tây ngọt ngào, truyền cảm tự nhiên (Chính thức từ FPT.AI)",
    badge: "🌾 Nữ Miền Tây",
    recommended: true,
  },
  {
    id: "fpt_minhquang",
    name: "Minh Quang (Nam Miền Tây)",
    region: "mientay",
    gender: "male",
    category: "fpt",
    provider: "fpt",
    apiVoiceKey: "minhquang",
    description: "Giọng Nam Nam Bộ Miền Tây trầm ấm, gần gũi, chân phương (Chính thức từ FPT.AI)",
    badge: "🌾 Nam Miền Tây",
    recommended: true,
  },
  {
    id: "fpt_banmai",
    name: "Ban Mai (Nữ MC Bắc)",
    region: "mienbac",
    gender: "female",
    category: "fpt",
    provider: "fpt",
    apiVoiceKey: "banmai",
    description: "Giọng Nữ phát thanh viên truyền hình chuẩn sư phạm trong trẻo (Chính thức từ FPT.AI)",
    badge: "🎙️ Nữ MC Bắc",
  },
  {
    id: "fpt_leminh",
    name: "Lê Minh (Nam MC Bắc)",
    region: "mienbac",
    gender: "male",
    category: "fpt",
    provider: "fpt",
    apiVoiceKey: "leminh",
    description: "Giọng Nam MC đĩnh đạc, rành mạch, chuẩn phòng thu (Chính thức từ FPT.AI)",
    badge: "🎙️ Nam MC Bắc",
  },

  // 4. OpenAI TTS Studio - Đỉnh cao phòng thu quốc tế
  {
    id: "openai_nova",
    name: "Nova (Nữ Studio)",
    region: "studio",
    gender: "female",
    category: "openai",
    provider: "openai",
    apiVoiceKey: "nova",
    description: "Giọng Nữ MC AI thế hệ mới, cực kỳ trong trẻo, mượt mà chuẩn phòng thu quốc tế",
    badge: "✨ Nữ Studio",
  },
  {
    id: "openai_echo",
    name: "Echo (Nam Studio)",
    region: "studio",
    gender: "male",
    category: "openai",
    provider: "openai",
    apiVoiceKey: "echo",
    description: "Giọng Nam MC vang sáng, phong cách người dẫn chương trình chuyên nghiệp",
    badge: "✨ Nam Studio",
  },
];

export let VOICE_OPTIONS: TTSVoiceOption[] = [...BASE_VOICE_OPTIONS];

export interface TTSState {
  isEnabled: boolean;
  provider: TTSProvider;
  voiceId: string;
  gender: VoiceGender;
  speed: number;
  geminiRegion: string;
  geminiPace: string;
  isSpeaking: boolean;
  isPaused: boolean;
  isLoading: boolean;
  hasCustomKey: boolean;
  hasServerKey: boolean;
  hasServerGeminiKey: boolean;
  // 07/12/2026 — trạng thái hết lượt Gemini từ /api/tts/status: true khi
  // mọi key máy chủ đang bị chặn 60s; số lượt chung còn lại hôm nay (null
  // khi không đếm được — vd chưa cấu hình Redis).
  serverGeminiTemporarilyBlocked?: boolean;
  serverGeminiDailyRemaining?: number | null;
  errorMessage?: string | null;
  keyNotice?: string | null;
}

type TTSListener = (state: TTSState) => void;

/**
 * Chuẩn hoá văn bản đề bài trước khi đọc (Text Normalization)
 */
export function normalizeTextForSpeech(text: string, lang: TtsLang = "vi"): string {
  if (!text) return "";
  // Câu tiếng Anh: chuẩn hoá bằng từ tiếng Anh (vd "2^8" -> "2 to the power
  // of 8", "A." -> "Answer A:") — nếu dùng bản tiếng Việt thì giọng Anh sẽ
  // đọc chen từ tiếng Việt ("mũ", "Đáp án A:") giữa câu tiếng Anh.
  return lang === "en" ? normalizeTextForSpeechEn(text) : normalizeTextForSpeechVi(text);
}

// Bản tiếng Việt: giữ NGUYÊN từng quy tắc cũ (byte-identical — harness so
// sánh với bản trước khi sửa) — chỉ đổi tên hàm, không sửa nội dung.
function normalizeTextForSpeechVi(text: string): string {
  let cleaned = text;

  // 0. Bỏ thẻ HTML / ảnh markdown / placeholder ảnh, chuyển URL thành dạng đọc được.
  // (Chạy TRƯỚC các bước khác vì URL chứa /, :, . mà các bước sau sẽ chuyển đổi.)
  // Thẻ <sup>/<sub> chuyển thành "mũ"/chỉ số trước khi bỏ thẻ (vd R<sup>2</sup> -> R mũ 2).
  cleaned = cleaned.replace(/<sup[^>]*>(.*?)<\/sup>/gi, " mũ $1");
  cleaned = cleaned.replace(/<sub[^>]*>(.*?)<\/sub>/gi, " $1");
  cleaned = cleaned.replace(/!\[([^\]]*)\]\([^)]*\)/g, ""); // ảnh markdown ![alt](src): bỏ hẳn
  cleaned = cleaned.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1"); // liên kết [text](url) -> text
  cleaned = cleaned.replace(/<\/?(image|picture|jpg|jpeg|png)\b[^>]*>/gi, " "); // placeholder <image>/<picture>/<jpg>
  cleaned = cleaned.replace(
    /<\/?(img|div|span|p|br|strong|em|b|i|u|table|tr|td|th|sup|sub|code|pre|a|ul|ol|li|h[1-6]|section|article|figure|figcaption)\b[^>]*>/gi,
    " "
  );
  // URL: đọc từng phần để phân biệt được các đáp án là địa chỉ web (vd MC-91:
  // "http://hnue.edu.vn/index.html" -> "hờ tê tê pê hai chấm gạch chéo gạch chéo...").
  cleaned = cleaned.replace(/https?:\/\/[^\s<>"')]+/gi, (url) =>
    url
      .replace("://", " hai chấm gạch chéo gạch chéo ")
      .replace(/\./g, " chấm ")
      .replace(/\//g, " gạch chéo ")
      .replace(/-/g, " gạch ngang ")
      .replace(/_/g, " gạch dưới ")
  );

  // 1. Chuyển đổi khối mã code
  cleaned = cleaned.replace(/```[a-z]*\n([\s\S]*?)```/gi, " . Đoạn mã lập trình: $1 . ");
  cleaned = cleaned.replace(/`([^`]+)`/g, "$1");

  // 2. Chuyển đổi công thức LaTeX phổ biến
  cleaned = cleaned.replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "$1 trên $2");
  cleaned = cleaned.replace(/\\sqrt\[([^\]]+)\]\{([^}]+)\}/g, "căn bậc $1 của $2");
  cleaned = cleaned.replace(/\\sqrt\{([^}]+)\}/g, "căn bậc hai của $1");
  cleaned = cleaned.replace(/\\div\b/g, " chia ");
  cleaned = cleaned.replace(/\\cdot\b/g, " nhân ");
  cleaned = cleaned.replace(/\\sum\b/g, " tổng ");
  cleaned = cleaned.replace(/\\infty\b/g, " vô cùng ");
  cleaned = cleaned.replace(/\\rightarrow\b/g, " suy ra ");
  cleaned = cleaned.replace(/\\(?:left|right)\b/g, "");
  cleaned = cleaned.replace(/\\[()[\]]/g, " ");
  cleaned = cleaned.replace(/\\\\/g, " . ");
  cleaned = cleaned.replace(/\^2\b/g, " bình phương");
  cleaned = cleaned.replace(/\^3\b/g, " lập phương");
  cleaned = cleaned.replace(/\^\{([^}]+)\}/g, " mũ $1");
  cleaned = cleaned.replace(/\^([a-zA-Z0-9]+)/g, " mũ $1");
  cleaned = cleaned.replace(/\\(?:ge|geq)\b/g, " lớn hơn hoặc bằng ");
  cleaned = cleaned.replace(/\\(?:le|leq)\b/g, " nhỏ hơn hoặc bằng ");
  cleaned = cleaned.replace(/\\neq\b/g, " khác ");
  cleaned = cleaned.replace(/\\times\b/g, " nhân ");
  cleaned = cleaned.replace(/\\pm\b/g, " cộng trừ ");
  cleaned = cleaned.replace(/\\approx\b/g, " xấp xỉ ");
  cleaned = cleaned.replace(/\\pi\b/g, " pi ");
  cleaned = cleaned.replace(/\\alpha\b/g, " an-pha ");
  cleaned = cleaned.replace(/\\beta\b/g, " bê-ta ");
  cleaned = cleaned.replace(/\\Delta\b/g, " đenta ");
  cleaned = cleaned.replace(/\\in\b/g, " thuộc ");
  cleaned = cleaned.replace(/\\notin\b/g, " không thuộc ");

  // 2b. Toán tử & ký hiệu lập trình -> đọc thành lời.
  // Chạy TRƯỚC bước Markdown (bước 5) vì bước đó xóa dấu * — "R*R" mà qua đó
  // sẽ thành "RR" khó nghe (đúng lỗi hiển thị PY-48: "S=R*R*pi." -> "S=RRpi.").
  cleaned = cleaned.replace(/\*\*/g, " mũ "); // lũy thừa Python: 3**4 -> 3 mũ 4
  // Dấu * giữa 2 ký tự chữ/số (hoặc ngoặc) là phép nhân (R*R, 3*3); * lẻ thì bỏ.
  // Dùng callback xét ký tự kề trong chuỗi gốc để xử lý đúng cả "R*R*pi"
  // (regex thường bỏ qua dấu * thứ hai vì ký tự trước nó đã bị "ăn" mất).
  cleaned = cleaned.replace(/\*/g, (m, offset, str) => {
    const prev = str.slice(0, offset).trimEnd().slice(-1);
    const next = str.slice(offset + 1).trimStart().charAt(0);
    const isOperand = (ch: string) => /[A-Za-z0-9À-ỹ)\]]/.test(ch);
    const isOperandStart = (ch: string) => /[A-Za-z0-9À-ỹ([]/.test(ch);
    return isOperand(prev) && isOperandStart(next) ? " nhân " : " ";
  });
  cleaned = cleaned.replace(/:=/g, " bằng "); // walrus Python: S:=... -> S bằng ...
  cleaned = cleaned.replace(/==/g, " bằng ");
  cleaned = cleaned.replace(/!=/g, " khác ");
  cleaned = cleaned.replace(/>=/g, " lớn hơn hoặc bằng ");
  cleaned = cleaned.replace(/<=/g, " nhỏ hơn hoặc bằng ");
  cleaned = cleaned.replace(/>/g, " lớn hơn ");
  cleaned = cleaned.replace(/</g, " nhỏ hơn ");
  cleaned = cleaned.replace(/=/g, " bằng ");
  cleaned = cleaned.replace(/\/\//g, " chia lấy phần nguyên "); // chia nguyên Python: 7//2
  cleaned = cleaned.replace(/%/g, " chia lấy dư "); // modulo Python
  cleaned = cleaned.replace(/&&/g, " và ");
  cleaned = cleaned.replace(/&/g, " và ");
  cleaned = cleaned.replace(/\bC\+\+/g, "C cộng cộng");
  cleaned = cleaned.replace(/\bC#/g, "C thăng");
  cleaned = cleaned.replace(/([0-9])\s*\+\s*([0-9])/g, "$1 cộng $2");
  cleaned = cleaned.replace(/([0-9])\s*-\s*([0-9])/g, "$1 trừ $2");
  cleaned = cleaned.replace(/([A-Za-z0-9À-ỹ])\s*\/\s*([A-Za-z0-9À-ỹ])/g, "$1 chia $2");
  cleaned = cleaned.replace(/_/g, " "); // gạch dưới trong mã/tên biến

  // Xóa các thẻ \text{...} và ký hiệu dollar $...$, $$...$$
  cleaned = cleaned.replace(/\\text\{([^}]+)\}/g, "$1");
  cleaned = cleaned.replace(/\$\$([^$]+)\$\$/g, "$1");
  cleaned = cleaned.replace(/\$([^$]+)\$/g, "$1");

  // 3. Chuẩn hoá các thuật ngữ Tin học & Tiếng Anh thông dụng
  cleaned = cleaned.replace(/\bLAN\b/g, "mạng Lan");
  cleaned = cleaned.replace(/\bWAN\b/g, "mạng Oan");
  cleaned = cleaned.replace(/\bMAN\b/g, "mạng Man");
  cleaned = cleaned.replace(/\bWLAN\b/g, "mạng Oan-Lan");
  cleaned = cleaned.replace(/\bTCP\/IP\b/g, "Tê Cê Pê trên Ai Pi");
  cleaned = cleaned.replace(/\bIP\b/g, "Ai Pi");
  cleaned = cleaned.replace(/\bRouter\b/gi, "Rao-tơ");
  cleaned = cleaned.replace(/\bSwitch\b/gi, "Sù-uýt");
  cleaned = cleaned.replace(/\bModem\b/gi, "Mô-đem");
  cleaned = cleaned.replace(/\bHub\b/gi, "Hắp");
  cleaned = cleaned.replace(/\bHTML\b/g, "Hát Tê Em En");
  cleaned = cleaned.replace(/\bCSS\b/g, "Cê Ét Ét");
  cleaned = cleaned.replace(/\bSQL\b/g, "Ét Quy En");
  cleaned = cleaned.replace(/\bDBMS\b/g, "Hệ quản trị cơ sở dữ liệu");
  cleaned = cleaned.replace(/\bCSDL\b/g, "Cơ sở dữ liệu");
  cleaned = cleaned.replace(/\bAI\b/g, "Trí tuệ nhân tạo");
  cleaned = cleaned.replace(/\bUSB\b/g, "U Ét Bê");
  cleaned = cleaned.replace(/\bRAM\b/g, "bộ nhớ Ram");
  cleaned = cleaned.replace(/\bROM\b/g, "bộ nhớ Rom");
  cleaned = cleaned.replace(/\bCPU\b/g, "Cê Pê U");
  cleaned = cleaned.replace(/\bWi-Fi\b/gi, "Gai phai");

  // 4. Chuẩn hoá định dạng câu hỏi và đáp án
  cleaned = cleaned.replace(/\b(Câu\s+\d+)[:.]?\s*/gi, "$1 . ");
  cleaned = cleaned.replace(/\bA\.\s+/g, "Đáp án A: ");
  cleaned = cleaned.replace(/\bB\.\s+/g, "Đáp án B: ");
  cleaned = cleaned.replace(/\bC\.\s+/g, "Đáp án C: ");
  cleaned = cleaned.replace(/\bD\.\s+/g, "Đáp án D: ");
  cleaned = cleaned.replace(/\ba\)\s+/g, "Ý a: ");
  cleaned = cleaned.replace(/\bb\)\s+/g, "Ý b: ");
  cleaned = cleaned.replace(/\bc\)\s+/g, "Ý c: ");
  cleaned = cleaned.replace(/\bd\)\s+/g, "Ý d: ");

  // Điền khuyết dấu ba chấm ...
  cleaned = cleaned.replace(/\.{3,}/g, " ... , ");
  cleaned = cleaned.replace(/_{3,}/g, " chỗ trống ");

  // Nhấn mạnh các từ khóa bẫy phủ định
  cleaned = cleaned.replace(/\b(KHÔNG|KHÔNG ĐÚNG|SAI|NGOẠI TRỪ)\b/g, ", $1 ,");

  // Ký hiệu Đúng/Sai: (Đ/S)
  cleaned = cleaned.replace(/\(Đ\/S\)/gi, " Đúng hoặc Sai ");

  // 5. Xóa các ký tự định dạng Markdown
  cleaned = cleaned.replace(/\*\*([^*]+)\*\*/g, "$1");
  cleaned = cleaned.replace(/\*([^*]+)\*/g, "$1");
  cleaned = cleaned.replace(/__([^_]+)__/g, "$1");
  cleaned = cleaned.replace(/_([^_]+)_/g, "$1");
  cleaned = cleaned.replace(/^#+\s+/gm, "");
  cleaned = cleaned.replace(/^\s*[-*+]\s+/gm, " , ");

  // 6. Chuẩn hoá khoảng trắng
  cleaned = cleaned.replace(/[ \t]+/g, " ");
  cleaned = cleaned.replace(/\n+/g, " . ");
  cleaned = cleaned.trim();

  return cleaned;
}

// Bản tiếng Anh: soi gương từng bước của bản tiếng Việt nhưng dùng từ tiếng
// Anh để giọng Anh đọc đúng — các từ viết tắt (LAN, HTML, AI...) giữ nguyên
// vì giọng Anh đọc chữ cái tự nhiên, không cần phiên âm như tiếng Việt.
function normalizeTextForSpeechEn(text: string): string {
  let cleaned = text;

  // 0. Bỏ thẻ HTML / ảnh markdown / placeholder ảnh, URL đọc từng phần.
  cleaned = cleaned.replace(/<sup[^>]*>(.*?)<\/sup>/gi, " to the power of $1");
  cleaned = cleaned.replace(/<sub[^>]*>(.*?)<\/sub>/gi, " sub $1");
  cleaned = cleaned.replace(/!\[([^\]]*)\]\([^)]*\)/g, "");
  cleaned = cleaned.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");
  cleaned = cleaned.replace(/<\/?(image|picture|jpg|jpeg|png)\b[^>]*>/gi, " ");
  cleaned = cleaned.replace(
    /<\/?(img|div|span|p|br|strong|em|b|i|u|table|tr|td|th|sup|sub|code|pre|a|ul|ol|li|h[1-6]|section|article|figure|figcaption)\b[^>]*>/gi,
    " "
  );
  cleaned = cleaned.replace(/https?:\/\/[^\s<>"')]+/gi, (url) =>
    url
      .replace("://", " colon slash slash ")
      .replace(/\./g, " dot ")
      .replace(/\//g, " slash ")
      .replace(/-/g, " hyphen ")
      .replace(/_/g, " underscore ")
  );

  // 1. Chuyển đổi khối mã code
  cleaned = cleaned.replace(/```[a-z]*\n([\s\S]*?)```/gi, " . Code: $1 . ");
  cleaned = cleaned.replace(/`([^`]+)`/g, "$1");

  // 2. Chuyển đổi công thức LaTeX phổ biến
  cleaned = cleaned.replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "$1 over $2");
  cleaned = cleaned.replace(/\\sqrt\[([^\]]+)\]\{([^}]+)\}/g, "the $1th root of $2");
  cleaned = cleaned.replace(/\\sqrt\{([^}]+)\}/g, "the square root of $1");
  cleaned = cleaned.replace(/\\div\b/g, " divided by ");
  cleaned = cleaned.replace(/\\cdot\b/g, " times ");
  cleaned = cleaned.replace(/\\sum\b/g, " the sum of ");
  cleaned = cleaned.replace(/\\infty\b/g, " infinity ");
  cleaned = cleaned.replace(/\\rightarrow\b/g, " implies ");
  cleaned = cleaned.replace(/\\(?:left|right)\b/g, "");
  cleaned = cleaned.replace(/\\[()[\]]/g, " ");
  cleaned = cleaned.replace(/\\\\/g, " . ");
  cleaned = cleaned.replace(/\^2\b/g, " squared");
  cleaned = cleaned.replace(/\^3\b/g, " cubed");
  cleaned = cleaned.replace(/\^\{([^}]+)\}/g, " to the power of $1");
  cleaned = cleaned.replace(/\^([a-zA-Z0-9]+)/g, " to the power of $1");
  cleaned = cleaned.replace(/\\(?:ge|geq)\b/g, " greater than or equal to ");
  cleaned = cleaned.replace(/\\(?:le|leq)\b/g, " less than or equal to ");
  cleaned = cleaned.replace(/\\neq\b/g, " not equal to ");
  cleaned = cleaned.replace(/\\times\b/g, " times ");
  cleaned = cleaned.replace(/\\pm\b/g, " plus or minus ");
  cleaned = cleaned.replace(/\\approx\b/g, " approximately ");
  cleaned = cleaned.replace(/\\pi\b/g, " pi ");
  cleaned = cleaned.replace(/\\alpha\b/g, " alpha ");
  cleaned = cleaned.replace(/\\beta\b/g, " beta ");
  cleaned = cleaned.replace(/\\Delta\b/g, " delta ");
  cleaned = cleaned.replace(/\\in\b/g, " in ");
  cleaned = cleaned.replace(/\\notin\b/g, " not in ");

  // 2b. Toán tử & ký hiệu lập trình -> đọc thành lời.
  cleaned = cleaned.replace(/\*\*/g, " to the power of ");
  cleaned = cleaned.replace(/\*/g, (m, offset, str) => {
    const prev = str.slice(0, offset).trimEnd().slice(-1);
    const next = str.slice(offset + 1).trimStart().charAt(0);
    const isOperand = (ch: string) => /[A-Za-z0-9)\]]/.test(ch);
    const isOperandStart = (ch: string) => /[A-Za-z0-9([]/.test(ch);
    return isOperand(prev) && isOperandStart(next) ? " times " : " ";
  });
  cleaned = cleaned.replace(/:=/g, " is ");
  cleaned = cleaned.replace(/==/g, " equals ");
  cleaned = cleaned.replace(/!=/g, " is not equal to ");
  cleaned = cleaned.replace(/>=/g, " greater than or equal to ");
  cleaned = cleaned.replace(/<=/g, " less than or equal to ");
  cleaned = cleaned.replace(/>/g, " greater than ");
  cleaned = cleaned.replace(/</g, " less than ");
  cleaned = cleaned.replace(/=/g, " equals ");
  cleaned = cleaned.replace(/\/\//g, " divided by ");
  cleaned = cleaned.replace(/%/g, " percent ");
  cleaned = cleaned.replace(/&&/g, " and ");
  cleaned = cleaned.replace(/&/g, " and ");
  cleaned = cleaned.replace(/\bC\+\+/g, "C plus plus");
  cleaned = cleaned.replace(/\bC#/g, "C sharp");
  cleaned = cleaned.replace(/([0-9])\s*\+\s*([0-9])/g, "$1 plus $2");
  cleaned = cleaned.replace(/([0-9])\s*-\s*([0-9])/g, "$1 minus $2");
  cleaned = cleaned.replace(/([A-Za-z0-9])\s*\/\s*([A-Za-z0-9])/g, "$1 divided by $2");
  cleaned = cleaned.replace(/_/g, " ");

  // Xóa các thẻ \text{...} và ký hiệu dollar $...$, $$...$$
  cleaned = cleaned.replace(/\\text\{([^}]+)\}/g, "$1");
  cleaned = cleaned.replace(/\$\$([^$]+)\$\$/g, "$1");
  cleaned = cleaned.replace(/\$([^$]+)\$/g, "$1");

  // 4. Nhãn phương án/ý trong đề (thường nằm ngay trong đề bài tiếng Anh):
  // "A. played" -> "Answer A: played" (bản tiếng Việt là "Đáp án A:").
  cleaned = cleaned.replace(/\bA\.\s+/g, "Answer A: ");
  cleaned = cleaned.replace(/\bB\.\s+/g, "Answer B: ");
  cleaned = cleaned.replace(/\bC\.\s+/g, "Answer C: ");
  cleaned = cleaned.replace(/\bD\.\s+/g, "Answer D: ");
  cleaned = cleaned.replace(/\ba\)\s+/g, "Part a: ");
  cleaned = cleaned.replace(/\bb\)\s+/g, "Part b: ");
  cleaned = cleaned.replace(/\bc\)\s+/g, "Part c: ");
  cleaned = cleaned.replace(/\bd\)\s+/g, "Part d: ");

  // Điền khuyết dấu ba chấm ...
  cleaned = cleaned.replace(/\.{3,}/g, " ... , ");
  cleaned = cleaned.replace(/_{3,}/g, " blank ");

  // Nhấn mạnh các từ khóa bẫy phủ định
  cleaned = cleaned.replace(/\b(NOT|EXCEPT|INCORRECT)\b/g, ", $1 ,");

  // 5. Xóa các ký tự định dạng Markdown
  cleaned = cleaned.replace(/\*\*([^*]+)\*\*/g, "$1");
  cleaned = cleaned.replace(/\*([^*]+)\*/g, "$1");
  cleaned = cleaned.replace(/__([^_]+)__/g, "$1");
  cleaned = cleaned.replace(/_([^_]+)_/g, "$1");
  cleaned = cleaned.replace(/^#+\s+/gm, "");
  cleaned = cleaned.replace(/^\s*[-*+]\s+/gm, " , ");

  // 6. Chuẩn hoá khoảng trắng
  cleaned = cleaned.replace(/[ \t]+/g, " ");
  cleaned = cleaned.replace(/\n+/g, " . ");
  cleaned = cleaned.trim();

  return cleaned;
}

// Cầu chì giọng đọc tức thì 2 GIAI ĐOẠN (07/12/2026 — Sửa giọng đọc):
// - Giai đoạn 1: tối đa 6 giây chờ âm thanh máy chủ (10 giây nếu
//   navigator.connection báo mạng chậm 2g/slow-2g), quá thì đọc ngay bằng
//   giọng trình duyệt (không cần tải gì).
// - Giai đoạn 2: nếu sau giai đoạn 1 mà fetch ĐÃ nhận được header phản hồi
//   (đang tải thân audio — vd mạng chậm/cold start, file MP3 ~8KB đang về
//   dở) thì chờ thêm tối đa 6 giây nữa thay vì cắt cứng; chỉ đọc giọng
//   trình duyệt ngay khi sau giai đoạn 1 chưa có phản hồi gì. Cầu chì cũ
//   cắt cứng ở 6 giây nên lần đầu hay rơi vào giọng máy dù file sắp về.
// 6 giây (không phải 2 giây như trước) vì trên mạng chậm (~1,5 KB/s) file
// MP3 Gemini ~8KB cần ~5 giây để tải xong — cầu chì 2 giây nổ trước khi
// file về nên lần đọc đầu luôn là giọng trình duyệt (thầy báo 04/12/2026).
const INSTANT_VOICE_FUSE_MS = 6000;
const INSTANT_VOICE_FUSE_STAGE2_MS = 6000;
const INSTANT_VOICE_FUSE_SLOW_NETWORK_MS = 10000;
// Nhịp giữ ấm hàm /api/tts trong lúc đang luyện tập (xem startKeepWarm):
// đo thực tế hàm nguội lại sau ~4 phút không dùng.
const KEEP_WARM_INTERVAL_MS = 4 * 60 * 1000;

class TTSManager {
  private isEnabled: boolean = false;
  private provider: TTSProvider = "free";
  private voiceId: string = "free_female";
  private gender: VoiceGender = "female";
  private speed: number = 1.0;
  private geminiRegion: string = "";
  private geminiPace: string = "vua";

  private fptApiKey: string = "";
  private openaiApiKey: string = "";
  private googleApiKey: string = "";
  private hasServerFptKey: boolean = false;
  private hasServerOpenaiKey: boolean = false;
  private hasServerGeminiKey: boolean = false;
  // Trạng thái hết lượt Gemini từ /api/tts/status (xem checkServerKeys).
  private serverGeminiTemporarilyBlocked: boolean = false;
  private serverGeminiDailyRemaining: number | null = null;
  // Nhịp hỏi lại /api/tts/status để cờ hết lượt cập nhật theo thời gian
  // (key chỉ bị chặn 60s nên cờ cũ nhanh lỗi thời nếu chỉ hỏi 1 lần lúc mở app).
  private serverStatusPollTimer: ReturnType<typeof setInterval> | null = null;
  // Nhắc nhẹ khi phải dùng giọng mặc định vì chưa có key / key hết lượt (429).
  private keyNoticeState: string | null = null;

  private isSpeakingState: boolean = false;
  private isPausedState: boolean = false;
  private isLoadingState: boolean = false;
  private errorMessageState: string | null = null;

  private currentAudio: HTMLAudioElement | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private audioCache: Map<string, string> = new Map();
  private listeners: Set<TTSListener> = new Set();
  private browserVoices: SpeechSynthesisVoice[] = [];
  private currentAbortController: AbortController | null = null;
  // Hàng đợi TTS phía client: tối đa 2 request /api/tts đồng thời.
  private prefetchAbortController: AbortController | null = null;
  private activeTtsRequests = 0;
  // Đã kiểm tra xong key máy chủ hay chưa (xem checkServerKeys): chỉ khi đã
  // chắc không có key mới bỏ qua lượt tải trước / nhắc nạp key.
  private serverKeysChecked = false;
  // Cầu chì giọng đọc tức thì của câu đang đọc (xem speakQuestion).
  private instantVoiceFuseTimer: ReturnType<typeof setTimeout> | null = null;
  // Số thế hệ cầu chì: tăng mỗi lần stop()/đọc câu mới để các callback cầu
  // chì cũ (giai đoạn 1/2) không nổ nhầm sang lần đọc mới. waitForInFlightAudio
  // cũng dùng số này thay cho handle timer (timer giai đoạn 2 thay handle mới).
  private instantVoiceFuseGeneration = 0;
  // Số thế hệ lần đọc: tăng mỗi lần stop() để hủy các lần đọc trình duyệt
  // đang chờ phát của câu cũ.
  private speechGeneration = 0;
  // Thời điểm (ms) lần cancel() giọng trình duyệt gần nhất: Chrome/Android
  // nuốt utterance nếu speak() gọi quá sớm sau cancel() (nghe lại bị im lặng
  // — thầy báo 04/12/2026), nên speakBrowserUtterance đợi đủ nhịp sau mốc này.
  private lastBrowserCancelAt = 0;
  // Giọng trình duyệt của lần đọc hiện tại đã THỰC SỰ bắt đầu phát tiếng
  // (onstart đã chạy) hay chưa — để khi file máy chủ về muộn mà giọng trình
  // duyệt vẫn im (vd ẩn danh chưa có giọng) thì phát file máy chủ thay vì
  // để im lặng; giọng đã phát có tiếng thì không chen ngang.
  private browserVoiceStarted = false;
  // Audio element dùng chung cho MỌI lần phát file máy chủ (xem playAudioUrl)
  // + mở khóa (xem unlockAudio): Chrome chỉ cho play() khi element đã từng
  // phát trong cử chỉ bấm (hoặc MEI đủ cao) — ở ẩn danh MEI = 0 nên element
  // mới tạo nào cũng bị chặn khi file về muộn hơn ~5 giây sau cú bấm; element
  // dùng chung đã được "mở khóa" trong cú bấm thì phát được.
  private sharedAudio: HTMLAudioElement | null = null;
  // URL của file WAV im lặng (~0,1s) dùng để "mở khóa" âm thanh.
  private silentWavUrl: string | null = null;
  // Cache key của câu đang được đọc chính (để prefetch không tải trùng).
  private currentSpeechCacheKey: string | null = null;
  // Các cache key đang có request /api/tts chạy (đọc chính hoặc tải trước):
  // tránh 2 request cùng 1 câu khi chuyển câu nhanh.
  private inFlightCacheKeys = new Set<string>();
  // Nhịp giữ ấm hàm /api/tts trong lúc đang luyện tập (xem startKeepWarm).
  private keepWarmTimer: ReturnType<typeof setInterval> | null = null;

  constructor() {
    if (typeof window !== "undefined") {
      this.loadConfigFromStorage();
      this.initBrowserVoices();
      void this.checkServerKeys();
      this.startServerStatusPoll();
      this.warmupTts();
      this.warmupSocratic();
      this.startKeepWarm();
    }
  }

  /**
   * Đánh thức hàm /api/socratic ngay khi mở app bằng 1 POST rỗng: route trả
   * 400 ngay ở bước kiểm tra dữ liệu (chưa chạm tới Gemini nên KHÔNG tốn
   * lượt key) nhưng hàm máy chủ đã ấm sẵn — lần hỏi Trợ lý Sino AI đầu tiên
   * không phải chờ khởi động lại sau một lúc không dùng.
   */
  private warmupSocratic() {
    try {
      fetch("/api/socratic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      }).catch(() => {});
    } catch {}
  }

  /**
   * Đánh thức hàm /api/tts ngay khi mở app bằng 1 lượt đọc Edge miễn phí
   * (không tốn lượt key Gemini): máy chủ Vercel ngủ sau một lúc không dùng,
   * nên lần đọc đầu tiên sau khi chọn chủ đề phải chờ khởi động lại (có khi
   * cả chục giây). Đánh thức từ lúc mở app thì khi học sinh chọn chủ đề,
   * hàm đã ấm sẵn, lần đọc đầu chỉ còn thời gian tạo âm thanh (~2–4 giây).
   * Chỉ cần hàm ấm lên (đã nhận request): hủy tải thân file âm thanh để
   * khỏi tốn băng thông trên mạng chậm của học sinh.
   */
  private warmupTts() {
    try {
      fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: "Xin chào",
          provider: "edge",
          voice: "vi-VN-HoaiMyNeural",
        }),
      })
        .then((res) => {
          try {
            void res.body?.cancel();
          } catch {}
        })
        .catch(() => {});
    } catch {}
  }

  /**
   * Giữ ấm hàm /api/tts trong lúc đang luyện tập (thầy chốt 03/12/2026):
   * đo thực tế hàm nguội lại sau ~4 phút không dùng (lần gọi sau 4 phút chờ
   * mất 7,8 giây khởi động lại, so với 0,65 giây lúc ấm). Đánh thức 1 lần
   * mỗi 4 phút khi tab đang mở và giọng đọc đang bật; mở lại tab sau khi ẩn
   * cũng đánh thức ngay 1 lần. Không tốn lượt key Gemini (chỉ dùng Edge
   * miễn phí) và không tải thân file âm thanh (xem warmupTts).
   */
  private startKeepWarm() {
    if (this.keepWarmTimer) return;
    if (typeof document !== "undefined" && document.addEventListener) {
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible" && this.isEnabled) {
          this.warmupTts();
        }
      });
    }
    this.keepWarmTimer = setInterval(() => {
      if (
        typeof document !== "undefined" &&
        document.visibilityState === "visible" &&
        this.isEnabled
      ) {
        this.warmupTts();
      }
    }, KEEP_WARM_INTERVAL_MS);
  }

  private async checkServerKeys() {
    try {
      const res = await fetch("/api/tts/status");
      if (res.ok) {
        const data = await res.json();
        this.hasServerFptKey = Boolean(data.hasServerFptKey);
        this.hasServerOpenaiKey = Boolean(data.hasServerOpenaiKey);
        this.hasServerGeminiKey = Boolean(data.hasServerGeminiKey);
        // 07/12/2026: trạng thái hết lượt Gemini (cờ blocked + số lượt còn
        // lại hôm nay) — client hiện rõ thay vì im lặng khi hết lượt.
        this.serverGeminiTemporarilyBlocked = Boolean(data.serverGeminiTemporarilyBlocked);
        this.serverGeminiDailyRemaining =
          typeof data.serverGeminiDailyRemaining === "number"
            ? data.serverGeminiDailyRemaining
            : null;
        this.notify();
      }
    } catch {
      // Ignored
    } finally {
      // Đánh dấu đã kiểm tra xong để speakQuestion/prefetchQuestion biết khi
      // nào mới chắc chắn là không có key (xem serverKeysChecked).
      this.serverKeysChecked = true;
    }
  }

  // Hỏi lại /api/tts/status mỗi 60 giây để cờ hết lượt không bị cũ (key chỉ
  // bị chặn 60s; chỉ hỏi khi giọng đọc đang bật để khỏi gọi thừa).
  private startServerStatusPoll() {
    if (this.serverStatusPollTimer) return;
    this.serverStatusPollTimer = setInterval(() => {
      if (this.isEnabled) void this.checkServerKeys();
    }, 60_000);
  }

  private loadConfigFromStorage() {
    try {
      const savedEnabled = localStorage.getItem("thpt_tts_enabled");
      if (savedEnabled !== null) this.isEnabled = savedEnabled === "true";

      const savedProvider = localStorage.getItem("thpt_tts_provider") as TTSProvider;
      if (savedProvider && ["edge", "free", "gemini", "fpt", "openai"].includes(savedProvider)) {
        this.provider = savedProvider;
      } else if (savedProvider === "google") {
        this.provider = "gemini";
      } else {
        // Mặc định dùng giọng Gemini khi chưa chọn giọng: thầy đã cung cấp
        // key máy chủ nên không cần vào cài đặt chọn tay nữa. Chỉ khi thật
        // sự không có key (hoặc key hết lượt) thì speakQuestion mới tự
        // chuyển sang giọng mặc định Edge (xem nhánh else bên dưới). Ai đã
        // lưu lựa chọn riêng thì vẫn giữ nguyên lựa chọn đó.
        this.provider = "gemini";
      }

      const savedVoiceId = localStorage.getItem("thpt_tts_voice_id");
      if (savedVoiceId) {
        this.voiceId = savedVoiceId;
      } else {
        this.voiceId =
          this.provider === "edge"
            ? "edge_hoaimy"
            : this.provider === "free"
            ? "free_female"
            : "gemini_aoede";
      }

      const savedGender = localStorage.getItem("thpt_tts_gender") as VoiceGender;
      if (savedGender === "female" || savedGender === "male") {
        this.gender = savedGender;
      }

      const savedSpeed = localStorage.getItem("thpt_tts_speed");
      if (savedSpeed) {
        const parsed = parseFloat(savedSpeed);
        if (!isNaN(parsed) && parsed >= 0.7 && parsed <= 1.4) {
          this.speed = parsed;
        }
      }

      const savedRegion = localStorage.getItem("thpt_tts_gemini_region") || "";
      if (["bac", "trung", "nam"].includes(savedRegion)) this.geminiRegion = savedRegion;
      const savedPace = localStorage.getItem("thpt_tts_gemini_pace") || "";
      if (["cham", "vua", "nhanh"].includes(savedPace)) this.geminiPace = savedPace;
      this.fptApiKey = localStorage.getItem("thpt_tts_fpt_key") || "";
      this.openaiApiKey = localStorage.getItem("thpt_tts_openai_key") || "";
      this.googleApiKey =
        localStorage.getItem("thpt_tts_google_key") ||
        localStorage.getItem("custom_gemini_api_key") ||
        "";
    } catch {
      // Ignored
    }
  }

  private initBrowserVoices() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const load = () => {
      this.browserVoices = window.speechSynthesis.getVoices();
      this.updateDynamicBrowserVoices();
    };
    load();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = load;
    }
  }

  /**
   * Tự động quét và bổ sung các giọng AI tiếng Việt có sẵn trên thiết bị (Microsoft Edge Neural, Chrome)
   */
  private updateDynamicBrowserVoices() {
    const viVoices = this.browserVoices.filter((v) =>
      v.lang.toLowerCase().startsWith("vi")
    );

    const dynamicVoices: TTSVoiceOption[] = [];

    // Nhận diện Microsoft NamMinh Online (Natural)
    const namMinh = viVoices.find((v) => /namminh/i.test(v.name));
    if (namMinh) {
      dynamicVoices.push({
        id: "browser_namminh",
        name: "Nam Minh (Nam Microsoft AI)",
        region: "standard",
        gender: "male",
        category: "free",
        provider: "free",
        apiVoiceKey: namMinh.name,
        description: "Giọng Nam AI cao cấp của Microsoft, trầm ấm, chuẩn phát thanh viên (Có sẵn trên Edge)",
        badge: "✨ Nam Microsoft AI",
        recommended: true,
      });
    }

    // Nhận diện Microsoft HoaiMy Online (Natural)
    const hoaiMy = viVoices.find((v) => /hoaimy/i.test(v.name));
    if (hoaiMy) {
      dynamicVoices.push({
        id: "browser_hoaimy",
        name: "Hoài My (Nữ Microsoft AI)",
        region: "standard",
        gender: "female",
        category: "free",
        provider: "free",
        apiVoiceKey: hoaiMy.name,
        description: "Giọng Nữ AI cao cấp của Microsoft, trong trẻo, lưu loát, tự nhiên (Có sẵn trên Edge)",
        badge: "✨ Nữ Microsoft AI",
        recommended: true,
      });
    }

    // Nhận diện Google tiếng Việt
    const googleVi = viVoices.find((v) => /google/i.test(v.name));
    if (googleVi) {
      dynamicVoices.push({
        id: "browser_google_vi",
        name: "Google Tiếng Việt (Chrome)",
        region: "standard",
        gender: "female",
        category: "free",
        provider: "free",
        apiVoiceKey: googleVi.name,
        description: "Giọng đọc tiếng Việt tích hợp sẵn trong trình duyệt Google Chrome",
        badge: "🌐 Google Trình Duyệt",
      });
    }

    if (dynamicVoices.length > 0) {
      const existingIds = new Set(BASE_VOICE_OPTIONS.map((v) => v.id));
      const filtered = dynamicVoices.filter((v) => !existingIds.has(v.id));
      VOICE_OPTIONS = [
        BASE_VOICE_OPTIONS[0],
        BASE_VOICE_OPTIONS[1],
        ...filtered,
        ...BASE_VOICE_OPTIONS.slice(2),
      ];
      this.notify();
    }
  }

  public subscribe(listener: TTSListener): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => this.listeners.delete(listener);
  }

  private notify() {
    const state = this.getState();
    this.listeners.forEach((listener) => {
      try {
        listener(state);
      } catch (err) {
        console.error("TTS Listener error:", err);
      }
    });
  }

  public getState(): TTSState {
    const hasCustomKey = Boolean(this.getActiveApiKey());
    return {
      isEnabled: this.isEnabled,
      provider: this.provider,
      voiceId: this.voiceId,
      gender: this.gender,
      speed: this.speed,
      geminiRegion: this.geminiRegion,
      geminiPace: this.geminiPace,
      isSpeaking: this.isSpeakingState,
      isPaused: this.isPausedState,
      isLoading: this.isLoadingState,
      hasCustomKey,
      // 07/12/2026 — B1: rẽ đúng theo provider đang chọn (trước đây gemini
      // cũng rẽ sang hasServerOpenaiKey nên VoiceSettingsModal hiện sai
      // "chưa có key máy chủ" dù key Gemini còn). Dùng hasServerKeyFor().
      hasServerKey: this.hasServerKeyFor(this.provider),
      hasServerGeminiKey: this.hasServerGeminiKey,
      serverGeminiTemporarilyBlocked: this.serverGeminiTemporarilyBlocked,
      serverGeminiDailyRemaining: this.serverGeminiDailyRemaining,
      errorMessage: this.errorMessageState,
      keyNotice: this.keyNoticeState,
    };
  }

  // Máy chủ có key cho nhà cung cấp này không (chỉ trả boolean, không lộ key).
  public hasServerKeyFor(provider: TTSProvider): boolean {
    if (provider === "gemini" || provider === "google") return this.hasServerGeminiKey;
    if (provider === "fpt") return this.hasServerFptKey;
    if (provider === "openai") return this.hasServerOpenaiKey;
    return false;
  }

  // Xóa nhắc nhẹ về key (học sinh bấm X trên banner).
  public clearKeyNotice() {
    this.keyNoticeState = null;
    this.notify();
  }

  // Xóa thông báo lỗi giọng đọc (học sinh bấm X trên banner lỗi).
  public clearErrorMessage() {
    this.errorMessageState = null;
    this.notify();
  }

  // Chỉ thị style cho Gemini 3.8 TTS: tiếng Việt ghép từ vùng miền + nhịp độ
  // đã chọn; tiếng Anh dùng style tiếng Anh Mỹ (không vùng miền Việt).
  public getGeminiStyle(lang: TtsLang = "vi"): string {
    if (lang === "en") return buildEnglishGeminiStyle(this.geminiPace, this.gender);
    return buildGeminiStyle(this.geminiRegion, this.geminiPace);
  }

  public getActiveVoice(): TTSVoiceOption {
    return (
      VOICE_OPTIONS.find((v) => v.id === this.voiceId) ||
      VOICE_OPTIONS.find((v) => v.provider === this.provider && v.gender === this.gender) ||
      VOICE_OPTIONS[0]
    );
  }

  public getActiveApiKey(): string {
    if (this.provider === "gemini" || this.provider === "google") {
      return (
        this.googleApiKey ||
        (typeof window !== "undefined"
          ? localStorage.getItem("thpt_tts_google_key") ||
            localStorage.getItem("custom_gemini_api_key") ||
            ""
          : "")
      );
    }
    if (this.provider === "fpt") return this.fptApiKey;
    if (this.provider === "openai") return this.openaiApiKey;
    return "";
  }

  public setEnabled(enabled: boolean): boolean {
    this.isEnabled = enabled;
    if (!enabled) {
      this.stop();
    }
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("thpt_tts_enabled", String(enabled));
      } catch {}
    }
    this.notify();
    return this.isEnabled;
  }

  public toggleEnabled(): boolean {
    return this.setEnabled(!this.isEnabled);
  }

  public clearCache() {
    this.audioCache.clear();
  }

  /**
   * Lưu và áp dụng cấu hình giọng đọc
   */
  public saveAndApplyConfig(config: {
    provider: TTSProvider;
    voiceId: string;
    speed?: number;
    fptKey?: string;
    openaiKey?: string;
    googleKey?: string;
    geminiRegion?: string;
    geminiPace?: string;
    enabled?: boolean;
  }) {
    this.stop();
    this.audioCache.clear();

    if (config.fptKey !== undefined) {
      this.fptApiKey = config.fptKey.trim();
      if (typeof window !== "undefined") localStorage.setItem("thpt_tts_fpt_key", this.fptApiKey);
    }
    if (config.openaiKey !== undefined) {
      this.openaiApiKey = config.openaiKey.trim();
      if (typeof window !== "undefined") localStorage.setItem("thpt_tts_openai_key", this.openaiApiKey);
    }
    if (config.googleKey !== undefined) {
      this.googleApiKey = config.googleKey.trim();
      if (typeof window !== "undefined") {
        if (this.googleApiKey) {
          localStorage.setItem("thpt_tts_google_key", this.googleApiKey);
          localStorage.setItem("custom_gemini_api_key", this.googleApiKey);
        } else {
          // 07/12/2026 — Xóa key HS phải xóa HẲN cả 2 chỗ lưu key Gemini
          // (thpt_tts_google_key VÀ custom_gemini_api_key): trước đây chỉ
          // ghi chuỗi rỗng vào thpt_tts_google_key, còn custom_gemini_api_key
          // vẫn giữ key cũ nên getActiveApiKey() đọc lại key đã xóa.
          localStorage.removeItem("thpt_tts_google_key");
          localStorage.removeItem("custom_gemini_api_key");
        }
      }
    }

    if (config.geminiRegion !== undefined) {
      this.geminiRegion = config.geminiRegion;
      if (typeof window !== "undefined") {
        localStorage.setItem("thpt_tts_gemini_region", this.geminiRegion);
      }
    }
    if (config.geminiPace !== undefined) {
      this.geminiPace = config.geminiPace;
      if (typeof window !== "undefined") {
        localStorage.setItem("thpt_tts_gemini_pace", this.geminiPace);
      }
    }

    const normProvider = config.provider === "google" ? "gemini" : config.provider;

    const targetVoice =
      VOICE_OPTIONS.find((v) => v.id === config.voiceId) ||
      VOICE_OPTIONS.find((v) => v.provider === normProvider) ||
      VOICE_OPTIONS[0];

    this.voiceId = targetVoice.id;
    this.provider = targetVoice.provider;
    this.gender = targetVoice.gender;

    if (config.speed !== undefined) {
      this.speed = Math.max(0.75, Math.min(1.3, config.speed));
    }
    if (config.enabled !== undefined) {
      this.isEnabled = config.enabled;
    }

    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("thpt_tts_voice_id", this.voiceId);
        localStorage.setItem("thpt_tts_provider", this.provider);
        localStorage.setItem("thpt_tts_gender", this.gender);
        localStorage.setItem("thpt_tts_speed", String(this.speed));
        localStorage.setItem("thpt_tts_enabled", String(this.isEnabled));
      } catch {}
    }

    this.notify();
  }

  public setProvider(provider: TTSProvider) {
    const normProvider =
      provider === "google" ? "gemini" : provider === "browser" ? "free" : provider;
    this.provider = normProvider;

    const matchingVoice =
      VOICE_OPTIONS.find((v) => v.provider === normProvider && v.gender === this.gender) ||
      VOICE_OPTIONS.find((v) => v.provider === normProvider) ||
      VOICE_OPTIONS[0];

    this.voiceId = matchingVoice.id;
    this.gender = matchingVoice.gender;
    this.audioCache.clear();

    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("thpt_tts_provider", this.provider);
        localStorage.setItem("thpt_tts_voice_id", this.voiceId);
        localStorage.setItem("thpt_tts_gender", this.gender);
      } catch {}
    }
    this.notify();
  }

  public setVoiceId(voiceId: string) {
    const found = VOICE_OPTIONS.find((v) => v.id === voiceId);
    if (found) {
      this.voiceId = found.id;
      this.provider = found.provider;
      this.gender = found.gender;
      this.audioCache.clear();

      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("thpt_tts_voice_id", this.voiceId);
          localStorage.setItem("thpt_tts_provider", this.provider);
          localStorage.setItem("thpt_tts_gender", this.gender);
        } catch {}
      }
      this.notify();
    }
  }

  /**
   * Đổi Nam / Nữ nhanh: Ghép cặp chính xác theo từng danh mục
   */
  public setGender(gender: VoiceGender) {
    this.gender = gender;
    const currentVoice = this.getActiveVoice();

    let nextVoice: TTSVoiceOption | undefined;

    // 1. Cùng danh mục VÀ cùng phong cách vùng miền
    nextVoice = VOICE_OPTIONS.find(
      (v) =>
        v.provider === currentVoice.provider &&
        v.gender === gender &&
        v.region === currentVoice.region
    );

    // 2. Cùng danh mục
    if (!nextVoice) {
      nextVoice = VOICE_OPTIONS.find(
        (v) => v.provider === currentVoice.provider && v.gender === gender
      );
    }

    // 3. Khớp giới tính bất kỳ
    if (!nextVoice) {
      nextVoice = VOICE_OPTIONS.find((v) => v.gender === gender);
    }

    if (nextVoice) {
      this.voiceId = nextVoice.id;
      this.provider = nextVoice.provider;
    }

    this.audioCache.clear();

    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("thpt_tts_gender", gender);
        localStorage.setItem("thpt_tts_voice_id", this.voiceId);
        localStorage.setItem("thpt_tts_provider", this.provider);
      } catch {}
    }
    this.notify();
  }

  public setSpeed(speed: number) {
    this.speed = Math.max(0.75, Math.min(1.3, speed));
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("thpt_tts_speed", String(this.speed));
      } catch {}
    }
    this.notify();
  }

  public setApiKey(provider: "fpt" | "openai" | "gemini" | "google", key: string) {
    const trimmed = key.trim();
    if (provider === "fpt") {
      this.fptApiKey = trimmed;
      if (typeof window !== "undefined") localStorage.setItem("thpt_tts_fpt_key", trimmed);
    } else if (provider === "openai") {
      this.openaiApiKey = trimmed;
      if (typeof window !== "undefined") localStorage.setItem("thpt_tts_openai_key", trimmed);
    } else if (provider === "gemini" || provider === "google") {
      this.googleApiKey = trimmed;
      if (typeof window !== "undefined") {
        if (trimmed) {
          localStorage.setItem("thpt_tts_google_key", trimmed);
          localStorage.setItem("custom_gemini_api_key", trimmed);
        } else {
          // Xóa key phải xóa hẳn cả 2 chỗ (xem saveAndApplyConfig).
          localStorage.removeItem("thpt_tts_google_key");
          localStorage.removeItem("custom_gemini_api_key");
        }
      }
    }
    this.notify();
  }

  public getStoredApiKey(provider: "fpt" | "openai" | "gemini" | "google" | "free"): string {
    if (provider === "fpt") return this.fptApiKey;
    if (provider === "openai") return this.openaiApiKey;
    if (provider === "gemini" || provider === "google") {
      return (
        this.googleApiKey ||
        (typeof window !== "undefined"
          ? localStorage.getItem("thpt_tts_google_key") ||
            localStorage.getItem("custom_gemini_api_key") ||
            ""
          : "")
      );
    }
    return "";
  }

  public hasServerKeyConfigured(provider: "fpt" | "openai"): boolean {
    return provider === "fpt" ? this.hasServerFptKey : this.hasServerOpenaiKey;
  }

  /**
   * Hủy request tải trước (prefetch) đang chạy — gọi khi học sinh chuyển câu
   * hoặc khi bắt đầu đọc câu hiện tại, để request cũ không chiếm suất và
   * không trả âm thanh muộn đè lên câu mới.
   */
  private abortPrefetch() {
    if (this.prefetchAbortController) {
      this.prefetchAbortController.abort();
      this.prefetchAbortController = null;
    }
  }

  /**
   * Gọi /api/tts qua "hàng đợi" tối đa 2 request đồng thời.
   * - Đọc câu hiện tại (isPrefetch=false): luôn được gửi (ưu tiên cao nhất).
   * - Tải trước (isPrefetch=true): bỏ qua nếu đang có BẤT KỲ request nào chạy
   *   (câu hiện tại đang tải) — key chung chỉ 3 lượt/phút, 2 request song song
   *   dễ bị 429 rồi thử lại, làm chậm chính câu học sinh đang nghe.
   *   07/12/2026: prefetchQuestion không còn tạo request mới (chỉ lấy từ
   *   cache) nên nhánh isPrefetch này gần như không còn được gọi — giữ lại
   *   làm hàng rào an toàn nếu sau này prefetch được bật lại có kiểm soát.
   * Trả null khi prefetch bị bỏ qua vì quá tải.
   */
  private async postTts(
    body: Record<string, unknown>,
    signal: AbortSignal | undefined,
    isPrefetch: boolean
  ): Promise<Response | null> {
    if (isPrefetch && this.activeTtsRequests >= 1) return null;
    this.activeTtsRequests++;
    try {
      return await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal,
        body: JSON.stringify(body),
      });
    } finally {
      this.activeTtsRequests--;
    }
  }

  /**
   * Lấy 1 file âm thanh từ /api/tts (qua hàng đợi postTts): trả URL phát được
   * hoặc null khi lỗi / hết key / máy chủ bảo dùng giọng trình duyệt. Dùng
   * chung cho cả đọc chính (speakQuestion) và tải trước (prefetchQuestion)
   * để hai đường không tải trùng 1 câu (xem inFlightCacheKeys).
   */
  private async fetchServerAudio(
    body: Record<string, unknown>,
    controller: AbortController,
    isPrefetch: boolean,
    opts?: { onResponse?: (res: Response) => void }
  ): Promise<ServerAudioResult | null> {
    try {
      const res = await this.postTts(body, controller.signal, isPrefetch);
      if (!res) return null;
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        // Server báo hết chuỗi fallback -> dùng giọng trình duyệt (không
        // phải lỗi cần báo: máy chủ đã cố hết cách rồi).
        if (errData.fallback === "browser") return null;
        // 07/12/2026 — Lỗi phải hiện rõ, không nuốt im lặng: trước đây mọi
        // mã lỗi HTTP (401/429/400/500/503) đều trả null giống hệt nhau nên
        // học sinh chỉ thấy giọng máy mà không biết vì sao. Nay phân biệt:
        // 401 phiên hết hạn -> nhắc đăng nhập lại; 429 rate-limit app ->
        // nhắc đang đông, thử lại sau ít phút; lỗi khác -> hiện thông báo
        // máy chủ gửi (đã là tiếng Việt thân thiện). Chỉ 200 + header
        // X-TTS-Notice mới là đường hết lượt Gemini (giữ nguyên).
        // Lỗi vẫn đọc giọng trình duyệt dự phòng (speakQuestion lo phần đó),
        // không bao giờ im lặng vì lỗi server. Prefetch (chạy nền) không
        // hiện banner để khỏi làm phiền lúc đang học.
        if (!isPrefetch) {
          if (res.status === 401) {
            this.errorMessageState = "Phiên đăng nhập đã hết hạn, em đăng nhập lại nhé.";
          } else if (res.status === 429) {
            this.errorMessageState = "Máy chủ đang đông, em thử lại sau ít phút nhé.";
          } else if (typeof errData.message === "string" && errData.message.trim()) {
            this.errorMessageState = errData.message.trim();
          } else {
            this.errorMessageState = "Máy chủ đọc đề tạm lỗi, đang đọc bằng giọng trình duyệt.";
          }
          this.notify();
        }
        return null;
      }
      // Đã nhận được header phản hồi 200 = thân audio đang tải về (cầu chì
      // 2 giai đoạn dùng tín hiệu này để chờ thêm thay vì cắt cứng).
      opts?.onResponse?.(res);
      // Server tự chuyển giọng mặc định Edge vì key hết lượt (429): vẫn phát
      // bình thường, chỉ nhắc nhẹ để học sinh biết (kèm nút mở hướng dẫn nạp key).
      // Thông báo hết lượt được mã hóa percent-encoding ở header (header
      // HTTP không chứa được tiếng Việt) — giải mã lại để hiển thị.
      const quotaNoticeRaw = res.headers.get("X-TTS-Notice");
      let quotaNotice: string | null = null;
      if (quotaNoticeRaw) {
        try {
          quotaNotice = decodeURIComponent(quotaNoticeRaw);
        } catch {
          quotaNotice = quotaNoticeRaw;
        }
      }
      const contentType = res.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        const data = await res.json();
        if (data.audioUrl) return { url: data.audioUrl, quotaNotice };
        return null;
      }
      const blob = await res.blob();
      return { url: URL.createObjectURL(blob), quotaNotice, blob };
    } catch (err: any) {
      if (err.name === "AbortError" || controller.signal.aborted) return null;
      return null;
    }
  }

  /**
   * Đợi lượt tải trước (prefetch) đang chạy cho cùng cacheKey xong, tối đa
   * tới khi cầu chì nổ: trả { url } khi âm thanh đã vào cache, null khi
   * cầu chì đã nổ (giọng trình duyệt đang đọc — lượt tải trước vẫn chạy
   * nền để lưu cache cho lần nghe lại) hoặc lượt tải trước thất bại.
   * Dừng đợi ngay khi người dùng chuyển câu / dừng đọc (stop() hủy cầu
   * chì) để không giữ lần đọc cũ chạy sau câu mới.
   */
  private async waitForInFlightAudio(
    cacheKey: string,
    fuseGeneration: number
  ): Promise<ServerAudioResult | null> {
    for (;;) {
      if (this.audioCache.has(cacheKey)) {
        return { url: this.audioCache.get(cacheKey)!, quotaNotice: null };
      }
      // Cầu chì đã nổ hoặc lần đọc này đã bị hủy/chuyển câu.
      if (this.instantVoiceFuseGeneration !== fuseGeneration) return null;
      // Lượt tải trước đã xong mà không có cache (lỗi máy chủ): dừng đợi.
      if (!this.inFlightCacheKeys.has(cacheKey)) return null;
      await new Promise((r) => setTimeout(r, 100));
    }
  }

  /**
   * Đọc câu hỏi thông minh — GIỌNG ĐỌC TỨC THÌ (thầy chốt 03/12/2026):
   * học sinh chọn chủ đề / chuyển câu là phải nghe đọc NGAY, không đợi gần
   * 1 phút như trước. Nguyên nhân cũ: phải đợi tải HẾT file âm thanh
   * (WAV Gemini ~75KB, MP3 Edge ~16KB) mới bắt đầu phát, mà mạng chậm
   * (0,39 KB/s trên điện thoại thầy) tải hết file mất hàng chục giây tới
   * hàng phút — cộng thêm cold start hàm serverless (~8 giây sau vài phút
   * không dùng) và đợi kiểm tra key máy chủ (tối đa 3 giây). Từ 04/12/2026
   * Gemini trả MP3 ~8KB nên tải nhanh hơn nhiều, cầu chì nới lên 6 giây.
   *
   * Cách sửa: đua âm thanh máy chủ với "cầu chì" 2 giai đoạn —
   * - Âm thanh máy chủ về kịp trong 6 giây (mạng nhanh, hàm ấm, hoặc MP3
   *   Gemini ~8KB tải xong trong ~5 giây trên mạng chậm): phát giọng
   *   Gemini/Edge đã chọn như cũ.
   * - Quá 6 giây mà fetch ĐÃ nhận được header (thân audio đang tải về):
   *   chờ thêm tối đa 6 giây nữa thay vì cắt cứng; mạng chậm (2g/slow-2g)
   *   thì giai đoạn 1 là 10 giây. Chỉ khi sau giai đoạn 1 chưa có phản hồi
   *   gì mới đọc NGAY bằng giọng trình duyệt (speechSynthesis, không cần
   *   tải gì nên bắt đầu trong tích tắc); request máy chủ vẫn chạy nền
   *   để lưu cache — bấm nghe lại thì phát giọng Gemini/Edge ngay.
   * - Âm thanh đã có trong cache phiên: phát ngay lập tức (0ms).
   * Không đợi kiểm tra key máy chủ nữa: máy chủ tự dùng key của nó khi tạo
   * âm thanh, nên request cứ gửi ngay.
   */
  public async speakQuestion(rawContent: string, questionPrefix?: string, lang: TtsLang = "vi") {
    if (typeof window === "undefined") return;

    // Mở khóa âm thanh NGAY trong cử chỉ bấm (xem unlockAudio): ở ẩn danh
    // MEI = 0 nên play() gọi sau khi fetch xong (ngoài cử chỉ) sẽ bị chặn.
    this.unlockAudio();

    // Chuyển câu: KHÔNG hủy lượt tải máy chủ của câu cũ (xem stop(false)
    // bên dưới) — lượt đó đã tốn quota từ lúc gửi, cứ để tải xong vào cache.
    // Hủy tải trước câu cũ để nhường suất cho câu đang đọc
    this.abortPrefetch();

    this.stop(false);
    this.errorMessageState = null;

    const normalizedContent = normalizeTextForSpeech(rawContent, lang);
    if (!normalizedContent) return;

    const fullText = questionPrefix
      ? `${questionPrefix} . ${normalizedContent}`
      : normalizedContent;

    const activeVoice = this.getActiveVoice();

    // 0. CÁC GIỌNG PHÁT NATIVE TRÊN THIẾT BỊ (Quốc Tuấn, Nam Minh, Hoài My...):
    // không cần mạng nên đọc ngay như cũ.
    if (
      activeVoice.id === "free_male" ||
      activeVoice.id.startsWith("browser_")
    ) {
      this.speakBrowserUtterance(fullText, activeVoice.gender, activeVoice.apiVoiceKey, lang);
      return;
    }

    // 1. Tính body yêu cầu âm thanh máy chủ theo giọng đã chọn.
    const apiKey = this.getActiveApiKey();
    const canUseKey = Boolean(apiKey || this.hasServerKeyFor(activeVoice.provider));
    const needsKey =
      activeVoice.provider === "gemini" ||
      activeVoice.provider === "fpt" ||
      activeVoice.provider === "openai";

    let serverBody: Record<string, unknown>;
    if (activeVoice.provider === "edge") {
      // Giọng Edge đã lưu mà sai ngôn ngữ của câu (vd đã lưu Hoài My mà đang
      // học môn Anh) thì đổi sang giọng Edge đúng ngôn ngữ, cùng giới tính.
      serverBody = {
        text: fullText,
        provider: "edge",
        voice: resolveEdgeVoice(activeVoice.apiVoiceKey, activeVoice.gender, lang),
        speed: this.speed,
        lang,
        style: this.getGeminiStyle(lang) || undefined,
      };
    } else if (activeVoice.id === "free_female") {
      serverBody = {
        text: fullText,
        provider: "free",
        voice: "google_stream_female",
        speed: this.speed,
        lang,
      };
    } else if (needsKey && canUseKey) {
      serverBody = {
        text: fullText,
        provider: activeVoice.provider,
        voice: activeVoice.apiVoiceKey,
        speed: this.speed,
        lang,
        style: this.getGeminiStyle(lang) || undefined,
        apiKey: apiKey,
      };
    } else {
      // Không có key (cả máy chủ lẫn cá nhân): giọng dự phòng Edge để học
      // sinh vẫn nghe được giọng máy chủ khi mạng nhanh; chỉ nhắc nạp key
      // khi đã chắc chắn không có key (kiểm tra key xong rồi).
      const edgeVoice = resolveEdgeVoice(undefined, activeVoice.gender, lang);
      serverBody = { text: fullText, provider: "edge", voice: edgeVoice, speed: this.speed, lang };
      if (this.serverKeysChecked && !canUseKey) {
        this.keyNoticeState = `Chưa có key cho giọng Gemini. Em bấm vào đây để lấy key miễn phí của riêng em (mất khoảng 2 phút), rồi dán vào ô dưới là nghe được giọng Gemini.`;
        this.notify();
      }
    }

    // 2. Âm thanh đã có trong cache phiên: phát ngay lập tức.
    // Cache theo giọng THỰC SỰ đã yêu cầu: khi chưa có key mà phải dùng
    // giọng mặc định Edge thay cho giọng Gemini đã chọn, âm thanh Edge
    // không được lưu dưới khóa của giọng Gemini (kẻo nghe lại câu đó vẫn
    // phát giọng Edge dù key đã có).
    const effectiveVoiceId =
      serverBody.provider === "edge" && activeVoice.provider !== "edge"
        ? activeVoice.gender === "male"
          ? "edge_namminh"
          : "edge_hoaimy"
        : activeVoice.id;
    // Cache theo ngôn ngữ + giọng THỰC SỰ đã yêu cầu: cùng 1 câu mà tiếng Anh
    // với tiếng Việt là 2 file âm thanh khác nhau, không được dùng chung khóa.
    const cacheKey = `${lang}_${effectiveVoiceId}_${this.speed}_${this.getGeminiStyle(lang)}_${fullText}`;
    if (this.audioCache.has(cacheKey)) {
      this.playAudioUrl(this.audioCache.get(cacheKey)!, activeVoice.gender, activeVoice.apiVoiceKey);
      return;
    }

    // 2b. Cache BỀN VỮNG trên thiết bị (IndexedDB — kế hoạch "Thanh Âm
    // Studio" §3.4): câu đã nghe rồi thì phát ngay, 0 lượt Gemini, kể cả
    // sau khi tắt app hay máy chủ khởi động lạnh (cache RAM máy chủ mất
    // khi cold start, cache bền vững Redis đang ngưng). Giới hạn 500ms:
    // IDB chậm/kẹt thì coi như trượt, đi tiếp đường fetch máy chủ, không
    // làm chậm việc đọc. speechGeneration: lần đọc mới hơn (hoặc stop())
    // làm lần đọc này hết hiệu lực thì bỏ qua kết quả IDB về muộn, tránh
    // phát nhầm câu cũ đè lên câu mới.
    const idbGeneration = this.speechGeneration;
    const idbHit = await Promise.race([
      getIdbAudio(cacheKey),
      new Promise<null>((resolve) => setTimeout(() => resolve(null), 500)),
    ]);
    if (idbHit && idbGeneration === this.speechGeneration) {
      const idbUrl = URL.createObjectURL(idbHit.blob);
      this.audioCache.set(cacheKey, idbUrl);
      this.playAudioUrl(idbUrl, activeVoice.gender, activeVoice.apiVoiceKey);
      return;
    }

    // 3. Đua âm thanh máy chủ với cầu chì 2 GIAI ĐOẠN (xem chú thích ở đầu hàm).
    this.currentSpeechCacheKey = cacheKey;
    this.isLoadingState = true;
    this.notify();

    const controller = new AbortController();
    this.currentAbortController = controller;

    let instantStarted = false;
    // fetch đã nhận header phản hồi 200 hay chưa (thân audio đang tải về):
    // fetchServerAudio báo qua onResponse (xem dưới).
    let headersReceived = false;
    // Số thế hệ cầu chì của lần đọc này: callback cũ không được nổ nhầm
    // sang lần đọc mới (xem instantVoiceFuseGeneration).
    const fuseGeneration = ++this.instantVoiceFuseGeneration;
    const fireBrowserVoice = () => {
      if (this.instantVoiceFuseGeneration !== fuseGeneration) return;
      this.instantVoiceFuseTimer = null;
      if (controller.signal.aborted) return;
      instantStarted = true;
      this.isLoadingState = false;
      this.notify();
      // Giọng trình duyệt đọc ngay; request máy chủ vẫn chạy nền để lưu cache.
      this.speakBrowserUtterance(fullText, activeVoice.gender, undefined, lang);
    };
    // Mạng chậm (2g/slow-2g) thì giai đoạn 1 là 10 giây thay vì 6 giây.
    let slowNetwork = false;
    try {
      const conn = (
        navigator as unknown as { connection?: { effectiveType?: string } }
      )?.connection;
      slowNetwork = conn?.effectiveType === "2g" || conn?.effectiveType === "slow-2g";
    } catch {}
    const stage1Ms = slowNetwork
      ? INSTANT_VOICE_FUSE_SLOW_NETWORK_MS
      : INSTANT_VOICE_FUSE_MS;
    this.instantVoiceFuseTimer = setTimeout(() => {
      if (this.instantVoiceFuseGeneration !== fuseGeneration) return;
      if (headersReceived) {
        // Đã có header = thân audio đang tải về: chờ thêm tối đa 6 giây nữa
        // thay vì cắt cứng (mạng chậm/cold start).
        this.instantVoiceFuseTimer = setTimeout(
          fireBrowserVoice,
          INSTANT_VOICE_FUSE_STAGE2_MS
        );
      } else {
        // Chưa có phản hồi gì sau giai đoạn 1: đọc giọng trình duyệt ngay.
        fireBrowserVoice();
      }
    }, stage1Ms);

    // addedByMe: chỉ lần đọc này mới được xóa cacheKey khỏi inFlightCacheKeys
    // (xem waitForInFlightAudio) — lượt tải trước đang chạy KHÔNG được xóa
    // sớm, kẻo 1 lượt tải trước khác cho cùng câu+giọng khởi động trùng.
    let addedByMe = false;
    try {
      // Nếu câu này đang được tải trước (prefetch) thì đợi lượt đó xong
      // thay vì gửi thêm 1 request trùng cho cùng 1 câu+giọng: prefetch
      // đã tốn quota, tải trùng vừa phí lượt vừa dễ 429.
      let result: ServerAudioResult | null = null;
      if (this.inFlightCacheKeys.has(cacheKey)) {
        result = await this.waitForInFlightAudio(cacheKey, fuseGeneration);
      }
      if (result === null && !instantStarted && !controller.signal.aborted) {
        // Không có prefetch đang chạy, hoặc prefetch thất bại mà cầu chì
        // chưa nổ: tải chính như cũ.
        this.inFlightCacheKeys.add(cacheKey);
        addedByMe = true;
        result = await this.fetchServerAudio(serverBody, controller, false, {
          onResponse: () => {
            headersReceived = true;
          },
        });
      }
      // Chỉ xóa cầu chì khi nó vẫn là của lần đọc này (lần đọc mới hơn đã
      // thay timer khác thì không được động vào).
      if (this.instantVoiceFuseGeneration === fuseGeneration && this.instantVoiceFuseTimer) {
        clearTimeout(this.instantVoiceFuseTimer);
        this.instantVoiceFuseTimer = null;
      }
      if (addedByMe) this.inFlightCacheKeys.delete(cacheKey);
      if (controller.signal.aborted) return;

      if (result) {
        // Chỉ lưu âm thanh THẬT (Gemini/Edge đúng giọng đã chọn) vào cache
        // phiên. Âm thanh dự phòng khi hết lượt (quotaNotice) KHÔNG được lưu
        // dưới khóa giọng Gemini — nếu không nghe lại vẫn ra giọng máy dù
        // key đã có lượt lại (kiểm chứng live 04/12/2026).
        if (!result.quotaNotice) {
          this.audioCache.set(cacheKey, result.url);
          // Lưu bền vững vào IndexedDB trên thiết bị để đọc lại phát ngay,
          // 0 lượt (xem 2b). Chỉ lưu âm thanh THẬT có blob (đường JSON
          // audioUrl không có blob nên không lưu được; âm thanh dự phòng
          // hết lượt cũng không lưu — xem chú thích ở trên).
          if (result.blob) {
            void putIdbAudio(cacheKey, result.blob, result.blob.type || "audio/mpeg");
          }
        }
        // Chỉ phát/nhắc khi lần đọc này vẫn là câu hiện tại: học sinh đã
        // chuyển câu khác thì chỉ lưu cache (để bấm nghe lại vẫn có giọng
        // máy chủ), không phát đè lên câu mới.
        const isCurrent = this.currentSpeechCacheKey === cacheKey;
        if (!instantStarted && isCurrent) {
          // Âm thanh máy chủ về kịp: phát giọng đã chọn.
          this.isLoadingState = false;
          if (result.quotaNotice) {
            this.keyNoticeState = result.quotaNotice;
          } else {
            this.keyNoticeState = null;
          }
          this.playAudioUrl(result.url, activeVoice.gender, activeVoice.apiVoiceKey);
        } else if (instantStarted && isCurrent && !this.browserVoiceStarted) {
          // Cầu chì đã nổ nhưng giọng trình duyệt CHƯA thực sự phát tiếng
          // (vd ẩn danh chưa có giọng lúc đó, hoặc utterance bị nuốt) -> phát
          // file máy chủ thay vì để im lặng. Giọng trình duyệt đã phát có
          // tiếng thì giữ nguyên hành vi không chen ngang.
          this.isLoadingState = false;
          if (result.quotaNotice) {
            this.keyNoticeState = result.quotaNotice;
          } else {
            this.keyNoticeState = null;
          }
          this.playAudioUrl(result.url, activeVoice.gender, activeVoice.apiVoiceKey);
        } else if (result.quotaNotice && isCurrent) {
          // Giọng trình duyệt đã đọc: chỉ lưu cache + nhắc nhẹ hết lượt key.
          this.keyNoticeState = result.quotaNotice;
          this.notify();
        } else if (isCurrent && !result.quotaNotice) {
          // Âm thanh thật về sau khi giọng trình duyệt đã đọc: xóa bảng nhắc
          // hết lượt cũ (nếu có) để lần sau không hiện sai.
          if (this.keyNoticeState !== null) {
            this.keyNoticeState = null;
            this.notify();
          }
        }
      } else if (!instantStarted && this.currentSpeechCacheKey === cacheKey) {
        // Máy chủ lỗi mà cầu chì chưa nổ (hiếm): đọc ngay bằng giọng trình duyệt.
        this.isLoadingState = false;
        this.speakBrowserUtterance(fullText, activeVoice.gender, undefined, lang);
      }
      // Chỉ xóa controller khi nó vẫn là của lần đọc này (lần đọc mới hơn đã
      // thay controller khác thì không được động vào).
      if (this.currentAbortController === controller) {
        this.currentAbortController = null;
      }
    } catch (err: any) {
      if (this.instantVoiceFuseGeneration === fuseGeneration && this.instantVoiceFuseTimer) {
        clearTimeout(this.instantVoiceFuseTimer);
        this.instantVoiceFuseTimer = null;
      }
      if (addedByMe) this.inFlightCacheKeys.delete(cacheKey);
      if (err.name === "AbortError" || controller.signal.aborted) return;
      if (this.currentAbortController === controller) {
        this.currentAbortController = null;
      }
      // Lần đọc cũ đã bị chuyển câu khác: không hiện lỗi hay đọc dự phòng
      // (câu mới tự lo phần đọc của nó).
      if (this.currentSpeechCacheKey !== cacheKey) return;
      this.isLoadingState = false;
      this.errorMessageState = `Lỗi giọng đọc: ${err.message}`;
      this.notify();
      if (!instantStarted) this.speakBrowserUtterance(fullText, activeVoice.gender, undefined, lang);
    }
  }

  /**
   * Tải trước (pre-fetch) âm thanh của câu hỏi — CHỈ LẤY TỪ CACHE, KHÔNG BAO
   * GIỜ TẠO MỚI TỐN LƯỢT (07/12/2026 — Sửa giọng đọc).
   *
   * Nguyên nhân chính hết lượt: quota chung 5 key ≈ 50 lượt/ngày, mà mỗi
   * câu xem qua tốn 2 lượt Gemini (1 đọc chính + 1 prefetch câu sau) nên
   * chỉ ~25 câu cho TOÀN TRƯỜNG/ngày — hết lượt trước 09:26 sáng thứ Hai là
   * gần như chắc chắn. Từ nay prefetch KHÔNG gửi request /api/tts mới: nó
   * chỉ kiểm tra cache phiên (câu đã có sẵn thì speakQuestion phát ngay,
   * 0 lượt) và bỏ qua trong mọi trường hợp còn lại. Lượt đọc chính vẫn
   * tốn 1 lượt/câu như cũ; câu sau không còn được chuẩn bị sẵn.
   *
   * TRADE-OFF (thầy đã biết): câu tiếp theo KHÔNG còn đọc ngay lần đầu khi
   * chuyển tới (chưa có cache) — học sinh bấm "Đọc lại" hoặc chờ tải nền:
   * lần đọc chính của câu đó vẫn chạy như thường, chỉ không có sẵn từ
   * trước. Đổi lại mỗi câu xem qua tối đa 1 lượt thay vì 2, quota chung
   * đủ cho ~50 câu/ngày thay vì ~25 câu.
   *
   * Giữ lại hàm + chữ ký để QuestionCard không phải sửa nhiều, và để sau
   * này nếu thầy thêm key/project thì bật lại prefetch có kiểm soát (vd chỉ
   * prefetch khi serverGeminiDailyRemaining còn nhiều) mà không đổi call-site.
   */
  public async prefetchQuestion(rawContent: string, questionPrefix?: string, lang: TtsLang = "vi") {
    if (typeof window === "undefined" || !this.isEnabled) return;
    // Không gửi request mới trong mọi trường hợp: chỉ "chạm" cache để
    // speakQuestion biết câu này đã sẵn (nó tự kiểm tra audioCache trước
    // khi fetch). Mọi đường tạo audio mới cho câu chưa có cache đều bị bỏ.
    void rawContent;
    void questionPrefix;
    void lang;
    return;
  }

  // Đợi danh sách giọng trình duyệt về (hồ sơ mới/ẩn danh getVoices() trống
  // lúc đầu, giọng chỉ về sau qua onvoiceschanged): poll mỗi 100ms, tối đa
  // timeoutMs. Không ghi đè onvoiceschanged (initBrowserVoices đã dùng) để
  // tránh xung đột.
  private waitForBrowserVoices(timeoutMs: number): Promise<void> {
    return new Promise((resolve) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        resolve();
        return;
      }
      const started = Date.now();
      const tick = () => {
        try {
          const voices = window.speechSynthesis.getVoices();
          if (voices && voices.length > 0) {
            this.browserVoices = voices;
            resolve();
            return;
          }
        } catch {}
        if (Date.now() - started >= timeoutMs) {
          resolve();
          return;
        }
        setTimeout(tick, 100);
      };
      tick();
    });
  }

  private getSharedAudio(): HTMLAudioElement {
    if (!this.sharedAudio) {
      this.sharedAudio = new Audio();
      this.sharedAudio.preload = "auto";
    }
    return this.sharedAudio;
  }

  private getSilentWavUrl(): string {
    if (this.silentWavUrl) return this.silentWavUrl;
    // WAV PCM 8kHz, 8-bit, mono, 800 mẫu im lặng (~0,1s). PCM 8-bit không dấu:
    // giá trị 128 = im lặng.
    const sampleCount = 800;
    const buf = new ArrayBuffer(44 + sampleCount);
    const v = new DataView(buf);
    const writeStr = (off: number, s: string) => {
      for (let i = 0; i < s.length; i++) v.setUint8(off + i, s.charCodeAt(i));
    };
    writeStr(0, "RIFF");
    v.setUint32(4, 36 + sampleCount, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    v.setUint32(16, 16, true);
    v.setUint16(20, 1, true); // PCM
    v.setUint16(22, 1, true); // mono
    v.setUint32(24, 8000, true); // sample rate
    v.setUint32(28, 8000, true); // byte rate
    v.setUint16(32, 1, true); // block align
    v.setUint16(34, 8, true); // bits per sample
    writeStr(36, "data");
    v.setUint32(40, sampleCount, true);
    for (let i = 0; i < sampleCount; i++) v.setUint8(44 + i, 128);
    this.silentWavUrl = URL.createObjectURL(new Blob([buf], { type: "audio/wav" }));
    return this.silentWavUrl;
  }

  // "Mở khóa" âm thanh NGAY trong cử chỉ bấm của người dùng (gọi đầu
  // speakQuestion / testVoice): phát 1 đoạn im lặng trên element dùng chung
  // để lần play() thật sau đó (sau khi fetch xong, ngoài cử chỉ) được phép
  // ngay cả khi MEI = 0 (cửa sổ ẩn danh). Không có cử chỉ (vd tự đọc khi
  // vừa mở trang) thì play() im lặng có thể bị chặn — khi đó giọng trình
  // duyệt (không bị chặn autoplay) là đường dự phòng.
  private unlockAudio() {
    if (typeof window === "undefined") return;
    try {
      const el = this.getSharedAudio();
      const silentUrl = this.getSilentWavUrl();
      el.src = silentUrl;
      void el
        .play()
        .then(() => {
          // Chỉ tạm dừng đoạn im lặng nếu element VẪN đang giữ nó: khi cache
          // trúng (RAM/IndexedDB), playAudioUrl phát file thật ngay sau
          // unlock — pause() mù ở đây sẽ tắt tiếng file thật, nghe im hẳn
          // dù máy chủ đã trả âm thanh (thầy báo 11/12/2026).
          if (el.src === silentUrl) {
            try {
              el.pause();
              el.currentTime = 0;
            } catch {}
          }
        })
        .catch(() => {});
    } catch {}
  }

  /**
   * Phát âm thanh qua thẻ HTMLAudioElement
   */
  private playAudioUrl(url: string, gender?: VoiceGender, voiceKey?: string) {
    this.stop();

    // Phát bằng element dùng chung đã "mở khóa" trong cú bấm (xem unlockAudio):
    // tạo Audio mới mỗi lần thì ở ẩn danh (MEI = 0) play() bị chặn khi file
    // về muộn hơn ~5 giây sau cú bấm.
    const audio = this.getSharedAudio();
    audio.src = url;
    this.currentAudio = audio;
    audio.playbackRate = this.speed;

    audio.onplay = () => {
      this.isSpeakingState = true;
      this.isPausedState = false;
      this.notify();
    };

    audio.onended = () => {
      this.isSpeakingState = false;
      this.isPausedState = false;
      this.currentAudio = null;
      this.notify();
    };

    audio.onerror = (e) => {
      console.warn("[TTS Audio Element Error]:", e);
      this.isSpeakingState = false;
      this.isPausedState = false;
      this.currentAudio = null;
      this.notify();
    };

    audio.play().catch((err) => {
      console.warn("[TTS Audio Autoplay Prevented]:", err);
      this.isSpeakingState = false;
      // Tự đọc khi mở câu (không có cú bấm) có thể bị trình duyệt chặn
      // phát: hiện rõ để học sinh bấm Đọc lại (cú bấm mở khóa được) thay
      // vì im lặng không biết vì sao (thầy báo im hẳn 11/12/2026).
      if (err?.name === "NotAllowedError") {
        this.errorMessageState =
          "Trình duyệt chặn tự phát tiếng — em bấm nút Đọc lại để nghe nhé.";
      }
      this.notify();
    });
  }

  /**
   * Hủy giọng trình duyệt đang đọc — CHỈ khi thực sự có giọng đang đọc/chờ
   * (speaking/pending). cancel() vô cớ trên Chrome/Android làm các lần
   * speak() sau đó bị câm: utterance bị nuốt, không phát tiếng cho tới khi
   * tải lại trang (thầy báo nghe lại bị im lặng 04/12/2026). Lần đọc cũ
   * đang chờ phát (chưa speak) thì không cần cancel — bộ đếm speechGeneration
   * đã ngăn nó phát đè lên câu mới.
   */
  private cancelBrowserSpeech() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const synth = window.speechSynthesis;
    if (synth.speaking || synth.pending) {
      synth.cancel();
      this.lastBrowserCancelAt = Date.now();
    }
  }

  /**
   * Phát âm qua Web Speech API (Trình duyệt) với phân biệt Nam/Nữ rõ rệt
   */
  private speakBrowserUtterance(text: string, forceGender?: VoiceGender, specificVoiceName?: string, lang: TtsLang = "vi") {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    const currentGender = forceGender || this.gender;

    this.cancelBrowserSpeech();
    this.browserVoiceStarted = false;

    // Sau cancel() phải đợi đủ nhịp rồi mới speak(): Chrome/Android nuốt
    // utterance gọi quá sớm sau cancel() (nghe lại bị im lặng). Bình thường
    // vẫn chỉ đợi 100ms như cũ; nếu vừa cancel xong thì đợi tới khi đủ 300ms
    // kể từ lúc cancel.
    const sinceCancel = Date.now() - this.lastBrowserCancelAt;
    const delay =
      this.lastBrowserCancelAt > 0 ? Math.max(100, 300 - sinceCancel) : 100;

    // Chống đọc câu cũ đè câu mới: nếu stop()/chuyển câu xảy ra trong lúc
    // chờ này thì bỏ qua lần đọc đã lên lịch.
    const generation = this.speechGeneration;
    setTimeout(async () => {
      if (generation !== this.speechGeneration) return;
      // Hồ sơ mới/ẩn danh: getVoices() lúc đầu TRỐNG, giọng chỉ về sau qua
      // onvoiceschanged — đợi tối đa 2 giây cho giọng về rồi mới đọc; hết
      // thời gian vẫn chưa có giọng thì đọc không kèm giọng như cũ (Chrome
      // có thể bỏ qua -> im lặng, nhưng file máy chủ về muộn sẽ được phát
      // thay, xem speakQuestion).
      await this.waitForBrowserVoices(2000);
      if (generation !== this.speechGeneration) return;
      // Thử phát tối đa 2 lần: Chrome/Android đôi khi vẫn nuốt utterance
      // ngay sau cancel() (không onstart, không tiếng) — phát hiện bằng
      // watchdog rồi thử lại với utterance MỚI (utterance đã bị nuốt thì
      // phát lại cũng không lên tiếng).
      let started = false;
      const trySpeak = (attempt: number) => {
        if (generation !== this.speechGeneration) return;
        try {
          // Gỡ kẹt hàng đợi sau cancel() trước mỗi lần speak: resume() là
          // no-op khi máy không bị tạm dừng, nhưng mở lại hàng đợi đã kẹt.
          try {
            window.speechSynthesis.resume();
          } catch {}

          const utterance = new SpeechSynthesisUtterance(text);
          const { voice, isNativeMale } = this.getBestBrowserVoice(currentGender, specificVoiceName, lang);

          if (voice) {
            utterance.voice = voice;
            utterance.lang = voice.lang || (lang === "en" ? "en-US" : "vi-VN");
          } else {
            utterance.lang = lang === "en" ? "en-US" : "vi-VN";
          }

          if (lang === "en") {
            // Câu tiếng Anh: cao độ + tốc độ trung tính — KHÔNG dùng mẹo hạ
            // pitch 0.55 của tiếng Việt (giọng Việt đọc tiếng Anh đã tệ, hạ
            // pitch nữa càng khó nghe).
            utterance.pitch = 1;
            utterance.rate = this.speed;
          } else if (currentGender === "female") {
            utterance.pitch = 1.05;
            utterance.rate = this.speed;
          } else {
            utterance.pitch = isNativeMale ? 0.98 : 0.55;
            utterance.rate = this.speed * 0.90;
          }

          utterance.onstart = () => {
            started = true;
            this.browserVoiceStarted = true;
            this.isSpeakingState = true;
            this.isPausedState = false;
            this.notify();
          };

          utterance.onend = () => {
            this.isSpeakingState = false;
            this.isPausedState = false;
            this.currentUtterance = null;
            this.notify();
          };

          utterance.onerror = (e) => {
            if (e.error !== "interrupted" && e.error !== "canceled") {
              console.warn("TTS SpeechSynthesis warning:", e.error);
            }
            this.isSpeakingState = false;
            this.isPausedState = false;
            this.currentUtterance = null;
            this.notify();
          };

          this.currentUtterance = utterance;
          window.speechSynthesis.speak(utterance);
          // Watchdog: 800ms sau mà chưa onstart, máy cũng không báo đang
          // đọc/chờ, và lần đọc này vẫn là câu hiện tại -> utterance đã bị
          // nuốt, thử lại 1 lần với utterance mới.
          setTimeout(() => {
            if (generation !== this.speechGeneration) return;
            if (started) return;
            if (this.currentUtterance !== utterance) return;
            if (window.speechSynthesis.speaking || window.speechSynthesis.pending) return;
            if (attempt < 2) trySpeak(attempt + 1);
          }, 800);
        } catch (err) {
          console.warn("SpeechSynthesis error:", err);
        }
      };
      trySpeak(1);
    }, delay);
  }

  private getBestBrowserVoice(
    gender: VoiceGender,
    specificVoiceName?: string,
    lang: TtsLang = "vi"
  ): {
    voice: SpeechSynthesisVoice | null;
    isNativeMale: boolean;
  } {
    if (typeof window !== "undefined") {
      const liveVoices = window.speechSynthesis.getVoices();
      if (liveVoices.length > 0) {
        this.browserVoices = liveVoices;
      }
    }

    // Giọng chỉ định theo tên (vd giọng máy đã lưu) chỉ dùng khi đúng ngôn
    // ngữ của câu — giọng Việt đã lưu không được đọc câu tiếng Anh.
    if (specificVoiceName && specificVoiceName !== "native_male") {
      const exact = this.browserVoices.find((v) =>
        v.name.toLowerCase().includes(specificVoiceName.toLowerCase())
      );
      if (exact) {
        const exactLang = exact.lang.toLowerCase();
        const langMatches =
          lang === "en" ? exactLang.startsWith("en") : exactLang.startsWith("vi");
        if (langMatches) {
          const isMale = /nam|minh|male|an|huy/i.test(exact.name);
          return { voice: exact, isNativeMale: lang === "vi" && isMale };
        }
      }
    }

    // Chọn trong nhóm giọng đúng ngôn ngữ của câu: câu tiếng Anh mà lấy
    // giọng vi-VN là nguyên nhân "giọng máy nghe rất tệ" (thầy báo 04/12).
    const prefix = lang === "en" ? "en" : "vi";
    const langVoices = this.browserVoices.filter((v) =>
      v.lang.toLowerCase().startsWith(prefix)
    );

    if (langVoices.length === 0) {
      // Thiết bị không có giọng đúng ngôn ngữ: dùng giọng mặc định của máy
      // thay vì không đọc gì — utterance.lang vẫn đặt theo ngôn ngữ câu.
      const fallback = this.browserVoices.find((v) => v.default) || this.browserVoices[0] || null;
      return { voice: fallback, isNativeMale: false };
    }

    if (lang === "en") {
      if (gender === "female") {
        const female = langVoices.find((v) =>
          /female|aria|zira|jenny|samantha|google us english/i.test(v.name)
        );
        return { voice: female || langVoices[0], isNativeMale: false };
      }
      const male = langVoices.find((v) =>
        /male|guy|david|mark|google uk english male/i.test(v.name)
      );
      return { voice: male || langVoices[0], isNativeMale: false };
    }

    if (gender === "female") {
      const female = langVoices.find((v) =>
        /hoaimy|female|nữ|linh|lan|mai|my/i.test(v.name)
      );
      return { voice: female || langVoices[0], isNativeMale: false };
    } else {
      const nativeMale = langVoices.find((v) =>
        /namminh|nam|minh|male|an|huy|khoa/i.test(v.name)
      );
      if (nativeMale) {
        return { voice: nativeMale, isNativeMale: true };
      }
      return { voice: langVoices[0], isNativeMale: false };
    }
  }

  /**
   * Dừng phát âm thanh ngay lập tức
   */
  public stop(abortFetch = true) {
    // Hủy cầu chì giọng tức thì của câu cũ (tránh đọc câu cũ đè lên câu mới
    // khi học sinh chuyển câu nhanh) và đánh dấu hết hiệu lực mọi lần đọc
    // trình duyệt đang chờ phát (xem speechGeneration).
    if (this.instantVoiceFuseTimer) {
      clearTimeout(this.instantVoiceFuseTimer);
      this.instantVoiceFuseTimer = null;
    }
    // Vô hiệu mọi callback cầu chì (giai đoạn 1/2) của lần đọc cũ.
    this.instantVoiceFuseGeneration++;
    this.speechGeneration++;
    this.currentSpeechCacheKey = null;

    // Mặc định hủy cả request tải âm thanh đang chạy. Riêng khi chuyển câu
    // (speakQuestion gọi stop(false)): KHÔNG hủy lượt tải máy chủ của câu cũ
    // — lượt đó đã tốn quota từ lúc gửi nên hủy cũng không lấy lại được, cứ
    // để nó tải xong vào cache để bấm nghe lại vẫn có giọng máy chủ.
    if (abortFetch && this.currentAbortController) {
      this.currentAbortController.abort();
      this.currentAbortController = null;
    }

    // Hủy cả request tải trước đang chạy
    this.abortPrefetch();

    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
      this.currentAudio = null;
    }

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      // Chỉ cancel khi thực sự có giọng đang đọc/chờ (xem cancelBrowserSpeech):
      // cancel() vô cớ làm các lần speak() sau bị câm trên Chrome/Android.
      this.cancelBrowserSpeech();
    }

    this.isSpeakingState = false;
    this.isPausedState = false;
    this.isLoadingState = false;
    this.currentUtterance = null;
    this.browserVoiceStarted = false;
    this.notify();
  }

  public pause() {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.isPausedState = true;
      this.notify();
    } else if (typeof window !== "undefined" && "speechSynthesis" in window) {
      if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
        window.speechSynthesis.pause();
        this.isPausedState = true;
        this.notify();
      }
    }
  }

  public resume() {
    if (this.currentAudio) {
      this.currentAudio.play();
      this.isPausedState = false;
      this.notify();
    } else if (typeof window !== "undefined" && "speechSynthesis" in window) {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
        this.isPausedState = false;
        this.notify();
      }
    }
  }

  /**
   * Thử giọng phát âm mẫu trong modal cài đặt
   */
  public async testVoice(voiceId?: string): Promise<{ success: boolean; message?: string }> {
    // Nghe thử cũng bấm trong cử chỉ: mở khóa âm thanh ngay để file mẫu về
    // muộn vẫn phát được ở ẩn danh (MEI = 0).
    this.unlockAudio();
    const targetVoice = voiceId
      ? VOICE_OPTIONS.find((v) => v.id === voiceId) || this.getActiveVoice()
      : this.getActiveVoice();

    const sampleText =
      targetVoice.provider === "edge"
        ? targetVoice.gender === "male"
          ? "Chào bạn! Tôi là Nam Minh, giọng đọc trí tuệ nhân tạo Microsoft Edge Neural. Chúc bạn ôn thi tốt nghiệp THPT Quốc Gia đạt điểm tuyệt đối!"
          : "Chào bạn! Tôi là Hoài My, giọng đọc trí tuệ nhân tạo Microsoft Edge Neural. Rất vui được đồng hành cùng bạn ôn luyện đề thi hôm nay!"
        : targetVoice.region === "mientay"
        ? "Dạ chào bạn! Đây là giọng đọc Miền Tây Nam Bộ ấm áp, chúc bạn ôn thi tốt nghiệp Trung học Phổ thông đạt điểm cao nghen!"
        : targetVoice.region === "mienbac"
        ? "Chào bạn! Đây là giọng đọc phát thanh viên truyền cảm, chúc bạn ôn thi môn Tin học đạt kết quả xuất sắc nhất!"
        : targetVoice.provider === "gemini"
        ? targetVoice.gender === "male"
          ? "Chào bạn! Đây là giọng Nam trí tuệ nhân tạo Google Gemini 3.8 Flash TTS, chúc bạn ôn thi đạt kết quả tốt nhất."
          : "Chào bạn! Đây là giọng Nữ trí tuệ nhân tạo Google Gemini 3.8 Flash TTS, chúc bạn ôn thi đạt kết quả tốt nhất."
        : targetVoice.gender === "male"
        ? "Chào bạn! Đây là giọng Nam trầm ấm, dứt khoát, sẵn sàng đồng hành cùng bạn ôn thi tốt nghiệp THPT."
        : "Chào bạn! Đây là giọng Nữ dịu dàng, trong trẻo, sẵn sàng đồng hành cùng bạn ôn thi tốt nghiệp THPT.";

    this.stop();

    // 0. Giọng Microsoft Edge Neural AI -> Không cần Key, phát trực tiếp từ /api/tts
    if (targetVoice.provider === "edge") {
      this.isLoadingState = true;
      this.notify();
      try {
        const res = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: sampleText,
            provider: "edge",
            voice: targetVoice.apiVoiceKey,
            speed: this.speed,
          }),
        });

        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(err.message || `Lỗi phản hồi (${res.status})`);
        }

        const blob = await res.blob();
        const finalAudioUrl = URL.createObjectURL(blob);
        this.isLoadingState = false;
        this.playAudioUrl(finalAudioUrl, targetVoice.gender, targetVoice.apiVoiceKey);
        return { success: true };
      } catch (err: any) {
        this.isLoadingState = false;
        this.notify();
        return { success: false, message: err.message };
      }
    }

    // 1. Giọng Native Trên Thiết Bị (Quốc Tuấn, Nam Minh, Hoài My...)
    if (targetVoice.id === "free_male" || targetVoice.id.startsWith("browser_")) {
      this.speakBrowserUtterance(sampleText, targetVoice.gender, targetVoice.apiVoiceKey);
      return { success: true };
    }

    // 2. Giọng Nữ Miễn Phí -> Phát Google Stream MP3
    if (targetVoice.id === "free_female") {
      this.isLoadingState = true;
      this.notify();
      try {
        const res = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: sampleText,
            provider: "free",
            voice: "google_stream_female",
            speed: this.speed,
          }),
        });

        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(err.message || `Lỗi phản hồi (${res.status})`);
        }

        const blob = await res.blob();
        const finalAudioUrl = URL.createObjectURL(blob);
        this.isLoadingState = false;
        this.playAudioUrl(finalAudioUrl, "female", "google_stream_female");
        return { success: true };
      } catch (err: any) {
        this.isLoadingState = false;
        this.notify();
        return { success: false, message: err.message };
      }
    }

    // 3. Giọng Gemini, FPT.AI hoặc OpenAI Studio
    const apiKey =
      targetVoice.provider === "gemini"
        ? this.getActiveApiKey()
        : targetVoice.provider === "fpt"
        ? this.fptApiKey
        : this.openaiApiKey;

    const canUseKey = Boolean(apiKey || this.hasServerKeyFor(targetVoice.provider));

    if (!canUseKey) {
      const provName =
        targetVoice.provider === "gemini"
          ? "Google Gemini AI"
          : targetVoice.provider.toUpperCase();
      return {
        success: false,
        message: `Chưa có API Key cho ${provName} nên chưa nghe thử được giọng ${targetVoice.name}. Giọng mặc định (Edge Hoài My/Nam Minh) không cần key và vẫn dùng được — xem mục "Lấy key Gemini miễn phí" ngay trong bảng này để lấy key.`,
      };
    }

    this.isLoadingState = true;
    this.notify();

    try {
      // Giọng Gemini: nghe thử qua /api/tts/preview (câu mẫu + phong cách đã chọn).
      const isGeminiTest = targetVoice.provider === "gemini";
      const res = await fetch(isGeminiTest ? "/api/tts/preview" : "/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          isGeminiTest
            ? {
                voice: targetVoice.apiVoiceKey,
                style: this.getGeminiStyle() || undefined,
                text: sampleText,
                apiKey: apiKey,
              }
            : {
                text: sampleText,
                provider: targetVoice.provider,
                voice: targetVoice.apiVoiceKey,
                speed: this.speed,
                apiKey: apiKey,
              }
        ),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || `Lỗi phản hồi (${res.status})`);
      }

      const contentType = res.headers.get("content-type") || "";
      let finalAudioUrl = "";

      if (contentType.includes("application/json")) {
        const data = await res.json();
        finalAudioUrl = data.audioUrl;
      } else {
        const blob = await res.blob();
        finalAudioUrl = URL.createObjectURL(blob);
      }

      this.isLoadingState = false;
      this.playAudioUrl(finalAudioUrl, targetVoice.gender, targetVoice.apiVoiceKey);
      return { success: true };
    } catch (err: any) {
      this.isLoadingState = false;
      this.notify();
      return { success: false, message: err.message };
    }
  }
}

// Khởi tạo Singleton duy nhất toàn ứng dụng
export const ttsManager = new TTSManager();
