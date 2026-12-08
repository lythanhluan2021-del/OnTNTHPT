import { NextRequest, NextResponse } from "next/server";
import { StorageAdapter } from "@/lib/db/storageAdapter";
import { requireAdmin } from "@/lib/serverAuth";

export const dynamic = "force-dynamic";

/**
 * GET /api/exams/live — màn hình giám sát trực tiếp (chỉ admin).
 * Trả các phiên thi Tuần 24–25 đang diễn ra: HS nào, đề nào, bắt đầu lúc
 * nào, rời màn hình mấy lần, nhịp thấy gần nhất. Key exam-live hết hạn sau
 * 180s nên HS rời phòng >3 phút tự biến khỏi danh sách. Không có Redis thì
 * trả danh sách rỗng + live:false (màn hình hiện "chưa có dữ liệu trực tiếp").
 */
export async function GET(_req: NextRequest) {
  try {
    const auth = await requireAdmin(_req);
    if (!auth.ok) {
      return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
    }
    const sessions = await StorageAdapter.getExamLiveSessions();
    return NextResponse.json({ success: true, live: sessions.length > 0, sessions });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Lỗi máy chủ nội bộ." },
      { status: 500 }
    );
  }
}
