/**
 * Đăng ký đề thi thử Tuần 24–25 — 2 đề chính thức 2026 + 8 đề TKN 2025 bản THUD
 * + 6 đề vndethi.com + Bộ 20 đề phát triển từ đề minh họa 2025 (thầy gửi
 * 12/12/2026, bản THUD: TF chung + THUD, TF KHMT loại qua excludeQuestionIds).
 * (thầy duyệt 12/12/2026: Đắk Lắk, Thái Nguyên lần 1,
 * Quảng Trị Gio Linh, Quảng Nam liên trường; bản THUD 24 MC + 4 TF).
 *
 * Thầy quyết 08/12 (sau khi xem ảnh màn hình): thi thử phải giống thật —
 * chỉ dùng đề đủ câu và đáp án đảm bảo chính xác. 4 đề tỉnh 2026 (Đà Nẵng
 * 29, Lâm Đồng 26, An Giang 24, Cà Mau 28 sai tỉ lệ) ĐÃ GỠ khỏi danh sách vì
 * thiếu câu so với đề gốc; chừng nào bổ sung đủ câu với đáp án đã kiểm chứng
 * mới đưa lại. 2 đề chính thức đủ 28 câu (24 MC + 4 TF), đáp án chính thức.
 *
 * Thầy quyết 09/12: thêm 8 đề TKN 2025 bản THUD (D51–D54 Thái Nguyên, D55
 * Hòa Bình, D59 Cần Thơ, D72 Bình Phước, D91 Chuyên Lê Quý Đôn Bình Định).
 * Đề gốc mỗi đề có 30 câu (24 MC + 6 TF); bản THUD trong bank đủ 28 câu
 * (24 MC + 4 TF: 01, 02, 05, 06), key từ bản sao "*" đã kiểm chứng 224/224.
 * 2 câu TF-03/04 thiếu đều là câu KHMT, ngoài định hướng THUD trường dạy.
 * Các đề này là đề 2025, không phải 2026 — thầy đã biết và chấp nhận.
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
  /** Câu trong bank thuộc phần KHMT của đề gốc — giữ ở Thử sức, không vào thi thử THUD. */
  excludeQuestionIds?: string[];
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
    id: "TS25-TKN-D51",
    title: "Đề thi thử TN THPT 2025 — Thái Nguyên (Đề 51)",
    source: "Sở GD&ĐT Thái Nguyên · 2025 · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
  },
  {
    id: "TS25-TKN-D52",
    title: "Đề thi thử TN THPT 2025 — Thái Nguyên (Đề 52)",
    source: "Sở GD&ĐT Thái Nguyên · 2025 · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
  },
  {
    id: "TS25-TKN-D53",
    title: "Đề thi thử TN THPT 2025 — Thái Nguyên (Đề 53)",
    source: "Sở GD&ĐT Thái Nguyên · 2025 · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
  },
  {
    id: "TS25-TKN-D54",
    title: "Đề thi thử TN THPT 2025 — Thái Nguyên (Đề 54)",
    source: "Sở GD&ĐT Thái Nguyên · 2025 · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
  },
  {
    id: "TS25-TKN-D55",
    title: "Đề thi thử TN THPT 2025 — Hòa Bình (Đề 55)",
    source: "Sở GD&ĐT Hòa Bình · 2025 · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
  },
  {
    id: "TS25-TKN-D59",
    title: "Đề thi thử TN THPT 2025 — Cần Thơ (Đề 59)",
    source: "Sở GD&ĐT Cần Thơ · mã 5426 · 2025 · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
  },
  {
    id: "TS25-TKN-D72",
    title: "Đề thi thử TN THPT 2025 — Bình Phước (Đề 72)",
    source: "Sở GD&ĐT Bình Phước · 2025 · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
  },
  {
    id: "TS25-TKN-D91",
    title: "Đề chính thức TN THPT 2025 Đợt 1 — Chuyên Lê Quý Đôn, Bình Định",
    source: "THPT Chuyên Lê Quý Đôn · 2025 · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
  },
  {
    id: "TS25-VND-DakLak2026",
    title: "Đề thi thử TN THPT 2026 — Chuyên Lương Văn Chánh, Đắk Lắk",
    source: "THPT Chuyên Lương Văn Chánh · mã 0501 · nguồn vndethi.com",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
  },
  {
    id: "TS25-VND-ThaiNguyen2026",
    title: "Đề thi thử TN THPT 2026 lần 1 — Sở GD&ĐT Thái Nguyên",
    source: "Sở GD&ĐT Thái Nguyên · mã 0501 · nguồn vndethi.com",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
  },
  {
    id: "TS25-VND-QuangTri2025",
    title: "Đề thi thử TN THPT 2025 — THPT Gio Linh, Quảng Trị",
    source: "THPT Gio Linh · mã 1411 · nguồn vndethi.com",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
  },
  {
    id: "TS25-VND-QuangNam2025",
    title: "Đề thi thử TN THPT 2025 lần 2 — Liên trường THPT Quảng Nam",
    source: "Liên trường THPT Quảng Nam · mã 0901 · nguồn vndethi.com",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
  },
  {
    id: "TS25-VND-HaTinh2026",
    title: "Đề thi thử TN THPT 2026 — Chuyên Hà Tĩnh",
    source: "THPT Chuyên Hà Tĩnh · mã 0501 · nguồn vndethi.com",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
  },
  {
    id: "TS25-VND-LaoCai2026",
    title: "Đề thi thử TN THPT 2026 — Sở GD&ĐT Lào Cai",
    source: "Sở GD&ĐT Lào Cai · mã 0501 · nguồn vndethi.com",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
  },
  {
    id: "TS25-B20-D01",
    title: "Bộ 20 đề thi thử TN THPT 2025 — Đề 1",
    source: "Phát triển từ đề minh họa · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
  },
  {
    id: "TS25-B20-D02",
    title: "Bộ 20 đề thi thử TN THPT 2025 — Đề 2",
    source: "Phát triển từ đề minh họa · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
    excludeQuestionIds: ["Q-TIN-TS25-B20-D02-TF-04", "Q-TIN-TS25-B20-D02-TF-03"],
  },
  {
    id: "TS25-B20-D03",
    title: "Bộ 20 đề thi thử TN THPT 2025 — Đề 3",
    source: "Phát triển từ đề minh họa · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
    excludeQuestionIds: ["Q-TIN-TS25-B20-D03-TF-03"],
  },
  {
    id: "TS25-B20-D04",
    title: "Bộ 20 đề thi thử TN THPT 2025 — Đề 4",
    source: "Phát triển từ đề minh họa · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
    excludeQuestionIds: ["Q-TIN-TS25-B20-D04-TF-05", "Q-TIN-TS25-B20-D04-TF-06"],
  },
  {
    id: "TS25-B20-D05",
    title: "Bộ 20 đề thi thử TN THPT 2025 — Đề 5",
    source: "Phát triển từ đề minh họa · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
    excludeQuestionIds: ["Q-TIN-TS25-B20-D05-TF-06"],
  },
  {
    id: "TS25-B20-D06",
    title: "Bộ 20 đề thi thử TN THPT 2025 — Đề 6",
    source: "Phát triển từ đề minh họa · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
    excludeQuestionIds: ["Q-TIN-TS25-B20-D06-TF-03", "Q-TIN-TS25-B20-D06-TF-04"],
  },
  {
    id: "TS25-B20-D07",
    title: "Bộ 20 đề thi thử TN THPT 2025 — Đề 7",
    source: "Phát triển từ đề minh họa · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
    excludeQuestionIds: ["Q-TIN-TS25-B20-D07-TF-03", "Q-TIN-TS25-B20-D07-TF-04"],
  },
  {
    id: "TS25-B20-D08",
    title: "Bộ 20 đề thi thử TN THPT 2025 — Đề 8",
    source: "Phát triển từ đề minh họa · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
    excludeQuestionIds: ["Q-TIN-TS25-B20-D08-TF-03", "Q-TIN-TS25-B20-D08-TF-04"],
  },
  {
    id: "TS25-B20-D09",
    title: "Bộ 20 đề thi thử TN THPT 2025 — Đề 9",
    source: "Phát triển từ đề minh họa · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
  },
  {
    id: "TS25-B20-D10",
    title: "Bộ 20 đề thi thử TN THPT 2025 — Đề 10",
    source: "Phát triển từ đề minh họa · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
  },
  {
    id: "TS25-B20-D11",
    title: "Bộ 20 đề thi thử TN THPT 2025 — Đề 11",
    source: "Phát triển từ đề minh họa · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
  },
  {
    id: "TS25-B20-D12",
    title: "Bộ 20 đề thi thử TN THPT 2025 — Đề 12",
    source: "Phát triển từ đề minh họa · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
    excludeQuestionIds: ["Q-TIN-TS25-B20-D12-TF-03", "Q-TIN-TS25-B20-D12-TF-04"],
  },
  {
    id: "TS25-B20-D13",
    title: "Bộ 20 đề thi thử TN THPT 2025 — Đề 13",
    source: "Phát triển từ đề minh họa · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
    excludeQuestionIds: ["Q-TIN-TS25-B20-D13-TF-03", "Q-TIN-TS25-B20-D13-TF-04"],
  },
  {
    id: "TS25-B20-D14",
    title: "Bộ 20 đề thi thử TN THPT 2025 — Đề 14",
    source: "Phát triển từ đề minh họa · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
  },
  {
    id: "TS25-B20-D15",
    title: "Bộ 20 đề thi thử TN THPT 2025 — Đề 15",
    source: "Phát triển từ đề minh họa · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
    excludeQuestionIds: ["Q-TIN-TS25-B20-D15-TF-03"],
  },
  {
    id: "TS25-B20-D16",
    title: "Bộ 20 đề thi thử TN THPT 2025 — Đề 16",
    source: "Phát triển từ đề minh họa · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
    excludeQuestionIds: ["Q-TIN-TS25-B20-D16-TF-03"],
  },
  {
    id: "TS25-B20-D17",
    title: "Bộ 20 đề thi thử TN THPT 2025 — Đề 17",
    source: "Phát triển từ đề minh họa · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
    excludeQuestionIds: ["Q-TIN-TS25-B20-D17-TF-03"],
  },
  {
    id: "TS25-B20-D18",
    title: "Bộ 20 đề thi thử TN THPT 2025 — Đề 18",
    source: "Phát triển từ đề minh họa · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
    excludeQuestionIds: ["Q-TIN-TS25-B20-D18-TF-03"],
  },
  {
    id: "TS25-B20-D19",
    title: "Bộ 20 đề thi thử TN THPT 2025 — Đề 19",
    source: "Phát triển từ đề minh họa · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
    excludeQuestionIds: ["Q-TIN-TS25-B20-D19-TF-04"],
  },
  {
    id: "TS25-B20-D20",
    title: "Bộ 20 đề thi thử TN THPT 2025 — Đề 20",
    source: "Phát triển từ đề minh họa · bản THUD",
    expectedMc: 24,
    expectedTf: 4,
    expectedTotal: 28,
    excludeQuestionIds: ["Q-TIN-TS25-B20-D20-TF-04"],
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
