import { NextRequest, NextResponse } from "next/server";
import { requireAdmin, requireAuth, requireStaffJwt } from "@/lib/serverAuth";

/**
 * Middleware (Edge runtime): chặn sớm các route nhạy cảm trước khi vào handler.
 * - /api/admin/* : mặc định chỉ admin. Giáo viên (phân quyền theo trường
 *   12/12/2026) chỉ qua được các route quản lý HS trường mình liệt kê ở
 *   TEACHER_ALLOWED_ADMIN_ROUTES; handler vẫn đối chiếu DB + trường.
 * - /api/auth/me : yêu cầu token phiên hợp lệ (401).
 * Chỉ dùng `jose` + process.env qua serverAuth — không dùng StorageAdapter
 * hay Node API (không chạy được trên Edge).
 */
export const config = {
  matcher: ["/api/admin/:path*", "/api/auth/me"],
};

// Route /api/admin giáo viên được gọi (handler tự lọc theo trường):
// danh sách/cấp/sửa HS, dashboard, tiến độ tuần, báo cáo tiến trình (GET;
// POST đồng bộ Drive vẫn bị handler chặn chỉ-admin).
const TEACHER_ALLOWED_ADMIN_ROUTES = [
  /^\/api\/admin\/students(\/.+)?$/,
  /^\/api\/admin\/dashboard$/,
  /^\/api\/admin\/weekly-progress$/,
  /^\/api\/admin\/google-sheet-sync$/,
];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname.startsWith("/api/admin/")) {
    const teacherAllowed = TEACHER_ALLOWED_ADMIN_ROUTES.some((re) => re.test(pathname));
    const result = teacherAllowed ? await requireStaffJwt(req) : await requireAdmin(req);
    if (!result.ok) {
      return NextResponse.json(
        { success: false, message: result.message },
        { status: result.status }
      );
    }
    return NextResponse.next();
  }

  // /api/auth/me
  const result = await requireAuth(req);
  if (!result.ok) {
    return NextResponse.json(
      { success: false, message: result.message },
      { status: result.status }
    );
  }
  return NextResponse.next();
}
