import { NextRequest, NextResponse } from "next/server";
import { jwtVerify, SignJWT } from "jose";

/**
 * Xác thực phiên phía máy chủ (GĐ1 an ninh).
 * Phiên là JWT HS256 ký bằng AUTH_JWT_SECRET, lưu trong cookie httpOnly
 * `thpt_session`. Không còn tin localStorage hay userId do client gửi lên.
 * Edge-compatible: chỉ dùng `jose` + process.env, không dùng Node API.
 */

export interface SessionUser {
  id: string;
  username: string;
  role: string;
}

export type AuthResult =
  | { ok: true; user: SessionUser }
  | { ok: false; status: 401 | 403; message: string };

export const SESSION_COOKIE_NAME = "thpt_session";

/** Thông báo khi máy chủ chưa cấu hình khóa phiên (fail closed, HTTP 500). */
export const AUTH_NOT_CONFIGURED_MESSAGE =
  "Máy chủ chưa cấu hình khóa phiên, vui lòng liên hệ giáo viên.";

const REMEMBER_ME_MAX_AGE_SECONDS = 30 * 24 * 60 * 60; // 30 ngày
const SESSION_MAX_AGE_SECONDS = 24 * 60 * 60; // 24 giờ

/** true khi đã cấu hình AUTH_JWT_SECRET. */
export function isSessionConfigured(): boolean {
  return !!process.env.AUTH_JWT_SECRET;
}

function getSecretKey(): Uint8Array {
  const secret = process.env.AUTH_JWT_SECRET;
  // KHÔNG tạo khóa dự phòng: thiếu khóa thì fail closed ở nơi gọi.
  if (!secret) throw new Error(AUTH_NOT_CONFIGURED_MESSAGE);
  return new TextEncoder().encode(secret);
}

function getMaxAgeSeconds(rememberMe: boolean): number {
  return rememberMe ? REMEMBER_ME_MAX_AGE_SECONDS : SESSION_MAX_AGE_SECONDS;
}

/** Ký JWT phiên. Hạn JWT khớp đúng với maxAge của cookie. */
export async function signSessionToken(
  user: { id: string; username: string; role: string },
  rememberMe: boolean
): Promise<string> {
  const maxAge = getMaxAgeSeconds(rememberMe);
  return await new SignJWT({ username: user.username, role: user.role })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime(Math.floor(Date.now() / 1000) + maxAge)
    .sign(getSecretKey());
}

/** Ghi cookie phiên httpOnly lên response. */
export function setSessionCookie(res: NextResponse, token: string, rememberMe: boolean): void {
  res.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: getMaxAgeSeconds(rememberMe),
  });
}

/** Xóa cookie phiên (đăng xuất). */
export function clearSessionCookie(res: NextResponse): void {
  res.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

async function verifySessionToken(req: NextRequest): Promise<AuthResult> {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (!token) {
    return { ok: false, status: 401, message: "Chưa đăng nhập." };
  }
  let payload;
  try {
    ({ payload } = await jwtVerify(token, getSecretKey()));
  } catch {
    return {
      ok: false,
      status: 401,
      message: "Phiên đăng nhập không hợp lệ hoặc đã hết hạn.",
    };
  }
  const id = typeof payload.sub === "string" ? payload.sub : "";
  const username = typeof payload.username === "string" ? payload.username : "";
  const role = typeof payload.role === "string" ? payload.role : "";
  if (!id || !username || !role) {
    return { ok: false, status: 401, message: "Phiên đăng nhập không hợp lệ." };
  }
  return { ok: true, user: { id, username, role } };
}

/** Yêu cầu phiên hợp lệ bất kỳ vai trò nào. 401 khi không có/không hợp lệ. */
export async function requireAuth(req: NextRequest): Promise<AuthResult> {
  return verifySessionToken(req);
}

/** Yêu cầu phiên hợp lệ và vai trò admin. 401 khi chưa đăng nhập, 403 khi không phải admin. */
export async function requireAdmin(req: NextRequest): Promise<AuthResult> {
  const result = await verifySessionToken(req);
  if (!result.ok) return result;
  if (result.user.role !== "admin") {
    return { ok: false, status: 403, message: "Tài khoản này không có quyền quản trị." };
  }
  return result;
}

/**
 * Yêu cầu phiên admin HOẶC giáo viên theo JWT (cho middleware Edge).
 * Handler phía server vẫn phải đối chiếu lại bản ghi DB (staffAuth) —
 * JWT chỉ là lớp chặn sớm, không phải nguồn quyền cuối cùng.
 */
export async function requireStaffJwt(req: NextRequest): Promise<AuthResult> {
  const result = await verifySessionToken(req);
  if (!result.ok) return result;
  if (result.user.role !== "admin" && result.user.role !== "teacher") {
    return { ok: false, status: 403, message: "Tài khoản này không có quyền quản trị." };
  }
  return result;
}
