/**
 * Hệ thống Đọc đề bài — CHỈ dùng giọng Microsoft Edge Neural (thầy chốt
 * 11/12/2026): Hoài My (nữ) và Nam Minh (nam) cho câu tiếng Việt, Aria/Guy
 * cho câu tiếng Anh. Miễn phí, không giới hạn lượt, không cần key.
 *
 * Mọi giọng khác (Gemini, Google Stream, FPT.AI, OpenAI, giọng trình duyệt)
 * đã bị loại bỏ hoàn toàn khỏi hệ thống theo quyết định của thầy. Không còn
 * "cầu chì" đua với giọng trình duyệt: bấm đọc là chờ âm thanh Microsoft về
 * (khoảng 1 giây) rồi phát; câu đã nghe rồi phát ngay từ cache trên máy.
 */

import {
  getAudio as getIdbAudio,
  putAudio as putIdbAudio,
} from "@/lib/ttsAudioIdb";
import { VOICE4_HASHES } from "@/lib/voice4Manifest";

export type VoiceGender = "female" | "male";

// Ngôn ngữ của câu hỏi đang đọc: "vi" (mặc định) hoặc "en" (môn Tiếng Anh).
// Nguồn chân lý DUY NHẤT là subjectId/topicId của câu hỏi — không đoán ngôn
// ngữ từ nội dung câu (classifier dễ sai với câu Tin có từ tiếng Anh).
export type TtsLang = "vi" | "en";

// Kết quả 1 lần lấy âm thanh máy chủ: url phát được + blob gốc để lưu cache
// bền vững IndexedDB mà không cần tải lại.
export type ServerAudioResult = {
  url: string;
  blob?: Blob | null;
};

export function getQuestionLanguage(subjectId?: string, topicId?: string): TtsLang {
  if (subjectId === "tieng-anh-12") return "en";
  if (topicId && topicId.startsWith("anh-")) return "en";
  return "vi";
}

// Giọng Microsoft theo ngôn ngữ của câu: câu tiếng Anh dùng giọng Anh
// (Aria nữ / Guy nam), câu tiếng Việt dùng Hoài My / Nam Minh.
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
  gender: VoiceGender;
  apiVoiceKey: string;
  description: string;
  badge: string;
}

// Chỉ còn 2 giọng Microsoft (thầy chốt 11/12/2026).
export const VOICE_OPTIONS: TTSVoiceOption[] = [
  {
    id: "edge_hoaimy",
    name: "Hoài My (Nữ)",
    gender: "female",
    apiVoiceKey: "vi-VN-HoaiMyNeural",
    description: "Giọng Nữ Microsoft tự nhiên, rõ chữ, miễn phí không giới hạn lượt",
    badge: "🌸 Hoài My",
  },
  {
    id: "edge_namminh",
    name: "Nam Minh (Nam)",
    gender: "male",
    apiVoiceKey: "vi-VN-NamMinhNeural",
    description: "Giọng Nam Microsoft trầm ấm, rõ ràng, miễn phí không giới hạn lượt",
    badge: "👔 Nam Minh",
  },
];

export interface TTSState {
  isEnabled: boolean;
  voiceId: string;
  gender: VoiceGender;
  speed: number;
  isSpeaking: boolean;
  isPaused: boolean;
  isLoading: boolean;
  errorMessage?: string | null;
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


// Nhịp giữ ấm hàm /api/tts trong lúc đang luyện tập (xem startKeepWarm):
// đo thực tế hàm nguội lại sau ~4 phút không dùng.
const KEEP_WARM_INTERVAL_MS = 4 * 60 * 1000;

class TTSManager {
  private isEnabled: boolean = false;
  private voiceId: string = "edge_hoaimy";
  private gender: VoiceGender = "female";
  private speed: number = 1.0;

  private isSpeakingState: boolean = false;
  private isPausedState: boolean = false;
  private isLoadingState: boolean = false;
  private errorMessageState: string | null = null;

  private currentAudio: HTMLAudioElement | null = null;
  private audioCache: Map<string, string> = new Map();
  private listeners: Set<TTSListener> = new Set();
  private currentAbortController: AbortController | null = null;
  // Lượt tải trước câu tiếp theo đang chạy (chỉ 1 lượt tại một thời điểm).
  private prefetchAbortController: AbortController | null = null;
  // Số thế hệ lần đọc: tăng mỗi lần stop() để kết quả về muộn của câu cũ
  // không phát đè lên câu mới.
  private speechGeneration = 0;
  // Audio element dùng chung cho MỌI lần phát (xem playAudioUrl) + mở khóa
  // (xem unlockAudio): Chrome chỉ cho play() khi element đã từng phát trong
  // cử chỉ bấm (hoặc MEI đủ cao) — ở ẩn danh MEI = 0 nên element mới tạo
  // nào cũng bị chặn khi file về muộn hơn cú bấm; element dùng chung đã
  // được "mở khóa" trong cú bấm thì phát được.
  private sharedAudio: HTMLAudioElement | null = null;
  // URL của file WAV im lặng (~0,1s) dùng để "mở khóa" âm thanh.
  private silentWavUrl: string | null = null;
  // Cache key của câu đang được đọc chính.
  private currentSpeechCacheKey: string | null = null;
  // Các cache key đang có request /api/tts chạy: tránh 2 request cùng 1 câu
  // khi chuyển câu nhanh rồi quay lại.
  private inFlightCacheKeys = new Set<string>();
  // Nhịp giữ ấm hàm /api/tts trong lúc đang luyện tập (xem startKeepWarm).
  private keepWarmTimer: ReturnType<typeof setInterval> | null = null;

  constructor() {
    if (typeof window !== "undefined") {
      this.loadConfigFromStorage();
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
   * Đánh thức hàm /api/tts ngay khi mở app: máy chủ Vercel ngủ sau một lúc
   * không dùng, nên lần đọc đầu tiên phải chờ khởi động lại (có khi cả chục
   * giây). Đánh thức từ lúc mở app thì khi học sinh chọn chủ đề, hàm đã ấm
   * sẵn, lần đọc đầu chỉ còn thời gian tạo âm thanh (~1 giây). Chỉ cần hàm
   * ấm lên (đã nhận request): hủy tải thân file âm thanh để khỏi tốn băng
   * thông trên mạng chậm của học sinh.
   */
  private warmupTts() {
    try {
      fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: "Xin chào",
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
   * Giữ ấm hàm /api/tts trong lúc đang luyện tập: đo thực tế hàm nguội lại
   * sau ~4 phút không dùng (lần gọi sau 4 phút chờ mất 7,8 giây khởi động
   * lại, so với 0,65 giây lúc ấm). Đánh thức 1 lần mỗi 4 phút khi tab đang
   * mở và giọng đọc đang bật; mở lại tab sau khi ẩn cũng đánh thức ngay.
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

  private loadConfigFromStorage() {
    try {
      const savedEnabled = localStorage.getItem("thpt_tts_enabled");
      if (savedEnabled !== null) this.isEnabled = savedEnabled === "true";

      const savedGender = localStorage.getItem("thpt_tts_gender") as VoiceGender;
      if (savedGender === "female" || savedGender === "male") {
        this.gender = savedGender;
      }

      // Chỉ còn giọng Microsoft (11/12/2026): lựa chọn cũ (Gemini, Mai
      // Linh...) tự chuyển sang giọng Microsoft cùng giới tính đã lưu.
      const savedVoiceId = localStorage.getItem("thpt_tts_voice_id");
      if (savedVoiceId === "edge_hoaimy" || savedVoiceId === "edge_namminh") {
        this.voiceId = savedVoiceId;
        this.gender = savedVoiceId === "edge_namminh" ? "male" : "female";
      } else {
        this.voiceId = this.gender === "male" ? "edge_namminh" : "edge_hoaimy";
        localStorage.setItem("thpt_tts_voice_id", this.voiceId);
        localStorage.setItem("thpt_tts_gender", this.gender);
      }

      const savedSpeed = localStorage.getItem("thpt_tts_speed");
      if (savedSpeed) {
        const parsed = parseFloat(savedSpeed);
        if (!isNaN(parsed) && parsed >= 0.7 && parsed <= 1.4) {
          this.speed = parsed;
        }
      }
    } catch {
      // Ignored
    }
  }

  public subscribe(listener: TTSListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    const state = this.getState();
    this.listeners.forEach((listener) => {
      try {
        listener(state);
      } catch {}
    });
  }

  public getState(): TTSState {
    return {
      isEnabled: this.isEnabled,
      voiceId: this.voiceId,
      gender: this.gender,
      speed: this.speed,
      isSpeaking: this.isSpeakingState,
      isPaused: this.isPausedState,
      isLoading: this.isLoadingState,
      errorMessage: this.errorMessageState,
    };
  }

  // Xóa thông báo lỗi giọng đọc (học sinh bấm X trên banner lỗi).
  public clearErrorMessage() {
    this.errorMessageState = null;
    this.notify();
  }

  public getActiveVoice(): TTSVoiceOption {
    return (
      VOICE_OPTIONS.find((v) => v.id === this.voiceId) ||
      VOICE_OPTIONS.find((v) => v.gender === this.gender) ||
      VOICE_OPTIONS[0]
    );
  }

  public setEnabled(enabled: boolean): boolean {
    this.isEnabled = enabled;
    if (!enabled) {
      this.stop();
    } else {
      // Bật đọc đề: đánh thức hàm máy chủ ngay để câu đầu không chờ khởi
      // động lại (xem warmupTts).
      this.warmupTts();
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
   * Lưu và áp dụng cấu hình giọng đọc (chỉ còn giọng Microsoft nam/nữ +
   * tốc độ — thầy chốt 11/12/2026).
   */
  public saveAndApplyConfig(config: {
    voiceId: string;
    speed?: number;
    enabled?: boolean;
  }) {
    this.stop();
    this.audioCache.clear();

    const found = VOICE_OPTIONS.find((v) => v.id === config.voiceId);
    if (found) {
      this.voiceId = found.id;
      this.gender = found.gender;
    }
    if (typeof config.speed === "number" && !isNaN(config.speed)) {
      this.speed = Math.max(0.75, Math.min(1.3, config.speed));
    }
    if (typeof config.enabled === "boolean") {
      this.isEnabled = config.enabled;
    }

    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("thpt_tts_voice_id", this.voiceId);
        localStorage.setItem("thpt_tts_gender", this.gender);
        localStorage.setItem("thpt_tts_speed", String(this.speed));
        localStorage.setItem("thpt_tts_enabled", String(this.isEnabled));
      } catch {}
    }
    this.notify();
  }

  public setVoiceId(voiceId: string) {
    const found = VOICE_OPTIONS.find((v) => v.id === voiceId);
    if (found) {
      this.voiceId = found.id;
      this.gender = found.gender;
      this.audioCache.clear();
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("thpt_tts_voice_id", this.voiceId);
          localStorage.setItem("thpt_tts_gender", this.gender);
        } catch {}
      }
      this.notify();
    }
  }

  /** Đổi nhanh Nam / Nữ (Hoài My <-> Nam Minh). */
  public setGender(gender: VoiceGender) {
    this.gender = gender;
    const nextVoice = VOICE_OPTIONS.find((v) => v.gender === gender);
    if (nextVoice) {
      this.voiceId = nextVoice.id;
    }
    this.audioCache.clear();
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("thpt_tts_gender", gender);
        localStorage.setItem("thpt_tts_voice_id", this.voiceId);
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

  /**
   * Lấy 1 file âm thanh từ /api/tts: trả URL phát được + blob, hoặc null khi
   * lỗi. Lỗi hiện rõ trên banner (không nuốt im lặng): 401 phiên hết hạn,
   * 429 đang đông, lỗi khác hiện thông báo máy chủ gửi.
   */
  private async fetchServerAudio(
    body: Record<string, unknown>,
    controller: AbortController,
    opts?: { silent?: boolean }
  ): Promise<ServerAudioResult | null> {
    // Microsoft thỉnh thoảng ngắt kết nối phía máy chủ (502) khi nhiều lượt
    // tổng hợp va nhau — tự thử lại vài lần trước khi hiện banner lỗi đỏ
    // (thầy báo lỗi lại tối 11/12/2026). 401/429 không thử lại.
    const maxAttempts = opts?.silent ? 2 : 4;
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      if (controller.signal.aborted) return null;
      if (attempt > 0) {
        const backoff = [700, 1500, 2500][attempt - 1] + Math.random() * 400;
        await new Promise((r) => setTimeout(r, backoff));
        if (controller.signal.aborted) return null;
      }
      try {
        const res = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify(body),
        });
        if (!res.ok) {
          const retryable = res.status === 500 || res.status === 502 || res.status === 503;
          if (retryable && attempt < maxAttempts - 1) continue;
          const errData = await res.json().catch(() => ({}));
          // Tải trước (chạy nền) không hiện banner để khỏi làm phiền lúc học.
          if (opts?.silent) return null;
          if (res.status === 401) {
            this.errorMessageState = "Phiên đăng nhập đã hết hạn, em đăng nhập lại nhé.";
          } else if (res.status === 429) {
            this.errorMessageState = "Máy chủ đang đông, em thử lại sau ít phút nhé.";
          } else if (typeof errData.message === "string" && errData.message.trim()) {
            this.errorMessageState = errData.message.trim();
          } else {
            this.errorMessageState = "Máy chủ đọc đề tạm lỗi, em bấm Đọc lại sau ít giây nhé.";
          }
          this.notify();
          return null;
        }
        const blob = await res.blob();
        return { url: URL.createObjectURL(blob), blob };
      } catch (err: any) {
        if (err.name === "AbortError" || controller.signal.aborted) return null;
        if (attempt < maxAttempts - 1) continue;
        return null;
      }
    }
    return null;
  }

  /**
   * Đợi lượt tải đang chạy cho cùng cacheKey xong (chuyển câu nhanh rồi
   * quay lại): trả { url } khi âm thanh đã vào cache, null khi lần đọc này
   * đã bị hủy/chuyển câu hoặc lượt tải kia thất bại.
   */

  // Giọng Muse 4 tạo sẵn (thầy chốt 14/12/2026): file mp3 theo hash của
  // văn bản đề đã chuẩn hoá, phát ngay không chờ tổng hợp. Câu chưa có
  // file trả null để đi tiếp đường giọng Microsoft dự phòng.
  private async fetchVoice4Audio(
    fullText: string,
    lang: TtsLang,
    controller: AbortController
  ): Promise<ServerAudioResult | null> {
    if (lang !== "vi" || !window.crypto?.subtle) return null;
    try {
      const digest = await window.crypto.subtle.digest(
        "SHA-1",
        new TextEncoder().encode(fullText.replace(/\s+/g, " ").trim())
      );
      const hash = Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("")
        .slice(0, 16);
      if (!VOICE4_HASHES.has(hash)) return null;
      // Dữ liệu mp3 base64 đóng gói trong code (nạp lười, chỉ tải khi câu
      // có giọng 4): giải mã thành blob phát ngay, không cần file tĩnh.
      const { VOICE4_AUDIO_BASE64 } = await import("@/lib/voice4AudioData");
      const base64 = VOICE4_AUDIO_BASE64[hash];
      if (!base64 || controller.signal.aborted) return null;
      const binary = atob(base64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      const blob = new Blob([bytes], { type: "audio/mpeg" });
      return { url: URL.createObjectURL(blob), blob };
    } catch {
      return null;
    }
  }

  private async waitForInFlightAudio(
    cacheKey: string,
    generation: number
  ): Promise<ServerAudioResult | null> {
    const deadline = Date.now() + 20000;
    for (;;) {
      if (this.audioCache.has(cacheKey)) {
        return { url: this.audioCache.get(cacheKey)! };
      }
      if (generation !== this.speechGeneration) return null;
      if (!this.inFlightCacheKeys.has(cacheKey)) return null;
      if (Date.now() > deadline) return null;
      await new Promise((r) => setTimeout(r, 100));
    }
  }

  /**
   * Đọc câu hỏi bằng giọng Microsoft (thầy chốt 11/12/2026): không còn đua
   * với giọng trình duyệt, không khoảng chờ nhân tạo — câu đã nghe rồi phát
   * ngay từ cache trên máy (RAM/IndexedDB), câu mới chờ máy chủ tạo âm
   * thanh khoảng 1 giây rồi phát. Lỗi thì hiện rõ trên banner, học sinh bấm
   * Đọc lại.
   */
  public async speakQuestion(rawContent: string, questionPrefix?: string, lang: TtsLang = "vi") {
    if (typeof window === "undefined") return;

    // Mở khóa âm thanh NGAY trong cử chỉ bấm (xem unlockAudio): ở ẩn danh
    // MEI = 0 nên play() gọi sau khi fetch xong (ngoài cử chỉ) sẽ bị chặn.
    this.unlockAudio();

    // Chuyển câu: KHÔNG hủy lượt tải máy chủ của câu cũ (stop(false)) — cứ
    // để tải xong vào cache, bấm nghe lại câu đó phát ngay.
    this.stop(false);
    this.errorMessageState = null;

    const normalizedContent = normalizeTextForSpeech(rawContent, lang);
    if (!normalizedContent) return;

    const fullText = questionPrefix
      ? `${questionPrefix} . ${normalizedContent}`
      : normalizedContent;

    const activeVoice = this.getActiveVoice();
    const edgeVoice = resolveEdgeVoice(activeVoice.apiVoiceKey, activeVoice.gender, lang);
    // Cache theo ngôn ngữ + giọng + tốc độ: cùng 1 câu mà tiếng Anh với
    // tiếng Việt là 2 file âm thanh khác nhau, không dùng chung khóa.
    const cacheKey = `${lang}_${activeVoice.id}_${this.speed}_${fullText}`;

    // 1. Âm thanh đã có trong cache phiên: phát ngay lập tức.
    if (this.audioCache.has(cacheKey)) {
      this.playAudioUrl(this.audioCache.get(cacheKey)!);
      return;
    }

    // 2. Cache bền vững trên thiết bị (IndexedDB): câu đã nghe rồi thì phát
    // ngay kể cả sau khi tắt app. Giới hạn 150ms: IDB chậm/kẹt thì coi như
    // trượt, đi tiếp đường fetch máy chủ. speechGeneration: lần đọc mới hơn
    // (hoặc stop()) làm lần đọc này hết hiệu lực thì bỏ qua kết quả IDB về
    // muộn, tránh phát nhầm câu cũ đè lên câu mới.
    const generation = this.speechGeneration;
    const idbHit = await Promise.race([
      getIdbAudio(cacheKey),
      new Promise<null>((resolve) => setTimeout(() => resolve(null), 150)),
    ]);
    if (idbHit && generation === this.speechGeneration) {
      const idbUrl = URL.createObjectURL(idbHit.blob);
      this.audioCache.set(cacheKey, idbUrl);
      this.playAudioUrl(idbUrl);
      return;
    }
    if (generation !== this.speechGeneration) return;

    // 3. Tải âm thanh từ máy chủ rồi phát. Hủy lượt tải trước đang chạy để
    // câu hiện tại không tổng hợp song song với câu tiếp theo — Microsoft
    // ngắt kết nối khi 2 lượt va nhau (banner lỗi đỏ tối 11/12/2026).
    if (this.prefetchAbortController) {
      this.prefetchAbortController.abort();
      this.prefetchAbortController = null;
    }
    this.currentSpeechCacheKey = cacheKey;
    this.isLoadingState = true;
    this.notify();

    const controller = new AbortController();
    this.currentAbortController = controller;

    let addedByMe = false;
    try {
      let result: ServerAudioResult | null = null;
      if (this.inFlightCacheKeys.has(cacheKey)) {
        result = await this.waitForInFlightAudio(cacheKey, generation);
      }
      if (result === null && generation === this.speechGeneration && !controller.signal.aborted) {
        this.inFlightCacheKeys.add(cacheKey);
        addedByMe = true;
        result =
          (await this.fetchVoice4Audio(fullText, lang, controller)) ??
          (await this.fetchServerAudio(
            { text: fullText, voice: edgeVoice, speed: this.speed, lang },
            controller
          ));
      }
      if (addedByMe) this.inFlightCacheKeys.delete(cacheKey);
      if (this.currentAbortController === controller) {
        this.currentAbortController = null;
      }
      if (controller.signal.aborted) return;

      const isCurrent =
        generation === this.speechGeneration &&
        this.currentSpeechCacheKey === cacheKey;
      if (generation === this.speechGeneration) {
        this.isLoadingState = false;
      }

      if (result) {
        // Lưu cache phiên + IndexedDB để nghe lại phát ngay.
        this.audioCache.set(cacheKey, result.url);
        if (result.blob) {
          void putIdbAudio(cacheKey, result.blob, result.blob.type || "audio/mpeg");
        }
        if (isCurrent) {
          this.playAudioUrl(result.url);
        } else {
          this.notify();
        }
      } else {
        // Lỗi máy chủ/mạng: fetchServerAudio đã hiện banner cho lỗi HTTP;
        // lỗi mạng thuần (không có phản hồi) thì hiện tại đây. Không còn
        // giọng dự phòng nào khác (thầy chốt bỏ hết) nên chỉ nhắc Đọc lại.
        if (isCurrent && !this.errorMessageState) {
          this.errorMessageState =
            "Không tải được giọng đọc, em kiểm tra mạng rồi bấm Đọc lại nhé.";
        }
        this.notify();
      }
    } catch (err: any) {
      if (addedByMe) this.inFlightCacheKeys.delete(cacheKey);
      if (this.currentAbortController === controller) {
        this.currentAbortController = null;
      }
      if (err.name === "AbortError" || controller.signal.aborted) return;
      if (generation !== this.speechGeneration) return;
      this.isLoadingState = false;
      this.errorMessageState = `Lỗi giọng đọc: ${err.message}`;
      this.notify();
    }
  }

  /**
   * Tải trước âm thanh câu TIẾP THEO trong lúc học sinh đang làm câu hiện
   * tại: giọng Microsoft miễn phí không giới hạn lượt nên tải trước thoải
   * mái — chuyển câu là phát ngay từ cache máy, không chờ tạo âm thanh
   * (thầy chốt không khoảng chờ, 11/12/2026). Chạy nền im lặng: lỗi thì
   * bỏ qua, câu đó khi tới lượt vẫn tải như thường. Chỉ 1 lượt tải trước
   * tại một thời điểm; lượt mới hủy lượt cũ chưa xong.
   */
  public async prefetchQuestion(rawContent: string, questionPrefix?: string, lang: TtsLang = "vi") {
    if (typeof window === "undefined" || !this.isEnabled) return;
    const normalizedContent = normalizeTextForSpeech(rawContent, lang);
    if (!normalizedContent) return;
    const fullText = questionPrefix
      ? `${questionPrefix} . ${normalizedContent}`
      : normalizedContent;
    const activeVoice = this.getActiveVoice();
    const cacheKey = `${lang}_${activeVoice.id}_${this.speed}_${fullText}`;
    if (this.audioCache.has(cacheKey) || this.inFlightCacheKeys.has(cacheKey)) return;

    // Đã có trong IndexedDB thì nạp sẵn vào cache phiên, khỏi gọi máy chủ.
    const idbHit = await Promise.race([
      getIdbAudio(cacheKey),
      new Promise<null>((resolve) => setTimeout(() => resolve(null), 500)),
    ]);
    if (idbHit) {
      this.audioCache.set(cacheKey, URL.createObjectURL(idbHit.blob));
      return;
    }
    if (this.audioCache.has(cacheKey) || this.inFlightCacheKeys.has(cacheKey)) return;

    // Câu hiện tại đang tải giọng thì chờ nó xong mới tải trước, tránh 2
    // lượt tổng hợp song song làm Microsoft ngắt kết nối cả hai.
    if (this.isLoadingState) {
      await new Promise((r) => setTimeout(r, 1500));
      if (
        this.isLoadingState ||
        this.audioCache.has(cacheKey) ||
        this.inFlightCacheKeys.has(cacheKey)
      ) {
        return;
      }
    }

    if (this.prefetchAbortController) {
      this.prefetchAbortController.abort();
    }
    const controller = new AbortController();
    this.prefetchAbortController = controller;
    this.inFlightCacheKeys.add(cacheKey);
    try {
      const edgeVoice = resolveEdgeVoice(activeVoice.apiVoiceKey, activeVoice.gender, lang);
      const result =
        (await this.fetchVoice4Audio(fullText, lang, controller)) ??
        (await this.fetchServerAudio(
          { text: fullText, voice: edgeVoice, speed: this.speed, lang },
          controller,
          { silent: true }
        ));
      if (result) {
        this.audioCache.set(cacheKey, result.url);
        if (result.blob) {
          void putIdbAudio(cacheKey, result.blob, result.blob.type || "audio/mpeg");
        }
      }
    } finally {
      this.inFlightCacheKeys.delete(cacheKey);
      if (this.prefetchAbortController === controller) {
        this.prefetchAbortController = null;
      }
    }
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
  // ngay cả khi MEI = 0 (cửa sổ ẩn danh).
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

  /** Phát âm thanh qua thẻ HTMLAudioElement dùng chung. */
  private playAudioUrl(url: string) {
    this.stop();

    // Phát bằng element dùng chung đã "mở khóa" trong cú bấm (xem unlockAudio):
    // tạo Audio mới mỗi lần thì ở ẩn danh (MEI = 0) play() bị chặn khi file
    // về muộn hơn cú bấm.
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

  /** Dừng phát âm thanh ngay lập tức. */
  public stop(abortFetch = true) {
    // Đánh dấu hết hiệu lực mọi lần đọc đang chờ của câu cũ.
    this.speechGeneration++;
    this.currentSpeechCacheKey = null;

    // Mặc định hủy cả request tải âm thanh đang chạy. Riêng khi chuyển câu
    // (speakQuestion gọi stop(false)): KHÔNG hủy lượt tải máy chủ của câu cũ
    // — cứ để nó tải xong vào cache để bấm nghe lại phát ngay.
    if (abortFetch && this.currentAbortController) {
      this.currentAbortController.abort();
      this.currentAbortController = null;
    }

    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
      this.currentAudio = null;
    }

    this.isSpeakingState = false;
    this.isPausedState = false;
    this.isLoadingState = false;
    this.notify();
  }

  public pause() {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.isPausedState = true;
      this.notify();
    }
  }

  public resume() {
    if (this.currentAudio) {
      void this.currentAudio.play().catch(() => {});
      this.isPausedState = false;
      this.notify();
    }
  }

  /** Thử giọng phát âm mẫu trong modal cài đặt. */
  public async testVoice(voiceId?: string): Promise<{ success: boolean; message?: string }> {
    // Nghe thử cũng bấm trong cử chỉ: mở khóa âm thanh ngay để file mẫu về
    // muộn vẫn phát được ở ẩn danh (MEI = 0).
    this.unlockAudio();
    const targetVoice = voiceId
      ? VOICE_OPTIONS.find((v) => v.id === voiceId) || this.getActiveVoice()
      : this.getActiveVoice();

    const sampleText =
      targetVoice.gender === "male"
        ? "Chào bạn! Tôi là Nam Minh, giọng đọc Microsoft. Chúc bạn ôn thi tốt nghiệp đạt điểm cao!"
        : "Chào bạn! Tôi là Hoài My, giọng đọc Microsoft. Rất vui được đồng hành cùng bạn ôn luyện hôm nay!";

    this.stop();
    this.isLoadingState = true;
    this.notify();
    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: sampleText,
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
      this.playAudioUrl(finalAudioUrl);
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
