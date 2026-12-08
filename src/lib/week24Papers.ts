/**
 * Đăng ký đề thi thử Tuần 24–25 (08/12/2026) — 6 đề năm 2026 có đáp án.
 *
 * Vấn đề gốc: đề chỉ được gom bằng cách đọc mã trong ID câu hỏi
 * (paperKeyFromId), nên các câu đợt A/B không hiện thành đề trong Thi thử.
 * Bảng này đăng ký tường minh 6 đề thầy đã chọn — tiêu đề, nguồn, số câu
 * chuẩn — để Tuần 24–25 giao đúng 6 đề đó, không phụ thuộc vào việc đọc
 * sourceDocTitle (đã kiểm chứng: có câu ghi sai nguồn, vd câu đầu đề L1
 * ghi "TUẦN 13 - AZOTA.docx").
 *
 * Số câu đã đếm thật từ bank ở HEAD 6430dc0 (đợt C đã live):
 * - L1/L2: đủ 28 (24 MC + 4 TF). - Đà Nẵng: 29 (thiếu 1 TF).
 * - Lâm Đồng: 26 (thiếu 4). - An Giang: 24 (thiếu 6). - Cà Mau: 28 (thiếu 2).
 * Đề thiếu câu vẫn dùng nguyên số câu hiện có, KHÔNG tự thêm câu.
 */

export const WEEK24_TOPIC_ID = "tin-giai-de-tong-hop";

export interface Week24PaperDef {
  /** Mã đề = key paperKeyFromId trả về, vd "TS26-L1". */
  id: string;
  /** Tiêu đề hiện cho học sinh. */
  title: string;
  /** Nguồn đề (tỉnh/năm/bộ đề). */
  source: string;
  /** Số câu chuẩn của đề gốc. */
  expectedMc: number;
  expectedTf: number;
  expectedTotal: number;
}

export const WEEK24_PAPERS: Week24PaperDef[] = [
  {
    id: "TS26-L1",
    title: "Đề chính thức TN THPT 2026 — Lần 1",
    source: "Bộ GD&ĐT · mã 0501",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
  },
  {
    id: "TS26-L2",
    title: "Đề chính thức TN THPT 2026 — Lần 2",
    source: "Bộ GD&ĐT · mã 0501",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
  },
  {
    id: "TS25-2026-DaNang-D01",
    title: "Đề thi thử 2026 — Đà Nẵng",
    source: "Sở GD&ĐT Đà Nẵng 2026",
    expectedMc: 24,
    expectedTf: 6,
    expectedTotal: 30,
  },
  {
    id: "TS25-2026-LamDong-D01",
    title: "Đề thi thử 2026 — Lâm Đồng",
    source: "Sở GD&ĐT Lâm Đồng 2026",
    expectedMc: 24,
    expectedTf: 6,
    expectedTotal: 30,
  },
  {
    id: "TS25-2026-AnGiang-D01",
    title: "Đề thi thử 2026 — An Giang",
    source: "Sở GD&ĐT An Giang 2026",
    expectedMc: 24,
    expectedTf: 6,
    expectedTotal: 30,
  },
  {
    id: "TS25-TH26-Camau-D01",
    title: "Đề thi thử 2026 — Cà Mau",
    source: "Thi thử tổng hợp 2026",
    expectedMc: 24,
    expectedTf: 6,
    expectedTotal: 30,
  },
];

export const WEEK24_PAPER_IDS: string[] = WEEK24_PAPERS.map((p) => p.id);

export const WEEK24_PAPER_ID_SET: ReadonlySet<string> = new Set(WEEK24_PAPER_IDS);

export function isWeek24PaperId(paperId: string | undefined | null): boolean {
  if (!paperId) return false;
  return WEEK24_PAPER_ID_SET.has(paperId);
}

export function week24PaperDef(paperId: string): Week24PaperDef | undefined {
  return WEEK24_PAPERS.find((p) => p.id === paperId);
}

/** Số câu hiện có trong bank của 1 đề (đếm từ CoachPaper đã dựng). */
export function week24MissingCount(def: Week24PaperDef, actualTotal: number): number {
  return Math.max(0, def.expectedTotal - actualTotal);
}
