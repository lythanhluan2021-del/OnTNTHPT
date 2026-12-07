# Ôn luyện AI or Behind — Gmetrix Generative AI Foundations

Web app ôn luyện cho 28 học sinh THPT Nguyễn Sinh Sắc (An Giang) thi **AI or Behind**,
vòng cấp cơ sở, bài thi **Gmetrix Generative AI Foundations**.
Giáo viên phụ trách: Lý Thành Luân.

## Học sinh dùng thế nào

1. Mở link web, chọn đúng tên mình trong danh sách (không cần mật khẩu).
2. Học bài ở tab **Bài học** (Lĩnh vực 1–4, bám sát 5 video tập huấn của BTC).
3. Làm trắc nghiệm ở tab **Trắc nghiệm**: 30 câu luyện tập có giải thích và mã OD,
   chế độ chẩn đoán 15 câu, theo Lĩnh vực, hoặc làm lại câu đã sai.
4. Làm workshop ở tab **Workshop**: cải tiến prompt qua 2 vòng, nộp prompt
   trước/sau + điểm cải thiện + 1 rủi ro.
5. Ôn lại câu sai ở tab **Sổ câu sai** (tải file .txt về được).

> **Lưu ý:** 30 câu trong app là câu luyện tập bám sát tập huấn. Bộ **179 câu
> chính thức** nằm trong hệ thống Gmetrix, cần mã code do BTC cấp mới mở được.

## Thầy quản trị thế nào

Mở `/admin`, nhập mã PIN. Lần đầu mã mặc định là **`123456`** — đổi ngay sau khi vào.
Trang quản trị có: Tiến độ lớp (từng em, điểm trung bình, mã OD yếu nhất),
thêm/sửa/xóa/bật-tắt câu hỏi, thêm học sinh (từng em hoặc dán cả danh sách),
xuất dữ liệu JSON/CSV để tải lên thư mục Google Drive sao lưu.

Thư mục Drive lưu cơ sở dữ liệu:
https://drive.google.com/drive/folders/11unxIKklGWSGbIGd8uGF31LM2f3dfL5Q

## Lưu trữ dữ liệu (quan trọng)

App thử theo thứ tự:

1. **Upstash Redis** — nếu trên Vercel có 2 biến `UPSTASH_REDIS_REST_URL` và
   `UPSTASH_REDIS_REST_TOKEN` thì dữ liệu bền vững qua mọi lần deploy và mọi
   instance. Thầy có thể copy đúng 2 biến này từ dự án SINO / OnTNTHPT trên
   cùng tài khoản Vercel (dự án đó đã dùng Upstash Redis).
2. **File `data/db.json`** — khi chưa có Redis. Chạy local hoặc máy chủ riêng thì
   dữ liệu giữ được. Trên Vercel serverless, file là tạm thời theo từng
   instance: app vẫn chạy bình thường, thầy xuất JSON/CSV ở trang quản trị rồi
   tải lên thư mục Google Drive để sao lưu. Trang quản trị luôn hiển thị rõ
   kho lưu trữ đang dùng là Redis hay File.

## Deploy lên Vercel (thầy làm 1 lần)

1. Đẩy code lên GitHub (repo `AIorBehind-OnLuyen`).
2. Vào Vercel → Add New Project → Import repo này → Deploy.
3. (Khuyên dùng) Vào Settings → Environment Variables của project mới, thêm:
   - `UPSTASH_REDIS_REST_URL` và `UPSTASH_REDIS_REST_TOKEN` (copy từ dự án SINO)
   - `ADMIN_PIN` (mã PIN quản trị riêng của thầy; nếu không đặt, mã mặc định là 123456)
   rồi Redeploy.
4. Mở link web, vào `/admin` đổi mã PIN, kiểm tra danh sách 23 học sinh đã có.

## Chạy local

```bash
npm install
npm run build
npm start
```

Mở http://localhost:3000 — học sinh chọn tên, làm thử 1–2 câu;
mở http://localhost:3000/admin — nhập PIN 123456 để xem tiến độ lớp.

## Thêm 5 học sinh còn lại

Khi có em mới đăng ký qua Form, thầy vào `/admin` → mục Thêm học sinh →
dán dòng `Họ tên - Lớp` rồi bấm Nhập danh sách. Không đưa CCCD, ngày sinh,
số điện thoại hay email của học sinh lên web — chỉ họ tên và lớp.

## Mốc thời gian

- Đăng ký dự thi: đến hết 10/01/2027
- Thi vòng cấp cơ sở: đến hết 21/01/2027
