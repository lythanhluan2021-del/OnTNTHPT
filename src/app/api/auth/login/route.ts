import { NextRequest, NextResponse } from "next/server";
import { StorageAdapter } from "@/lib/db/storageAdapter";
import { verifyPassword, hashPassword } from "@/lib/passwords";
import {
  signSessionToken,
  setSessionCookie,
  isSessionConfigured,
  AUTH_NOT_CONFIGURED_MESSAGE,
} from "@/lib/serverAuth";
import { checkLoginRateLimit, LOGIN_RATE_LIMIT_MESSAGE } from "@/lib/loginRateLimit";

/** Một thông báo chung cho cả "không có tài khoản" và "sai mật khẩu" (chống liệt kê tài khoản). */
const WRONG_CREDENTIALS_MESSAGE = "Tên đăng nhập hoặc mật khẩu không đúng.";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { username, password, rememberMe } = body;

    if (!username || !password) {
      return NextResponse.json(
        { success: false, message: "Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu." },
        { status: 400 }
      );
    }

    // (1) Giới hạn số lần đăng nhập — chạy TRƯỚC khi tra cứu tài khoản.
    const limit = await checkLoginRateLimit(req, String(username));
    if (!limit.allowed) {
      const res = NextResponse.json(
        { success: false, message: LOGIN_RATE_LIMIT_MESSAGE },
        { status: 429 }
      );
      res.headers.set("Retry-After", String(limit.retryAfterSeconds));
      return res;
    }

    // (2) Fail closed khi máy chủ chưa cấu hình khóa phiên.
    if (!isSessionConfigured()) {
      return NextResponse.json(
        { success: false, message: AUTH_NOT_CONFIGURED_MESSAGE },
        { status: 500 }
      );
    }

    const user = await StorageAdapter.getUserByUsername(String(username));

    if (!user) {
      return NextResponse.json(
        { success: false, message: WRONG_CREDENTIALS_MESSAGE },
        { status: 401 }
      );
    }

    if (!user.isActive) {
      return NextResponse.json(
        {
          success: false,
          message: "Tài khoản này đang tạm thời bị khóa. Vui lòng liên hệ giáo viên quản trị.",
        },
        { status: 403 }
      );
    }

    const { ok, needsRehash } = await verifyPassword(String(password), user.password);
    if (!ok) {
      return NextResponse.json(
        { success: false, message: WRONG_CREDENTIALS_MESSAGE },
        { status: 401 }
      );
    }

    // (3) Mật khẩu cũ (plaintext) được nâng cấp lên hash. Giữ nguyên cờ
    // mustChangePassword một cách tường minh để quá trình di trú không ép
    // người dùng đổi mật khẩu ngoài ý muốn.
    if (needsRehash) {
      try {
        const newHash = await hashPassword(String(password));
        await StorageAdapter.updateUser(user.id, {
          password: newHash,
          mustChangePassword: user.mustChangePassword ?? false,
        });
      } catch (e) {
        console.warn("Bỏ qua nâng cấp hash mật khẩu:", e);
      }
    }

    // (4) Tài khoản bắt buộc đổi mật khẩu: CHƯA cấp phiên, để UI hiện form đổi.
    if (user.mustChangePassword) {
      return NextResponse.json({
        success: true,
        mustChangePassword: true,
        userId: user.id,
        message: "Vui lòng đổi mật khẩu trước khi tiếp tục.",
      });
    }

    // Cập nhật thời điểm đăng nhập gần nhất (không chặn đăng nhập nếu hệ thống tệp read-only)
    try {
      await StorageAdapter.updateUser(user.id, { lastLoginAt: Date.now() });
    } catch (e) {
      console.warn("Bỏ qua cập nhật lastLoginAt:", e);
    }

    // Trả về thông tin an toàn (bỏ trường password) + cấp phiên bằng cookie httpOnly.
    const { password: _, ...safeUser } = user;
    const remember = rememberMe !== false; // mặc định ghi nhớ (30 ngày)
    const token = await signSessionToken(
      { id: user.id, username: user.username, role: user.role },
      remember
    );
    const res = NextResponse.json({
      success: true,
      message: "Đăng nhập thành công!",
      user: safeUser,
    });
    setSessionCookie(res, token, remember);
    return res;
  } catch (error: any) {
    console.error("Lỗi đăng nhập:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Lỗi máy chủ nội bộ." },
      { status: 500 }
    );
  }
}
