import { NextResponse } from "next/server";
import { StorageAdapter } from "@/lib/db/storageAdapter";

export const dynamic = "force-dynamic";

/**
 * API công khai: chỉ trả về SỐ LIỆU TỔNG HỢP, không trả bất kỳ thông tin
 * cá nhân nào (không tên, không email, không lớp, không tên đăng nhập).
 * Dùng cho nút "Thống kê sử dụng" ở trang đăng nhập.
 */
export async function GET() {
  try {
    const users = await StorageAdapter.getUsers();
    const attempts = await StorageAdapter.getAttempts();

    const now = Date.now();
    const sevenDaysAgo = now - 7 * 24 * 60 * 60 * 1000;

    const students = users.filter((u) => u.role === "student");
    const activeUsers = users.filter((u) => u.isActive);
    const googleUsers = users.filter((u) => u.authProvider === "google");
    const officialUsers = users.filter(
      (u) => (u.accountType || "official") === "official"
    );
    const activeLast7Days = users.filter(
      (u) => u.lastLoginAt && u.lastLoginAt >= sevenDaysAgo
    );

    return NextResponse.json({
      success: true,
      stats: {
        totalUsers: users.length,
        totalStudents: students.length,
        activeUsers: activeUsers.length,
        googleUsers: googleUsers.length,
        officialUsers: officialUsers.length,
        activeLast7Days: activeLast7Days.length,
        totalAttempts: attempts.length,
      },
    });
  } catch (error: any) {
    console.error("Lỗi tải thống kê công khai:", error);
    return NextResponse.json(
      { success: false, message: "Không tải được thống kê lúc này." },
      { status: 500 }
    );
  }
}
