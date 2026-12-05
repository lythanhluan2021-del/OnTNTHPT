"use client";

import React from "react";
import { soundManager } from "@/lib/audioEffects";
import { X } from "lucide-react";
import { GoogleSignInButton } from "./GoogleSignInButton";

interface GoogleSignInModalProps {
  isOpen: boolean;
  onClose: () => void;
  /**
   * Nhận Google ID token (credential) đã lấy từ nút Google thật, gửi về
   * /api/auth/google để xác thực. Nơi gọi thường nối thẳng vào
   * AuthContext.loginWithGoogle({ credential }).
   */
  onSuccess: (data: { credential: string }) => Promise<{ success: boolean; message: string }>;
}

/**
 * Đăng nhập Google — BẬT LẠI 05/12/2026 (đường FULL).
 * Modal render nút Google thật (Google Identity Services); Google trả ID
 * token về, máy chủ verify rồi match/link/tự tạo tài khoản học sinh
 * (chính sách 05/12/2026 13:07: Google cũ hay mới đều đăng nhập được).
 * Không còn form nhập email thủ công (đã gỡ ở GĐ1 vì cho phép giả mạo).
 */
export const GoogleSignInModal: React.FC<GoogleSignInModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="w-full max-w-md bg-[#e6ecf5] rounded-neu shadow-neu-flat border border-white/90 p-6 sm:p-7 space-y-5 relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Nút đóng modal */}
        <button
          type="button"
          onClick={() => {
            soundManager.playClick();
            onClose();
          }}
          className="absolute top-4 right-4 p-2 rounded-neu-sm bg-[#e6ecf5] shadow-neu-flat-xs hover:shadow-neu-inset text-slate-500 hover:text-slate-800 transition"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header với Icon Google */}
        <div className="text-center space-y-2 pt-1">
          <div className="w-14 h-14 mx-auto rounded-neu bg-white shadow-neu-flat-xs flex items-center justify-center border border-white/80">
            <svg className="w-7 h-7" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.98 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
              />
            </svg>
          </div>
          <h2 className="text-base sm:text-lg font-black text-slate-800 tracking-tight">
            Đăng Nhập Bằng Google
          </h2>
          <p className="text-[11px] leading-relaxed text-slate-500">
            Học sinh dùng tài khoản Google của mình để vào học. Tài khoản
            Google chưa có trong hệ thống sẽ được tạo tự động.
          </p>
        </div>

        {/* Nút Google thật (Google Identity Services) */}
        <GoogleSignInButton
          onCredential={async (credential) => onSuccess({ credential })}
          onSuccess={onClose}
        />

        <button
          type="button"
          onClick={() => {
            soundManager.playClick();
            onClose();
          }}
          className="w-full py-2.5 rounded-neu-sm font-bold text-xs text-slate-600 bg-[#e6ecf5] shadow-neu-flat-xs hover:shadow-neu-inset transition"
        >
          Hủy
        </button>
      </div>
    </div>
  );
};
