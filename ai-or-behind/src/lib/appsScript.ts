// Backend Google Apps Script cho app AI or Behind.
// Chạy trên tài khoản Google của thầy, không cần Service Account, không
// cần khóa, không tốn phí Vercel KV.
//
// Cách hoạt động:
//  - Web app gửi POST {action:"save", db} -> script ghi toàn bộ cơ sở dữ
//    liệu (học sinh, câu hỏi, lượt làm, workshop) thành file JSON
//    "aiorbehind_db.json" trong thư mục Drive của AI or Behind.
//  - Web app gửi GET ?action=load -> script đọc file JSON đó trả về.
//  - Web app gửi POST {action:"log", row} -> script ghi thêm 1 dòng vào
//    tab "KetQua" của Google Sheet "Ket qua AI or Behind" (tự tạo nếu
//    chưa có) để thầy xem tiến độ cả lớp trực tiếp trên Sheet.
//  - Mọi request phải kèm đúng SECRET (xem apps-script/HUONG-DAN.md).
//    Không đúng SECRET -> từ chối, để người lạ có URL cũng không ghi được.
//  - Chỉ lưu họ tên + lớp + kết quả học tập. Không CCCD, ngày sinh, SĐT,
//    email, mã Gmetrix riêng hay mật khẩu.

const APPS_SCRIPT_URL = (process.env.APPS_SCRIPT_URL || "").replace(/\/$/, "");
const APPS_SCRIPT_SECRET = process.env.APPS_SCRIPT_SECRET || "";

export function appsScriptConfigured(): boolean {
  return Boolean(APPS_SCRIPT_URL);
}

interface ScriptResponse {
  ok?: boolean;
  db?: unknown;
  error?: string;
}

async function scriptFetch(
  method: "GET" | "POST",
  body?: Record<string, unknown>
): Promise<ScriptResponse | null> {
  if (!APPS_SCRIPT_URL) return null;
  try {
    const res = await fetch(
      method === "GET"
        ? `${APPS_SCRIPT_URL}?action=load&secret=${encodeURIComponent(APPS_SCRIPT_SECRET)}`
        : APPS_SCRIPT_URL,
      {
        method,
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        // Dùng text/plain để Apps Script không bắt trình duyệt preflight
        // CORS; Apps Script đọc được body JSON bình thường.
        body: method === "POST" ? JSON.stringify({ secret: APPS_SCRIPT_SECRET, ...body }) : undefined,
        cache: "no-store",
        signal: AbortSignal.timeout(15000),
      }
    );
    if (!res.ok) return null;
    return (await res.json()) as ScriptResponse;
  } catch {
    return null;
  }
}

export async function loadDbFromScript(): Promise<unknown | null> {
  const r = await scriptFetch("GET");
  if (r && r.ok && r.db) return r.db;
  return null;
}

// Chỉ kiểm tra script có trả lời không (dùng cho trang quản trị):
// trả true khi nhận được bất kỳ JSON nào từ script, kể cả {ok:false}.
export async function pingScript(): Promise<boolean> {
  if (!APPS_SCRIPT_URL) return false;
  try {
    const res = await fetch(
      `${APPS_SCRIPT_URL}?action=load&secret=${encodeURIComponent(APPS_SCRIPT_SECRET)}`,
      { cache: "no-store", signal: AbortSignal.timeout(10000) }
    );
    if (!res.ok) return false;
    await res.json();
    return true;
  } catch {
    return false;
  }
}

export async function saveDbToScript(db: unknown): Promise<boolean> {
  const r = await scriptFetch("POST", { action: "save", db });
  return Boolean(r && r.ok);
}

// Ghi 1 dòng nhật ký vào Sheet (bản ghi phụ để thầy xem trực tiếp).
// Thất bại thì trả false nhưng KHÔNG làm hỏng lần lưu chính trên Drive.
export async function logRowToSheet(
  row: (string | number)[]
): Promise<boolean> {
  if (!APPS_SCRIPT_URL) return false;
  const r = await scriptFetch("POST", { action: "log", row });
  return Boolean(r && r.ok);
}
