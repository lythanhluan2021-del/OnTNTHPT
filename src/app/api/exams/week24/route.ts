import { NextRequest, NextResponse } from "next/server";
import { StorageAdapter } from "@/lib/db/storageAdapter";
import { requireAuth } from "@/lib/serverAuth";
import { requireStaff } from "@/lib/staffAuth";
import {
  canManageUser,
  canRevealAnswersForSchool,
  isAdmin,
  isTeacher,
  normalizeSchool,
} from "@/lib/permissions";
import { WEEK24_PAPERS, isWeek24PaperId } from "@/lib/week24Papers";
import {
  isPaperRevealedForSchool,
  isPaperRevealedForSchoolOnly,
  listSchoolReveals,
  revealedPaperIdsForSchool,
  setGlobalReveal,
  setSchoolReveal,
} from "@/lib/week24Reveal";
import { buildWeek24ExamForStudent } from "@/lib/week24ServerExam";
import {
  buildWeek24Leaderboard,
  classAverageForPaper,
} from "@/lib/week24Report";

export const dynamic = "force-dynamic";

/**
 * GET /api/exams/week24 — trạng thái thi thử Tuần 24–25 của người đăng nhập.
 * - ?view=status (mặc định): đề nào em đã làm (điểm cao nhất + giờ nộp),
 *   đề nào được xem đáp án, điểm trung bình lớp từng đề.
 *   `revealedPaperIds` là danh sách HIỆU LỰC với chính người này:
 *   mở toàn hệ thống ∪ mở riêng trường của người này (12/12/2026).
 *   Nhân viên quản trị nhận thêm chi tiết theo phạm vi để hiện panel:
 *   admin thấy toàn cục + mọi trường + danh sách trường; giáo viên thấy
 *   toàn cục + trường mình. Học sinh không nhận chi tiết trường khác.
 * - ?view=paper&paperId=...&practice=1: đề thi đã trộn + lược đáp án/
 *   lời giải/gợi ý, dựng phía máy chủ (13/12/2026). Đề chính thức chỉ cấp
 *   khi chưa có bài chính thức; luyện lại chỉ cấp khi đã có bài chính thức.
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
    // Chỉ bài chính thức: bài luyện lại không vào trạng thái/xếp hạng/TB lớp
    // (máy chủ vốn không lưu bài luyện lại; lọc thêm phòng dữ liệu cũ).
    const week24Subs = all.filter(
      (s) =>
        isWeek24PaperId(s.paperId) &&
        (s.examKind ?? "mock") === "mock" &&
        s.isPracticeRetake !== true
    );

    if (view === "paper") {
      const paperId = searchParams.get("paperId") || "";
      if (!isWeek24PaperId(paperId)) {
        return NextResponse.json({ success: false, message: "paperId không phải đề Tuần 24–25." }, { status: 400 });
      }
      const practiceRetake = searchParams.get("practice") === "1";
      const attempted = week24Subs.some(
        (sub) => sub.studentId === auth.user.id && sub.paperId === paperId
      );
      if (!practiceRetake && attempted) {
        return NextResponse.json(
          { success: false, message: "Đề này em đã làm chính thức rồi. Hãy chọn thi lại để luyện." },
          { status: 409 }
        );
      }
      if (practiceRetake && !attempted) {
        return NextResponse.json(
          { success: false, message: "Em chưa làm chính thức đề này nên chưa thi lại để luyện được." },
          { status: 409 }
        );
      }
      const exam = buildWeek24ExamForStudent(paperId, practiceRetake);
      if (!exam) {
        return NextResponse.json({ success: false, message: "Chưa dựng được đề thi này." }, { status: 404 });
      }
      return NextResponse.json({ success: true, exam });
    }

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

    // view=status: bài đã làm của chính người này + đáp án được xem + TB lớp.
    // Trường lấy từ bản ghi DB hiện tại (không tin JWT/client tự khai).
    const me = await StorageAdapter.getUserById(auth.user.id);
    const mySchool = me?.school || "";
    const mine: Record<string, { score: number; submitTime: number; tabSwitchCount: number }> = {};
    for (const s of week24Subs) {
      if (s.studentId !== auth.user.id || !s.paperId) continue;
      const prev = mine[s.paperId];
      // Điểm chính thức là lần đầu (12/12/2026), không lấy điểm cao nhất.
      if (!prev || s.submitTime < prev.submitTime) {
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

    // Lịch sử bài làm của chính HS lấy từ máy chủ (12/12/2026): trước đây
    // màn "Xem lại" chỉ đọc localStorage nên đổi máy/xóa dữ liệu trình
    // duyệt là mất bài đã nộp dù server còn. Chưa mở đáp án thì lược
    // correctAnswer như đường nộp bài.
    const myHistory = week24Subs
      .filter((s) => s.studentId === auth.user.id)
      .sort((a, b) => b.submitTime - a.submitTime)
      .map((s) => {
        const revealed = s.paperId
          ? isPaperRevealedForSchool(settings, s.paperId, mySchool)
          : true;
        return {
          examId: s.examId,
          examTitle: s.examTitle,
          paperId: s.paperId,
          studentName: s.studentName,
          className: s.className,
          startTime: s.startTime,
          endTime: s.submitTime,
          timeSpentSeconds: s.timeSpentSeconds,
          tabSwitchCount: s.tabSwitchCount,
          mcScore: s.mcScore,
          tfScore: s.tfScore,
          saScore: s.saScore ?? 0,
          totalScore: s.totalScore,
          totalCorrectMc: s.totalCorrectMc,
          totalCorrectTfStatements: s.totalCorrectTfStatements,
          totalCorrectSa: s.totalCorrectSa ?? 0,
          details: revealed
            ? s.details
            : (s.details || []).map((d) => ({
                ...d,
                correctAnswer: d.type === "true_false" ? {} : null,
                explanation: undefined,
              })),
        };
      });

    const payload: Record<string, unknown> = {
      success: true,
      attempted: mine,
      revealedPaperIds: revealedPaperIdsForSchool(settings, mySchool),
      classAverage,
      myHistory,
    };

    // Chi tiết phạm vi mở đáp án chỉ cho nhân viên quản trị (panel).
    if (me && (isAdmin(me) || isTeacher(me))) {
      payload.reveal = {
        role: me.role,
        school: mySchool,
        globalRevealedPaperIds: settings.revealedPaperIds,
        schoolRevealedPaperIds: WEEK24_PAPERS.filter((p) =>
          isPaperRevealedForSchoolOnly(settings, p.id, mySchool)
        ).map((p) => p.id),
      };
      if (isAdmin(me)) {
        const users = await StorageAdapter.getUsers();
        const schools = [
          ...new Set(
            users
              .map((u) => (u.school || "").trim())
              .filter((s) => s.length > 0)
          ),
        ].sort((a, b) => a.localeCompare(b, "vi"));
        (payload.reveal as Record<string, unknown>).schools = schools;
        (payload.reveal as Record<string, unknown>).bySchool = listSchoolReveals(settings);
      }
    }

    return NextResponse.json(payload);
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Lỗi máy chủ nội bộ." },
      { status: 500 }
    );
  }
}

/**
 * POST /api/exams/week24 — thao tác quản trị.
 * - {action:"reveal"|"unreveal", paperId, scope?, school?}: mở/khóa đáp án
 *   1 đề (12/12/2026 mở được theo trường):
 *   · scope "global" (mặc định, tương thích cũ): toàn hệ thống — chỉ admin.
 *   · scope "school": riêng 1 trường — admin mọi trường (bắt buộc gửi
 *     `school`), giáo viên chỉ trường của mình (server lấy trường từ DB,
 *     client gửi trường khác sẽ bị chặn 403).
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
    const { action, paperId, studentId, scope, school } = body as {
      action?: string;
      paperId?: string;
      studentId?: string;
      scope?: string;
      school?: string;
    };
    if (!paperId || !isWeek24PaperId(paperId)) {
      return NextResponse.json({ success: false, message: "paperId không phải đề Tuần 24–25." }, { status: 400 });
    }
    if (action === "reveal" || action === "unreveal") {
      const open = action === "reveal";
      const settings = await StorageAdapter.getWeek24Settings();

      if (scope === "school") {
        // Phạm vi trường: giáo viên bị khóa cứng vào trường của mình.
        const requestedSchool = typeof school === "string" ? school.trim() : "";
        if (isTeacher(auth.actor)) {
          if (
            requestedSchool &&
            normalizeSchool(requestedSchool) !== normalizeSchool(auth.actor.school)
          ) {
            return NextResponse.json(
              { success: false, message: "Giáo viên chỉ mở/khóa đáp án cho trường của mình." },
              { status: 403 }
            );
          }
          if (!canRevealAnswersForSchool(auth.actor, auth.actor.school)) {
            return NextResponse.json(
              {
                success: false,
                message:
                  "Tài khoản giáo viên chưa được quản trị viên gán trường nên chưa mở được đáp án.",
              },
              { status: 403 }
            );
          }
          const next = setSchoolReveal(settings, auth.actor.school || "", paperId, open);
          await StorageAdapter.saveWeek24Settings(next);
          return NextResponse.json({
            success: true,
            scope: "school",
            school: auth.actor.school,
            revealedPaperIds: revealedPaperIdsForSchool(next, auth.actor.school),
            globalRevealedPaperIds: next.revealedPaperIds,
            schoolRevealedPaperIds: WEEK24_PAPERS.filter((p) =>
              isPaperRevealedForSchoolOnly(next, p.id, auth.actor.school)
            ).map((p) => p.id),
          });
        }
        // Admin mở riêng theo trường: bắt buộc nêu tên trường.
        if (!requestedSchool) {
          return NextResponse.json(
            { success: false, message: "Mở đáp án theo trường phải chọn trường." },
            { status: 400 }
          );
        }
        const next = setSchoolReveal(settings, requestedSchool, paperId, open);
        await StorageAdapter.saveWeek24Settings(next);
        return NextResponse.json({
          success: true,
          scope: "school",
          school: requestedSchool,
          revealedPaperIds: revealedPaperIdsForSchool(next, requestedSchool),
          globalRevealedPaperIds: next.revealedPaperIds,
          bySchool: listSchoolReveals(next),
        });
      }

      // Phạm vi toàn hệ thống (mặc định): chỉ admin.
      if (!canRevealAnswersForSchool(auth.actor, null)) {
        return NextResponse.json(
          {
            success: false,
            message:
              "Chỉ quản trị viên toàn quyền mới mở/khóa đáp án toàn hệ thống. Giáo viên mở riêng cho trường mình.",
          },
          { status: 403 }
        );
      }
      const next = setGlobalReveal(settings, paperId, open);
      await StorageAdapter.saveWeek24Settings(next);
      return NextResponse.json({
        success: true,
        scope: "global",
        revealedPaperIds: next.revealedPaperIds,
        globalRevealedPaperIds: next.revealedPaperIds,
        bySchool: listSchoolReveals(next),
      });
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
