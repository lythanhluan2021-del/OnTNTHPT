import { NextRequest, NextResponse } from "next/server";
import { StorageAdapter } from "@/lib/db/storageAdapter";

export const dynamic = "force-dynamic";

/**
 * POST /api/auth/ping — ghi nhận một lần mở app của học sinh đã đăng nhập.
 * Client khôi phục phiên từ localStorage (không gọi lại /api/auth/login) nên
 * lần mở app sau lần đăng nhập đầu không được ghi lastLoginAt; ping này lấp
 * khoảng trống đó để trang Quản trị thấy ai vừa vào lớp theo thời gian thực.
 * Chỉ cập nhật đúng trường lastLoginAt, không đổi gì khác; userId không tồn
 * tại thì trả 404. Không yêu cầu mật khẩu (chỉ chạm tới mốc thời gian).
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const userId = typeof body?.userId === "string" ? body.userId.trim() : "";
    if (!userId) {
      return NextResponse.json(
        { success: false, message: "Thiếu userId." },
        { status: 400 }
      );
    }

    const updated = await StorageAdapter.updateUser(userId, {
      lastLoginAt: Date.now(),
    });
    return NextResponse.json({
      success: true,
      lastLoginAt: updated.lastLoginAt,
    });
  } catch (error: any) {
    const message = error?.message || "Lỗi máy chủ nội bộ.";
    const status = message.includes("Không tìm thấy") ? 404 : 500;
    return NextResponse.json({ success: false, message }, { status });
  }
}
