import { NextRequest, NextResponse } from "next/server";
import { requireAuth, requireAdmin } from "@/lib/serverAuth";
import {
  appendFeedback,
  loadFeedback,
  setFeedbackHandled,
  FeedbackType,
} from "@/lib/feedbackStore";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

/**
 * Góp ý / báo lỗi câu hỏi (phương án D mốc 2).
 * POST: học sinh đã đăng nhập gửi góp ý cho 1 câu hỏi.
 * GET/PATCH: chỉ quản trị — xem danh sách, đánh dấu đã xử lý (mốc 3).
 */

const VALID_TYPES = new Set<FeedbackType>([
  "wrong_answer",
  "wrong_question",
  "image_error",
  "other",
]);

// Chống spam nhẹ: mỗi tài khoản tối đa 20 góp ý/giờ trong cùng instance.
const recentByUser = new Map<string, number[]>();

function rateLimited(userId: string): boolean {
  const now = Date.now();
  const list = (recentByUser.get(userId) || []).filter((t) => now - t < 3600_000);
  if (list.length >= 20) return true;
  list.push(now);
  recentByUser.set(userId, list);
  return false;
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth(req);
  if (!auth.ok) {
    return NextResponse.json(
      { success: false, message: auth.message },
      { status: auth.status }
    );
  }
  if (rateLimited(auth.user.id)) {
    return NextResponse.json(
      { success: false, message: "Em đã gửi nhiều góp ý, đợi một lúc rồi gửi tiếp nhé." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const type = body?.type as FeedbackType;
    const questionId = typeof body?.questionId === "string" ? body.questionId.trim() : "";
    const note = typeof body?.note === "string" ? body.note.trim().slice(0, 500) : "";
    if (!VALID_TYPES.has(type) || !questionId) {
      return NextResponse.json(
        { success: false, message: "Góp ý thiếu loại hoặc mã câu hỏi." },
        { status: 400 }
      );
    }
    const entry = await appendFeedback({
      type,
      note,
      questionId: questionId.slice(0, 120),
      topicId: typeof body?.topicId === "string" ? body.topicId.slice(0, 120) : undefined,
      topicName: typeof body?.topicName === "string" ? body.topicName.slice(0, 200) : undefined,
      subjectName: typeof body?.subjectName === "string" ? body.subjectName.slice(0, 120) : undefined,
      studentId: auth.user.id,
      username: auth.user.username,
      role: auth.user.role,
    });
    return NextResponse.json({ success: true, id: entry.id });
  } catch (err) {
    console.error("[Feedback] Lỗi lưu góp ý:", err);
    return NextResponse.json(
      { success: false, message: "Chưa gửi được góp ý, em thử lại sau ít giây nhé." },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.ok) {
    return NextResponse.json(
      { success: false, message: auth.message },
      { status: auth.status }
    );
  }
  try {
    const items = await loadFeedback();
    return NextResponse.json({
      success: true,
      items: [...items].sort((a, b) => b.createdAt - a.createdAt),
    });
  } catch (err) {
    console.error("[Feedback] Lỗi tải góp ý:", err);
    return NextResponse.json(
      { success: false, message: "Chưa tải được góp ý từ Drive, thử lại sau nhé." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.ok) {
    return NextResponse.json(
      { success: false, message: auth.message },
      { status: auth.status }
    );
  }
  try {
    const body = await req.json();
    const id = typeof body?.id === "string" ? body.id : "";
    const handled = body?.handled === true;
    if (!id) {
      return NextResponse.json(
        { success: false, message: "Thiếu mã góp ý." },
        { status: 400 }
      );
    }
    const ok = await setFeedbackHandled(id, handled);
    return NextResponse.json({ success: ok }, { status: ok ? 200 : 404 });
  } catch (err) {
    console.error("[Feedback] Lỗi cập nhật góp ý:", err);
    return NextResponse.json(
      { success: false, message: "Chưa cập nhật được, thử lại sau nhé." },
      { status: 500 }
    );
  }
}
