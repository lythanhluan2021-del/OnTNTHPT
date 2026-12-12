import { NextRequest, NextResponse } from "next/server";
import { requireAdminActor, requireStaff } from "@/lib/staffAuth";
import { StorageAdapter } from "@/lib/db/storageAdapter";
import { isAdmin, sanitizeUserPatch } from "@/lib/permissions";

export const dynamic = "force-dynamic";

/**
 * Sửa tài khoản — phân quyền theo trường (12/12/2026):
 * - Admin: sửa mọi tài khoản, gồm cấp/thu hồi quyền giáo viên (đổi role)
 *   và gán trường (school). Cấp quyền giáo viên bắt buộc có trường.
 * - Giáo viên: chỉ sửa HS trường mình (họ tên/lớp/khóa-mở/reset mật khẩu);
 *   không đổi được role/trường/username. Xóa tài khoản: chỉ admin.
 */

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const auth = await requireStaff(req);
  if (!auth.ok) return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
  try {
    const { id } = params;
    const body = await req.json();

    const target = await StorageAdapter.getUserById(id);
    if (!target) {
      return NextResponse.json(
        { success: false, message: "Không tìm thấy người dùng cần cập nhật." },
        { status: 404 }
      );
    }

    const prepared = sanitizeUserPatch(auth.actor, target, body || {});
    if (!prepared.ok) {
      return NextResponse.json({ success: false, message: prepared.message }, { status: 403 });
    }
    const patch = prepared.patch;

    if (typeof patch.password === "string" && !patch.password.trim()) {
      delete patch.password;
    }
    if (patch.username) patch.username = patch.username.trim().toLowerCase();
    if (patch.fullName) patch.fullName = patch.fullName.trim();
    if (patch.className) patch.className = patch.className.trim();
    if (typeof patch.school === "string") patch.school = patch.school.trim();

    // Admin cấp quyền giáo viên (hoặc sửa giáo viên) phải có trường.
    const nextRole = patch.role || target.role;
    const nextSchool = patch.school !== undefined ? patch.school : target.school;
    if (isAdmin(auth.actor) && nextRole === "teacher" && !(nextSchool || "").trim()) {
      return NextResponse.json(
        { success: false, message: "Cấp quyền giáo viên phải gán trường cho giáo viên đó." },
        { status: 400 }
      );
    }

    const updated = await StorageAdapter.updateUser(id, patch);
    const { password: _, ...safeUser } = updated;

    return NextResponse.json({
      success: true,
      message: "Cập nhật thông tin người dùng thành công.",
      student: safeUser,
      user: safeUser,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Lỗi cập nhật." },
      { status: 400 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  // Xóa tài khoản + dọn dữ liệu: chỉ admin toàn quyền. Giáo viên chỉ
  // khóa/mở tài khoản HS trường mình qua PUT isActive.
  const auth = await requireAdminActor(req);
  if (!auth.ok) return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
  try {
    const { id } = params;
    if (id === auth.actor.id) {
      return NextResponse.json(
        { success: false, message: "Không thể tự xóa tài khoản quản trị của chính mình." },
        { status: 400 }
      );
    }
    const ok = await StorageAdapter.deleteUser(id);

    if (!ok) {
      return NextResponse.json(
        { success: false, message: "Không tìm thấy người dùng cần xóa." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Đã xóa tài khoản người dùng và dọn dẹp dữ liệu thành công.",
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Lỗi khi xóa người dùng." },
      { status: 400 }
    );
  }
}
