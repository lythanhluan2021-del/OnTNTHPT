import { NextRequest, NextResponse } from "next/server";
import { StorageAdapter } from "@/lib/db/storageAdapter";
import { hashPassword, verifyPassword } from "@/lib/passwords";
import { signSessionToken, setSessionCookie } from "@/lib/serverAuth";
import { checkLoginRateLimit } from "@/lib/loginRateLimit";

/**
 * POST /api/auth/change-password
 * Đổi mật khẩu của chính mình (dùng cho lần đăng nhập đầu khi tài khoản
 * bị ép đổi mật khẩu, và cho học sinh/admin đổi mật khẩu bất cứ lúc nào).
 *
 * Body: { userId, currentPassword, newPassword }
 * - 404: không tìm thấy người dùng
 * - 400: tài khoản Google-only (không có mật khẩu để đổi) / mật khẩu mới
 *   không hợp lệ (dưới 8 ký tự hoặc trùng mật khẩu hiện tại)
 * - 401: mật khẩu hiện tại không đúng
 * Thành công: lưu hash mới, xóa cờ mustChangePassword và cấp phiên mới.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { userId, currentPassword, newPassword } = body ?? {};

    if (!userId || typeof currentPassword !== "string" || typeof newPassword !== "string") {
      return NextResponse.json(
        { success: false, message: "Thiếu thông tin đổi mật khẩu." },
        { status: 400 }
      );
    }

    // Chống dò mật khẩu hiện tại qua đường đổi mật khẩu (cùng giới hạn
    // đăng nhập, khóa theo IP + userId).
    const limit = await checkLoginRateLimit(req, `change-password:${String(userId)}`);
    if (!limit.allowed) {
      return NextResponse.json(
        { success: false, message: "Thử quá nhiều lần, vui lòng đợi ít phút rồi thử lại." },
        { status: 429 }
      );
    }

    const user = await StorageAdapter.getUserById(String(userId));
    if (!user || user.isActive === false) {
      // Thông báo chung, không phân biệt tài khoản không tồn tại / bị khóa.
      return NextResponse.json(
        { success: false, message: "Mật khẩu hiện tại không đúng." },
        { status: 401 }
      );
    }

    // Tài khoản chỉ đăng nhập bằng Google thì không có mật khẩu để đổi.
    if (user.authProvider === "google" && !user.password) {
      return NextResponse.json(
        { success: false, message: "Tài khoản Google không đổi mật khẩu tại đây." },
        { status: 400 }
      );
    }

    // Xác thực mật khẩu hiện tại (chấp nhận cả hash bcrypt lẫn
    // plaintext cũ trong giai đoạn migration).
    const check = await verifyPassword(currentPassword, user.password);
    if (!check.ok) {
      return NextResponse.json(
        { success: false, message: "Mật khẩu hiện tại không đúng." },
        { status: 401 }
      );
    }

    if (newPassword.length < 8) {
      return NextResponse.json(
        { success: false, message: "Mật khẩu mới phải có ít nhất 8 ký tự." },
        { status: 400 }
      );
    }
    if (newPassword === currentPassword) {
      return NextResponse.json(
        { success: false, message: "Mật khẩu mới phải khác mật khẩu hiện tại." },
        { status: 400 }
      );
    }

    const newHash = await hashPassword(newPassword);
    const updated = await StorageAdapter.updateUser(user.id, {
      password: newHash,
      mustChangePassword: false,
    });

    const { password: _, ...safeUser } = updated;
    const res = NextResponse.json({ success: true, user: safeUser });
    const token = await signSessionToken(safeUser, true);
    setSessionCookie(res, token, true);
    return res;
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error?.message || "Lỗi đổi mật khẩu." },
      { status: 500 }
    );
  }
}
