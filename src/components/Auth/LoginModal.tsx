"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useAuth } from "@/contexts/AuthContext";
import { soundManager } from "@/lib/audioEffects";
import { Lock, User, School, KeyRound, AlertCircle, X, GraduationCap, BookOpen } from "lucide-react";
import { GoogleSignInModal } from "./GoogleSignInModal";

export const LoginModal: React.FC = () => {
  const { isLoginModalOpen, closeLoginModal, login, loginWithGoogle, changePassword } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isGoogleModalOpen, setIsGoogleModalOpen] = useState(false);
  // GĐ1: tài khoản có cờ mustChangePassword thì hiện form đổi mật khẩu bắt
  // buộc thay vì form đăng nhập (chưa được cấp phiên ở bước đăng nhập).
  const [pendingChange, setPendingChange] = useState<{
    userId: string;
    currentPassword: string;
  } | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  if (!isLoginModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      soundManager.playError();
      setErrorMessage("Vui lòng điền đầy đủ Tên đăng nhập và Mật khẩu.");
      return;
    }

    setIsLoading(true);
    setErrorMessage("");

    const res = await login(username.trim(), password.trim());
    setIsLoading(false);

    if (res.success) {
      soundManager.playSuccess();
      setUsername("");
      setPassword("");
    } else if (res.mustChangePassword && res.userId) {
      setPendingChange({ userId: res.userId, currentPassword: password.trim() });
      setNewPassword("");
      setConfirmPassword("");
      setErrorMessage("");
    } else {
      soundManager.playError();
      setErrorMessage(res.message);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingChange) return;
    if (newPassword.length < 8) {
      soundManager.playError();
      setErrorMessage("Mật khẩu mới phải có ít nhất 8 ký tự.");
      return;
    }
    if (newPassword !== confirmPassword) {
      soundManager.playError();
      setErrorMessage("Mật khẩu xác nhận chưa khớp với mật khẩu mới.");
      return;
    }
    if (newPassword === pendingChange.currentPassword) {
      soundManager.playError();
      setErrorMessage("Mật khẩu mới phải khác mật khẩu hiện tại.");
      return;
    }
    setIsLoading(true);
    setErrorMessage("");
    const res = await changePassword(pendingChange.userId, pendingChange.currentPassword, newPassword);
    setIsLoading(false);
    if (res.success) {
      soundManager.playSuccess();
      setUsername("");
      setPassword("");
      setPendingChange(null);
    } else {
      soundManager.playError();
      setErrorMessage(res.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-[#e6ecf5] dark:bg-[#181f2a] rounded-neu shadow-neu-flat p-6 relative border border-white/60 dark:border-slate-700/60 space-y-5 transition-colors duration-200">
        {/* Nút đóng */}
        <button
          onClick={() => {
            soundManager.playClick();
            closeLoginModal();
          }}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#e6ecf5] dark:bg-[#202732] shadow-neu-flat-xs active:shadow-neu-inset text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 transition cursor-pointer"
          aria-label="Đóng"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="text-center space-y-2 pt-1">
          <div
            className="w-14 h-14 mx-auto rounded-neu-sm logo-badge flex items-center justify-center shadow-neu-flat dark:shadow-[0_0_15px_rgba(59,130,246,0.3)] border border-white/80 dark:border-blue-400/50 p-1 mb-1"
            style={{ backgroundColor: "#ffffff" }}
          >
            <Image
              src="/sino_logo.png"
              alt="SINO Logo"
              width={52}
              height={52}
              className="w-full h-full object-contain rounded mix-blend-multiply"
              priority
            />
          </div>
          <div className="space-y-0.5">
            <div className="flex items-center justify-center gap-1.5">
              <h2 className="text-xl font-black text-slate-800 dark:text-white tracking-tight">
                SINO
              </h2>
            </div>
            <p className="text-xs font-black text-blue-700 dark:text-blue-400">
              Ôn thi thông minh, bứt phá điểm số
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
              Bản quyền thuộc về Ban quản lý dự án Khoa học kỹ thuật
            </p>
          </div>
        </div>

        {/* Lời nhắc */}
        <div className="p-3 rounded-neu-sm bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200/70 dark:border-blue-800/60 text-[11px] leading-relaxed shadow-neu-flat-xs space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-blue-900 dark:text-blue-300">
            <BookOpen className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
            <span className="font-extrabold text-blue-900 dark:text-blue-200">Hướng dẫn tham gia ôn luyện:</span>
          </div>
          <p className="text-slate-600 dark:text-slate-200 text-[11px] leading-relaxed">
            Học sinh đăng nhập bằng tài khoản và mật khẩu do Thầy/Cô cấp để bắt đầu ôn luyện và lưu tiến trình học tập. Ứng dụng giáo dục nội bộ, không thu phí, không yêu cầu thông tin ngân hàng hay thanh toán.
          </p>
        </div>

        {/* Thông báo lỗi */}
        {errorMessage && (
          <div className="p-3 rounded-neu-sm bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-start gap-2 shadow-neu-flat-xs animate-in slide-in-from-top-1">
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-rose-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Form đổi mật khẩu bắt buộc (GĐ1) — hiện thay form đăng nhập */}
        {pendingChange ? (
          <form onSubmit={handleChangePassword} className="space-y-4">
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 px-1">
              Tài khoản đang dùng mật khẩu do thầy cấp. Em hãy đặt mật khẩu
              riêng (ít nhất 8 ký tự) rồi mới vào học.
            </p>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-200 px-1 flex items-center gap-1">
                <Lock className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>Mật khẩu mới:</span>
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Ít nhất 8 ký tự"
                autoFocus
                className="w-full px-3.5 py-2.5 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#12161f] shadow-neu-inset text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 border border-transparent dark:border-slate-700/60 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-200 px-1 flex items-center gap-1">
                <Lock className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>Nhập lại mật khẩu mới:</span>
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Nhập lại mật khẩu mới"
                className="w-full px-3.5 py-2.5 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#12161f] shadow-neu-inset text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 border border-transparent dark:border-slate-700/60 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-neu font-bold text-sm text-white bg-blue-600 hover:bg-blue-700 shadow-neu-blue active:shadow-neu-blue-pressed transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {isLoading ? (
                <span className="inline-block animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
              ) : (
                <KeyRound className="w-4 h-4" />
              )}
              <span>{isLoading ? "Đang đổi mật khẩu..." : "Đổi Mật Khẩu Và Đăng Nhập"}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                setPendingChange(null);
                setErrorMessage("");
              }}
              className="w-full text-center text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 transition cursor-pointer"
            >
              ← Quay lại đăng nhập
            </button>
          </form>
        ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-200 px-1 flex items-center gap-1">
              <User className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>Tên đăng nhập (Mã học sinh):</span>
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Nhập tên đăng nhập do Thầy cấp..."
              autoCapitalize="none"
              autoCorrect="off"
              className="w-full px-3.5 py-2.5 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#12161f] shadow-neu-inset text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 border border-transparent dark:border-slate-700/60 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
              autoFocus
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-200 px-1 flex items-center gap-1">
              <Lock className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>Mật khẩu:</span>
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#12161f] shadow-neu-inset text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 border border-transparent dark:border-slate-700/60 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-neu font-bold text-sm text-white bg-blue-600 hover:bg-blue-700 shadow-neu-blue active:shadow-neu-blue-pressed transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            {isLoading ? (
              <span className="inline-block animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
            ) : (
              <KeyRound className="w-4 h-4" />
            )}
            <span>{isLoading ? "Đang xác thực..." : "Đăng Nhập Bằng Mật Khẩu"}</span>
          </button>
        </form>
        )}

        {/* Divider */}
        <div className="relative flex items-center justify-center my-3">
          <div className="border-t border-slate-300 dark:border-slate-700/80 w-full" />
          <span className="bg-[#e6ecf5] dark:bg-[#181f2a] px-3 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider relative">
            Hoặc
          </span>
        </div>

        {/* Nút Đăng nhập bằng Google — TẠM THỜI TẮT (GĐ1 an ninh): chưa có
            Google OAuth Client ID nên không xác thực được tài khoản Google
            thật. Nút để ở trạng thái vô hiệu kèm ghi chú để học sinh dùng
            tài khoản do thầy cấp. */}
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="w-full py-2.5 px-4 rounded-neu font-bold text-xs text-slate-400 dark:text-slate-500 bg-white/40 dark:bg-[#202734]/50 shadow-neu-flat-xs border border-slate-300/60 dark:border-slate-700 transition flex items-center justify-center gap-2.5 cursor-not-allowed opacity-60"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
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
          <span className="text-slate-400 dark:text-slate-500 font-bold">Đăng Nhập Nhanh Bằng Tài Khoản Google</span>
        </button>
        <p className="text-center text-[11px] leading-relaxed text-amber-700 dark:text-amber-300/90 -mt-2">
          Đăng nhập Google tạm thời không dùng được — vui lòng dùng tài khoản
          do thầy cấp.
        </p>

        {/* Modal Đăng nhập Google hiện đại */}
        <GoogleSignInModal
          isOpen={isGoogleModalOpen}
          onClose={() => setIsGoogleModalOpen(false)}
          onSuccess={async (data) => {
            const res = await loginWithGoogle(data);
            if (res.success) {
              closeLoginModal();
            }
            return res;
          }}
        />


      </div>
    </div>
  );
};
