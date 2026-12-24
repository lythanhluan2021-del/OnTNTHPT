"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * Trang trí Giáng sinh SINO (thầy yêu cầu 24/12/2026).
 * Chỉ hiện 20–26/12/2026 theo ngày máy học sinh; từ 27/12 tự tắt,
 * không cần deploy lại. Muốn gỡ hẳn: xóa <ChristmasDecor /> trong
 * src/app/layout.tsx và <SantaHat /> trong Header/Sidebar.
 */
export function isChristmasSeason(now = new Date()): boolean {
  return (
    now.getFullYear() === 2026 &&
    now.getMonth() === 11 &&
    now.getDate() >= 20 &&
    now.getDate() <= 26
  );
}

function useChristmasSeason(): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    setOn(isChristmasSeason());
  }, []);
  return on;
}

/** Mũ Noel nhỏ đội lệch trên logo (đặt trong khung logo relative). */
export const SantaHat: React.FC<{ className?: string }> = ({ className = "" }) => {
  const on = useChristmasSeason();
  if (!on) return null;
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute -right-1.5 -top-2 z-10 block h-3.5 w-5 rotate-[18deg] ${className}`}
    >
      <span className="absolute bottom-1 left-0 block h-0 w-0 border-x-[9px] border-b-[12px] border-x-transparent border-b-red-600" />
      <span className="absolute bottom-0 left-[-1px] block h-[5px] w-[20px] rounded-full bg-white shadow-sm" />
      <span className="absolute right-0 top-0 block h-[7px] w-[7px] rounded-full bg-white shadow-sm" />
    </span>
  );
};

const BULB_COLORS = ["#ef4444", "#22c55e", "#f59e0b", "#38bdf8", "#f472b6"];

export const ChristmasDecor: React.FC = () => {
  const on = useChristmasSeason();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!on) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    type Flake = { x: number; y: number; r: number; s: number; drift: number; phase: number };
    let flakes: Flake[] = [];

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
      const count = Math.min(55, Math.max(24, Math.floor(w / 22)));
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1 + Math.random() * 2.2,
        s: 0.35 + Math.random() * 0.75,
        drift: 0.25 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
      }));
    };
    resize();
    window.addEventListener("resize", resize);

    let last = performance.now();
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (document.hidden) {
        last = now;
        return;
      }
      const dt = Math.min(50, now - last) / 16.7;
      last = now;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.beginPath();
      for (const f of flakes) {
        f.y += f.s * dt;
        f.phase += 0.012 * dt;
        f.x += Math.sin(f.phase) * f.drift * dt;
        if (f.y > h + 4) {
          f.y = -4;
          f.x = Math.random() * w;
        }
        if (f.x > w + 4) f.x = -4;
        if (f.x < -4) f.x = w + 4;
        ctx.moveTo(f.x + f.r, f.y);
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      }
      ctx.fill();
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [on]);

  if (!on) return null;

  return (
    <>
      {/* Tuyết rơi nhẹ — không chặn chạm, không che nút bấm */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[55]"
      />
      {/* Dây đèn màu mép trên cùng */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[56] flex justify-between overflow-hidden px-1"
      >
        {Array.from({ length: 28 }, (_, i) => (
          <span key={i} className="flex flex-none flex-col items-center" style={{ width: 18 }}>
            <span className="block h-[5px] w-px bg-slate-500/50" />
            <span
              className="sino-xmas-bulb block h-[7px] w-[7px] rounded-full"
              style={{
                backgroundColor: BULB_COLORS[i % BULB_COLORS.length],
                boxShadow: `0 0 7px 2px ${BULB_COLORS[i % BULB_COLORS.length]}66`,
                animationDelay: `${(i % 7) * 0.22}s`,
              }}
            />
          </span>
        ))}
      </div>
      {/* Lời chúc 1 dòng, góc dưới — trên thanh điều hướng */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-[76px] left-3 z-[56] flex items-center gap-1.5 rounded-full border border-emerald-700/20 bg-gradient-to-r from-emerald-700/90 to-red-700/90 px-3 py-1.5 text-[11px] font-bold text-white shadow-lg sm:bottom-5"
      >
        <span>🎄</span>
        <span>Chúc em Giáng sinh an lành!</span>
        <span>❄️</span>
      </div>
    </>
  );
};
