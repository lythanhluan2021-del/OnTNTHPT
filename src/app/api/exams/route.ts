import { NextRequest, NextResponse } from "next/server";
import { StorageAdapter } from "@/lib/db/storageAdapter";
import { ExamDefinition } from "@/types/examManagement";
import { requireAuth, requireAdmin } from "@/lib/serverAuth";

export const dynamic = "force-dynamic";

/**
 * Lược bỏ trường chỉ admin mới được thấy khỏi đề thi trả cho HS (M15).
 * LƯU Ý — chưa lược được correctAnswer / examPassword / variants:
 * MockExamView + StrictExamRunner chấm điểm, kiểm tra mật khẩu phòng thi
 * và chọn mã đề NGAY TRÊN TRÌNH DUYỆT (dùng correctAnswer, examPassword,
 * variants[].answerKeyMap trong exam object). Lược các trường này sẽ gãy
 * luồng thi thử/thi nghiêm ngặt. Ẩn đáp án triệt để cần chấm điểm phía
 * server + kiểm tra mật khẩu phía server — việc còn lại, xem prosess.md
 * mục M15. Tối thiểu đã làm: HS chỉ thấy đề đã publish, đúng lớp của mình,
 * không thấy danh sách thí sinh (classRosters).
 */
function stripExamForStudent(exam: ExamDefinition): ExamDefinition {
  const { classRosters: _rosters, ...rest } = exam;
  return rest;
}

export async function GET(req: NextRequest) {
  try {
    // M15: yêu cầu đăng nhập. Admin xem toàn bộ đề (kể cả nháp); HS chỉ
    // xem đề đã publish, đúng lớp của mình (trước đây ai cũng xem được
    // toàn bộ đề kể cả chưa xuất bản).
    const auth = await requireAuth(req);
    if (!auth.ok) {
      return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
    }
    const isAdmin = auth.user.role === "admin";

    const { searchParams } = new URL(req.url);
    const isPublishedOnly = searchParams.get("published") === "true";

    const allExams = await StorageAdapter.getExams();
    let exams = isPublishedOnly
      ? allExams.filter((e) => e.status === "published")
      : allExams;

    if (!isAdmin) {
      exams = exams.filter((e) => e.status === "published");
      const user = await StorageAdapter.getUserById(auth.user.id);
      const className = user?.className || "";
      if (className) {
        exams = exams.filter(
          (e) =>
            (e.targetClasses || []).includes("all") ||
            (e.targetClasses || []).includes(className)
        );
      }
      exams = exams.map(stripExamForStudent);
    }

    return NextResponse.json({ success: true, exams });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    // M15: chỉ admin được tạo/cập nhật đề thi.
    const auth = await requireAdmin(req);
    if (!auth.ok) {
      return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
    }

    const body = await req.json();

    if (body.exams && Array.isArray(body.exams)) {
      await StorageAdapter.saveExams(body.exams);
      return NextResponse.json({
        success: true,
        message: `Đã lưu danh sách ${body.exams.length} kỳ thi thành công!`,
      });
    }

    const exam: ExamDefinition = body.exam || body;
    if (!exam.id || !exam.title) {
      return NextResponse.json(
        { success: false, message: "Dữ liệu kỳ thi không hợp lệ." },
        { status: 400 }
      );
    }

    await StorageAdapter.saveExam(exam);
    return NextResponse.json({
      success: true,
      message: `Đã xuất bản/lưu kỳ thi "${exam.title}" lên máy chủ thành công!`,
      exam,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Lỗi lưu kỳ thi." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    // M15: chỉ admin được xóa đề thi.
    const auth = await requireAdmin(req);
    if (!auth.ok) {
      return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ success: false, message: "Thiếu mã kỳ thi (id)." }, { status: 400 });
    }

    await StorageAdapter.deleteExam(id);
    return NextResponse.json({ success: true, message: `Đã xóa kỳ thi ${id} thành công!` });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
