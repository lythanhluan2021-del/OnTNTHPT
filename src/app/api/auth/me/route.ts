import { NextRequest, NextResponse } from "next/server";
import { StorageAdapter } from "@/lib/db/storageAdapter";
import {
  requireAuth,
  isSessionConfigured,
  AUTH_NOT_CONFIGURED_MESSAGE,
} from "@/lib/serverAuth";

export const dynamic = "force-dynamic";

/**
 * GET /api/auth/me — khôi phục phiên đăng nhập.
 * Chỉ tin token JWT trong cookie `thpt_session`; mọi userId ở query param
 * đều bị bỏ qua (không bao giờ tin client tự khai mình là ai).
 */
export async function GET(req: NextRequest) {
  try {
    if (!isSessionConfigured()) {
      return NextResponse.json(
        { success: false, message: AUTH_NOT_CONFIGURED_MESSAGE },
        { status: 500 }
      );
    }

    const auth = await requireAuth(req);
    if (!auth.ok) {
      return NextResponse.json(
        { success: false, message: auth.message },
        { status: auth.status }
      );
    }

    const user = await StorageAdapter.getUserById(auth.user.id);
    if (!user || !user.isActive) {
      return NextResponse.json(
        { success: false, message: "Phiên đăng nhập hết hạn hoặc bị khóa" },
        { status: 401 }
      );
    }

    const { password: _, ...safeUser } = user;
    return NextResponse.json({ success: true, user: safeUser });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
