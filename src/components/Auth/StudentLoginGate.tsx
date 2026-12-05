"use client";

import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { soundManager } from "@/lib/audioEffects";
import { GoogleSignInModal } from "./GoogleSignInModal";
import { GlassyLoginCard } from "./GlassyLoginCard";
import { PublicStatsPanel } from "./PublicStatsPanel";
import { AlertCircle, KeyRound, Lock } from "lucide-react";

/**
 * Cổng đăng nhập SINO — phong cách "Glassy Login" (nền tối, kính mờ, neon cyan).
 * Chỉ đổi giao diện: logic đăng nhập (tài khoản do thầy cấp + Google) giữ nguyên.
 *
 * GĐ1: tài khoản có cờ mustChangePassword (mật khẩu chung của lớp, hoặc mật
 * khẩu do thầy cấp lại) KHÔNG được cấp phiên — màn hình chuyển sang form
 * đổi mật khẩu bắt buộc; đổi xong mới vào học.
 */
export const StudentLoginGate: React.FC = () => {
  const { login, loginWithGoogle, changePassword } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isGoogleModalOpen, setIsGoogleModalOpen] = useState(false);
  // Đang ở bước đổi mật khẩu bắt buộc (sau khi đăng nhập đúng mật khẩu cũ).
  const [pendingChange, setPendingChange] = useState<{
    userId: string;
    currentPassword: string;
  } | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleLogin = async (username: string, password: string, rememberMe: boolean) => {
    if (!username.trim() || !password.trim()) {
      soundManager.playError();
      setErrorMessage("Vui lòng điền đầy đủ Tên đăng nhập và Mật khẩu.");
      return;
    }

    setIsLoading(true);
    setErrorMessage("");

    const res = await login(username.trim(), password.trim(), rememberMe);
    setIsLoading(false);

    if (res.success) {
      soundManager.playSuccess();
    } else if (res.mustChangePassword && res.userId) {
      // Mật khẩu cũ đúng nhưng bắt buộc phải đổi trước khi được cấp phiên.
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
      // changePassword() đã setUser + cấp phiên mới bằng cookie.
      setPendingChange(null);
    } else {
      soundManager.playError();
      setErrorMessage(res.message);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#05070f] flex flex-col justify-center items-center p-4 antialiased">
      {/* Nền trang trí: quầng sáng mờ + lưới mờ */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-cyan-500/25 blur-[120px]" />
        <div className="absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-blue-600/25 blur-[110px]" />
        <div className="absolute -bottom-40 left-1/4 w-96 h-96 rounded-full bg-violet-600/20 blur-[130px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <div className="relative z-10 w-full flex flex-col items-center space-y-5">
        {pendingChange ? (
          <div className="w-full max-w-md rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl p-6 space-y-5 shadow-2xl">
            <div className="text-center space-y-1">
              <h2 className="text-lg font-black text-white">Đổi mật khẩu để tiếp tục</h2>
              <p className="text-xs leading-relaxed text-slate-300">
                Tài khoản của em đang dùng mật khẩu chung do thầy cấp. Em hãy
                đặt mật khẩu riêng (ít nhất 8 ký tự) rồi mới vào học.
              </p>
            </div>
            {errorMessage && (
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-200 text-xs font-semibold flex items-start gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}
            <form onSubmit={handleChangePassword} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-200 px-1 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Mật khẩu mới:</span>
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Ít nhất 8 ký tự"
                  autoFocus
                  className="w-full px-3.5 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/60"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-200 px-1 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Nhập lại mật khẩu mới:</span>
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Nhập lại mật khẩu mới"
                  className="w-full px-3.5 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/60"
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-xl font-bold text-sm text-white bg-cyan-500 hover:bg-cyan-600 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {isLoading ? (
                  <span className="inline-block animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                ) : (
                  <KeyRound className="w-4 h-4" />
                )}
                <span>{isLoading ? "Đang đổi mật khẩu..." : "Đổi Mật Khẩu Và Vào Học"}</span>
              </button>
            </form>
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                setPendingChange(null);
                setErrorMessage("");
              }}
              className="w-full text-center text-xs font-semibold text-slate-400 hover:text-white transition cursor-pointer"
            >
              ← Quay lại đăng nhập
            </button>
          </div>
        ) : (
          <GlassyLoginCard
            isLoading={isLoading}
            errorMessage={errorMessage}
            onLogin={handleLogin}
            onGoogleClick={() => setIsGoogleModalOpen(true)}
          />
        )}

        {/* Nút thống kê sử dụng — chỉ hiện số liệu tổng hợp, không lộ thông tin cá nhân */}
        <PublicStatsPanel />

        {/* Ghi chú ngắn cho học sinh */}
        <p className="text-center text-[11px] leading-relaxed text-slate-400 max-w-md px-2">
          Ứng dụng giáo dục nội bộ. Không thu phí, không yêu cầu thông tin ngân
          hàng, thanh toán hay CCCD.
        </p>
      </div>

      {/* Modal Đăng nhập Google */}
      <GoogleSignInModal
        isOpen={isGoogleModalOpen}
        onClose={() => setIsGoogleModalOpen(false)}
        onSuccess={async (data) => {
          return await loginWithGoogle(data);
        }}
      />

      {/* Footer nhỏ nhẹ */}
      <footer className="relative z-10 mt-6 text-center text-[11px] text-slate-500 font-medium">
        © 2026 SINO • Ôn thi thông minh, bứt phá điểm số
      </footer>
    </div>
  );
};
