import { NextRequest } from "next/server";
import { requireAuth } from "@/lib/serverAuth";
import { StorageAdapter } from "@/lib/db/storageAdapter";
import { isAdmin, isStaff } from "@/lib/permissions";
import { User } from "@/types";

/**
 * Xác thực nhân viên quản trị (admin/giáo viên) phía server.
 *
 * Khác requireAdmin (chỉ đọc role trong JWT): ở đây đối chiếu lại bản ghi
 * user trong DB mỗi request — admin thu hồi quyền giáo viên (đổi role/khóa
 * tài khoản/đổi trường) là có hiệu lực ngay, không phải chờ JWT hết hạn
 * (phiên "ghi nhớ" tới 30 ngày). Trường quản lý cũng lấy từ DB, client
 * không tự khai được.
 */

export type StaffAuthResult =
  | { ok: true; actor: User }
  | { ok: false; status: 401 | 403; message: string };

async function resolveActor(req: NextRequest): Promise<StaffAuthResult> {
  const auth = await requireAuth(req);
  if (!auth.ok) return auth;
  const actor = await StorageAdapter.getUserById(auth.user.id);
  if (!actor || actor.isActive === false) {
    return { ok: false, status: 403, message: "Tài khoản không còn quyền truy cập quản trị." };
  }
  return { ok: true, actor };
}

/** Admin hoặc giáo viên (theo bản ghi DB hiện tại). */
export async function requireStaff(req: NextRequest): Promise<StaffAuthResult> {
  const result = await resolveActor(req);
  if (!result.ok) return result;
  if (!isStaff(result.actor)) {
    return { ok: false, status: 403, message: "Tài khoản này không có quyền quản trị." };
  }
  return result;
}

/** Chỉ admin toàn quyền (theo bản ghi DB hiện tại). */
export async function requireAdminActor(req: NextRequest): Promise<StaffAuthResult> {
  const result = await resolveActor(req);
  if (!result.ok) return result;
  if (!isAdmin(result.actor)) {
    return {
      ok: false,
      status: 403,
      message: "Chỉ quản trị viên toàn quyền mới thực hiện được thao tác này.",
    };
  }
  return result;
}
