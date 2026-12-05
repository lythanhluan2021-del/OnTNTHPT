import { NextResponse } from "next/server";
import { clearSessionCookie } from "@/lib/serverAuth";

/**
 * POST /api/auth/logout — đăng xuất: xóa cookie phiên.
 * Không yêu cầu phiên hợp lệ (đăng xuất phải luôn thành công kể cả khi
 * token đã hết hạn hoặc không còn).
 */
export async function POST() {
  const res = NextResponse.json({ success: true });
  clearSessionCookie(res);
  return res;
}
