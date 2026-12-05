import { NextResponse } from "next/server";

/**
 * Đăng nhập Google — TẠM THỜI TẮT (GĐ1 an ninh, worker 4).
 *
 * Lý do: repo chưa có Google OAuth Client ID (không có GOOGLE_CLIENT_ID,
 * không có Google Identity Services, không có client id dạng
 * *.apps.googleusercontent.com ở bất kỳ đâu trong src/, .env.example hay
 * docs). Không có client ID thì không thể xác thực ID token của Google,
 * nên mọi request tới route này đều bị từ chối — kể cả request giả mạo
 * chỉ gửi email (lỗ hổng cũ: route cũ tin email thô và tự tạo/match
 * tài khoản, chiếm được cả tài khoản admin).
 *
 * Để bật lại: thầy tạo OAuth Client ID (Google Cloud Console →
 * APIs & Services → Credentials → OAuth client ID, loại Web application),
 * rồi đặt GOOGLE_CLIENT_ID trên Vercel; sau đó triển khai đường FULL
 * (verifyIdToken bằng google-auth-library, chỉ match theo googleId
 * hoặc email đã xác thực, role luôn "student").
 */
export const dynamic = "force-dynamic";

const DISABLED_MESSAGE =
  "Đăng nhập Google tạm thời không dùng được — vui lòng dùng tài khoản do thầy cấp.";

export async function POST() {
  return NextResponse.json(
    { success: false, message: DISABLED_MESSAGE },
    { status: 503 }
  );
}
