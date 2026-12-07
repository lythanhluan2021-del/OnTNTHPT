"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  FONT_SIZE_CHANGE_EVENT,
  FONT_SIZE_LEVELS,
  FONT_SIZE_STORAGE_KEY,
  applyFontSizeLevel,
  getSavedFontSizeLevel,
  saveFontSizeLevel,
} from "@/lib/fontSize";
import { soundManager } from "@/lib/audioEffects";

// N4 (06/12/2026): nút chỉnh cỡ chữ A− / A+ toàn app.
// Một component dùng chung, gắn ở thanh công cụ trên cùng của 3 màn hình
// (Header luyện tập, MockExamView, StrictExamRunner) — 3 màn hình này là
// 3 khung hình thay nhau (page.tsx return sớm khi vào thi) nên Header
// luyện tập không hiện trong lúc thi; mỗi màn hình cần 1 nút riêng.
// Bấm A+ tăng 1 mức, A− giảm 1 mức, kẹp 87,5% – 125%, mức hiện tại hiện ở giữa.
export const FontSizeControl: React.FC<{ className?: string }> = ({
  className = "",
}) => {
  const [level, setLevel] = useState<number>(1);

  useEffect(() => {
    const saved = getSavedFontSizeLevel();
    setLevel(saved);
    applyFontSizeLevel(saved);
    // Đồng bộ khi nút ở màn hình khác đổi mức, hoặc đổi ở tab khác.
    const onChange = (e: Event) => {
      const next = (e as CustomEvent<number>).detail;
      if (typeof next === "number") setLevel(next);
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === FONT_SIZE_STORAGE_KEY) {
        setLevel(getSavedFontSizeLevel());
      }
    };
    window.addEventListener(FONT_SIZE_CHANGE_EVENT, onChange);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(FONT_SIZE_CHANGE_EVENT, onChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const changeBy = useCallback((delta: number) => {
    soundManager.playClick();
    setLevel((prev) => saveFontSizeLevel(prev + delta));
  }, []);

  const percent = FONT_SIZE_LEVELS[level];
  const canDecrease = level > 0;
  const canIncrease = level < FONT_SIZE_LEVELS.length - 1;

  return (
    <div
      className={`flex items-center gap-0.5 p-0.5 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#151922] shadow-neu-inset-sm flex-shrink-0 ${className}`}
      role="group"
      aria-label="Chỉnh cỡ chữ"
      title="Chỉnh cỡ chữ toàn app (chỉ đổi cỡ chữ, không đổi nội dung)"
    >
      <button
        type="button"
        onClick={() => changeBy(-1)}
        disabled={!canDecrease}
        className="min-w-9 h-9 px-1.5 rounded-lg text-sm font-black text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 active:scale-95 transition disabled:opacity-30 disabled:pointer-events-none"
        aria-label="Giảm cỡ chữ"
        title="Giảm cỡ chữ (nhỏ nhất 87,5%)"
      >
        A−
      </button>
      <span
        className="min-w-11 text-center text-[11px] font-black text-blue-700 dark:text-blue-300 tabular-nums select-none"
        aria-live="polite"
        title={`Cỡ chữ hiện tại: ${percent}%`}
      >
        {percent}%
      </span>
      <button
        type="button"
        onClick={() => changeBy(1)}
        disabled={!canIncrease}
        className="min-w-9 h-9 px-1.5 rounded-lg text-sm font-black text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 active:scale-95 transition disabled:opacity-30 disabled:pointer-events-none"
        aria-label="Tăng cỡ chữ"
        title="Tăng cỡ chữ (lớn nhất 125%)"
      >
        A+
      </button>
    </div>
  );
};
