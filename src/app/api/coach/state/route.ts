import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/serverAuth";
import { CoachStorage } from "@/lib/db/coachStorage";
import { CoachState } from "@/types/coach";

export const dynamic = "force-dynamic";

/**
 * Trạng thái huấn luyện viên ("Hôm nay") của chính học sinh đang đăng nhập.
 * GET: đọc CoachState (trống nếu chưa có). POST: lưu — studentId LẤY TỪ
 * PHIÊN, bỏ qua studentId client gửi (không cho ghi hộ HS khác — cùng mẫu
 * /api/exams/submissions việc 18/19).
 */
export async function GET(req: NextRequest) {
  const auth = await requireAuth(req);
  if (!auth.ok) {
    return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
  }
  try {
    const state = await CoachStorage.getCoachState(auth.user.id);
    return NextResponse.json({ success: true, state });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Lỗi đọc trạng thái Hôm nay." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth(req);
  if (!auth.ok) {
    return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
  }
  try {
    const raw = (await req.json()) as Partial<CoachState>;
    if (!raw || typeof raw !== "object") {
      return NextResponse.json(
        { success: false, message: "Thiếu dữ liệu trạng thái." },
        { status: 400 }
      );
    }
    const state: CoachState = {
      studentId: auth.user.id,
      updatedAt: Date.now(),
      diagnostic: raw.diagnostic ?? null,
      reviewQueue: Array.isArray(raw.reviewQueue) ? raw.reviewQueue.slice(0, 500) : [],
      masteredTopicIds: Array.isArray(raw.masteredTopicIds)
        ? raw.masteredTopicIds.slice(0, 200)
        : [],
      completedTasks: Array.isArray(raw.completedTasks)
        ? raw.completedTasks.filter((t) => t === "weak" || t === "review" || t === "mock")
        : [],
      completedTaskDate:
        typeof raw.completedTaskDate === "string" ? raw.completedTaskDate : "",
    };
    await CoachStorage.saveCoachState(state);
    return NextResponse.json({ success: true, state });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Lỗi lưu trạng thái Hôm nay." },
      { status: 500 }
    );
  }
}
