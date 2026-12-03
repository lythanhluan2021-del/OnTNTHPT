import { NextRequest, NextResponse } from "next/server";
import { StorageAdapter, matchStudentAttempt } from "@/lib/db/storageAdapter";
import { StudentAttempt } from "@/types";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const studentId = searchParams.get("studentId");

    // Khi xin bài làm của 1 học sinh cụ thể (trang quản trị mở chi tiết),
    // khớp bằng cùng logic với bảng tổng hợp (id / username / họ tên + lớp)
    // thay vì chỉ so sánh studentId tuyệt đối — nếu không, tổng hợp báo em
    // đã làm 50 câu nhưng chi tiết lại hiện 0 câu.
    if (studentId) {
      const users = await StorageAdapter.getUsers();
      const student = users.find(
        (u) =>
          u.id === studentId ||
          u.username.toLowerCase() === studentId.toLowerCase()
      );
      const allAttempts = await StorageAdapter.getAttempts();
      const attempts = allAttempts.filter(
        (a) =>
          a.studentId === studentId ||
          (student && matchStudentAttempt(a, student)) ||
          (a.studentName && a.studentName.toLowerCase() === studentId.toLowerCase())
      );
      return NextResponse.json({ success: true, attempts });
    }

    const attempts = await StorageAdapter.getAttempts();
    return NextResponse.json({ success: true, attempts });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Hỗ trợ cả gửi 1 attempt hoặc mảng attempts
    if (Array.isArray(body.attempts)) {
      await StorageAdapter.saveAttemptsBatch(body.attempts);
      return NextResponse.json({
        success: true,
        message: `Đã lưu ${body.attempts.length} lượt làm bài.`,
      });
    }

    const attempt: StudentAttempt = body;
    if (!attempt.questionId) {
      return NextResponse.json(
        { success: false, message: "Thiếu questionId." },
        { status: 400 }
      );
    }

    await StorageAdapter.saveAttempt(attempt);

    return NextResponse.json({
      success: true,
      message: "Đã lưu kết quả làm bài thành công!",
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Lỗi lưu kết quả." },
      { status: 500 }
    );
  }
}
