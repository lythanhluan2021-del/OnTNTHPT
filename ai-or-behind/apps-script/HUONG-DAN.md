# Lưu kết quả lên Google Drive / Sheets bằng Apps Script (miễn phí)

Cách này thay cho Redis trên Vercel. Thầy tự làm được, không cần khóa
Service Account, không tốn phí. Làm 1 lần khoảng 10 phút.

## Bước 1 — Tạo Apps Script (5 phút)

1. Mở https://script.google.com → **New project** (Dự án mới).
2. Xóa hết code mẫu trong file `Code.gs`, rồi copy toàn bộ nội dung file
   `Code.gs` trong thư mục này (`ai-or-behind/apps-script/Code.gs`) dán vào.
3. Sửa 1 dòng duy nhất trong code: `SECRET = "DOI-MAT-KHAU-NAY"` →
   đặt 1 chuỗi bí mật bất kỳ của thầy (ví dụ 12 ký tự chữ + số, không
   dấu, không khoảng trắng). **Nhớ chuỗi này, sẽ dùng lại ở Bước 3.**
   Không cần sửa `FOLDER_ID` (đã đúng thư mục Drive AI or Behind).

## Bước 2 — Deploy thành Web App (3 phút)

1. Bấm **Deploy → New deployment** → bấm biểu tượng bánh răng,
   chọn **Web app**.
2. **Execute as:** chọn **Me** (tài khoản của thầy).
3. **Who has access:** chọn **Anyone** (bất kỳ ai có link mới gọi được —
   nhưng mọi request đều phải kèm đúng SECRET ở Bước 1 mới ghi được).
4. Bấm **Deploy** → cấp quyền cho script truy cập Drive/Sheets của thầy
   khi Google hỏi (chọn tài khoản của thầy → Advanced → Go to … →
   Allow).
5. Copy **Web app URL** (dạng
   `https://script.google.com/macros/s/AKfy.../exec`).

## Bước 3 — Đặt 2 biến lên Vercel (2 phút)

Vào project `ai-or-behind-on-luyen` trên Vercel → **Settings →
Environment Variables**, thêm:

| Biến | Giá trị |
|---|---|
| `APPS_SCRIPT_URL` | Web app URL vừa copy ở Bước 2 |
| `APPS_SCRIPT_SECRET` | Đúng chuỗi SECRET thầy đặt ở Bước 1 |

Rồi bấm **Redeploy** (Deployments → ⋯ → Redeploy).

## Bước 4 — Kiểm tra

1. Mở app, chọn 1 học sinh, làm thử 1 lượt trắc nghiệm, bấm **Nộp bài**
   — phải hiện điểm, không báo lỗi.
2. Mở trang `/admin` (nhập mã PIN): mục **Kho lưu trữ** phải hiện
   **Google Apps Script — bền vững**, và **Tiến độ lớp** hiện đúng
   lượt làm vừa rồi.
3. Mở thư mục Drive AI or Behind: phải có file `aiorbehind_db.json`
   mới, và Sheet **Ket qua AI or Behind** (tab `KetQua`) có thêm 1 dòng
   với họ tên, lớp, điểm của lượt làm đó.

Nếu trang quản trị vẫn báo kho lỗi thì kiểm tra lại: SECRET trên Vercel
có đúng chuỗi trong code không, và Web app đã Deploy bản mới nhất chưa
(sửa code xong phải Deploy → **New deployment** lại).

## Thầy không cần làm gì thêm với Redis

Khi đã có `APPS_SCRIPT_URL`, app ưu tiên lưu qua Apps Script, không dùng
Redis nữa. Thầy có thể xóa biến `UPSTASH_REDIS_REST_URL` /
`UPSTASH_REDIS_REST_TOKEN` đang sai, hoặc để nguyên cũng không sao.

## Giới hạn miễn phí của Apps Script

Apps Script miễn phí, giới hạn khoảng 20.000 lượt gọi URL mỗi ngày và
thời gian chạy 6 phút/lần — lớp 28 em làm bài thì còn rất xa mới chạm
giới hạn. Mỗi lượt nộp bài chỉ gọi script 1–2 lần (lưu file + ghi 1
dòng Sheet).
