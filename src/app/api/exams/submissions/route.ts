import { NextRequest, NextResponse } from "next/server";
import { StorageAdapter } from "@/lib/db/storageAdapter";
import { ExamSubmission, ExamVariant } from "@/types/examManagement";
import { requireAuth } from "@/lib/serverAuth";
import { requireStaff } from "@/lib/staffAuth";
import { canManageUser, isTeacher, visibleStudentIds } from "@/lib/permissions";
import {
  gradeMockSubmissionDetails,
  gradeStrictSubmissionDetails,
} from "@/lib/serverGrading";
import { isWeek24PaperId } from "@/lib/week24Papers";
import { isPaperRevealedForSchool } from "@/lib/week24Reveal";
import { decideWeek24Submission } from "@/lib/week24Retake";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    // Admin xem mọi bài nộp; giáo viên chỉ xem bài nộp HS trường mình.
    const auth = await requireStaff(req);
    if (!auth.ok) {
      return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
    }

    const { searchParams } = new URL(req.url);
    const examId = searchParams.get("examId") || undefined;

    let submissions = await StorageAdapter.getSubmissions(examId);
    if (isTeacher(auth.actor)) {
      const users = await StorageAdapter.getUsers();
      const allowed = visibleStudentIds(auth.actor, users) || new Set<string>();
      submissions = submissions.filter((sub) => allowed.has(sub.studentId));
    }
    return NextResponse.json({ success: true, submissions });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

/**
 * Gán mã đề cho thí sinh — cùng công thức StrictExamRunner dùng phía client
 * (băm studentId rồi chia dư theo số mã đề). Dự phòng khi client cũ không
 * gửi variantCode: server vẫn tìm đúng mã đề thí sinh đã làm.
 */
function pickVariantByStudentId(variants: ExamVariant[], studentId: string): ExamVariant | null {
  if (!variants || variants.length === 0) return null;
  let hash = 0;
  for (let i = 0; i < studentId.length; i++) {
    hash = (hash << 5) - hash + studentId.charCodeAt(i);
    hash |= 0;
  }
  return variants[Math.abs(hash) % variants.length];
}

export async function POST(req: NextRequest) {
  try {
    // M15: bài nộp gắn với phiên đăng nhập — studentId lấy từ phiên, bỏ
    // qua studentId client gửi (trước đây ai cũng nộp bài hộ HS khác).
    // KHÔNG bắt examId phải là đề đã phát hành: bài thi thử dùng examId
    // tổng hợp theo lần làm ("exam-<ts>-..."), không gắn đề phát hành nào.
    const auth = await requireAuth(req);
    if (!auth.ok) {
      return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
    }

    const raw = await req.json();
    const submission = raw as Partial<ExamSubmission>;

    if (!submission.examId || typeof submission.examId !== "string") {
      return NextResponse.json(
        { success: false, message: "Dữ liệu bài nộp thiếu thông tin bắt buộc (examId)." },
        { status: 400 }
      );
    }
    if (
      submission.totalScore !== undefined &&
      (typeof submission.totalScore !== "number" ||
        !Number.isFinite(submission.totalScore) ||
        submission.totalScore < 0 ||
        submission.totalScore > 10)
    ) {
      return NextResponse.json(
        { success: false, message: "totalScore không hợp lệ (0–10)." },
        { status: 400 }
      );
    }
    if (
      submission.timeSpentSeconds !== undefined &&
      (typeof submission.timeSpentSeconds !== "number" ||
        !Number.isFinite(submission.timeSpentSeconds) ||
        submission.timeSpentSeconds < 0)
    ) {
      return NextResponse.json(
        { success: false, message: "timeSpentSeconds không hợp lệ." },
        { status: 400 }
      );
    }
    if (submission.details !== undefined && !Array.isArray(submission.details)) {
      return NextResponse.json(
        { success: false, message: "details phải là mảng." },
        { status: 400 }
      );
    }

    const user = await StorageAdapter.getUserById(auth.user.id);
    const finalSubmission: ExamSubmission = {
      ...(submission as ExamSubmission),
      id:
        typeof submission.id === "string" && submission.id.trim()
          ? submission.id
          : `sub-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      studentId: auth.user.id,
      studentName: user?.fullName || submission.studentName || auth.user.username,
      className: user?.className || submission.className || "",
    };

    // Việc (18): chấm lại bài thi phía server — KHÔNG tin totalScore/details
    // client tính. Client vẫn chấm trước để hiện kết quả ngay, nhưng điểm
    // server trả về mới là chuẩn; lệch thì client hiện điểm server (xem
    // page.tsx) và server ghi log warn để theo dõi.
    const examKind: "mock" | "strict" =
      (raw as { examKind?: string }).examKind === "strict" ? "strict" : "mock";
    finalSubmission.examKind = examKind;

    // Tuần 24–25: bài nộp đầu tiên là điểm chính thức. Từ 12/12/2026 HS
    // được tự thi lại để luyện — máy chủ tự quyết định theo kho bài nộp
    // (không tin cờ client): đã có bài chính thức thì bài nộp tiếp theo
    // chỉ chấm trả kết quả luyện lại, KHÔNG lưu vào kho nên không ghi đè
    // điểm chính thức / báo cáo / xếp hạng, kể cả gửi lén. Chưa có bài
    // chính thức mà khai luyện lại thì từ chối (không luyện xem trước đề).
    // Thầy/giáo viên mở lại lượt (xóa bài cũ) thì bài kế tiếp lại chính thức.
    const isWeek24 = examKind === "mock" && isWeek24PaperId(finalSubmission.paperId);
    let isPracticeRetake = false;
    let officialScore: number | null = null;
    if (isWeek24 && finalSubmission.paperId) {
      const existing = await StorageAdapter.getSubmissions();
      const decision = decideWeek24Submission(
        existing,
        finalSubmission.paperId,
        auth.user.id,
        (raw as { isPracticeRetake?: unknown }).isPracticeRetake === true
      );
      if (decision.kind === "reject-practice-before-official") {
        return NextResponse.json(
          {
            success: false,
            message:
              "Em chưa làm chính thức đề này nên chưa thi lại để luyện được. Hãy làm chính thức trước.",
            code: "PRACTICE_BEFORE_OFFICIAL",
          },
          { status: 409 }
        );
      }
      if (decision.kind === "practice") {
        isPracticeRetake = true;
        officialScore = decision.officialScore;
      }
    }
    finalSubmission.isPracticeRetake = isPracticeRetake ? true : undefined;
    let gradedBy: "server" | "client" = "client";
    let scoreMismatch = false;

    if (finalSubmission.isDisqualified) {
      // Bị đình chỉ: điểm giữ 0 như client đã tính, không chấm lại lên điểm.
      finalSubmission.mcScore = 0;
      finalSubmission.tfScore = 0;
      finalSubmission.saScore = 0;
      finalSubmission.totalScore = 0;
    } else if (Array.isArray(finalSubmission.details) && finalSubmission.details.length > 0) {
      if (examKind === "strict") {
        const exams = await StorageAdapter.getExams();
        const exam = exams.find((e) => e.id === finalSubmission.examId);
        const variants = exam?.variants ?? [];
        const variant =
          variants.find((v) => v.code === finalSubmission.variantCode) ??
          pickVariantByStudentId(variants, auth.user.id);
        if (exam && variant?.answerKeyMap) {
          const graded = gradeStrictSubmissionDetails(
            finalSubmission.details,
            variant.answerKeyMap as Record<string, unknown>
          );
          finalSubmission.details = graded.details;
          finalSubmission.mcScore = graded.mcScore;
          finalSubmission.tfScore = graded.tfScore;
          finalSubmission.saScore = graded.saScore;
          finalSubmission.totalScore = graded.totalScore;
          finalSubmission.totalCorrectMc = graded.totalCorrectMc;
          finalSubmission.totalCorrectTfStatements = graded.totalCorrectTfStatements;
          finalSubmission.totalCorrectSa = graded.totalCorrectSa;
          gradedBy = graded.gradedBy;
          if (graded.ungradableCount > 0) {
            console.warn(
              `[submissions] Thi nghiêm ngặt ${finalSubmission.examId} mã ${variant.code}: ${graded.ungradableCount}/${finalSubmission.details.length} câu không chấm lại được (giữ điểm client).`
            );
          }
        } else {
          console.warn(
            `[submissions] Không chấm lại được bài thi nghiêm ngặt ${finalSubmission.examId} (không tìm thấy đề/mã đề ${finalSubmission.variantCode ?? "?"}) — giữ điểm client.`
          );
        }
      } else {
        const graded = gradeMockSubmissionDetails(finalSubmission.details);
        finalSubmission.details = graded.details;
        finalSubmission.mcScore = graded.mcScore;
        finalSubmission.tfScore = graded.tfScore;
        finalSubmission.saScore = graded.saScore;
        finalSubmission.totalScore = graded.totalScore;
        finalSubmission.totalCorrectMc = graded.totalCorrectMc;
        finalSubmission.totalCorrectTfStatements = graded.totalCorrectTfStatements;
        finalSubmission.totalCorrectSa = graded.totalCorrectSa;
        gradedBy = graded.gradedBy;
        if (graded.ungradableCount > 0) {
          console.warn(
            `[submissions] Thi thử ${finalSubmission.examId}: ${graded.ungradableCount}/${finalSubmission.details.length} câu không chấm lại được (giữ điểm client).`
          );
        }
      }
      const clientTotal =
        typeof submission.totalScore === "number" ? submission.totalScore : null;
      if (clientTotal !== null && Math.abs(clientTotal - finalSubmission.totalScore) > 0.001) {
        scoreMismatch = true;
        console.warn(
          `[submissions] Lệch điểm bài nộp ${finalSubmission.examId} (${examKind}) HS ${auth.user.id}: client totalScore=${clientTotal}, server=${finalSubmission.totalScore} — lưu theo server.`
        );
      }
    }

    // Bài nộp không có details (hoặc rỗng) mà không bị đình chỉ: không tin
    // totalScore client — điểm 0.
    if (
      !finalSubmission.isDisqualified &&
      (!Array.isArray(finalSubmission.details) || finalSubmission.details.length === 0)
    ) {
      finalSubmission.mcScore = 0;
      finalSubmission.tfScore = 0;
      finalSubmission.saScore = 0;
      finalSubmission.totalScore = 0;
      finalSubmission.totalCorrectMc = 0;
      finalSubmission.totalCorrectTfStatements = 0;
      finalSubmission.totalCorrectSa = 0;
    }

    // Bài luyện lại không lưu vào kho bài nộp chính thức (chỉ chấm trả
    // kết quả ở dưới) — báo cáo lớp/xếp hạng/điểm ước lượng không đổi.
    if (!isPracticeRetake) {
      await StorageAdapter.saveSubmission(finalSubmission);
    }
    // Tuần 24–25: đáp án chỉ trả về khi đề đã mở đáp án cho HS này —
    // mở toàn hệ thống (admin) hoặc mở riêng trường của HS (giáo viên
    // trường đó/admin, 12/12/2026). Trường lấy từ bản ghi DB của HS.
    // Chưa mở thì lược correctAnswer khỏi details trả về (điểm + đúng/sai
    // từng câu vẫn trả để HS xem điểm ngay). Lưu ý: đây là lớp chống lộ
    // ở phía server; bản review ở client cũng tự khóa hiển thị đáp án
    // (xem MockExamView) vì đáp án client đã chấm vẫn nằm trong state
    // cục bộ (đề cấp từ máy chủ đã lược đáp án từ 13/12/2026).
    let responseDetails = finalSubmission.details;
    if (isWeek24 && finalSubmission.paperId) {
      const settings = await StorageAdapter.getWeek24Settings();
      const student = await StorageAdapter.getUserById(auth.user.id);
      if (!isPaperRevealedForSchool(settings, finalSubmission.paperId, student?.school)) {
        responseDetails = finalSubmission.details.map((d) => ({
          ...d,
          correctAnswer: d.type === "true_false" ? {} : null,
          explanation: undefined,
        }));
      }
    }
    return NextResponse.json({
      success: true,
      isPracticeRetake,
      officialScore,
      message: isPracticeRetake
        ? "Đã chấm bài luyện lại. Điểm chính thức giữ nguyên lần đầu."
        : "Đã lưu bài thi của thí sinh lên máy chủ thành công!",
      submissionId: finalSubmission.id,
      totalScore: finalSubmission.totalScore,
      mcScore: finalSubmission.mcScore,
      tfScore: finalSubmission.tfScore,
      saScore: finalSubmission.saScore,
      totalCorrectMc: finalSubmission.totalCorrectMc,
      totalCorrectTfStatements: finalSubmission.totalCorrectTfStatements,
      totalCorrectSa: finalSubmission.totalCorrectSa,
      // Việc (19): trả details đã chấm lại phía server (kèm correctAnswer)
      // để client hiện modal kết quả + review sau nộp. Trả sau khi nộp là
      // hợp lệ — trước khi nộp HS không bao giờ thấy details này.
      details: responseDetails,
      gradedBy,
      scoreMismatch,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Lỗi lưu bài nộp." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    // Admin thu hồi mọi bài nộp; giáo viên chỉ mở lại lượt cho HS trường mình.
    const auth = await requireStaff(req);
    if (!auth.ok) {
      return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
    }

    const { searchParams } = new URL(req.url);
    const examId = searchParams.get("examId");
    const studentId = searchParams.get("studentId");
    // Tuần 24–25: mở lại lượt làm theo mã đề (paperId) thay vì examId theo
    // lần làm (examId thi thử là duy nhất mỗi lần, không dùng để tra lại).
    const paperId = searchParams.get("paperId");

    if (!studentId) {
      return NextResponse.json(
        { success: false, message: "Thiếu thông tin studentId." },
        { status: 400 }
      );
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
    if (paperId) {
      await StorageAdapter.resetStudentPaperSubmission(paperId, studentId);
      return NextResponse.json({
        success: true,
        message: "Đã mở lại lượt làm cho học sinh ở đề này.",
      });
    }
    if (!examId) {
      return NextResponse.json(
        { success: false, message: "Thiếu thông tin examId hoặc paperId." },
        { status: 400 }
      );
    }

    await StorageAdapter.resetStudentSubmission(examId, studentId);
    return NextResponse.json({
      success: true,
      message: "Đã thu hồi bài nộp thành công, cho phép thí sinh làm lại bài thi.",
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Lỗi lưu bài nộp." },
      { status: 500 }
    );
  }
}
