import { OAuth2Client } from "google-auth-library";
import type { User } from "@/types";

/**
 * Đăng nhập Google THẬT (bật lại 05/12/2026).
 *
 * Chính sách thầy quyết lúc 13:07 ngày 05/12/2026: tài khoản Google CŨ
 * HAY MỚI đều đăng nhập được — tài khoản Google chưa có trong hệ thống
 * thì TỰ TẠO (role luôn "student", accountType "free"), không cần xin
 * cấp trước. (Chính sách match-only trước đó — chỉ 7 tài khoản Google
 * cũ, tài khoản mới bị 403 — đã bị thầy hủy.)
 *
 * An toàn (giữ từ GĐ1): chỉ tin ID token đã verify bằng
 * OAuth2Client.verifyIdToken với audience = GOOGLE_CLIENT_ID; BẮT BUỘC
 * email_verified; KHÔNG BAO GIỜ match/tạo role admin (hay teacher);
 * KHÔNG tin email thô do client tự khai.
 */

/** Danh tính đã xác thực từ Google ID token. */
export interface GoogleIdentity {
  sub: string;
  email: string;
  emailVerified: boolean;
  name?: string;
  picture?: string;
}

export const GOOGLE_CLIENT_ID_MISSING_MESSAGE =
  "Máy chủ chưa cấu hình đăng nhập Google, vui lòng liên hệ giáo viên.";
export const GOOGLE_TOKEN_INVALID_MESSAGE =
  "Phiên đăng nhập Google không hợp lệ, vui lòng thử lại.";
export const GOOGLE_EMAIL_UNVERIFIED_MESSAGE =
  "Tài khoản Google chưa xác thực email, không thể đăng nhập.";
export const GOOGLE_ADMIN_FORBIDDEN_MESSAGE =
  "Tài khoản này không dùng được với đăng nhập Google. Vui lòng liên hệ giáo viên quản trị.";
export const GOOGLE_ACCOUNT_LOCKED_MESSAGE =
  "Tài khoản này đang tạm thời bị khóa. Vui lòng liên hệ giáo viên quản trị.";

/**
 * Xác thực Google ID token bằng google-auth-library.
 * Ném lỗi với message là 1 trong các hằng trên (route tự map sang status).
 */
export async function verifyGoogleIdToken(credential: string): Promise<GoogleIdentity> {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId) {
    console.error("[googleSignIn] Thiếu biến môi trường GOOGLE_CLIENT_ID.");
    throw new Error(GOOGLE_CLIENT_ID_MISSING_MESSAGE);
  }
  const client = new OAuth2Client(clientId);
  let payload;
  try {
    const ticket = await client.verifyIdToken({ idToken: credential, audience: clientId });
    payload = ticket.getPayload();
  } catch (e) {
    console.warn("[googleSignIn] verifyIdToken thất bại:", e);
    throw new Error(GOOGLE_TOKEN_INVALID_MESSAGE);
  }
  if (!payload?.sub || !payload?.email) {
    throw new Error(GOOGLE_TOKEN_INVALID_MESSAGE);
  }
  return {
    sub: payload.sub,
    email: payload.email,
    emailVerified: payload.email_verified === true,
    name: payload.name || undefined,
    picture: payload.picture || undefined,
  };
}

/** Kho người dùng tối thiểu mà bước quyết định cần (route nối vào StorageAdapter). */
export interface GoogleUserStore {
  findByGoogleId(googleId: string): User | undefined;
  findByEmail(email: string): User | undefined;
  isUsernameTaken(username: string): boolean;
  createUser(user: Omit<User, "id" | "createdAt">): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User>;
}

export type GoogleResolveResult =
  | { kind: "matched"; user: User }
  | { kind: "created"; user: User }
  | { kind: "rejected"; status: 401 | 403; message: string };

/** Tên đăng nhập từ phần trước @ của email; thêm hậu tố -2, -3... khi trùng. */
export function buildUniqueGoogleUsername(email: string, store: GoogleUserStore): string {
  const rawLocal = email.split("@")[0] || "";
  const base =
    rawLocal
      .split("+")[0]
      .toLowerCase()
      .replace(/[^a-z0-9._-]/g, "") || "hs";
  let candidate = base;
  let n = 2;
  while (store.isUsernameTaken(candidate)) {
    candidate = `${base}-${n}`;
    n += 1;
  }
  return candidate;
}

/**
 * Quyết định đăng nhập cho một danh tính Google đã xác thực.
 * - Ưu tiên match theo googleId (ổn định), rồi theo email đã xác thực
 *   (7 tài khoản Google cũ có email nhưng googleId còn null → lần đầu
 *   này sẽ LINK googleId vào tài khoản cũ, không tạo trùng).
 * - Không tìm thấy → TỰ TẠO tài khoản mới (student / free / google-only).
 * - KHÔNG bao giờ cấp phiên cho role khác "student".
 */
export async function resolveGoogleUser(
  identity: GoogleIdentity,
  store: GoogleUserStore
): Promise<GoogleResolveResult> {
  if (!identity.emailVerified) {
    return { kind: "rejected", status: 401, message: GOOGLE_EMAIL_UNVERIFIED_MESSAGE };
  }
  const email = identity.email.trim().toLowerCase();

  // 1. Match theo googleId trước (định danh ổn định của Google).
  let user = store.findByGoogleId(identity.sub);
  // 2. Match theo email đã xác thực (lần đầu của 7 tài khoản Google cũ).
  if (!user) user = store.findByEmail(email);

  if (user) {
    // KHÔNG bao giờ cấp phiên admin/teacher qua Google.
    if (user.role !== "student") {
      return { kind: "rejected", status: 403, message: GOOGLE_ADMIN_FORBIDDEN_MESSAGE };
    }
    if (!user.isActive) {
      return { kind: "rejected", status: 403, message: GOOGLE_ACCOUNT_LOCKED_MESSAGE };
    }
    // LINK googleId vào tài khoản cũ (khi chưa có) + cập nhật mốc đăng nhập.
    // Lưu ý: KHÔNG đổi authProvider của tài khoản do thầy cấp (vẫn là tài
    // khoản chính khóa), chỉ gắn thêm googleId để lần sau match nhanh.
    // Đăng nhập Google KHÔNG bị chặn bởi cờ mustChangePassword: danh tính
    // đã xác thực bằng tài khoản Google của chính học sinh, không dùng
    // mật khẩu chung nên cờ đó không áp dụng cho luồng này.
    const updates: Partial<User> = { lastLoginAt: Date.now() };
    if (!user.googleId) updates.googleId = identity.sub;
    if (!user.email) updates.email = email;
    const updated = await store.updateUser(user.id, updates);
    return { kind: "matched", user: updated };
  }

  // 3. Chưa có trong hệ thống → tự tạo tài khoản Google-only mới.
  // Không mật khẩu, không bắt đổi mật khẩu (đăng nhập bằng Google).
  const created = await store.createUser({
    username: buildUniqueGoogleUsername(email, store),
    fullName: identity.name || email.split("@")[0] || "Học sinh",
    role: "student",
    accountType: "free",
    authProvider: "google",
    googleId: identity.sub,
    email,
    avatarUrl: identity.picture,
    isActive: true,
    mustChangePassword: false,
    lastLoginAt: Date.now(),
  });
  return { kind: "created", user: created };
}
