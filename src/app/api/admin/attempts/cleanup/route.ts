import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/serverAuth";
import { StorageAdapter } from "@/lib/db/storageAdapter";

export const dynamic = "force-dynamic";

/**
 * N14 — Công cụ dọn bài làm cũ theo chính sách lưu trữ:
 * attempts được giữ trong suốt năm học và tối đa 12 tháng kể từ lần làm
 * bài cuối; sau thời hạn này admin có thể dọn. Công cụ CHỈ chạy khi admin
 * bấm xác nhận ở trang quản trị — KHÔNG có job tự động nào gọi route này,
 * KHÔNG tự xóa gì khi deploy.
 *
 * GET  /api/admin/attempts/cleanup?months=N — xem trước số bài cũ hơn N
 *      tháng (mặc định 12, kẹp 1..36). Không xóa gì.
 * POST /api/admin/attempts/cleanup { months, confirmText: "XOA" } — xóa
 *      các bài đó, trả về số lượng đã xóa.
 */
const RETENTION_MONTHS_DEFAULT = 12;
const RETENTION_MONTHS_MIN = 1;
const RETENTION_MONTHS_MAX = 36;

const RETENTION_POLICY_TEXT =
  "Bài làm được giữ trong suốt năm học và tối đa 12 tháng kể từ lần làm bài cuối. Sau thời hạn này, quản trị viên có thể dọn các bài làm cũ.";

function parseMonths(req: NextRequest, body?: any): number {
  const raw = body?.months ?? req.nextUrl.searchParams.get("months");
  const n = Number(raw);
  if (!Number.isFinite(n)) return RETENTION_MONTHS_DEFAULT;
  return Math.min(RETENTION_MONTHS_MAX, Math.max(RETENTION_MONTHS_MIN, Math.floor(n)));
}

function cutoffForMonths(months: number): number {
  const d = new Date();
  d.setMonth(d.getMonth() - months);
  return d.getTime();
}

export async function GET(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.ok) {
    return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
  }
  const months = parseMonths(req);
  const cutoff = cutoffForMonths(months);
  const attempts = await StorageAdapter.getAttempts();
  const old = attempts.filter((a) => a.timestamp && a.timestamp < cutoff);
  return NextResponse.json({
    success: true,
    months,
    cutoff,
    totalAttempts: attempts.length,
    oldCount: old.length,
    oldestTimestamp: old.length ? Math.min(...old.map((a) => a.timestamp)) : null,
    policy: RETENTION_POLICY_TEXT,
  });
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.ok) {
    return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
  }
  const body = await req.json().catch(() => null);
  if (body?.confirmText !== "XOA") {
    return NextResponse.json(
      { success: false, message: "Vui lòng gõ đúng chữ XOA để xác nhận xóa bài làm cũ." },
      { status: 400 }
    );
  }
  const months = parseMonths(req, body);
  const cutoff = cutoffForMonths(months);
  const { deletedCount, remainingCount } = await StorageAdapter.deleteAttemptsOlderThan(cutoff);
  return NextResponse.json({
    success: true,
    message: `Đã xóa ${deletedCount} bài làm cũ hơn ${months} tháng.`,
    months,
    deletedCount,
    remainingCount,
  });
}
