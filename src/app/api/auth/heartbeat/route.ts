import { NextRequest, NextResponse } from "next/server";
import { StorageAdapter } from "@/lib/db/storageAdapter";
import { requireAuth } from "@/lib/serverAuth";

export const dynamic = "force-dynamic";

/**
 * POST /api/auth/heartbeat — 1 nhịp hiện diện thật của HS đã đăng nhập (việc 21).
 * Cùng mẫu /api/auth/ping nhưng KHÁC hẳn ý nghĩa: ping ghi "lần mở app" vào
 * lastLoginAt (1 lần khi mở app, qua updateUser); heartbeat ghi "đang ở đây"
 * vào key presence riêng, gửi mỗi 60s khi tab hiển thị.
 *
 * - userId lấy từ TOKEN phiên (cookie), KHÔNG tin userId từ body.
 * - Server throttle: nhịp mới của cùng user trong <45s bị bỏ qua (chống spam /
 *   nhiều tab cùng gửi) — map nhịp cuối trong bộ nhớ instance. GIỚI HẠN (ghi
 *   rõ): throttle này chỉ có tác dụng trong 1 instance; 2 instance Vercel
 *   khác nhau có thể ghi 2 nhịp cùng lúc — vẫn đúng vì cùng 1 key presence,
 *   giá trị mới nhất thắng (idempotent), chỉ tốn thêm 1 lệnh SET.
 * - Chỉ ghi key riêng `SET thpt:presence:<userId> <timestamp> EX 180` qua
 *   StorageAdapter.recordPresenceHeartbeat — TUYỆT ĐỐI KHÔNG qua
 *   updateUser/saveUsers (ghi đè toàn bộ mảng users + upload Drive mỗi nhịp),
 *   KHÔNG đổi lastLoginAt (tránh nhiễu cột "Đăng nhập gần nhất").
 * - Không có Redis: trả 200 {success:true, presence:false} — client nuốt lặng,
 *   dashboard rơi về logic cũ (lastLoginAt/lastAttempt), không vỡ.
 * - Tài khoản không tồn tại hoặc bị khóa → 401.
 */
const HEARTBEAT_MIN_INTERVAL_MS = 45_000;
const lastHeartbeatAtByUser = new Map<string, number>();

export async function POST(req: NextRequest) {
  try {
    const auth = await requireAuth(req);
    if (!auth.ok) {
      return NextResponse.json(
        { success: false, message: auth.message },
        { status: auth.status }
      );
    }

    const user = await StorageAdapter.getUserById(auth.user.id);
    if (!user || !user.isActive) {
      return NextResponse.json(
        { success: false, message: "Phiên đăng nhập hết hạn hoặc bị khóa" },
        { status: 401 }
      );
    }

    const now = Date.now();
    const last = lastHeartbeatAtByUser.get(user.id) || 0;
    if (now - last < HEARTBEAT_MIN_INTERVAL_MS) {
      return NextResponse.json({ success: true, presence: false, throttled: true });
    }
    lastHeartbeatAtByUser.set(user.id, now);
    // Chống map phình vô hạn trên instance sống lâu (mỗi user 1 mục).

    const stored = await StorageAdapter.recordPresenceHeartbeat(user.id);

    // Tuần 24–25 (08/12/2026): HS đang làm đề thì nhịp tim kèm theo đề đang
    // làm để thầy giám sát trực tiếp (ai đang thi, đề nào, rời màn hình mấy
    // lần). Body có thể rỗng (nhịp thường / sendBeacon lúc đóng trang) — đọc
    // lỗi thì bỏ qua, không chặn nhịp hiện diện chính.
    try {
      const body = await req.json().catch(() => null);
      const activeExam = body?.activeExam as
        | { paperId?: string; examId?: string; startedAt?: number; tabSwitchCount?: number }
        | undefined;
      if (
        activeExam &&
        typeof activeExam.paperId === "string" &&
        typeof activeExam.examId === "string"
      ) {
        await StorageAdapter.recordExamPresence(user.id, {
          paperId: activeExam.paperId,
          examId: activeExam.examId,
          startedAt: typeof activeExam.startedAt === "number" ? activeExam.startedAt : now,
          tabSwitchCount:
            typeof activeExam.tabSwitchCount === "number" ? activeExam.tabSwitchCount : 0,
          fullName: user.fullName || user.username,
          className: user.className || "",
        });
      }
    } catch {
      // Bỏ qua: nhịp hiện diện chính vẫn ghi ở trên.
    }
    return NextResponse.json({ success: true, presence: stored });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Lỗi máy chủ nội bộ." },
      { status: 500 }
    );
  }
}
