import { NextRequest, NextResponse } from "next/server";
import { requireStaff } from "@/lib/staffAuth";
import { isTeacher } from "@/lib/permissions";
import { StorageAdapter } from "@/lib/db/storageAdapter";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const auth = await requireStaff(req);
  if (!auth.ok) return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
  try {
    const { searchParams } = new URL(req.url);
    const selectedClass = searchParams.get("class") || "all";
    const accountType = (searchParams.get("accountType") || "all") as "all" | "official" | "free";

    // Chỉ đọc users + attempts 1 lần rồi tính cả tổng quan lẫn bảng học sinh
    // (trước đây 2 hàm riêng đọc lại toàn bộ 16k attempts -> 3 lần đọc cho 1 poll)
    // Giáo viên chỉ xem HS trường mình; admin xem toàn hệ thống.
    const schoolScope = isTeacher(auth.actor) ? auth.actor.school || "" : undefined;
    const { overview, students } = await StorageAdapter.getAdminDashboardData(
      selectedClass,
      accountType,
      schoolScope
    );

    return NextResponse.json({
      success: true,
      data: {
        overview,
        students,
      },
    });
  } catch (error: any) {
    console.error("Lỗi lấy dữ liệu Admin Dashboard:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Lỗi máy chủ nội bộ." },
      { status: 500 }
    );
  }
}
