"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  BarChart3,
  ChevronDown,
  KeyRound,
  Users,
} from "lucide-react";
import { soundManager } from "@/lib/audioEffects";

/**
 * Nút "Thống kê sử dụng" ở trang đăng nhập.
 * Chỉ hiện SỐ LIỆU TỔNG HỢP lấy từ /api/public/stats — không có bất kỳ
 * thông tin cá nhân nào (không tên, email, lớp hay tên đăng nhập).
 */

interface PublicStats {
  totalUsers: number;
  totalStudents: number;
  activeUsers: number;
  googleUsers: number;
  officialUsers: number;
  activeLast7Days: number;
  totalAttempts: number;
}

const tiles: {
  key: keyof PublicStats;
  label: string;
  icon: React.ReactNode;
}[] = [
  {
    key: "totalUsers",
    label: "Người dùng",
    icon: <Users className="w-4 h-4 text-cyan-300" />,
  },
  {
    key: "activeUsers",
    label: "Đang hoạt động",
    icon: <Activity className="w-4 h-4 text-emerald-300" />,
  },
  {
    key: "activeLast7Days",
    label: "Hoạt động 7 ngày qua",
    icon: <Activity className="w-4 h-4 text-blue-300" />,
  },
  {
    key: "googleUsers",
    label: "Đăng nhập Google",
    icon: <Users className="w-4 h-4 text-amber-300" />,
  },
  {
    key: "officialUsers",
    label: "Tài khoản do thầy cấp",
    icon: <KeyRound className="w-4 h-4 text-violet-300" />,
  },
  {
    key: "totalAttempts",
    label: "Lượt làm bài",
    icon: <BarChart3 className="w-4 h-4 text-rose-300" />,
  },
];

export const PublicStatsPanel: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [stats, setStats] = useState<PublicStats | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleToggle = async () => {
    soundManager.playClick();
    const next = !isOpen;
    setIsOpen(next);
    if (next && !stats && !isLoading) {
      setIsLoading(true);
      setErrorMessage("");
      try {
        const res = await fetch("/api/public/stats");
        const data = await res.json();
        if (res.ok && data.success && data.stats) {
          setStats(data.stats as PublicStats);
        } else {
          setErrorMessage(data.message || "Không tải được thống kê lúc này.");
        }
      } catch {
        setErrorMessage("Không tải được thống kê lúc này. Kiểm tra lại mạng.");
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="w-full max-w-md">
      <button
        type="button"
        onClick={handleToggle}
        className="w-full py-2.5 px-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-slate-100 hover:bg-white/15 active:scale-[0.99] transition flex items-center justify-center gap-2 text-xs font-bold cursor-pointer"
      >
        <BarChart3 className="w-4 h-4 text-cyan-300" />
        <span>Thống kê sử dụng hệ thống</span>
        <ChevronDown
          className={`w-4 h-4 text-slate-300 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="mt-3 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-4">
              {isLoading ? (
                <div className="flex items-center justify-center gap-2 py-4 text-xs text-slate-300">
                  <span className="inline-block animate-spin w-4 h-4 border-2 border-cyan-300 border-t-transparent rounded-full" />
                  <span>Đang tải thống kê...</span>
                </div>
              ) : errorMessage ? (
                <p className="text-xs text-rose-200 text-center py-2">{errorMessage}</p>
              ) : stats ? (
                <>
                  <div className="grid grid-cols-2 gap-2.5">
                    {tiles.map((tile) => (
                      <div
                        key={tile.key}
                        className="rounded-xl bg-white/5 border border-white/10 px-3 py-3 text-center"
                      >
                        <div className="flex items-center justify-center gap-1.5">
                          {tile.icon}
                          <span className="text-lg font-black text-white leading-none">
                            {stats[tile.key].toLocaleString("vi-VN")}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-300 mt-1.5 leading-tight">
                          {tile.label}
                        </p>
                      </div>
                    ))}
                  </div>
                  <p className="text-[10.5px] text-slate-400 text-center mt-3">
                    Chỉ hiển thị số liệu tổng hợp, không có thông tin cá nhân.
                  </p>
                </>
              ) : null}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
