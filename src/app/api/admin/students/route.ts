import { NextRequest, NextResponse } from "next/server";
import { requireStaff } from "@/lib/staffAuth";
import { StorageAdapter } from "@/lib/db/storageAdapter";
import {
  canManageUser,
  isAdmin,
  sanitizeNewUser,
  visibleUsers,
} from "@/lib/permissions";
import { User } from "@/types";

export const dynamic = "force-dynamic";

/**
 * Quản lý tài khoản — phân quyền theo trường (12/12/2026):
 * - Admin: xem/cấp mọi tài khoản, cấp/thu hồi quyền giáo viên + gán trường.
 * - Giáo viên: chỉ xem/cấp tài khoản HỌC SINH trường mình (role/school bị
 *   ép phía server, client gửi gì cũng không vượt được).
 */

export async function GET(req: NextRequest) {
  const auth = await requireStaff(req);
  if (!auth.ok) return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
  try {
    const { searchParams } = new URL(req.url);
    const className = searchParams.get("class");
    const role = searchParams.get("role");
    const accountType = searchParams.get("accountType");
    const school = searchParams.get("school");

    const allUsers = await StorageAdapter.getUsers();
    let scoped = visibleUsers(auth.actor, allUsers);

    if (role && role !== "all") scoped = scoped.filter((u) => u.role === role);
    if (className && className !== "all") scoped = scoped.filter((s) => s.className === className);
    if (accountType && accountType !== "all") scoped = scoped.filter((u) => u.accountType === accountType);
    if (isAdmin(auth.actor) && school && school !== "all") {
      scoped = scoped.filter((u) => (u.school || "") === school);
    }

    const safeUsers = scoped.map(({ password: _, ...s }) => s);
    const safeStudents = safeUsers.filter((u) => u.role === "student");

    return NextResponse.json({
      success: true,
      users: safeUsers,
      students: safeStudents,
      actor: { id: auth.actor.id, role: auth.actor.role, school: auth.actor.school || "" },
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireStaff(req);
  if (!auth.ok) return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
  try {
    const body = await req.json();

    if (Array.isArray(body.students)) {
      const candidates: Omit<User, "id" | "createdAt">[] = [];
      const errors: string[] = [];
      const existingUsers = await StorageAdapter.getUsers();
      const existingByUsername = new Map(existingUsers.map((u) => [u.username.toLowerCase(), u]));

      for (const item of body.students) {
        const prepared = sanitizeNewUser(auth.actor, item || {});
        if (!prepared.ok) {
          errors.push(`Bỏ qua ${item?.username || "(thiếu tên đăng nhập)"}: ${prepared.message}`);
          continue;
        }
        // Chống chiếm tài khoản qua import: username đã tồn tại ngoài phạm
        // vi quản lý (HS trường khác / giáo viên / admin) thì bỏ qua.
        const existing = existingByUsername.get(prepared.user.username);
        if (existing && !canManageUser(auth.actor, existing)) {
          errors.push(`Bỏ qua ${prepared.user.username}: tên đăng nhập đã tồn tại ngoài phạm vi quản lý của bạn.`);
          continue;
        }
        candidates.push(prepared.user);
      }

      const result = await StorageAdapter.createUsersBatch(candidates);
      const allErrors = [...errors, ...result.errors];
      const parts: string[] = [];
      if (result.created.length > 0) parts.push(`Cấp mới ${result.created.length} tài khoản`);
      if (result.updated.length > 0) parts.push(`Cập nhật ${result.updated.length} tài khoản`);
      const detailMsg = parts.length > 0 ? parts.join(", ") : "Không có thay đổi";

      return NextResponse.json({
        success: true,
        message: `Đã xử lý thành công (${detailMsg}).`,
        createdCount: result.created.length,
        updatedCount: result.updated.length,
        errors: allErrors,
      });
    }

    const prepared = sanitizeNewUser(auth.actor, body || {});
    if (!prepared.ok) {
      return NextResponse.json({ success: false, message: prepared.message }, { status: 400 });
    }
    if (!prepared.user.password || !prepared.user.password.trim()) {
      return NextResponse.json(
        { success: false, message: "Vui lòng nhập mật khẩu cho tài khoản mới." },
        { status: 400 }
      );
    }

    const newUser = await StorageAdapter.createUser(prepared.user);
    const { password: _, ...safeUser } = newUser;

    return NextResponse.json({
      success: true,
      message: `Đã cấp tài khoản cho ${newUser.role === "student" ? "học sinh" : newUser.role === "teacher" ? "giáo viên" : "quản trị viên"} "${newUser.fullName}" thành công!`,
      student: safeUser,
      user: safeUser,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Lỗi tạo tài khoản người dùng." },
      { status: 400 }
    );
  }
}
