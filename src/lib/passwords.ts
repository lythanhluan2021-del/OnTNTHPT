/**
 * Tiện ích mật khẩu — GĐ1 an ninh SINO.
 *
 * Mọi mật khẩu lưu trong kho phải là bcrypt hash (cost 10). Các mật khẩu
 * plaintext cũ vẫn được chấp nhận ở lần đăng nhập tiếp theo (migration path)
 * và được re-hash ngay khi đó; verifyPassword báo needsRehash=true để
 * phía đăng nhập biết cần lưu lại hash mới.
 */
import bcrypt from "bcryptjs";
import crypto from "crypto";

const BCRYPT_COST = 10;
const BCRYPT_PREFIXES = ["$2a$", "$2b$", "$2y$"];

export function isHashedPassword(pw: string | undefined): boolean {
  if (!pw || typeof pw !== "string") return false;
  return BCRYPT_PREFIXES.some((prefix) => pw.startsWith(prefix));
}

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, BCRYPT_COST);
}

export async function verifyPassword(
  plain: string,
  stored: string | undefined
): Promise<{ ok: boolean; needsRehash: boolean }> {
  if (!stored || typeof stored !== "string" || stored.length === 0) {
    return { ok: false, needsRehash: false };
  }

  if (isHashedPassword(stored)) {
    const ok = await bcrypt.compare(plain, stored);
    return { ok, needsRehash: false };
  }

  // Migration path: mật khẩu plaintext cũ — so sánh timing-safe.
  // needsRehash=true cho cả nhánh plaintext (đúng contract GĐ1); phía
  // đăng nhập chỉ re-hash sau khi ok=true nên không có nguy cơ khóa
  // tài khoản bằng mật khẩu sai.
  const plainBuf = Buffer.from(plain, "utf8");
  const storedBuf = Buffer.from(stored, "utf8");
  let ok: boolean;
  if (plainBuf.length === storedBuf.length) {
    ok = crypto.timingSafeEqual(plainBuf, storedBuf);
  } else {
    ok = false;
  }
  return { ok, needsRehash: true };
}
