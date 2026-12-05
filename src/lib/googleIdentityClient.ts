/**
 * Nạp thư viện Google Identity Services (GIS) + đọc Client ID phía client.
 * Client ID vốn là công khai theo thiết kế của Google (chỉ dùng để render
 * nút + lấy ID token; việc xác thực token luôn ở phía máy chủ bằng
 * GOOGLE_CLIENT_ID — xem src/lib/googleSignIn.ts).
 */

let scriptPromise: Promise<void> | null = null;

/** Nạp script https://accounts.google.com/gsi/client đúng 1 lần (dùng chung). */
export function loadGoogleIdentityScript(): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Đăng nhập Google chỉ dùng được trên trình duyệt."));
  }
  if (typeof (window as any).google !== "undefined" && (window as any).google?.accounts?.id) {
    return Promise.resolve();
  }
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = null;
      reject(
        new Error("Không tải được thư viện đăng nhập Google. Vui lòng kiểm tra mạng rồi thử lại.")
      );
    };
    document.head.appendChild(script);
  });
  return scriptPromise;
}

/** Client ID phía trình duyệt (NEXT_PUBLIC_GOOGLE_CLIENT_ID). Trả "" khi chưa cấu hình. */
export function getGoogleClientId(): string {
  return process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";
}
