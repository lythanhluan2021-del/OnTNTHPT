/**
 * Đăng ký đề thi thử Tuần 24–25 (08/12/2026) — CHỈ 2 đề chính thức 2026.
 *
 * Thầy quyết 08/12 (sau khi xem ảnh màn hình): thi thử phải giống thật —
 * chỉ dùng đề đủ câu và đáp án đảm bảo chính xác. 4 đề tỉnh 2026 (Đà Nẵng
 * 29, Lâm Đồng 26, An Giang 24, Cà Mau 28) ĐÃ GỠ khỏi danh sách vì thiếu
 * 1–6 câu so với đề gốc; chừng nào bổ sung đủ câu với đáp án đã kiểm chứng
 * mới đưa lại. 2 đề chính thức đủ 28 câu (24 MC + 4 TF), đáp án chính thức.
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
