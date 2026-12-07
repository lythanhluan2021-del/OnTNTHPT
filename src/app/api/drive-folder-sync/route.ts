import { NextRequest, NextResponse } from "next/server";
import { getGoogleAccessToken, getDefaultServiceAccount } from "@/lib/googleAuth";
import { scanOnTNTHPTRootFolder } from "@/lib/driveFolderScanner";
import { requireAdmin } from "@/lib/serverAuth";

// M19: thư mục gốc OnTNTHPT cố định phía máy chủ — KHÔNG nhận folderId
// từ client (trước đây ai cũng quét được thư mục Drive bất kỳ bằng token SA).
const ROOT_FOLDER_ID = "19toY6VB5iERD2D9-tirycSjEz_YQbowL";

export async function POST(req: NextRequest) {
  try {
    // M19: chỉ admin được quét thư mục Drive (trước đây mở hoàn toàn).
    const auth = await requireAdmin(req);
    if (!auth.ok) {
      return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
    }

    // M19: KHÔNG nhận folderId / serviceAccount từ body nữa — chỉ dùng
    // thư mục gốc cố định + Service Account cấu hình phía máy chủ (env /
    // file / runtime). Các trường client gửi kèm (nếu có) bị bỏ qua.
    const folderId = ROOT_FOLDER_ID;
    const serviceAccount = getDefaultServiceAccount();

    if (!serviceAccount || !serviceAccount.client_email || !serviceAccount.private_key) {
      return NextResponse.json(
        {
          error:
            "Máy chủ chưa cấu hình khóa xác thực Google Service Account (biến môi trường GOOGLE_SERVICE_ACCOUNT_KEY). Vui lòng liên hệ giáo viên quản trị.",
          requiresCredentials: true,
        },
        { status: 400 }
      );
    }

    // 2. Lấy Access Token
    const accessToken = await getGoogleAccessToken(serviceAccount);

    // 3. Quét toàn bộ thư mục OnTNTHPT
    const scanResult = await scanOnTNTHPTRootFolder(accessToken, folderId);

    return NextResponse.json({
      success: true,
      folderId,
      tree: scanResult.tree,
      count: scanResult.questions.length,
      subjectsCount: scanResult.subjects.length,
      data: {
        questions: scanResult.questions,
        subjects: scanResult.subjects,
        tree: scanResult.tree,
      },
    });
  } catch (error: any) {
    console.error("Lỗi quét thư mục Google Drive:", error);

    // Gợi ý khắc phục lỗi quyền truy cập
    let hint = "";
    if (error.message.includes("404") || error.message.includes("notFound")) {
      hint = "Vui lòng kiểm tra lại bạn đã bấm Chia sẻ (Share) thư mục OnTNTHPT cho email của Service Account chưa.";
    }

    return NextResponse.json(
      {
        error: error.message || "Lỗi quét thư mục Google Drive",
        hint,
      },
      { status: 500 }
    );
  }
}
