import { normalizeSchool } from "@/lib/permissions";

/**
 * Mở đáp án thi thử Tuần 24–25 theo trường (12/12/2026, thầy duyệt).
 *
 * Trạng thái lưu trong Week24Settings:
 * - `revealedPaperIds`: mở TOÀN hệ thống (admin) — giữ nguyên tên/trường cũ
 *   để tương thích ngược dữ liệu đã lưu (Redis/Apps Script/file tmp) và
 *   bản code cũ nếu phải rollback (code cũ chỉ đọc trường này).
 * - `revealedBySchool`: mở riêng từng trường, khóa là tên trường đã chuẩn
 *   hoá (normalizeSchool), giá trị giữ tên hiển thị + danh sách đề đã mở.
 *   Giáo viên chỉ đổi được trường của mình; admin đổi được mọi trường.
 *
 * Học sinh thấy đáp án khi đề đã mở toàn cục HOẶC trường của HS đã mở.
 * HS chưa gán trường: chỉ theo trạng thái toàn cục.
 *
 * File thuần logic (không import DB) để test độc lập được.
 */

export interface Week24SchoolReveal {
  /** Tên trường hiển thị (giữ nguyên cách viết khi mở lần đầu). */
  school: string;
  paperIds: string[];
}

export interface Week24Settings {
  /** Đề đã mở đáp án toàn hệ thống (admin). */
  revealedPaperIds: string[];
  /** Đề đã mở đáp án riêng theo trường, khóa = normalizeSchool(school). */
  revealedBySchool: Record<string, Week24SchoolReveal>;
}

export const EMPTY_WEEK24_SETTINGS: Week24Settings = {
  revealedPaperIds: [],
  revealedBySchool: {},
};

function cleanPaperIds(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((v): v is string => typeof v === "string" && v.length > 0))];
}

/**
 * Chuẩn hoá dữ liệu settings đọc từ kho (kể cả bản cũ chỉ có
 * revealedPaperIds, hoặc dữ liệu hỏng từng phần) thành Week24Settings.
 */
export function normalizeWeek24Settings(raw: unknown): Week24Settings {
  if (!raw || typeof raw !== "object") return { revealedPaperIds: [], revealedBySchool: {} };
  const obj = raw as Record<string, unknown>;
  const revealedBySchool: Record<string, Week24SchoolReveal> = {};
  const bySchool = obj.revealedBySchool;
  if (bySchool && typeof bySchool === "object" && !Array.isArray(bySchool)) {
    for (const [key, value] of Object.entries(bySchool as Record<string, unknown>)) {
      if (!value || typeof value !== "object") continue;
      const entry = value as Record<string, unknown>;
      const school =
        typeof entry.school === "string" && entry.school.trim() ? entry.school.trim() : key;
      const normKey = normalizeSchool(school) || normalizeSchool(key);
      if (!normKey) continue;
      const paperIds = cleanPaperIds(entry.paperIds);
      if (paperIds.length === 0) continue;
      const prev = revealedBySchool[normKey];
      revealedBySchool[normKey] = {
        school: prev?.school || school,
        paperIds: [...new Set([...(prev?.paperIds || []), ...paperIds])],
      };
    }
  }
  return {
    revealedPaperIds: cleanPaperIds(obj.revealedPaperIds),
    revealedBySchool,
  };
}

/** Đề đã mở toàn hệ thống chưa. */
export function isPaperRevealedGlobally(settings: Week24Settings, paperId: string): boolean {
  return settings.revealedPaperIds.includes(paperId);
}

/** Đề đã mở riêng cho trường này chưa (chưa xét toàn cục). */
export function isPaperRevealedForSchoolOnly(
  settings: Week24Settings,
  paperId: string,
  school?: string | null
): boolean {
  const key = normalizeSchool(school);
  if (!key) return false;
  return (settings.revealedBySchool[key]?.paperIds || []).includes(paperId);
}

/** HS thuộc trường `school` có được xem đáp án đề này không. */
export function isPaperRevealedForSchool(
  settings: Week24Settings,
  paperId: string,
  school?: string | null
): boolean {
  return (
    isPaperRevealedGlobally(settings, paperId) ||
    isPaperRevealedForSchoolOnly(settings, paperId, school)
  );
}

/** Danh sách đề HS thuộc trường `school` được xem đáp án (toàn cục ∪ trường). */
export function revealedPaperIdsForSchool(
  settings: Week24Settings,
  school?: string | null
): string[] {
  const key = normalizeSchool(school);
  const own = key ? settings.revealedBySchool[key]?.paperIds || [] : [];
  return [...new Set([...settings.revealedPaperIds, ...own])];
}

/** Mở/khóa đáp án toàn hệ thống (admin). Trả settings mới, không sửa bản cũ. */
export function setGlobalReveal(
  settings: Week24Settings,
  paperId: string,
  open: boolean
): Week24Settings {
  const set = new Set(settings.revealedPaperIds);
  if (open) set.add(paperId);
  else set.delete(paperId);
  return { ...settings, revealedPaperIds: [...set] };
}

/**
 * Mở/khóa đáp án riêng cho 1 trường. Trường rỗng -> giữ nguyên settings
 * (caller phải chặn trước; hàm này không tự gán trường).
 */
export function setSchoolReveal(
  settings: Week24Settings,
  school: string,
  paperId: string,
  open: boolean
): Week24Settings {
  const key = normalizeSchool(school);
  if (!key) return settings;
  const prev = settings.revealedBySchool[key];
  const set = new Set(prev?.paperIds || []);
  if (open) set.add(paperId);
  else set.delete(paperId);
  const revealedBySchool = { ...settings.revealedBySchool };
  if (set.size === 0) {
    delete revealedBySchool[key];
  } else {
    revealedBySchool[key] = {
      school: prev?.school || school.trim(),
      paperIds: [...set],
    };
  }
  return { ...settings, revealedBySchool };
}

/** Danh sách trường đang có đề mở riêng (cho panel admin). */
export function listSchoolReveals(
  settings: Week24Settings
): { school: string; paperIds: string[] }[] {
  return Object.values(settings.revealedBySchool)
    .map((e) => ({ school: e.school, paperIds: [...e.paperIds] }))
    .sort((a, b) => a.school.localeCompare(b.school, "vi"));
}
