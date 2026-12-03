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

import { buildGeminiStyle } from "@/lib/geminiTts";

export type TTSProvider = "edge" | "free" | "gemini" | "fpt" | "openai" | "google" | "browser";
export type VoiceGender = "female" | "male";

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
  errorMessage?: string | null;
  keyNotice?: string | null;
}

type TTSListener = (state: TTSState) => void;

/**
 * Chuẩn hoá văn bản đề bài trước khi đọc (Text Normalization)
 */
export function normalizeTextForSpeech(text: string): string {
  if (!text) return "";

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
  // Tải trước bị hoãn lại khi câu hiện tại đang tải (xem prefetchQuestion):
  // tự chạy ngay khi hàng đợi rỗng, thay vì tranh suất với câu đang đọc.
  private pendingPrefetch: { rawContent: string; questionPrefix?: string } | null = null;
  // Promise của lần kiểm tra key máy chủ (xem checkServerKeys): câu hỏi đầu
  // tiên sau khi chọn chủ đề phải đợi nó xong mới biết có key Gemini hay không,
  // nếu không sẽ đọc nhầm bằng giọng Edge dự phòng.
  private serverKeysPromise: Promise<void> | null = null;

  constructor() {
    if (typeof window !== "undefined") {
      this.loadConfigFromStorage();
      this.initBrowserVoices();
      this.serverKeysPromise = this.checkServerKeys();
      this.warmupTts();
      this.warmupSocratic();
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
      }).catch(() => {});
    } catch {}
  }

  /**
   * Đợi kết quả kiểm tra key máy chủ (tối đa 3 giây) trước khi quyết định
   * dùng giọng Gemini hay rơi về Edge: nếu chưa đợi mà key máy chủ đã có,
   * câu đầu tiên sẽ đọc nhầm bằng giọng Edge. Quá 3 giây thì cứ đọc tiếp
   * với thông tin hiện có để không bắt học sinh đợi lâu.
   */
  private async waitForServerKeys(): Promise<void> {
    if (!this.serverKeysPromise) return;
    await Promise.race([
      this.serverKeysPromise,
      new Promise((resolve) => setTimeout(resolve, 3000)),
    ]);
  }

  private async checkServerKeys() {
    try {
      const res = await fetch("/api/tts/status");
      if (res.ok) {
        const data = await res.json();
        this.hasServerFptKey = Boolean(data.hasServerFptKey);
        this.hasServerOpenaiKey = Boolean(data.hasServerOpenaiKey);
        this.hasServerGeminiKey = Boolean(data.hasServerGeminiKey);
        this.notify();
      }
    } catch {
      // Ignored
    }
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
        this.provider = "edge";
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
      hasServerKey: this.provider === "fpt" ? this.hasServerFptKey : this.hasServerOpenaiKey,
      hasServerGeminiKey: this.hasServerGeminiKey,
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

  // Chỉ thị style cho Gemini 3.8 TTS, ghép từ vùng miền + nhịp độ đã chọn.
  public getGeminiStyle(): string {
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
        localStorage.setItem("thpt_tts_google_key", this.googleApiKey);
        if (this.googleApiKey) {
          localStorage.setItem("custom_gemini_api_key", this.googleApiKey);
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
        localStorage.setItem("thpt_tts_google_key", trimmed);
        if (trimmed) localStorage.setItem("custom_gemini_api_key", trimmed);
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
   *   dễ bị 429 rồi thử lại, làm chậm chính câu học sinh đang nghe. Lần tải
   *   trước bị hoãn sẽ tự chạy khi hàng đợi rỗng (xem pendingPrefetch).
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
      // Hàng đợi vừa rỗng mà có lần tải trước đang chờ -> chạy nó ngay để
      // câu tiếp theo vẫn được chuẩn bị sẵn, nhưng không tranh với câu hiện tại.
      if (this.activeTtsRequests === 0 && this.pendingPrefetch) {
        const pending = this.pendingPrefetch;
        this.pendingPrefetch = null;
        void this.prefetchQuestion(pending.rawContent, pending.questionPrefix);
      }
    }
  }

  /**
   * Đọc câu hỏi thông minh
   */
  public async speakQuestion(rawContent: string, questionPrefix?: string) {
    if (typeof window === "undefined") return;

    if (this.currentAbortController) {
      this.currentAbortController.abort();
      this.currentAbortController = null;
    }
    // Hủy tải trước câu cũ để nhường suất cho câu đang đọc
    this.abortPrefetch();
    // Bắt đầu đọc câu mới thì lần tải trước đang chờ của câu cũ không còn ý nghĩa.
    this.pendingPrefetch = null;

    this.stop();
    this.errorMessageState = null;

    const normalizedContent = normalizeTextForSpeech(rawContent);
    if (!normalizedContent) return;

    const fullText = questionPrefix
      ? `${questionPrefix} . ${normalizedContent}`
      : normalizedContent;

    const activeVoice = this.getActiveVoice();

    // 0. GIỌNG MICROSOFT EDGE NEURAL AI (100% MIỄN PHÍ - PHÒNG THU ĐỈNH CAO - KHÔNG CẦN KEY)
    if (activeVoice.provider === "edge") {
      const cacheKey = `${activeVoice.id}_${this.speed}_${this.getGeminiStyle()}_${fullText}`;
      if (this.audioCache.has(cacheKey)) {
        this.playAudioUrl(this.audioCache.get(cacheKey)!, activeVoice.gender, activeVoice.apiVoiceKey);
        return;
      }

      this.isLoadingState = true;
      this.notify();

      const controller = new AbortController();
      this.currentAbortController = controller;

      try {
        const res = await this.postTts(
          {
            text: fullText,
            provider: "edge",
            voice: activeVoice.apiVoiceKey,
            speed: this.speed,
            style: this.getGeminiStyle() || undefined,
          },
          controller.signal,
          false
        );

        if (controller.signal.aborted) return;
        if (!res) throw new Error("Hệ thống giọng đọc đang bận, vui lòng thử lại.");
        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          // Server báo hết chuỗi fallback -> tự đọc bằng giọng trình duyệt
          if (errData.fallback === "browser") {
            this.isLoadingState = false;
            this.currentAbortController = null;
            this.speakBrowserUtterance(fullText, activeVoice.gender);
            return;
          }
          throw new Error(errData.message || `Lỗi API (${res.status})`);
        }

        const blob = await res.blob();
        const finalAudioUrl = URL.createObjectURL(blob);
        if (controller.signal.aborted) return;

        this.audioCache.set(cacheKey, finalAudioUrl);
        this.isLoadingState = false;
        this.currentAbortController = null;
        this.playAudioUrl(finalAudioUrl, activeVoice.gender, activeVoice.apiVoiceKey);
      } catch (err: any) {
        if (err.name === "AbortError" || controller.signal.aborted) return;
        this.isLoadingState = false;
        this.currentAbortController = null;
        this.errorMessageState = `Lỗi giọng đọc Edge: ${err.message}`;
        this.notify();
      }
      return;
    }

    // 1. CÁC GIỌNG PHÁT NATIVE TRÊN THIẾT BỊ (Quốc Tuấn, Nam Minh, Hoài My...)
    if (
      activeVoice.id === "free_male" ||
      activeVoice.id.startsWith("browser_")
    ) {
      this.speakBrowserUtterance(fullText, activeVoice.gender, activeVoice.apiVoiceKey);
      return;
    }

    // 2. GIỌNG NỮ MIỄN PHÍ: Phát qua Google Stream MP3 (có RAM Cache 0ms)
    if (activeVoice.id === "free_female") {
      const cacheKey = `free_female_${this.speed}_${this.getGeminiStyle()}_${fullText}`;
      if (this.audioCache.has(cacheKey)) {
        this.playAudioUrl(this.audioCache.get(cacheKey)!, "female", "google_stream_female");
        return;
      }

      this.isLoadingState = true;
      this.notify();

      const controller = new AbortController();
      this.currentAbortController = controller;

      try {
        const res = await this.postTts(
          {
            text: fullText,
            provider: "free",
            voice: "google_stream_female",
            speed: this.speed,
          },
          controller.signal,
          false
        );

        if (controller.signal.aborted) return;
        if (!res) throw new Error("Hệ thống giọng đọc đang bận, vui lòng thử lại.");
        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          // Server báo hết chuỗi fallback -> tự đọc bằng giọng trình duyệt
          if (errData.fallback === "browser") {
            this.isLoadingState = false;
            this.currentAbortController = null;
            this.speakBrowserUtterance(fullText, "female");
            return;
          }
          throw new Error(errData.message || `Lỗi API (${res.status})`);
        }

        const blob = await res.blob();
        const finalAudioUrl = URL.createObjectURL(blob);
        if (controller.signal.aborted) return;

        this.audioCache.set(cacheKey, finalAudioUrl);
        this.isLoadingState = false;
        this.currentAbortController = null;
        this.playAudioUrl(finalAudioUrl, "female", "google_stream_female");
      } catch (err: any) {
        if (err.name === "AbortError" || controller.signal.aborted) return;
        this.isLoadingState = false;
        this.currentAbortController = null;
        this.errorMessageState = `Lỗi phát âm: ${err.message}`;
        this.notify();
        this.speakBrowserUtterance(fullText, "female");
      }
      return;
    }

    // 3. GIỌNG GEMINI AI, FPT.AI HOẶC OPENAI STUDIO: Có thể dùng Key người dùng hoặc Key máy chủ
    // Đợi kiểm tra key máy chủ xong (tối đa 3 giây) để câu đầu tiên không đọc
    // nhầm bằng giọng Edge khi key Gemini thật ra đã có trên máy chủ.
    await this.waitForServerKeys();
    const apiKey = this.getActiveApiKey();
    const canUseKey = Boolean(apiKey || this.hasServerKeyFor(activeVoice.provider));

    if (!canUseKey) {
      // Không có key (cả máy chủ lẫn cá nhân): VẪN đọc bằng giọng mặc định Edge
      // để học sinh làm bài bình thường; chỉ nhắc nhẹ nạp key (kèm nút mở hướng dẫn).
      const edgeVoice =
        activeVoice.gender === "male" ? "vi-VN-NamMinhNeural" : "vi-VN-HoaiMyNeural";
      const edgeVoiceName = activeVoice.gender === "male" ? "Nam Minh" : "Hoài My";
      this.keyNoticeState = `Chưa có key cho giọng Gemini. Em bấm vào đây để lấy key miễn phí của riêng em (mất khoảng 2 phút), rồi dán vào ô dưới là nghe được giọng Gemini.`;
      this.notify();
      try {
        const res = await this.postTts(
          { text: fullText, provider: "edge", voice: edgeVoice, speed: this.speed },
          undefined,
          false
        );
        if (res && res.ok) {
          const blob = await res.blob();
          this.playAudioUrl(URL.createObjectURL(blob), activeVoice.gender, edgeVoice);
        } else {
          this.speakBrowserUtterance(fullText, activeVoice.gender);
        }
      } catch {
        this.speakBrowserUtterance(fullText, activeVoice.gender);
      }
      return;
    }

    const cacheKey = `${activeVoice.id}_${this.speed}_${this.getGeminiStyle()}_${fullText}`;
    if (this.audioCache.has(cacheKey)) {
      this.playAudioUrl(this.audioCache.get(cacheKey)!, activeVoice.gender, activeVoice.apiVoiceKey);
      return;
    }

    this.isLoadingState = true;
    this.notify();

    const controller = new AbortController();
    this.currentAbortController = controller;

    try {
      const res = await this.postTts(
        {
          text: fullText,
          provider: activeVoice.provider,
          voice: activeVoice.apiVoiceKey,
          speed: this.speed,
          style: this.getGeminiStyle() || undefined,
          apiKey: apiKey,
        },
        controller.signal,
        false
      );

      if (controller.signal.aborted) return;

      if (!res) throw new Error("Hệ thống giọng đọc đang bận, vui lòng thử lại.");
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        // Server báo hết chuỗi fallback -> tự đọc bằng giọng trình duyệt
        if (errData.fallback === "browser") {
          this.isLoadingState = false;
          this.currentAbortController = null;
          this.speakBrowserUtterance(fullText, activeVoice.gender);
          return;
        }
        throw new Error(errData.message || `Lỗi API (${res.status})`);
      }

      // Server tự chuyển giọng mặc định Edge vì key hết lượt (429): vẫn phát
      // bình thường, chỉ nhắc nhẹ để học sinh biết (kèm nút mở hướng dẫn nạp key).
      const quotaNotice = res.headers.get("X-TTS-Notice");

      const contentType = res.headers.get("content-type") || "";
      let finalAudioUrl = "";

      if (contentType.includes("application/json")) {
        const data = await res.json();
        if (data.audioUrl) {
          finalAudioUrl = data.audioUrl;
        } else {
          throw new Error(data.message || "Không nhận được audio URL.");
        }
      } else {
        const blob = await res.blob();
        finalAudioUrl = URL.createObjectURL(blob);
      }

      if (controller.signal.aborted) return;

      this.audioCache.set(cacheKey, finalAudioUrl);
      this.isLoadingState = false;
      this.currentAbortController = null;
      if (quotaNotice) {
        this.keyNoticeState = quotaNotice;
      } else {
        this.keyNoticeState = null;
      }
      this.playAudioUrl(finalAudioUrl, activeVoice.gender, activeVoice.apiVoiceKey);
    } catch (err: any) {
      if (err.name === "AbortError" || controller.signal.aborted) return;
      this.isLoadingState = false;
      this.currentAbortController = null;
      this.errorMessageState = `Lỗi giọng đọc: ${err.message}`;
      this.notify();
    }
  }

  /**
   * Tải trước (pre-fetch) âm thanh của câu hỏi tiếp theo chạy ngầm
   */
  public async prefetchQuestion(rawContent: string, questionPrefix?: string) {
    if (typeof window === "undefined" || !this.isEnabled) return;
    const activeVoice = this.getActiveVoice();

    // Giọng máy không cần tải mạng
    if (activeVoice.id === "free_male" || activeVoice.id.startsWith("browser_")) return;

    // Đợi kiểm tra key máy chủ xong (tối đa 3 giây) để không bỏ qua lượt tải
    // trước chỉ vì trạng thái key chưa kịp trả về.
    await this.waitForServerKeys();
    const apiKey = this.getActiveApiKey();
    const canUseKey = Boolean(apiKey || this.hasServerKeyFor(activeVoice.provider));
    if (
      (activeVoice.provider === "gemini" ||
        activeVoice.provider === "fpt" ||
        activeVoice.provider === "openai") &&
      !canUseKey
    ) {
      return;
    }

    const normalizedContent = normalizeTextForSpeech(rawContent);
    if (!normalizedContent) return;

    const fullText = questionPrefix
      ? `${questionPrefix} . ${normalizedContent}`
      : normalizedContent;

    const cacheKey = `${activeVoice.id}_${this.speed}_${this.getGeminiStyle()}_${fullText}`;
    if (this.audioCache.has(cacheKey)) return;

    // Lần tải trước mới nhất thắng lần cũ đang chờ (học sinh đã chuyển câu khác).
    this.pendingPrefetch = null;

    // Nếu câu hiện tại đang tải, HOÃN tải trước lại thay vì gửi song song:
    // 2 request cùng lúc vào key chung (3 lượt/phút) dễ bị 429 + thử lại, làm
    // chậm chính câu đang nghe. Lần hoãn này tự chạy khi hàng đợi rỗng.
    if (this.activeTtsRequests > 0) {
      this.pendingPrefetch = { rawContent, questionPrefix };
      return;
    }

    // Chỉ 1 prefetch chạy tại 1 thời điểm: hủy request tải trước cũ khi chuyển câu nhanh.
    this.abortPrefetch();
    const prefetchController = new AbortController();
    this.prefetchAbortController = prefetchController;

    try {
      const res = await this.postTts(
        {
          text: fullText,
          provider: activeVoice.provider,
          voice: activeVoice.apiVoiceKey,
          speed: this.speed,
          style: this.getGeminiStyle() || undefined,
          apiKey: apiKey,
        },
        prefetchController.signal,
        true
      );

      if (!res || !res.ok) return;

      const contentType = res.headers.get("content-type") || "";
      let finalAudioUrl = "";

      if (contentType.includes("application/json")) {
        const data = await res.json();
        if (data.audioUrl) finalAudioUrl = data.audioUrl;
      } else {
        const blob = await res.blob();
        finalAudioUrl = URL.createObjectURL(blob);
      }

      if (finalAudioUrl) {
        this.audioCache.set(cacheKey, finalAudioUrl);
        try {
          const preAudio = new Audio(finalAudioUrl);
          preAudio.preload = "auto";
          preAudio.load();
        } catch {}
      }
    } catch {}
  }

  /**
   * Phát âm thanh qua thẻ HTMLAudioElement
   */
  private playAudioUrl(url: string, gender?: VoiceGender, voiceKey?: string) {
    this.stop();

    const audio = new Audio(url);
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
      this.notify();
    });
  }

  /**
   * Phát âm qua Web Speech API (Trình duyệt) với phân biệt Nam/Nữ rõ rệt
   */
  private speakBrowserUtterance(text: string, forceGender?: VoiceGender, specificVoiceName?: string) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    const currentGender = forceGender || this.gender;

    window.speechSynthesis.cancel();

    setTimeout(() => {
      try {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }

        const utterance = new SpeechSynthesisUtterance(text);
        const { voice, isNativeMale } = this.getBestBrowserVoice(currentGender, specificVoiceName);

        if (voice) {
          utterance.voice = voice;
          utterance.lang = voice.lang || "vi-VN";
        } else {
          utterance.lang = "vi-VN";
        }

        if (currentGender === "female") {
          utterance.pitch = 1.05;
          utterance.rate = this.speed;
        } else {
          utterance.pitch = isNativeMale ? 0.98 : 0.55;
          utterance.rate = this.speed * 0.90;
        }

        utterance.onstart = () => {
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
      } catch (err) {
        console.warn("SpeechSynthesis error:", err);
      }
    }, 100);
  }

  private getBestBrowserVoice(
    gender: VoiceGender,
    specificVoiceName?: string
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

    if (specificVoiceName && specificVoiceName !== "native_male") {
      const exact = this.browserVoices.find((v) =>
        v.name.toLowerCase().includes(specificVoiceName.toLowerCase())
      );
      if (exact) {
        const isMale = /nam|minh|male|an|huy/i.test(exact.name);
        return { voice: exact, isNativeMale: isMale };
      }
    }

    const viVoices = this.browserVoices.filter((v) =>
      v.lang.toLowerCase().startsWith("vi")
    );

    if (viVoices.length === 0) {
      const fallback = this.browserVoices.find((v) => v.default) || this.browserVoices[0] || null;
      return { voice: fallback, isNativeMale: false };
    }

    if (gender === "female") {
      const female = viVoices.find((v) =>
        /hoaimy|female|nữ|linh|lan|mai|my/i.test(v.name)
      );
      return { voice: female || viVoices[0], isNativeMale: false };
    } else {
      const nativeMale = viVoices.find((v) =>
        /namminh|nam|minh|male|an|huy|khoa/i.test(v.name)
      );
      if (nativeMale) {
        return { voice: nativeMale, isNativeMale: true };
      }
      return { voice: viVoices[0], isNativeMale: false };
    }
  }

  /**
   * Dừng phát âm thanh ngay lập tức
   */
  public stop() {
    if (this.currentAbortController) {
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
      window.speechSynthesis.cancel();
    }

    this.isSpeakingState = false;
    this.isPausedState = false;
    this.isLoadingState = false;
    this.currentUtterance = null;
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
