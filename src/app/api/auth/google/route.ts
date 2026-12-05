import { NextRequest, NextResponse } from "next/server";
import { StorageAdapter } from "@/lib/db/storageAdapter";
import {
  signSessionToken,
  setSessionCookie,
  isSessionConfigured,
  AUTH_NOT_CONFIGURED_MESSAGE,
} from "@/lib/serverAuth";
import { checkLoginRateLimit, LOGIN_RATE_LIMIT_MESSAGE } from "@/lib/loginRateLimit";
import {
  verifyGoogleIdToken,
  resolveGoogleUser,
  GOOGLE_CLIENT_ID_MISSING_MESSAGE,
  type GoogleUserStore,
} from "@/lib/googleSignIn";

/**
 * Đăng nhập Google — BẬT LẠI 05/12/2026 (đường FULL).
 *
 * Chính sách thầy quyết lúc 13:07 ngày 05/12/2026: tài khoản Google CŨ
 * HAY MỚI đều đăng nhập được. Client gửi Google ID token (credential)
 * từ Google Identity Services; máy chủ verify token bằng
 * OAuth2Client.verifyIdToken (audience = GOOGLE_CLIENT_ID), BẮT BUỘC
 * email_verified. Match theo googleId → email đã xác thực; không tìm
 * thấy thì TỰ TẠO tài khoản mới (student / free / google-only). KHÔNG
 * bao giờ match/tạo role admin. Xem `src/lib/googleSignIn.ts`.
 *
 * Lỗi cũ (GĐ1, đã xóa hẳn): route cũ tin email thô do client tự khai
 * và tự tạo/match tài khoản, chiếm được cả tài khoản admin.
 */
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const credential = body?.credential;
    if (!credential || typeof credential !== "string") {
      return NextResponse.json(
        { success: false, message: "Thiếu thông tin đăng nhập Google." },
        { status: 400 }
      );
    }

    // (1) Giới hạn số lần đăng nhập Google — 10 lần/10 phút/IP, chống
    // spam tạo tài khoản (khóa chung "google" vì chưa có username trước
    // khi verify token).
    const limit = await checkLoginRateLimit(req, "google");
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

    // (3) Xác thực ID token (thiếu GOOGLE_CLIENT_ID → 500, không fallback).
    let identity;
    try {
      identity = await verifyGoogleIdToken(credential);
    } catch (e: any) {
      const msg = e?.message || "Phiên đăng nhập Google không hợp lệ, vui lòng thử lại.";
      const status = msg === GOOGLE_CLIENT_ID_MISSING_MESSAGE ? 500 : 401;
      return NextResponse.json({ success: false, message: msg }, { status });
    }

    // (4) Match / link / tự tạo tài khoản (xem src/lib/googleSignIn.ts).
    const users = await StorageAdapter.getUsers();
    const store: GoogleUserStore = {
      findByGoogleId: (googleId) => users.find((u) => u.googleId === googleId),
      findByEmail: (email) =>
        users.find((u) => u.email && u.email.trim().toLowerCase() === email),
      isUsernameTaken: (username) =>
        users.some((u) => u.username.toLowerCase() === username.toLowerCase()),
      createUser: (input) => StorageAdapter.createUser(input),
      updateUser: (id, updates) => StorageAdapter.updateUser(id, updates),
    };
    const result = await resolveGoogleUser(identity, store);
    if (result.kind === "rejected") {
      return NextResponse.json(
        { success: false, message: result.message },
        { status: result.status }
      );
    }

    // (5) Cấp phiên JWT bằng cookie httpOnly, giống hệt route đăng nhập
    // bằng mật khẩu (ghi nhớ 30 ngày).
    const user = result.user;
    const { password: _, ...safeUser } = user;
    const token = await signSessionToken(
      { id: user.id, username: user.username, role: user.role },
      true
    );
    const res = NextResponse.json({
      success: true,
      message:
        result.kind === "created"
          ? "Đã tạo tài khoản học tập mới. Chào mừng em đến với SINO!"
          : "Đăng nhập thành công!",
      user: safeUser,
    });
    setSessionCookie(res, token, true);
    return res;
  } catch (error: any) {
    console.error("Lỗi đăng nhập Google:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Lỗi máy chủ nội bộ." },
      { status: 500 }
    );
  }
}
