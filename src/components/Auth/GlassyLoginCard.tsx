"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  KeyRound,
  Lock,
  Mail,
  Send,
  User,
} from "lucide-react";
import { soundManager } from "@/lib/audioEffects";

/**
 * Thẻ đăng nhập phong cách "Glassy Login" (nền tối, kính mờ, neon cyan):
 * mặt trước là Đăng nhập, lật sang mặt sau là Nhận tài khoản mới.
 *
 * Chỉ đổi giao diện — logic đăng nhập vẫn gọi đúng hàm login() của
 * AuthContext, tài khoản vẫn do giáo viên cấp. Đăng nhập Google TẠM THỜI
 * TẮT (GĐ1 an ninh, chưa có Google OAuth Client ID): nút Google ở trạng
 * thái vô hiệu kèm ghi chú; form "Nhận tài khoản mới" gửi yêu cầu lên máy
 * chủ (/api/account-requests) để thầy duyệt trong trang Quản trị.
 */

interface GlassyLoginCardProps {
  isLoading: boolean;
  errorMessage: string;
  onLogin: (username: string, password: string, rememberMe: boolean) => void;
  /**
   * Giữ lại để StudentLoginGate không phải đổi chữ ký — hiện không còn
   * được gọi vì nút Google đang vô hiệu (chưa có Google OAuth Client ID).
   * Khi nào triển khai đường Google FULL thì nối lại vào nút Google.
   */
  onGoogleClick: () => void;
}

type CardMode = "signin" | "signup";

const inputClass =
  "w-full pl-10 pr-10 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/60 focus:border-cyan-400/50 transition";

const labelClass =
  "text-xs font-bold text-slate-200 px-1 flex items-center gap-1.5";

export const GlassyLoginCard: React.FC<GlassyLoginCardProps> = ({
  isLoading,
  errorMessage,
  onLogin,
  onGoogleClick,
}) => {
  const [mode, setMode] = useState<CardMode>("signin");

  // Mặt Đăng nhập
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [showForgotHint, setShowForgotHint] = useState(false);

  // Mặt Nhận tài khoản mới (tài khoản do giáo viên cấp, form này chỉ gửi yêu cầu)
  const [fullName, setFullName] = useState("");
  const [className, setClassName] = useState("");
  const [email, setEmail] = useState("");
  const [requestSent, setRequestSent] = useState(false);
  const [requestError, setRequestError] = useState<string | null>(null);
  const [isRequesting, setIsRequesting] = useState(false);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      soundManager.playError();
      onLogin("", "", rememberMe);
      return;
    }
    onLogin(username.trim(), password.trim(), rememberMe);
  };

  // Gửi yêu cầu cấp tài khoản lên máy chủ để thầy duyệt trong trang Quản trị.
  // Không lưu vào localStorage nữa: yêu cầu chỉ nằm trên máy học sinh thì
  // thầy không bao giờ thấy được.
  const handleRequestAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !className.trim() || isRequesting) return;
    setIsRequesting(true);
    setRequestError(null);
    try {
      const res = await fetch("/api/account-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          className: className.trim(),
          email: email.trim() || undefined,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "Không gửi được yêu cầu.");
      }
      soundManager.playSuccess();
      setRequestSent(true);
    } catch {
      soundManager.playError();
      setRequestError("Không gửi được, vui lòng thử lại hoặc liên hệ thầy");
    } finally {
      setIsRequesting(false);
    }
  };

  const switchMode = (next: CardMode) => {
    soundManager.playClick();
    setShowForgotHint(false);
    setMode(next);
  };

  return (
    <div
      className="w-full max-w-md [perspective:1200px]"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ rotateY: -90, opacity: 0 }}
          animate={{ rotateY: 0, opacity: 1 }}
          exit={{ rotateY: 90, opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="w-full rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-[0_20px_60px_rgba(0,0,0,0.5)] p-6 sm:p-8 space-y-5"
        >
          {/* Logo + thương hiệu SINO */}
          <div className="text-center space-y-2">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-white flex items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.35)] p-1.5">
              <Image
                src="/sino_logo.png"
                alt="SINO Logo"
                width={60}
                height={60}
                className="w-full h-full object-contain mix-blend-multiply"
                priority
              />
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight">
              SINO
            </h1>
            <p className="text-xs font-bold text-cyan-300 tracking-wide">
              Ôn thi thông minh, bứt phá điểm số
            </p>
          </div>

          {mode === "signin" ? (
            <>
              <div className="text-center">
                <h2 className="text-xl font-black text-white">Chào mừng trở lại</h2>
                <p className="text-xs text-slate-300 mt-1">
                  Đăng nhập để tiếp tục ôn luyện
                </p>
              </div>

              {errorMessage && (
                <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-200 text-xs font-semibold flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleSignIn} className="space-y-4">
                <div className="space-y-1.5">
                  <label className={labelClass}>
                    <User className="w-3.5 h-3.5 text-cyan-300" />
                    <span>Tên đăng nhập (Mã học sinh)</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Nhập tên đăng nhập do thầy cấp..."
                      autoCapitalize="none"
                      autoCorrect="off"
                      autoFocus
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className={labelClass}>
                    <Lock className="w-3.5 h-3.5 text-cyan-300" />
                    <span>Mật khẩu</span>
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className={inputClass}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition"
                      aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs px-1">
                  <label className="flex items-center gap-2 text-slate-300 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded accent-cyan-400 cursor-pointer"
                    />
                    <span>Ghi nhớ đăng nhập</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      setShowForgotHint((v) => !v);
                    }}
                    className="font-bold text-cyan-300 hover:text-cyan-200 transition"
                  >
                    Quên mật khẩu?
                  </button>
                </div>

                {showForgotHint && (
                  <p className="text-[11px] leading-relaxed text-amber-200 bg-amber-400/10 border border-amber-300/20 rounded-xl px-3 py-2">
                    Tài khoản SINO do giáo viên cấp. Em liên hệ trực tiếp thầy/cô để
                    được cấp lại mật khẩu.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 shadow-[0_8px_30px_rgba(34,211,238,0.35)] active:scale-[0.99] transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {isLoading ? (
                    <span className="inline-block animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                  ) : (
                    <KeyRound className="w-4 h-4" />
                  )}
                  <span>{isLoading ? "Đang xác thực..." : "Đăng nhập"}</span>
                </button>
              </form>

              <div className="relative flex items-center justify-center">
                <div className="border-t border-white/15 w-full" />
                <span className="bg-transparent px-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider relative">
                  Hoặc tiếp tục với
                </span>
              </div>

              {/* Đăng nhập Google TẠM THỜI TẮT (GĐ1 an ninh): chưa có Google
                  OAuth Client ID nên không xác thực được tài khoản Google thật.
                  Nút để ở trạng thái vô hiệu + ghi chú để học sinh dùng tài
                  khoản do thầy cấp thay vì bấm vào rồi thất bại. */}
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="w-full py-2.5 px-3 rounded-xl font-bold text-xs text-slate-500 bg-white/40 active:scale-[0.99] transition flex items-center justify-center gap-2 cursor-not-allowed opacity-60"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z" />
                  <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.98 0 12s.45 3.82 1.25 5.42l4.03-3.15z" />
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z" />
                </svg>
                <span>Đăng nhập bằng Google</span>
              </button>
              <p className="text-center text-[11px] leading-relaxed text-amber-200/90">
                Đăng nhập Google tạm thời không dùng được — vui lòng dùng tài
                khoản do thầy cấp.
              </p>

              <p className="text-center text-xs text-slate-300">
                Chưa có tài khoản?{" "}
                <button
                  type="button"
                  onClick={() => switchMode("signup")}
                  className="font-bold text-cyan-300 hover:text-cyan-200 transition"
                >
                  Đăng ký nhận tài khoản
                </button>
              </p>
            </>
          ) : (
            <>
              <div className="text-center">
                <h2 className="text-xl font-black text-white">Nhận tài khoản mới</h2>
                <p className="text-xs text-slate-300 mt-1">
                  Tài khoản SINO do giáo viên cấp — em gửi yêu cầu tại đây
                </p>
              </div>

              {requestSent ? (
                <div className="space-y-4 text-center py-4">
                  <CheckCircle2 className="w-12 h-12 mx-auto text-emerald-400" />
                  <p className="text-sm font-bold text-white">Đã ghi nhận yêu cầu!</p>
                  <p className="text-xs leading-relaxed text-slate-300">
                    Em liên hệ trực tiếp thầy/cô để nhận tên đăng nhập và mật khẩu,
                    sau đó quay lại đăng nhập ở mặt trước.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setRequestSent(false);
                      switchMode("signin");
                    }}
                    className="w-full py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 shadow-[0_8px_30px_rgba(34,211,238,0.35)] active:scale-[0.99] transition cursor-pointer"
                  >
                    Quay lại đăng nhập
                  </button>
                </div>
              ) : (
                <form onSubmit={handleRequestAccount} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className={labelClass}>
                      <User className="w-3.5 h-3.5 text-cyan-300" />
                      <span>Họ và tên</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="VD: Nguyễn Văn A"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className={labelClass}>
                      <GraduationCap className="w-3.5 h-3.5 text-cyan-300" />
                      <span>Lớp</span>
                    </label>
                    <div className="relative">
                      <GraduationCap className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={className}
                        onChange={(e) => setClassName(e.target.value)}
                        placeholder="VD: 12A1"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className={labelClass}>
                      <Mail className="w-3.5 h-3.5 text-cyan-300" />
                      <span>Email (không bắt buộc)</span>
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="VD: em@gmail.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {requestError && (
                    <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-200 text-xs font-semibold flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      <span>{requestError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={!fullName.trim() || !className.trim() || isRequesting}
                    className="w-full py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 shadow-[0_8px_30px_rgba(34,211,238,0.35)] active:scale-[0.99] transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    {isRequesting ? (
                      <span className="inline-block animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                    <span>{isRequesting ? "Đang gửi..." : "Gửi yêu cầu nhận tài khoản"}</span>
                  </button>
                </form>
              )}

              <p className="text-center text-xs text-slate-300">
                Đã có tài khoản?{" "}
                <button
                  type="button"
                  onClick={() => switchMode("signin")}
                  className="font-bold text-cyan-300 hover:text-cyan-200 transition"
                >
                  Đăng nhập
                </button>
              </p>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
