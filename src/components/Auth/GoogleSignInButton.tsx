"use client";

import React, { useEffect, useRef, useState } from "react";
import { AlertCircle } from "lucide-react";
import { loadGoogleIdentityScript, getGoogleClientId } from "@/lib/googleIdentityClient";
import { soundManager } from "@/lib/audioEffects";

/**
 * Nút "Đăng nhập bằng Google" THẬT (Google Identity Services).
 * Dùng chung cho màn hình đăng nhập chính (GlassyLoginCard), modal đăng
 * nhập (LoginModal) và hộp thoại Google (GoogleSignInModal).
 *
 * Luồng: nạp script GIS → initialize với NEXT_PUBLIC_GOOGLE_CLIENT_ID →
 * renderButton → Google trả ID token (credential) → gọi onCredential để
 * nơi gọi gửi token về /api/auth/google xác thực. Nút này KHÔNG tự gọi
 * API: nó chỉ giao credential cho nơi gọi quyết định (vd. AuthContext
 * loginWithGoogle). Lỗi hiện ngay dưới nút.
 */
interface GoogleSignInButtonProps {
  /** Nhận ID token từ Google, trả kết quả đăng nhập từ máy chủ. */
  onCredential: (credential: string) => Promise<{ success: boolean; message: string }>;
  /** Gọi khi đăng nhập thành công (vd. đóng modal). */
  onSuccess?: () => void;
}

export const GoogleSignInButton: React.FC<GoogleSignInButtonProps> = ({
  onCredential,
  onSuccess,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  // Giữ callback mới nhất trong ref để effect chỉ chạy 1 lần theo clientId.
  const onCredentialRef = useRef(onCredential);
  onCredentialRef.current = onCredential;
  const onSuccessRef = useRef(onSuccess);
  onSuccessRef.current = onSuccess;
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const clientId = getGoogleClientId();

  useEffect(() => {
    if (!clientId) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    loadGoogleIdentityScript()
      .then(() => {
        if (cancelled || !containerRef.current) return;
        const el = containerRef.current;
        // Xóa nút cũ nếu effect chạy lại (StrictMode dev) rồi mới render.
        el.innerHTML = "";
        google.accounts.id.initialize({
          client_id: clientId,
          callback: async (response) => {
            setError(null);
            try {
              const res = await onCredentialRef.current(response.credential);
              if (res.success) {
                soundManager.playSuccess();
                onSuccessRef.current?.();
              } else {
                soundManager.playError();
                setError(res.message || "Đăng nhập Google thất bại.");
              }
            } catch (e: any) {
              soundManager.playError();
              setError("Lỗi kết nối máy chủ: " + (e?.message || ""));
            }
          },
        });
        google.accounts.id.renderButton(el, {
          theme: "outline",
          size: "large",
          text: "signin_with",
          shape: "rectangular",
          width: Math.min(el.clientWidth || 320, 400),
        });
        setLoading(false);
      })
      .catch((e: any) => {
        if (!cancelled) {
          setError(e?.message || "Không tải được thư viện đăng nhập Google.");
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [clientId]);

  // Chưa cấu hình Client ID phía trình duyệt: báo rõ thay vì hiện nút chết.
  if (!clientId) {
    return (
      <p className="text-center text-[11px] leading-relaxed text-amber-700 dark:text-amber-300/90">
        Đăng nhập Google chưa được cấu hình trên máy chủ — vui lòng dùng tài
        khoản do thầy cấp.
      </p>
    );
  }

  return (
    <div className="w-full">
      <div ref={containerRef} className="w-full flex justify-center" />
      {loading && !error && (
        <p className="text-center text-[11px] text-slate-500 mt-2">
          Đang tải nút đăng nhập Google…
        </p>
      )}
      {error && (
        <div className="mt-2 p-2.5 rounded-xl bg-rose-500/10 border border-rose-400/30 text-rose-700 dark:text-rose-200 text-[11px] font-semibold flex items-start gap-2">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};
