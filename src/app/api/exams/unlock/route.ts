import { NextRequest, NextResponse } from "next/server";
import { StorageAdapter } from "@/lib/db/storageAdapter";
import { requireAuth } from "@/lib/serverAuth";
import { stripExamForStudent } from "@/lib/examStrip";

export const dynamic = "force-dynamic";

/**
 * Mở phòng thi nghiêm ngặt có mật khẩu — việc (19), GĐ3 M15.
 *
 * Trước đây client so `pass !== exam.examPassword` ngay trên trình duyệt,
 * nghĩa là mật khẩu nằm trong dữ liệu trả cho HS. Giờ kiểm tra phía server:
 * client gọi unlock (không mật khẩu trước, có mật khẩu sau khi được hỏi)
 * rồi chỉ mở đề lược khi server trả 200.
 *
 * - HS chỉ mở đề `published` + đúng lớp của mình (cùng điều kiện như GET
 *   /api/exams); đề nháp/sai lớp trả 404 chung như "không tìm thấy" để
 *   không lộ đề có tồn tại hay không.
 * - Đề có mật khẩu mà không gửi mật khẩu → 401 + `requiresPassword: true`
 *   (client biết cần hỏi mật khẩu rồi gọi lại); gửi sai → 401, không kèm
 *   `requiresPassword` (client báo sai mật khẩu). Đề không đặt mật khẩu
 *   thì mở thẳng, không cần mật khẩu.
 * - Đúng → 200 + đề đã lược (như GET: 1 variant đã gán, không đáp án).
 * - Admin bỏ qua điều kiện publish/lớp (như GET) nhưng vẫn phải qua kiểm
 *   tra mật khẩu nếu đề có đặt.
 *
 * TỒN ĐỌNG: `examPassword` vẫn lưu PLAINTEXT trong ExamDefinition và so
 * sánh thường ở đây (giữ nguyên như hiện tại — migration hash cần quyết
 * riêng vì đề cũ đang lưu plaintext). Xem prosess.md mục việc (19).
 */
export async function POST(req: NextRequest) {
  try {
    const auth = await requireAuth(req);
    if (!auth.ok) {
      return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
    }
    const isAdmin = auth.user.role === "admin";

    const body = await req.json().catch(() => ({}));
    const examId = typeof body?.examId === "string" ? body.examId : "";
    const password = typeof body?.password === "string" ? body.password : undefined;
    if (!examId) {
      return NextResponse.json(
        { success: false, message: "Thiếu mã kỳ thi (examId)." },
        { status: 400 }
      );
    }

    const allExams = await StorageAdapter.getExams();
    const exam = allExams.find((e) => e.id === examId);

    // Không tiết lộ đề có tồn tại hay không: nháp / sai lớp / không có đều 404 chung.
    if (!exam || (!isAdmin && exam.status !== "published")) {
      return NextResponse.json(
        { success: false, message: "Không tìm thấy kỳ thi." },
        { status: 404 }
      );
    }
    if (!isAdmin) {
      const user = await StorageAdapter.getUserById(auth.user.id);
      const className = user?.className || "";
      if (
        className &&
        !(exam.targetClasses || []).includes("all") &&
        !(exam.targetClasses || []).includes(className)
      ) {
        return NextResponse.json(
          { success: false, message: "Không tìm thấy kỳ thi." },
          { status: 404 }
        );
      }
    }

    if (exam.examPassword) {
      if (password === undefined) {
        return NextResponse.json(
          {
            success: false,
            message: "Kỳ thi này yêu cầu mật khẩu phòng thi.",
            requiresPassword: true,
          },
          { status: 401 }
        );
      }
      if (password !== exam.examPassword) {
        return NextResponse.json(
          { success: false, message: "Mật khẩu phòng thi không chính xác." },
          { status: 401 }
        );
      }
    }

    return NextResponse.json({
      success: true,
      exam: stripExamForStudent(exam, auth.user.id),
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Lỗi mở phòng thi." },
      { status: 500 }
    );
  }
}
