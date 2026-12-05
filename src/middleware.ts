import { NextRequest, NextResponse } from "next/server";
import { requireAdmin, requireAuth } from "@/lib/serverAuth";

/**
 * Middleware (Edge runtime): chặn sớm các route nhạy cảm trước khi vào handler.
 * - /api/admin/* : yêu cầu token phiên hợp lệ + role admin (401/403).
 * - /api/auth/me : yêu cầu token phiên hợp lệ (401).
 * Chỉ dùng `jose` + process.env qua serverAuth — không dùng StorageAdapter
 * hay Node API (không chạy được trên Edge).
 */
export const config = {
  matcher: ["/api/admin/:path*", "/api/auth/me"],
};

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname.startsWith("/api/admin/")) {
    const result = await requireAdmin(req);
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
