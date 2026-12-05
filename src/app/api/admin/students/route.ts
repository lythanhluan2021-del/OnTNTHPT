import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/serverAuth";
import { StorageAdapter } from "@/lib/db/storageAdapter";
import { User } from "@/types";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.ok) return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
  try {
    const { searchParams } = new URL(req.url);
    const className = searchParams.get("class");
    const role = searchParams.get("role"); // "all" | "student" | "teacher" | "admin"
    const accountType = searchParams.get("accountType"); // "all" | "official" | "free"

    let allUsers = await StorageAdapter.getUsers();

    if (role && role !== "all") {
      allUsers = allUsers.filter((u) => u.role === role);
    }

    if (className && className !== "all") {
      allUsers = allUsers.filter((s) => s.className === className);
    }

    if (accountType && accountType !== "all") {
      allUsers = allUsers.filter((u) => u.accountType === accountType);
    }

    const safeUsers = allUsers.map(({ password: _, ...s }) => s);
    const safeStudents = safeUsers.filter((u) => u.role === "student");

    return NextResponse.json({
      success: true,
      users: safeUsers,
      students: safeStudents,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.ok) return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
  try {
    const body = await req.json();

    // Hỗ trợ cả 2 chế độ: Thêm đơn lẻ ({ fullName, username, password, className, role, accountType })
    // hoặc Thêm hàng loạt ({ students: [...] })
    if (Array.isArray(body.students)) {
      const candidates: Omit<User, "id" | "createdAt">[] = [];
      const errors: string[] = [];

      for (const item of body.students) {
        if (!item.username || !item.fullName) {
          errors.push(`Bỏ qua mục thiếu dữ liệu: ${JSON.stringify(item)}`);
          continue;
        }

        const userRole = item.role === "admin" || item.role === "teacher" ? item.role : "student";
        const candidateAccountType =
          item.accountType ||
          (item.className && item.className.toLowerCase().includes("tự do") ? "free" : "official");

        candidates.push({
          username: item.username.trim().toLowerCase(),
          fullName: item.fullName.trim(),
          role: userRole,
          className: item.className ? item.className.trim() : (userRole === "student" ? "12A1" : "Tổ Tin"),
          schoolYear: item.schoolYear || "2026-2027",
          password: item.password ? item.password.trim() : "",
          isActive: item.isActive !== undefined ? item.isActive : true,
          accountType: candidateAccountType,
        });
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

    // Thêm đơn lẻ
    const { username, fullName, className, password, role, accountType } = body;
    if (!username || !fullName) {
      return NextResponse.json(
        { success: false, message: "Vui lòng cung cấp Tên đăng nhập và Họ tên người dùng." },
        { status: 400 }
      );
    }

    const userRole = role === "admin" || role === "teacher" ? role : "student";
    const singleAccountType =
      accountType || (className && className.toLowerCase().includes("tự do") ? "free" : "official");

    // GĐ1: tài khoản mới BẮT BUỘC có mật khẩu — không còn mật khẩu mặc định "123".
    if (!password || !password.trim()) {
      return NextResponse.json(
        { success: false, message: "Vui lòng nhập mật khẩu cho tài khoản mới." },
        { status: 400 }
      );
    }

    const newUser = await StorageAdapter.createUser({
      username: username.trim().toLowerCase(),
      fullName: fullName.trim(),
      role: userRole,
      className: className ? className.trim() : (userRole === "student" ? "12A1" : "Tổ Tin"),
      schoolYear: "2026-2027",
      password: password.trim(),
      isActive: true,
      accountType: singleAccountType,
    });

    const { password: _, ...safeUser } = newUser;

    return NextResponse.json({
      success: true,
      message: `Đã cấp tài khoản cho ${userRole === "student" ? "học sinh" : userRole === "teacher" ? "giáo viên" : "quản trị viên"} "${fullName}" thành công!`,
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
