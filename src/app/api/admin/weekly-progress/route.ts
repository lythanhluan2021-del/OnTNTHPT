import { NextRequest, NextResponse } from "next/server";
import { requireStaff } from "@/lib/staffAuth";
import { isTeacher } from "@/lib/permissions";
import { StorageAdapter } from "@/lib/db/storageAdapter";
import { getAllWeeklyPlans } from "@/data/weeklyPlan";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const auth = await requireStaff(req);
  if (!auth.ok) return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
  try {
    const { searchParams } = new URL(req.url);
    const weekId = searchParams.get("weekId") || undefined;
    const className = searchParams.get("class") || undefined;
    const mode = searchParams.get("mode") || "week";

    if (mode === "matrix") {
      const matrixData = await StorageAdapter.getWeeklyMatrix(className, isTeacher(auth.actor) ? auth.actor.school || "" : undefined);
      return NextResponse.json({
        success: true,
        weeks: matrixData.weeks,
        rows: matrixData.rows,
      });
    }

    const allWeeks = getAllWeeklyPlans();
    const progress = await StorageAdapter.getWeeklyProgress(weekId, className, isTeacher(auth.actor) ? auth.actor.school || "" : undefined);

    return NextResponse.json({
      success: true,
      allWeeks,
      ...progress,
    });
  } catch (error: any) {
    console.error("[WeeklyProgressAPI] Lỗi khi lấy tiến độ tuần:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Lỗi khi lấy tiến độ theo tuần." },
      { status: 500 }
    );
  }
}
