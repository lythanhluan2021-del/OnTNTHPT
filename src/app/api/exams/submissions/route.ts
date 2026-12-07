import { NextRequest, NextResponse } from "next/server";
import { StorageAdapter } from "@/lib/db/storageAdapter";
import { ExamSubmission } from "@/types/examManagement";
import { requireAuth, requireAdmin } from "@/lib/serverAuth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    // M15: chỉ admin xem được bài nộp (admin poll 3 giây/lần).
    const auth = await requireAdmin(req);
    if (!auth.ok) {
      return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
    }

    const { searchParams } = new URL(req.url);
    const examId = searchParams.get("examId") || undefined;

    const submissions = await StorageAdapter.getSubmissions(examId);
    return NextResponse.json({ success: true, submissions });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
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

    await StorageAdapter.saveSubmission(finalSubmission);
    return NextResponse.json({
      success: true,
      message: "Đã lưu bài thi của thí sinh lên máy chủ thành công!",
      submissionId: finalSubmission.id,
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
    // M15: chỉ admin được thu hồi bài nộp (cho HS làm lại).
    const auth = await requireAdmin(req);
    if (!auth.ok) {
      return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
    }

    const { searchParams } = new URL(req.url);
    const examId = searchParams.get("examId");
    const studentId = searchParams.get("studentId");

    if (!examId || !studentId) {
      return NextResponse.json(
        { success: false, message: "Thiếu thông tin examId hoặc studentId." },
        { status: 400 }
      );
    }

    await StorageAdapter.resetStudentSubmission(examId, studentId);
    return NextResponse.json({
      success: true,
      message: "Đã thu hồi bài nộp thành công, cho phép thí sinh làm lại bài thi.",
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
