# Deploy app AI or Behind lên Vercel — checklist cho thầy

Code đã nằm trên GitHub, trong repo SINO sẵn có:
https://github.com/lythanhluan2021-del/OnTNTHPT/tree/main/ai-or-behind

## Bước 1 — Tạo project Vercel mới (thầy làm trên trình duyệt, khoảng 5 phút)

1. Mở https://vercel.com → Add New → Project → Import repo
   `lythanhluan2021-del/OnTNTHPT`.
2. Ở mục **Root Directory**, bấm Edit và chọn thư mục `ai-or-behind`
   (bắt buộc — vì app nằm trong thư mục con của repo SINO).
3. Framework Preset: Next.js (Vercel tự nhận). Bấm **Deploy**.

## Bước 2 — Biến môi trường và kho lưu trữ (quan trọng — đọc kỹ)

Vào project mới → Settings → Environment Variables, thêm:

| Biến | Giá trị | Bắt buộc? |
|---|---|---|
| `ADMIN_PIN` | Mã PIN quản trị riêng của thầy (ví dụ mã 6 số) | Nên đặt — nếu không đặt, mã mặc định là `123456` |

**Đừng copy tay biến Upstash từ project SINO nữa.** Token copy qua API
không phải token thật nên app sẽ không lưu được kết quả làm bài. Làm
đúng cách này:

1. Vào project mới → **Storage → Connect Store** → chọn kho
   `upstash-kv-chestnut-planet` có sẵn trên cùng tài khoản. Vercel sẽ tự
   nạp biến `KV_REST_API_URL` và `KV_REST_API_TOKEN` thật vào project.
2. Nếu project đã có biến `UPSTASH_REDIS_REST_URL` /
   `UPSTASH_REDIS_REST_TOKEN` (copy tay từ trước), **xóa cả 2 biến đó** —
   code ưu tiên thử cặp UPSTASH trước, để lại token hỏng thì app vẫn
   dùng token hỏng.
3. Bấm **Redeploy** (Deployments → ⋯ → Redeploy).

Sau khi thêm biến, bấm **Redeploy** (Deployments → ⋯ → Redeploy).

Không có Redis thì app vẫn chạy, nhưng dữ liệu lưu trong file tạm của máy chủ:
thầy phải xuất JSON/CSV ở trang quản trị rồi tải lên thư mục Google Drive để
sao lưu. Trang quản trị luôn hiển thị rõ kho lưu trữ đang dùng và có ghi
được không — nếu hiện cảnh báo Redis lỗi thì làm lại các bước trên.

## Bước 3 — Kiểm tra sau deploy

1. Mở link web Vercel cấp, chọn tên 1 học sinh (ví dụ Võ Lâm Thúy Hiền — 12A5),
   làm thử 1–2 câu trắc nghiệm, bấm Nộp bài.
2. Mở `link-web/admin`, nhập mã PIN, kiểm tra Tiến độ lớp hiện đúng lượt làm
   vừa rồi (điểm, mã OD yếu nhất).
3. Kiểm tra danh sách học sinh: phải có đủ 23 em đã đăng ký.

## Thêm 5 học sinh còn lại

Vào `/admin` → mục Thêm học sinh → dán dòng `Họ tên - Lớp` → Nhập danh sách.
Chỉ họ tên và lớp — không đưa CCCD, ngày sinh, số điện thoại, email lên web.

## Thông tin kỹ thuật

- Next.js 14, App Router, không dùng thêm thư viện ngoài React/Next.
- Build đã kiểm chứng local ngày 07/12/2026: `npm run build` OK, nộp bài
  chấm đúng phía server, dashboard quản trị hiện đúng kết quả, xuất JSON/CSV OK.
- Câu hỏi: 30 câu luyện tập nguyên văn từ app quản trị (không phải bộ 179 câu
  chính thức trên Gmetrix — bộ đó cần mã code BTC).
