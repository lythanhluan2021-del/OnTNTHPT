import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/serverAuth";
import { checkRateLimit } from "@/lib/rateLimit";
import {
  accountRequests,
  AccountRequestStatus,
} from "@/lib/db/accountRequests";

export const dynamic = "force-dynamic";

/**
 * POST /api/account-requests — học sinh gửi yêu cầu cấp tài khoản (public,
 * không cần đăng nhập). Rate limit nhẹ 10 lượt/phút/IP để chống spam.
 */
export async function POST(req: NextRequest) {
  const rl = checkRateLimit(req, 10, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { success: false, message: "Bạn gửi quá nhanh, vui lòng thử lại sau." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json().catch(() => null);
    const fullName = typeof body?.fullName === "string" ? body.fullName.trim() : "";
    const className = typeof body?.className === "string" ? body.className.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : undefined;

    if (!fullName || !className) {
      return NextResponse.json(
        { success: false, message: "Vui lòng nhập đầy đủ họ tên và lớp." },
        { status: 400 }
      );
    }

    const created = await accountRequests.create({ fullName, className, email });
    return NextResponse.json({ success: true, request: created }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error?.message || "Không gửi được yêu cầu." },
      { status: 400 }
    );
  }
}

/**
 * GET /api/account-requests — admin xem danh sách yêu cầu (mới nhất trước).
 */
export async function GET(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.ok) {
    return NextResponse.json(
      { success: false, message: auth.message },
      { status: auth.status }
    );
  }
  try {
    const requests = await accountRequests.list();
    return NextResponse.json({ success: true, requests });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error?.message || "Không tải được danh sách yêu cầu." },
      { status: 500 }
    );
  }
}

/**
 * PATCH /api/account-requests { id, status } — admin duyệt/từ chối.
 * Chỉ đổi trạng thái yêu cầu; KHÔNG tự tạo tài khoản (thầy tạo tài khoản
 * bằng form tạo học sinh sẵn có, xem trang Quản trị).
 */
export async function PATCH(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.ok) {
    return NextResponse.json(
      { success: false, message: auth.message },
      { status: auth.status }
    );
  }
  try {
    const body = await req.json().catch(() => null);
    const id = typeof body?.id === "string" ? body.id : "";
    const status = body?.status as AccountRequestStatus | undefined;
    if (!id || (status !== "approved" && status !== "rejected")) {
      return NextResponse.json(
        { success: false, message: "Thiếu id hoặc trạng thái không hợp lệ." },
        { status: 400 }
      );
    }
    const updated = await accountRequests.updateStatus(id, status);
    return NextResponse.json({ success: true, request: updated });
  } catch (error: any) {
    const isNotFound = (error?.message || "").includes("Không tìm thấy");
    return NextResponse.json(
      { success: false, message: error?.message || "Không cập nhật được yêu cầu." },
      { status: isNotFound ? 404 : 400 }
    );
  }
}
