// Cầu nối Google Apps Script + Sheets thay Redis cho SINO (08/12/2026).
//
// Thay Redis cho 4 mục: bài nộp thi (submissions, kể cả đề Tuần 24–25),
// đề thi đã phát hành (exams), cài đặt Tuần 24–25 (week24 settings),
// bộ đếm lượt đọc Gemini theo ngày (TTS quota).
//
// KHÔNG thay Redis cho: giám sát trực tiếp theo giây (presence /
// exam-live), cache audio giọng đọc, trạng thái học coach (đã có file
// ontn_coach.json trên Drive), tài khoản HS / attempts (đã có file
// ontn_users.json / ontn_attempts.json trên Drive).
//
// Cách hoạt động (cùng mẫu app AI or Behind):
//  - Web app nhận POST {action:"save", kind, data} -> ghi toàn bộ mảng/
//    đối tượng thành file JSON ontn_<kind>.json trong thư mục Drive OnTNTHPT.
//  - Web app nhận GET ?action=load&kind=... -> đọc file JSON đó trả về.
//  - Web app nhận POST {action:"log", sheet:"BaiNop", row} -> ghi thêm 1
//    dòng vào tab "BaiNop" của Sheet "Ket qua SINO" (tự tạo nếu chưa có)
//    để thầy xem trực tiếp.
//  - Web app nhận POST {action:"ttsIncr"|"ttsGet", date} -> tăng/đọc bộ
//    đếm lượt Gemini của 1 ngày trong tab "TTSQuota" (có LockService).
//  - Mọi request phải kèm đúng SECRET (biến APPS_SCRIPT_SECRET). Không
//    đúng SECRET -> từ chối, để người lạ có URL cũng không ghi được.
//  - Chỉ lưu mã HS, họ tên, lớp, kết quả thi. Không CCCD, ngày sinh,
//    SĐT, email, mật khẩu.
//
// Thứ tự fallback (xem storageAdapter.ts / ttsAudioCache.ts):
//   Redis (khi sống lại) -> Apps Script Sheets -> file /tmp.
// Mọi hàm ở đây KHÔNG BAO GIỜ ném lỗi: thất bại thì trả false/null và
// ghi cảnh báo, để luồng học/thi hiện tại không bị hỏng.

import type { ExamSubmission } from "@/types/examManagement";

const APPS_SCRIPT_URL = (process.env.APPS_SCRIPT_URL || "").replace(/\/$/, "");
const APPS_SCRIPT_SECRET = process.env.APPS_SCRIPT_SECRET || "";

export function appsScriptConfigured(): boolean {
  return Boolean(APPS_SCRIPT_URL);
}

export type AppsScriptKind = "submissions" | "exams" | "week24";

interface ScriptResponse {
  ok?: boolean;
  data?: unknown;
  count?: number;
  error?: string;
}

async function scriptFetch(
  method: "GET" | "POST",
  path: string,
  body?: Record<string, unknown>
): Promise<ScriptResponse | null> {
  if (!APPS_SCRIPT_URL) return null;
  try {
    const res = await fetch(`${APPS_SCRIPT_URL}${path}`, {
      method,
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      // Dùng text/plain để Apps Script không bắt trình duyệt preflight
      // CORS; Apps Script đọc được body JSON bình thường.
      body: method === "POST" ? JSON.stringify({ secret: APPS_SCRIPT_SECRET, ...body }) : undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) return null;
    return (await res.json()) as ScriptResponse;
  } catch (e) {
    console.warn("[AppsScriptBridge] Gọi Apps Script lỗi (bỏ qua):", (e as Error)?.message || e);
    return null;
  }
}

// Chỉ kiểm tra script có trả lời không (dùng cho trang quản trị / kiểm tra
// sau deploy): trả true khi nhận được bất kỳ JSON nào từ script, kể cả
// {ok:false} (sai secret vẫn chứng tỏ script đang chạy).
export async function pingScript(): Promise<boolean> {
  if (!APPS_SCRIPT_URL) return false;
  try {
    const res = await fetch(
      `${APPS_SCRIPT_URL}?action=load&kind=submissions&secret=${encodeURIComponent(APPS_SCRIPT_SECRET)}`,
      { cache: "no-store", signal: AbortSignal.timeout(10000) }
    );
    if (!res.ok) return false;
    await res.json();
    return true;
  } catch {
    return false;
  }
}

// Ghi toàn bộ mảng/đối tượng của 1 kind thành file JSON trên Drive.
// Fire-and-forget ở phía gọi (không chặn học sinh nộp bài).
export async function saveKindToScript(kind: AppsScriptKind, data: unknown): Promise<boolean> {
  const r = await scriptFetch("POST", "", { action: "save", kind, data });
  return Boolean(r && r.ok);
}

// Đọc toàn bộ mảng/đối tượng của 1 kind từ file JSON trên Drive.
// Trả null khi chưa cấu hình, chưa có file, hoặc gọi lỗi.
export async function loadKindFromScript<T>(kind: AppsScriptKind): Promise<T | null> {
  const r = await scriptFetch(
    "GET",
    `?action=load&kind=${encodeURIComponent(kind)}&secret=${encodeURIComponent(APPS_SCRIPT_SECRET)}`
  );
  if (r && r.ok && r.data != null) return r.data as T;
  return null;
}

// Ghi 1 dòng bài nộp vào tab BaiNop (thầy xem trực tiếp trên Sheet).
// Chỉ dùng các trường đã có trong ExamSubmission — không thêm thông tin
// cá nhân mới (không CCCD, ngày sinh, SĐT, email).
export function buildSubmissionLogRow(s: ExamSubmission): (string | number)[] {
  const submitDate = new Date(s.submitTime || Date.now());
  const vnTime = (() => {
    try {
      return new Intl.DateTimeFormat("vi-VN", {
        timeZone: "Asia/Ho_Chi_Minh",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(submitDate);
    } catch {
      return submitDate.toISOString();
    }
  })();
  return [
    vnTime,
    s.studentId || "",
    s.studentName || "",
    s.className || "",
    s.paperId || s.examId || "",
    s.examTitle || "",
    typeof s.totalScore === "number" ? s.totalScore : "",
    typeof s.mcScore === "number" ? s.mcScore : "",
    typeof s.tfScore === "number" ? s.tfScore : "",
    typeof s.totalCorrectMc === "number" ? s.totalCorrectMc : "",
    typeof s.totalCorrectTfStatements === "number"
      ? s.totalCorrectTfStatements
      : "",
    typeof s.tabSwitchCount === "number" ? s.tabSwitchCount : "",
    s.isAutoSubmitted ? "Có" : "",
  ];
}

export async function logSubmissionRow(row: (string | number)[]): Promise<boolean> {
  if (!row || !row.length) return false;
  const r = await scriptFetch("POST", "", { action: "log", sheet: "BaiNop", row });
  return Boolean(r && r.ok);
}

// --- Bộ đếm lượt đọc Gemini theo ngày (tab TTSQuota) ---
// Khóa Redis tương ứng: thpt:tts:quota:<YYYY-MM-DD> (ngày giờ Việt Nam).

export async function ttsQuotaGet(dateStr: string): Promise<number | null> {
  if (!dateStr) return null;
  const r = await scriptFetch("POST", "", { action: "ttsGet", date: dateStr });
  if (r && r.ok && typeof r.count === "number") return r.count;
  return null;
}

export async function ttsQuotaIncr(dateStr: string): Promise<number | null> {
  if (!dateStr) return null;
  const r = await scriptFetch("POST", "", { action: "ttsIncr", date: dateStr });
  if (r && r.ok && typeof r.count === "number") return r.count;
  return null;
}

// Store tối thiểu cho bộ đếm lượt TTS (chỉ get/incr/expire — đúng các
// hàm recordGeminiTtsSuccess / readGeminiTtsDailyCount trong
// ttsAudioCache.ts dùng). Trả null khi chưa cấu hình Apps Script.
export function getAppsScriptTtsStore(): {
  get: (key: string) => Promise<unknown>;
  incr: (key: string) => Promise<number>;
  expire: (key: string, seconds: number) => Promise<unknown>;
} | null {
  if (!APPS_SCRIPT_URL) return null;
  const dateFromKey = (key: string): string => {
    const m = /thpt:tts:quota:(\d{4}-\d{2}-\d{2})/.exec(key || "");
    return m ? m[1] : "";
  };
  return {
    get: async (key: string) => {
      const date = dateFromKey(key);
      if (!date) return null;
      return ttsQuotaGet(date);
    },
    incr: async (key: string) => {
      const date = dateFromKey(key);
      if (!date) throw new Error("Invalid TTS quota key");
      const count = await ttsQuotaIncr(date);
      if (count === null) throw new Error("Apps Script TTS incr failed");
      return count;
    },
    // Tab TTSQuota chỉ giữ 1 dòng/ngày, không cần hạn hết như Redis.
    expire: async () => true,
  };
}
