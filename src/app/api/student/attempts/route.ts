import { NextRequest, NextResponse } from "next/server";
import { StorageAdapter, matchStudentAttempt } from "@/lib/db/storageAdapter";
import { StudentAttempt, ShuffleMap } from "@/types";
import { requireAuth } from "@/lib/serverAuth";
import { canManageUser, visibleStudentIds } from "@/lib/permissions";
import { gradeAttempt } from "@/lib/serverGrading";

export const dynamic = "force-dynamic";

// Giới hạn chống spam làm phình kho bài làm (M14).
const MAX_BATCH_SIZE = 500;
const MAX_TIME_SPENT_SECONDS = 24 * 60 * 60; // 24 giờ
const MAX_SHORT_ANSWER_LENGTH = 500;

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function asNonEmptyString(v: unknown, maxLen = 128): string | null {
  if (typeof v !== "string") return null;
  const t = v.trim();
  if (!t || t.length > maxLen) return null;
  return t;
}

/**
 * Kiểm tra + chuẩn hóa 1 attempt client gửi (M14 + việc 18):
 * - Ép chủ sở hữu về phiên đăng nhập (bỏ qua studentId client gửi).
 * - Validate isCorrect/timeSpentSeconds và các trường còn lại thay vì tin
 *   mù như trước.
 * - Việc (18): validate thêm shuffleMap tùy chọn (bản đồ đảo phương án);
 *   sau đó route chấm lại isCorrect từ ngân hàng phía server (gradeAttempt)
 *   — isCorrect client chỉ còn là dự phòng khi server không chấm được
 *   (câu lạ / MC-TF thiếu map để gỡ đảo).
 * Trả { attempt } khi hợp lệ, { error } khi không.
 */
function sanitizeAttempt(
  raw: unknown,
  ownerId: string,
  ownerName: string,
  ownerClassName: string
): { attempt?: StudentAttempt; error?: string } {
  if (!isPlainObject(raw)) return { error: "Dữ liệu lượt làm bài không hợp lệ." };

  const questionId = asNonEmptyString(raw.questionId);
  if (!questionId) return { error: "Thiếu questionId." };

  if (typeof raw.isCorrect !== "boolean") {
    return { error: "isCorrect phải là true/false." };
  }

  const timeSpentSeconds =
    raw.timeSpentSeconds === undefined ? 0 : raw.timeSpentSeconds;
  if (
    typeof timeSpentSeconds !== "number" ||
    !Number.isFinite(timeSpentSeconds) ||
    timeSpentSeconds < 0 ||
    timeSpentSeconds > MAX_TIME_SPENT_SECONDS
  ) {
    return { error: "timeSpentSeconds không hợp lệ (0 – 86400 giây)." };
  }

  const selectedOption = raw.selectedOption ?? null;
  if (
    selectedOption !== null &&
    (typeof selectedOption !== "string" || !["A", "B", "C", "D"].includes(selectedOption))
  ) {
    return { error: "selectedOption phải là A/B/C/D hoặc null." };
  }

  let selectedTF: Record<string, boolean> | undefined;
  if (raw.selectedTF !== undefined) {
    if (!isPlainObject(raw.selectedTF)) {
      return { error: "selectedTF phải là object." };
    }
    selectedTF = {};
    for (const [k, v] of Object.entries(raw.selectedTF)) {
      if (!/^[a-f]$/.test(k) || typeof v !== "boolean") {
        return { error: "selectedTF chỉ nhận ý a–f với giá trị true/false." };
      }
      selectedTF[k] = v;
    }
  }

  let shortAnswer: string | undefined;
  if (raw.shortAnswer !== undefined) {
    if (typeof raw.shortAnswer !== "string" || raw.shortAnswer.length > MAX_SHORT_ANSWER_LENGTH) {
      return { error: "shortAnswer quá dài (tối đa 500 ký tự)." };
    }
    shortAnswer = raw.shortAnswer;
  }

  // Việc (18): bản đồ đảo phương án tùy chọn — mc: nhãn hiển thị → nhãn
  // gốc (A–D), tf: id ý hiển thị → id ý gốc (a–f). Map sai định dạng thì
  // từ chối attempt (không thể gỡ đảo đáng tin), như các trường khác.
  let shuffleMap: ShuffleMap | undefined;
  if (raw.shuffleMap !== undefined) {
    if (!isPlainObject(raw.shuffleMap)) {
      return { error: "shuffleMap phải là object." };
    }
    const parsed: ShuffleMap = {};
    const mcRaw = (raw.shuffleMap as Record<string, unknown>).mc;
    if (mcRaw !== undefined) {
      if (!isPlainObject(mcRaw)) return { error: "shuffleMap.mc phải là object." };
      const mc: Record<string, string> = {};
      for (const [k, v] of Object.entries(mcRaw)) {
        if (!/^[A-D]$/.test(k) || typeof v !== "string" || !/^[A-D]$/.test(v)) {
          return { error: "shuffleMap.mc chỉ nhận nhãn A–D." };
        }
        mc[k] = v;
      }
      parsed.mc = mc;
    }
    const tfRaw = (raw.shuffleMap as Record<string, unknown>).tf;
    if (tfRaw !== undefined) {
      if (!isPlainObject(tfRaw)) return { error: "shuffleMap.tf phải là object." };
      const tf: Record<string, string> = {};
      for (const [k, v] of Object.entries(tfRaw)) {
        if (!/^[a-f]$/.test(k) || typeof v !== "string" || !/^[a-f]$/.test(v)) {
          return { error: "shuffleMap.tf chỉ nhận ý a–f." };
        }
        tf[k] = v;
      }
      parsed.tf = tf;
    }
    shuffleMap = parsed;
  }

  const hintsViewed = raw.hintsViewed === undefined ? 0 : raw.hintsViewed;
  if (
    typeof hintsViewed !== "number" ||
    !Number.isInteger(hintsViewed) ||
    hintsViewed < 0 ||
    hintsViewed > 3
  ) {
    return { error: "hintsViewed phải là số nguyên 0–3." };
  }

  const socraticQuestionsAsked =
    raw.socraticQuestionsAsked === undefined ? 0 : raw.socraticQuestionsAsked;
  if (
    typeof socraticQuestionsAsked !== "number" ||
    !Number.isInteger(socraticQuestionsAsked) ||
    socraticQuestionsAsked < 0 ||
    socraticQuestionsAsked > 10000
  ) {
    return { error: "socraticQuestionsAsked không hợp lệ." };
  }

  const timestamp =
    typeof raw.timestamp === "number" && Number.isFinite(raw.timestamp)
      ? raw.timestamp
      : Date.now();

  const subjectId =
    typeof raw.subjectId === "string" ? raw.subjectId.slice(0, 128) : "";
  const topicId = typeof raw.topicId === "string" ? raw.topicId.slice(0, 128) : "";

  const id =
    asNonEmptyString(raw.id) ||
    `att-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  return {
    attempt: {
      id,
      studentId: ownerId,
      studentName: ownerName,
      className: ownerClassName,
      questionId,
      subjectId,
      topicId,
      selectedOption: selectedOption as "A" | "B" | "C" | "D" | null,
      selectedTF,
      shortAnswer,
      shuffleMap,
      // isCorrect client vẫn bắt buộc gửi (tương thích + dự phòng khi
      // server không chấm được); gradeAttempt dưới đây ghi đè bằng kết quả
      // server khi chấm được, kèm gradedBy "server"/"client".
      isCorrect: raw.isCorrect,
      gradedBy: "client",
      hintsViewed,
      socraticQuestionsAsked,
      timeSpentSeconds,
      timestamp,
    },
  };
}

export async function GET(req: NextRequest) {
  try {
    // M14: yêu cầu đăng nhập. Admin xem được mọi HS (giữ logic lọc cũ);
    // HS chỉ xem bài làm của chính mình (ép theo phiên, bỏ qua studentId
    // client gửi — trước đây ai cũng xem được bài của HS khác).
    const auth = await requireAuth(req);
    if (!auth.ok) {
      return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
    }

    // Giáo viên: chỉ xem bài làm HS trường mình (đối chiếu DB, không tin JWT).
    if (auth.user.role === "teacher") {
      const actor = await StorageAdapter.getUserById(auth.user.id);
      if (!actor || actor.role !== "teacher" || actor.isActive === false) {
        return NextResponse.json(
          { success: false, message: "Tài khoản không còn quyền giáo viên." },
          { status: 403 }
        );
      }
      const { searchParams } = new URL(req.url);
      const studentId = searchParams.get("studentId");
      const users = await StorageAdapter.getUsers();
      const allAttempts = await StorageAdapter.getAttempts();
      if (studentId) {
        const student = users.find(
          (u) => u.id === studentId || u.username.toLowerCase() === studentId.toLowerCase()
        );
        if (!student || !canManageUser(actor, student)) {
          return NextResponse.json(
            { success: false, message: "Học sinh này không thuộc trường của bạn." },
            { status: 403 }
          );
        }
        const attempts = allAttempts.filter((a) => matchStudentAttempt(a, student));
        return NextResponse.json({ success: true, attempts });
      }
      const allowed = visibleStudentIds(actor, users) || new Set<string>();
      const scopedStudents = users.filter((u) => allowed.has(u.id));
      const attempts = allAttempts.filter((a) =>
        scopedStudents.some((u) => matchStudentAttempt(a, u))
      );
      return NextResponse.json({ success: true, attempts });
    }

    if (auth.user.role === "admin") {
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
    }

    const user = await StorageAdapter.getUserById(auth.user.id);
    const allAttempts = await StorageAdapter.getAttempts();
    const attempts = allAttempts.filter(
      (a) =>
        a.studentId === auth.user.id ||
        a.studentId?.toLowerCase() === auth.user.username.toLowerCase() ||
        (user && matchStudentAttempt(a, user))
    );
    return NextResponse.json({ success: true, attempts });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    // M14: yêu cầu đăng nhập; mọi attempt ghi vào đều mang id trong phiên.
    const auth = await requireAuth(req);
    if (!auth.ok) {
      return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
    }

    const body = await req.json();
    const user = await StorageAdapter.getUserById(auth.user.id);
    const ownerName =
      user?.fullName ||
      (typeof body?.studentName === "string" ? body.studentName : "") ||
      auth.user.username;
    const ownerClassName =
      user?.className ||
      (typeof body?.className === "string" ? body.className : "") ||
      "";

    // Hỗ trợ cả gửi 1 attempt hoặc mảng attempts. Attempt không hợp lệ bị
    // bỏ qua (ghi rõ số lượng) thay vì làm hỏng cả đợt đồng bộ của HS.
    if (Array.isArray(body.attempts)) {
      if (body.attempts.length > MAX_BATCH_SIZE) {
        return NextResponse.json(
          { success: false, message: `Mỗi lần gửi tối đa ${MAX_BATCH_SIZE} lượt làm bài.` },
          { status: 400 }
        );
      }
      const valid: StudentAttempt[] = [];
      let skipped = 0;
      let serverGraded = 0;
      for (const raw of body.attempts) {
        const { attempt, error } = sanitizeAttempt(raw, auth.user.id, ownerName, ownerClassName);
        if (attempt) {
          // Việc (18): chấm lại phía server trước khi lưu.
          const graded = gradeAttempt(attempt);
          if (graded.gradedBy === "server") serverGraded++;
          valid.push(graded.attempt);
        } else {
          skipped += 1;
          console.warn("[attempts] Bỏ qua attempt không hợp lệ:", error);
        }
      }
      if (valid.length > 0) await StorageAdapter.saveAttemptsBatch(valid);
      return NextResponse.json({
        success: true,
        message:
          skipped > 0
            ? `Đã lưu ${valid.length} lượt làm bài, bỏ qua ${skipped} lượt không hợp lệ.`
            : `Đã lưu ${valid.length} lượt làm bài.`,
        serverGradedCount: serverGraded,
        clientKeptCount: valid.length - serverGraded,
      });
    }

    const { attempt, error } = sanitizeAttempt(body, auth.user.id, ownerName, ownerClassName);
    if (!attempt) {
      return NextResponse.json({ success: false, message: error }, { status: 400 });
    }

    // Việc (18): chấm lại phía server trước khi lưu.
    const graded = gradeAttempt(attempt);
    await StorageAdapter.saveAttempt(graded.attempt);

    return NextResponse.json({
      success: true,
      message: "Đã lưu kết quả làm bài thành công!",
      isCorrect: graded.attempt.isCorrect,
      gradedBy: graded.gradedBy,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Lỗi lưu kết quả." },
      { status: 500 }
    );
  }
}
