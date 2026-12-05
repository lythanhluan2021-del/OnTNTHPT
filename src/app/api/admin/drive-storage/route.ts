import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/serverAuth";
import { GoogleDriveStorage } from "@/lib/db/googleDriveStorage";
import { StorageAdapter } from "@/lib/db/storageAdapter";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.ok) return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
  try {
    const { searchParams } = new URL(req.url);
    const action = searchParams.get("action");

    // Nếu người dùng yêu cầu tải dữ liệu CSDL về máy để kéo thả lên Drive
    if (action === "download_users") {
      const users = await StorageAdapter.getUsers();
      // Không bao giờ xuất mật khẩu (kể cả hash) ra file tải về
      const safeUsers = users.map(({ password: _, ...u }) => u);
      return new NextResponse(JSON.stringify(safeUsers, null, 2), {
        headers: {
          "Content-Type": "application/json",
          "Content-Disposition": 'attachment; filename="ontn_users.json"',
        },
      });
    }

    if (action === "download_attempts") {
      const attempts = await StorageAdapter.getAttempts();
      return new NextResponse(JSON.stringify(attempts, null, 2), {
        headers: {
          "Content-Type": "application/json",
          "Content-Disposition": 'attachment; filename="ontn_attempts.json"',
        },
      });
    }

    const status = await GoogleDriveStorage.checkStatus();
    const users = await StorageAdapter.getUsers();
    const attempts = await StorageAdapter.getAttempts();

    return NextResponse.json({
      success: true,
      status: {
        ...status,
        localUsersCount: users.length,
        localAttemptsCount: attempts.length,
      },
    });
  } catch (error: any) {
    console.error("Lỗi kiểm tra Google Drive Storage:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Lỗi máy chủ kiểm tra Google Drive." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.ok) return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
  try {
    const body = await req.json().catch(() => ({}));
    const action = body.action || "sync_all"; // "backup_to_drive" | "restore_from_drive" | "sync_all"
    // Lưu ý: không nhận khóa Service Account từ request body nữa.
    // Mọi thao tác dùng Service Account mặc định phía máy chủ (biến môi trường Vercel).

    // 1. Sao lưu dữ liệu hiện tại lên Google Drive (Backup)
    if (action === "backup_to_drive") {
      const users = await StorageAdapter.getUsers();
      const attempts = await StorageAdapter.getAttempts();

      const userOk = await GoogleDriveStorage.syncUsers(users);
      const attemptOk = await GoogleDriveStorage.syncAttempts(attempts);

      if (!userOk && !attemptOk) {
        return NextResponse.json(
          {
            success: false,
            message: "Không thể lưu tệp lên Google Drive. Vui lòng kiểm tra quyền chia sẻ thư mục cho email Service Account.",
          },
          { status: 400 }
        );
      }

      return NextResponse.json({
        success: true,
        message: `Đã sao lưu thành công ${users.length} tài khoản người dùng và ${attempts.length} kết quả làm bài lên Google Drive!`,
        usersCount: users.length,
        attemptsCount: attempts.length,
      });
    }

    // 2. Khôi phục dữ liệu từ Google Drive về hệ thống (Restore)
    if (action === "restore_from_drive") {
      const driveUsers = await GoogleDriveStorage.loadUsers();
      const driveAttempts = await GoogleDriveStorage.loadAttempts();

      let restoredUsers = 0;
      let restoredAttempts = 0;

      if (driveUsers && Array.isArray(driveUsers)) {
        await StorageAdapter.saveUsers(driveUsers);
        restoredUsers = driveUsers.length;
      }

      if (driveAttempts && Array.isArray(driveAttempts)) {
        await StorageAdapter.saveAttemptsBatch(driveAttempts);
        restoredAttempts = driveAttempts.length;
      }

      return NextResponse.json({
        success: true,
        message: `Đã khôi phục thành công ${restoredUsers} tài khoản người dùng và ${restoredAttempts} bài làm từ Google Drive vào hệ thống!`,
        restoredUsers,
        restoredAttempts,
      });
    }

    // 3. Đồng bộ 2 chiều (Sync All): Đọc từ Drive nếu hệ thống trống, hoặc đẩy lên Drive nếu Drive chưa có
    const users = await StorageAdapter.getUsers();
    const attempts = await StorageAdapter.getAttempts();

    const driveUsers = await GoogleDriveStorage.loadUsers();
    if (!driveUsers || driveUsers.length === 0) {
      // Đẩy dữ liệu hiện tại lên Drive
      await GoogleDriveStorage.syncUsers(users);
      await GoogleDriveStorage.syncAttempts(attempts);
    } else if (users.length <= 1 && driveUsers.length > 1) {
      // Khôi phục từ Drive về
      await StorageAdapter.saveUsers(driveUsers);
    } else {
      // Cập nhật bản mới nhất lên Drive
      await GoogleDriveStorage.syncUsers(users);
      await GoogleDriveStorage.syncAttempts(attempts);
    }

    const updatedStatus = await GoogleDriveStorage.checkStatus();

    return NextResponse.json({
      success: true,
      message: "Đồng bộ hai chiều với Google Drive hoàn tất thành công!",
      status: updatedStatus,
    });
  } catch (error: any) {
    console.error("Lỗi thao tác Google Drive Storage:", error);
    let msg = error.message || "Lỗi thao tác Google Drive.";
    if (msg.includes("storage quota") || msg.includes("storageQuotaExceeded")) {
      msg =
        "Google Drive báo lỗi Storage Quota: Tài khoản Service Account mặc định không có dung lượng tạo tệp mới trong thư mục cá nhân. Thầy chỉ cần kéo thả 2 tệp 'ontn_users.json' và 'ontn_attempts.json' vào thư mục OnTNTHPT trên Drive 1 lần (hoặc chuyển thư mục vào 'Bộ nhớ dùng chung'). Sau đó hệ thống sẽ tự động cập nhật liên tục!";
    }
    return NextResponse.json({ success: false, message: msg }, { status: 400 });
  }
}
