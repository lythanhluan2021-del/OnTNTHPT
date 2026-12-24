// Cẩm nang ôn thi TN THPT Tin học — bản chi tiết nâng cấp 24/12/2026 (12 phần, 87 bảng).
// Metadata nhẹ ở đây; nội dung từng phần tải lười (camNangParts/partN.ts) khi học sinh mở.
export interface CamNangBlock { type: "text" | "table"; text?: string; rows?: string[][] }
export interface CamNangPartMeta { id: number; title: string; topicIds: string[] }
export interface CamNangPartData { starRows: string[][]; blocks: CamNangBlock[] }
export const CAM_NANG_PARTS: CamNangPartMeta[] = [
 {
  "id": 1,
  "title": "Tổng hợp các thẻ HTML thường dùng",
  "topicIds": [
   "tin-chuyen-de-12f-web"
  ]
 },
 {
  "id": 2,
  "title": "Chi tiết biểu mẫu (form) & các thuộc tính HTML hay bị “bẫy”",
  "topicIds": [
   "tin-chuyen-de-12f-web"
  ]
 },
 {
  "id": 3,
  "title": "Tổng hợp thuộc tính CSS và bộ chọn nâng cao",
  "topicIds": [
   "tin-chuyen-de-12f-web"
  ]
 },
 {
  "id": 4,
  "title": "Cách chèn CSS, thứ tự ưu tiên và quy tắc cộng gộp – ghi đè",
  "topicIds": [
   "tin-chuyen-de-12f-web"
  ]
 },
 {
  "id": 5,
  "title": "Bổ sung HTML và CSS hay ra thi còn thiếu trong bản gốc",
  "topicIds": [
   "tin-chuyen-de-12f-web",
   "tin-chuyen-de-12e-web"
  ]
 },
 {
  "id": 6,
  "title": "Trí tuệ nhân tạo (Chủ đề 1)",
  "topicIds": [
   "tin-ai-tri-tue-nhan-tao"
  ]
 },
 {
  "id": 7,
  "title": "Mạng máy tính và Internet (Chủ đề 2)",
  "topicIds": [
   "tin-cd3-thiet-bi-mang",
   "tin-12b-bai-4-giao-thuc-mang"
  ]
 },
 {
  "id": 8,
  "title": "Đạo đức, pháp luật & văn hoá số (Chủ đề 3)",
  "topicIds": [
   "tin-dao-duc-phap-luat-so"
  ]
 },
 {
  "id": 9,
  "title": "Hướng nghiệp, thiết bị số và Google Sites (Chủ đề 5–7)",
  "topicIds": [
   "tin-huong-nghiep-dich-vu",
   "tin-bai-22-thiet-bi-so",
   "tin-bai-23-28-tao-trang-web",
   "tin-chuyen-de-12e-web"
  ]
 },
 {
  "id": 10,
  "title": "Cơ sở dữ liệu quan hệ và SQL (Chủ đề 6 – Tin học 11)",
  "topicIds": [
   "tin-co-so-du-lieu-sql"
  ]
 },
 {
  "id": 11,
  "title": "Nền tảng lớp 10/11 — Python và thông tin",
  "topicIds": [
   "tin-lap-trinh-python",
   "tin-lop-10-bai-1-thong-tin"
  ]
 },
 {
  "id": 12,
  "title": "Chiến thuật làm đề TN THPT môn Tin học (24 + 4)",
  "topicIds": [
   "tin-giai-de-tong-hop",
   "tin-giai-de-mau"
  ]
 }
];
export function camNangForTopic(topicId: string): CamNangPartMeta[] { return CAM_NANG_PARTS.filter(p => p.topicIds.includes(topicId)); }
export const CAM_NANG_LOADERS: Record<number, () => Promise<CamNangPartData>> = {
  1: () => import("@/data/camNangParts/part1").then(m => m.default),
  2: () => import("@/data/camNangParts/part2").then(m => m.default),
  3: () => import("@/data/camNangParts/part3").then(m => m.default),
  4: () => import("@/data/camNangParts/part4").then(m => m.default),
  5: () => import("@/data/camNangParts/part5").then(m => m.default),
  6: () => import("@/data/camNangParts/part6").then(m => m.default),
  7: () => import("@/data/camNangParts/part7").then(m => m.default),
  8: () => import("@/data/camNangParts/part8").then(m => m.default),
  9: () => import("@/data/camNangParts/part9").then(m => m.default),
  10: () => import("@/data/camNangParts/part10").then(m => m.default),
  11: () => import("@/data/camNangParts/part11").then(m => m.default),
  12: () => import("@/data/camNangParts/part12").then(m => m.default)
};
