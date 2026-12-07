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

## Lộ trình thông minh theo từng em (mới, 07/12/2026)

Mỗi em làm 1 lượt **chẩn đoán 15 câu** trước, app xác định mã OD yếu nhất
của em rồi soạn lộ trình riêng, hiện ở thẻ **“Hôm nay của em”**:

- **3 việc mỗi ngày:** (1) học đúng phần yếu nhất, (2) ôn lại câu sai theo
  lịch 1–3–7 ngày (câu sai mà chưa sửa đúng thì đến hạn ôn sau 1 ngày),
  (3) đề ngắn 5 câu thuộc đúng OD yếu nhất.
- Câu làm đúng liên tục thì OD đó **chuyển xanh** và không đưa lại nữa;
  cuối tuần làm **đề thi thử 30 câu** có chấm điểm.
- Huy hiệu: đã chẩn đoán, đúng 10 câu, sạch câu sai, học 3 ngày liên tiếp,
  đã nộp workshop, thi thử từ 70%.
- Trang quản trị có **bản đồ cả lớp**: Lĩnh vực nào cả lớp yếu nhất, em
  nào chưa bắt đầu, từng em vững bao nhiêu OD, chuỗi ngày học bao nhiêu.

Giao diện mới: màu theo từng Lĩnh vực, thẻ bài học có thanh mức vững,
vòng tiến độ, ô chọn tên xếp theo khối 10 → 11 → 12.

## Lưu trữ dữ liệu (quan trọng — ĐÃ SỬA LỖI MẤT BÀI LÀM 07/12/2026)

Trước đây token `UPSTASH_REDIS_REST_TOKEN` copy qua API không phải token
thật nên mọi lần ghi đều thất bại âm thầm và kết quả làm bài bị mất
(mỗi lần đọc lại thấy DB trống, attemptId lặp lại 100). Code nay đã sửa:
**thử PING từng cặp biến và chỉ dùng cặp nào trả lời được** — cặp UPSTASH
sai sẽ bị bỏ qua, cặp KV thật (nối bằng Connect Store) sẽ được dùng.
Nếu mọi cặp Redis đều không trả lời được, app rơi về file tạm và hiện
cảnh báo rõ ở trang học lẫn trang quản trị, đồng thời API nộp bài trả
lỗi 503 thay vì giả vờ đã lưu xong.

Thầy vẫn cần sửa trên dashboard Vercel (1 lần): vào project
`ai-or-behind-on-luyen` → **Storage → Connect Store** → chọn kho
`upstash-kv-chestnut-planet` có sẵn, **xóa biến `UPSTASH_REDIS_REST_URL`
và `UPSTASH_REDIS_REST_TOKEN` đang sai**, rồi **Redeploy**. Sau đó làm
thử 1 lượt và kiểm tra `/admin` hiện `totalAttempts` tăng lên mới chắc
là lưu được.

App thử theo thứ tự:

1. **Upstash Redis / Vercel KV** — cặp nào PING được thì dùng cặp đó
   (`UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN`, hoặc
   `KV_REST_API_URL` + `KV_REST_API_TOKEN` do Connect Store nạp vào).
   Khi có Redis thật, dữ liệu bền vững qua mọi lần deploy và mọi instance.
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

## Giao diện theo style trang chủ BTC (07/12/2026)

App dùng bộ nhận diện của trang chủ aiorbehind.vn để học sinh chuyển từ
trang BTC sang app thấy quen thuộc: đỏ Viettel #ee0033 làm màu chủ đạo,
topbar trắng dính trên cùng, hero navy đậm #031029, thẻ xanh nhạt/hồng nhạt,
bo góc 8/12/16px, footer navy #000a1f. Chỉ lấy cảm hứng về style — không
sao chép logo, hình ảnh hay nội dung có bản quyền của BTC; font hiển thị
của BTC chỉ khai báo tên, máy không có sẽ dùng Roboto/system-ui.
