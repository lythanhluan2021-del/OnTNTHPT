"use client";

import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { soundManager } from "@/lib/audioEffects";
import { GoogleSignInModal } from "./GoogleSignInModal";
import { GlassyLoginCard } from "./GlassyLoginCard";
import { PublicStatsPanel } from "./PublicStatsPanel";

/**
 * Cổng đăng nhập SINO — phong cách "Glassy Login" (nền tối, kính mờ, neon cyan).
 * Chỉ đổi giao diện: logic đăng nhập (tài khoản do thầy cấp + Google) giữ nguyên.
 */
export const StudentLoginGate: React.FC = () => {
  const { login, loginWithGoogle } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isGoogleModalOpen, setIsGoogleModalOpen] = useState(false);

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
        <GlassyLoginCard
          isLoading={isLoading}
          errorMessage={errorMessage}
          onLogin={handleLogin}
          onGoogleClick={() => setIsGoogleModalOpen(true)}
        />

        {/* Nút thống kê sử dụng — chỉ hiện số liệu tổng hợp, không lộ thông tin cá nhân */}
        <PublicStatsPanel />

        {/* Ghi chú ngắn cho học sinh */}
        <p className="text-center text-[11px] leading-relaxed text-slate-400 max-w-md px-2">
          Ứng dụng giáo dục nội bộ — Trường THPT Nguyễn Sinh Sắc. Không thu phí,
          không yêu cầu thông tin ngân hàng, thanh toán hay CCCD.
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
