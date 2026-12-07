import { NextRequest, NextResponse } from "next/server";
import { StorageAdapter } from "@/lib/db/storageAdapter";
import { verifyPassword } from "@/lib/passwords";
import {
  requireAuth,
  isSessionConfigured,
  AUTH_NOT_CONFIGURED_MESSAGE,
  clearSessionCookie,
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

/**
 * DELETE /api/auth/me — N14: học sinh tự xóa tài khoản của chính mình.
 * Chỉ xóa ĐÚNG tài khoản trong phiên (không nhận id từ client).
 * Xác nhận 2 lớp: (1) nhập lại mật khẩu hiện tại nếu tài khoản có mật khẩu
 * (tài khoản chỉ đăng nhập bằng Google thì bỏ qua lớp này) + (2) gõ đúng
 * chữ "XOA" vào ô xác nhận. Tài khoản quản trị/giáo viên KHÔNG tự xóa
 * ở đây (phải do quản trị viên khác xóa qua /api/admin/students/[id])
 * để tránh khóa mất quyền quản trị. Xóa kèm toàn bộ attempts (tái dùng
 * StorageAdapter.deleteUser — cùng logic dọn attempts của admin) rồi
 * xóa phiên (clear cookie thpt_session) để đăng xuất ngay.
 */
export async function DELETE(req: NextRequest) {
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
        { success: false, message: "Không tìm thấy tài khoản." },
        { status: 404 }
      );
    }

    if (user.role === "admin" || user.role === "teacher") {
      return NextResponse.json(
        {
          success: false,
          message: "Tài khoản quản trị/giáo viên không tự xóa tại đây. Nhờ quản trị viên khác xóa giúp.",
        },
        { status: 403 }
      );
    }

    const body = await req.json().catch(() => null);
    const { currentPassword, confirmText } = body ?? {};
    if (confirmText !== "XOA") {
      return NextResponse.json(
        { success: false, message: "Vui lòng gõ đúng chữ XOA để xác nhận xóa tài khoản." },
        { status: 400 }
      );
    }

    // Tài khoản có mật khẩu phải nhập lại mật khẩu hiện tại.
    // Tài khoản chỉ đăng nhập bằng Google (không có mật khẩu) thì bỏ qua.
    if (user.password) {
      if (typeof currentPassword !== "string" || !currentPassword) {
        return NextResponse.json(
          { success: false, message: "Vui lòng nhập mật khẩu hiện tại để xác nhận." },
          { status: 400 }
        );
      }
      const check = await verifyPassword(currentPassword, user.password);
      if (!check.ok) {
        return NextResponse.json(
          { success: false, message: "Mật khẩu hiện tại không đúng." },
          { status: 401 }
        );
      }
    }

    await StorageAdapter.deleteUser(user.id);

    const res = NextResponse.json({
      success: true,
      message: "Đã xóa vĩnh viễn tài khoản và toàn bộ bài làm của bạn.",
    });
    clearSessionCookie(res);
    return res;
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
