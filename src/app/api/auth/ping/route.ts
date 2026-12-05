import { NextRequest, NextResponse } from "next/server";
import { StorageAdapter } from "@/lib/db/storageAdapter";
import { requireAuth } from "@/lib/serverAuth";

export const dynamic = "force-dynamic";

/**
 * POST /api/auth/ping — ghi nhận một lần mở app của học sinh đã đăng nhập.
 * Chỉ cập nhật đúng trường lastLoginAt, không đổi gì khác.
 * userId lấy từ TOKEN phiên (cookie), KHÔNG lấy từ body nữa: client không
 * còn được tự khai mình là ai để chạm mốc thời gian của người khác.
 * Tài khoản không tồn tại hoặc bị khóa → 401.
 */
export async function POST(req: NextRequest) {
  try {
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

    const updated = await StorageAdapter.updateUser(user.id, {
      lastLoginAt: Date.now(),
    });
    return NextResponse.json({
      success: true,
      lastLoginAt: updated.lastLoginAt,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Lỗi máy chủ nội bộ." },
      { status: 500 }
    );
  }
}
