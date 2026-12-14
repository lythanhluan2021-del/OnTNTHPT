import { NextRequest, NextResponse } from "next/server";
import { StorageAdapter } from "@/lib/db/storageAdapter";
import { requireStaff } from "@/lib/staffAuth";
import { isAdmin, sameSchool } from "@/lib/permissions";
import { examLiveStatus } from "@/lib/examLive";

export const dynamic = "force-dynamic";

/**
 * GET /api/exams/live — bảng giám thị thi thử Tuần 24–25 mức 1 (14/12/2026).
 * Admin thấy mọi trường; giáo viên chỉ HS trường mình (đối chiếu DB).
 * Trả: sessions (đang thi/mất kết nối), roster (chưa vào/đã nộp theo HS
 * được cấp tài khoản), health (sức khỏe giám sát: Redis/Drive/bộ nhớ).
 * Không còn phụ thuộc duy nhất Redis: xem src/lib/examLive.ts.
 */
export async function GET(req: NextRequest) {
  try {
    const auth = await requireStaff(req);
    if (!auth.ok) {
      return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
    }
    const actor = auth.actor;
    const now = Date.now();
    const [{ sessions, health }, users, submissions] = await Promise.all([
      StorageAdapter.getExamLiveSessions(),
      StorageAdapter.getUsers(),
      StorageAdapter.getSubmissions(),
    ]);

    const canSeeSchool = (school?: string) =>
      isAdmin(actor) || sameSchool(actor.school, school);

    const visibleSessions = sessions
      .filter((s) => canSeeSchool(s.school))
      .map((s) => ({ ...s, status: examLiveStatus(s, now) }));

    const students = users.filter(
      (u) => u.role === "student" && u.isActive !== false && canSeeSchool(u.school)
    );
    const liveByUser = new Map(visibleSessions.map((s) => [s.userId, s]));
    const submittedByUser = new Map<string, { paperId: string; submitTime: number }[]>();
    for (const sub of submissions) {
      if (!sub.paperId) continue;
      const list = submittedByUser.get(sub.studentId) || [];
      list.push({ paperId: sub.paperId, submitTime: sub.submitTime });
      submittedByUser.set(sub.studentId, list);
    }
    const roster = students.map((u) => {
      const live = liveByUser.get(u.id);
      const submitted = (submittedByUser.get(u.id) || []).sort(
        (a, b) => b.submitTime - a.submitTime
      );
      return {
        userId: u.id,
        fullName: u.fullName || u.username,
        className: u.className || "",
        school: u.school || "",
        state: live ? live.status : submitted.length > 0 ? "da-nop" : "chua-vao",
        submittedPapers: submitted,
      };
    });

    return NextResponse.json({
      success: true,
      live: visibleSessions.length > 0,
      sessions: visibleSessions,
      roster,
      health,
      serverNow: now,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Lỗi máy chủ nội bộ." },
      { status: 500 }
    );
  }
}
