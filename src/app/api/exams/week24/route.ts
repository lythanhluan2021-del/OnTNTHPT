import { NextRequest, NextResponse } from "next/server";
import { StorageAdapter } from "@/lib/db/storageAdapter";
import { requireAuth } from "@/lib/serverAuth";
import { requireStaff } from "@/lib/staffAuth";
import { canManageUser, isAdmin, isTeacher } from "@/lib/permissions";
import { WEEK24_PAPERS, isWeek24PaperId } from "@/lib/week24Papers";
import {
  buildWeek24Leaderboard,
  classAverageForPaper,
} from "@/lib/week24Report";

export const dynamic = "force-dynamic";

/**
 * GET /api/exams/week24 — trạng thái thi thử Tuần 24–25 của HS đang đăng nhập.
 * - ?view=status (mặc định): đề nào em đã làm (điểm cao nhất + giờ nộp),
 *   đề nào thầy đã mở đáp án, điểm trung bình lớp từng đề.
 * - ?view=leaderboard&paperId=...: bảng xếp hạng công khai của 1 đề
 *   (tên + điểm cao nhất mỗi HS + trung bình lớp). HS nào cũng xem được —
 *   chỉ trả tên/điểm, KHÔNG trả đáp án hay chi tiết bài làm.
 */
export async function GET(req: NextRequest) {
  try {
    const auth = await requireAuth(req);
    if (!auth.ok) {
      return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
    }
    const { searchParams } = new URL(req.url);
    const view = searchParams.get("view") || "status";
    const settings = await StorageAdapter.getWeek24Settings();
    const all = await StorageAdapter.getSubmissions();
    const week24Subs = all.filter(
      (s) => isWeek24PaperId(s.paperId) && (s.examKind ?? "mock") === "mock"
    );

    if (view === "leaderboard") {
      const paperId = searchParams.get("paperId") || "";
      if (!isWeek24PaperId(paperId)) {
        return NextResponse.json({ success: false, message: "paperId không phải đề Tuần 24–25." }, { status: 400 });
      }
      const board = buildWeek24Leaderboard(week24Subs, paperId);
      return NextResponse.json({
        success: true,
        paperId,
        average: classAverageForPaper(week24Subs, paperId),
        participants: board.length,
        rows: board.slice(0, 50),
      });
    }

    // view=status: bài đã làm của chính HS này + đáp án đã mở + trung bình lớp.
    const mine: Record<string, { score: number; submitTime: number; tabSwitchCount: number }> = {};
    for (const s of week24Subs) {
      if (s.studentId !== auth.user.id || !s.paperId) continue;
      const prev = mine[s.paperId];
      if (!prev || s.totalScore > prev.score) {
        mine[s.paperId] = {
          score: s.totalScore,
          submitTime: s.submitTime,
          tabSwitchCount: s.tabSwitchCount,
        };
      }
    }
    const classAverage: Record<string, number | null> = {};
    for (const p of WEEK24_PAPERS) {
      classAverage[p.id] = classAverageForPaper(week24Subs, p.id);
    }
    return NextResponse.json({
      success: true,
      attempted: mine,
      revealedPaperIds: settings.revealedPaperIds,
      classAverage,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Lỗi máy chủ nội bộ." },
      { status: 500 }
    );
  }
}

/**
 * POST /api/exams/week24 — thao tác quản trị.
 * - {action:"reveal", paperId} / {action:"unreveal", paperId}: mở/khóa đáp án
 *   1 đề TOÀN hệ thống — chỉ admin (giáo viên không mở đáp án toàn hệ thống;
 *   muốn mở riêng theo trường cần thầy quyết thêm, xem prosess.md).
 * - {action:"reopen", paperId, studentId}: mở lại lượt làm cho 1 HS ở 1 đề
 *   (admin mọi HS; giáo viên chỉ HS trường mình)
 *   (xóa bài nộp cũ của HS đó ở đề đó).
 */
export async function POST(req: NextRequest) {
  try {
    const auth = await requireStaff(req);
    if (!auth.ok) {
      return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
    }
    const body = await req.json().catch(() => ({}));
    const { action, paperId, studentId } = body as {
      action?: string;
      paperId?: string;
      studentId?: string;
    };
    if (!paperId || !isWeek24PaperId(paperId)) {
      return NextResponse.json({ success: false, message: "paperId không phải đề Tuần 24–25." }, { status: 400 });
    }
    if (action === "reveal" || action === "unreveal") {
      if (!isAdmin(auth.actor)) {
        return NextResponse.json(
          { success: false, message: "Chỉ quản trị viên toàn quyền mới mở/khóa đáp án thi thử toàn hệ thống." },
          { status: 403 }
        );
      }
      const settings = await StorageAdapter.getWeek24Settings();
      const set = new Set(settings.revealedPaperIds);
      if (action === "reveal") set.add(paperId);
      else set.delete(paperId);
      const next = { revealedPaperIds: [...set] };
      await StorageAdapter.saveWeek24Settings(next);
      return NextResponse.json({ success: true, ...next });
    }
    if (action === "reopen") {
      if (!studentId || typeof studentId !== "string") {
        return NextResponse.json({ success: false, message: "Thiếu studentId." }, { status: 400 });
      }
      if (isTeacher(auth.actor)) {
        const target = await StorageAdapter.getUserById(studentId);
        if (!target || !canManageUser(auth.actor, target)) {
          return NextResponse.json(
            { success: false, message: "Học sinh này không thuộc trường của bạn." },
            { status: 403 }
          );
        }
      }
      await StorageAdapter.resetStudentPaperSubmission(paperId, studentId);
      return NextResponse.json({ success: true, message: "Đã mở lại lượt làm cho học sinh." });
    }
    return NextResponse.json({ success: false, message: "action không hợp lệ." }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Lỗi máy chủ nội bộ." },
      { status: 500 }
    );
  }
}
