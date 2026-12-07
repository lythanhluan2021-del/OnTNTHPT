// N4 (06/12/2026): chỉnh cỡ chữ toàn app bằng font-size của thẻ <html> gốc.
// Tailwind text-xs/sm/base/... dùng đơn vị rem nên đổi font-size gốc là toàn bộ
// chữ rem trong app (đề bài, phương án, lời giải/gợi ý, thi thử, thi nghiêm ngặt)
// to/nhỏ theo cùng lúc, không cần sửa từng component.
// NGOẠI LỆ (ghi chú, không sửa trong N4): các class text-[10px]/text-[11px]
// (px cứng, chủ yếu là nhãn/badge nhỏ) và nội dung HTML bài học trong
// src/data/htmlCssTemplates.ts (font-size px cứng trong chuỗi mẫu) không đổi theo.

export const FONT_SIZE_STORAGE_KEY = "thpt_font_size_level";

// 4 mức: 87,5% / 100% / 112,5% / 125%  <=>  14 / 16 / 18 / 20px gốc.
// Mặc định 100% (mức 1). Kẹp trong [0..3], không cho nhỏ quá / to quá vỡ layout.
export const FONT_SIZE_LEVELS = [87.5, 100, 112.5, 125] as const;
export const FONT_SIZE_DEFAULT_LEVEL = 1;

// Sự kiện đồng bộ giữa các nút A−/A+ đang gắn trên nhiều thanh công cụ
// (Header luyện tập, MockExamView, StrictExamRunner).
export const FONT_SIZE_CHANGE_EVENT = "thpt-font-size-change";

export function clampFontSizeLevel(level: number): number {
  if (!Number.isFinite(level)) return FONT_SIZE_DEFAULT_LEVEL;
  return Math.min(
    FONT_SIZE_LEVELS.length - 1,
    Math.max(0, Math.round(level)),
  );
}

export function getSavedFontSizeLevel(): number {
  try {
    const raw = localStorage.getItem(FONT_SIZE_STORAGE_KEY);
    if (raw === null) return FONT_SIZE_DEFAULT_LEVEL;
    return clampFontSizeLevel(Number(raw));
  } catch {
    return FONT_SIZE_DEFAULT_LEVEL;
  }
}

export function applyFontSizeLevel(level: number): number {
  const clamped = clampFontSizeLevel(level);
  if (typeof document !== "undefined") {
    document.documentElement.style.fontSize = `${FONT_SIZE_LEVELS[clamped]}%`;
  }
  return clamped;
}

// Lưu mức mới + áp dụng + báo cho mọi nút A−/A+ khác đang hiển thị.
export function saveFontSizeLevel(level: number): number {
  const clamped = applyFontSizeLevel(level);
  try {
    localStorage.setItem(FONT_SIZE_STORAGE_KEY, String(clamped));
  } catch {
    // Ignored — hết quota/không có localStorage thì vẫn áp dụng cho phiên này.
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent(FONT_SIZE_CHANGE_EVENT, { detail: clamped }),
    );
  }
  return clamped;
}
