import { NextRequest, NextResponse } from "next/server";
import { parseGoogleSheetData, normalizeGoogleSheetUrl } from "@/lib/driveSync";
import { requireAdmin } from "@/lib/serverAuth";

export const dynamic = "force-dynamic";

// Giới hạn chống SSRF/kéo phình bộ nhớ (M17): tối đa 15 giây + 5 MB CSV.
const FETCH_TIMEOUT_MS = 15_000;
const MAX_CSV_BYTES = 5 * 1024 * 1024;

export async function POST(req: NextRequest) {
  try {
    // M17: chỉ admin được đồng bộ từ Google Sheets (trước đây mở hoàn toàn).
    const auth = await requireAdmin(req);
    if (!auth.ok) {
      return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
    }

    const { sheetUrl } = await req.json();

    if (!sheetUrl) {
      return NextResponse.json(
        { error: "Vui lòng cung cấp link Google Drive hoặc Google Sheets!" },
        { status: 400 }
      );
    }

    // M17: chỉ fetch link Google Sheets thật (whitelist host trong
    // normalizeGoogleSheetUrl) — URL lạ/invalid bị từ chối, không fetch
    // nguyên trạng phía máy chủ như trước.
    const exportUrl = normalizeGoogleSheetUrl(String(sheetUrl));
    if (!exportUrl) {
      return NextResponse.json(
        {
          error:
            "Link không hợp lệ. Chỉ hỗ trợ link Google Sheets (docs.google.com/spreadsheets/...) hoặc link đã xuất bản (pubhtml).",
        },
        { status: 400 }
      );
    }

    // Tải dữ liệu từ Google Sheets công khai
    const response = await fetch(exportUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
      },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          error:
            "Không thể tải nội dung bảng tính. Vui lòng kiểm tra quyền chia sẻ: 'Bất kỳ ai có đường liên kết đều có thể xem' (Anyone with link can view).",
        },
        { status: 400 }
      );
    }

    const contentLength = Number(response.headers.get("content-length") || 0);
    if (contentLength > MAX_CSV_BYTES) {
      return NextResponse.json(
        { error: "Bảng tính quá lớn (tối đa 5 MB)." },
        { status: 400 }
      );
    }

    const csvText = await response.text();
    if (csvText.length > MAX_CSV_BYTES) {
      return NextResponse.json(
        { error: "Bảng tính quá lớn (tối đa 5 MB)." },
        { status: 400 }
      );
    }
    const parsed = parseGoogleSheetData(csvText);

    return NextResponse.json({
      success: true,
      data: parsed,
      count: parsed.questions.length,
    });
  } catch (error: any) {
    if (error?.name === "TimeoutError") {
      return NextResponse.json(
        { error: "Tải bảng tính quá lâu (quá 15 giây), vui lòng thử lại." },
        { status: 504 }
      );
    }
    return NextResponse.json(
      { error: error.message || "Lỗi xử lý tài liệu Google Drive" },
      { status: 500 }
    );
  }
}
