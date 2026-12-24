// Cẩm nang ôn thi TN THPT Tin học — dữ liệu 12 phần trích nguyên văn từ bản đúc kết 24/12/2026
// (files/Cam-nang-on-thi-TN-THPT-Tin-hoc-hoan-thien.docx), gồm bảng ★ điểm hay ra thi.
export interface CamNangBlock { type: "text" | "table"; text?: string; rows?: string[][] }
export interface CamNangPart { id: number; title: string; topicIds: string[]; blocks: CamNangBlock[] }
export const CAM_NANG_PARTS: CamNangPart[] = [
 {
  "id": 1,
  "title": "Tổng hợp các thẻ html thường dùng",
  "blocks": [
   {
    "type": "text",
    "text": "★ Điểm hay ra thi 2025–2026 (đếm trên 170 đề thật, 3.220 câu — số lần xuất hiện của điểm kiến thức trong đề):"
   },
   {
    "type": "table",
    "rows": [
     [
      "★ Điểm kiến thức",
      "Bằng chứng đề thật 2025–2026",
      "Mức ưu tiên ôn"
     ],
     [
      "Thẻ h1–h6, p (tiêu đề, đoạn văn)",
      "216 câu / 110 đề",
      "Hay ra nhất phần HTML — thuộc chắc"
     ],
     [
      "Thẻ <a> và href (liên kết, neo #id)",
      "155 câu / 95 đề",
      "Hay ra nhất phần HTML — thuộc chắc"
     ],
     [
      "Danh sách ul/ol/li",
      "142 câu / 86 đề",
      "Thuộc chắc, phân biệt ul/ol"
     ],
     [
      "Cấu trúc html/head/title/body",
      "136 câu / 88 đề",
      "Thuộc chắc vị trí từng thẻ"
     ],
     [
      "Bảng table/tr/th/td",
      "100 câu / 75 đề",
      "Thuộc chắc vai trò tr/th/td"
     ],
     [
      "strong/em/b/i/u/mark",
      "99 câu / 70 đề",
      "Bẫy: strong/em là nhấn mạnh ngữ nghĩa"
     ],
     [
      "Thẻ <img>, src/alt",
      "94 câu / 68 đề",
      "Bẫy: alt là văn bản thay thế"
     ],
     [
      "src phân biệt href",
      "89 câu / 69 đề",
      "Cặp bẫy kinh điển"
     ],
     [
      "div/span, block/inline",
      "70 câu / 55 đề",
      "Phân biệt khối và nội tuyến"
     ],
     [
      "audio/video/iframe/source, controls",
      "64 câu / 43 đề",
      "Nhớ controls, autoplay"
     ],
     [
      "br/hr",
      "25 câu / 23 đề",
      "Ra đều, dễ lấy điểm"
     ],
     [
      "colspan / rowspan",
      "8 và 7 câu / 8 và 6 đề",
      "Ít ra hơn nhiều người tưởng — học nhận biết, đừng dành quá nhiều thời gian"
     ]
    ]
   },
   {
    "type": "text",
    "text": "1. Các thẻ đơn (Thẻ rỗng – không có thẻ đóng)"
   },
   {
    "type": "table",
    "rows": [
     [
      "Thẻ",
      "Công dụng",
      "Thuộc tính hay đi kèm / Lưu ý"
     ],
     [
      "<br>",
      "Xuống dòng",
      "Không tạo khoảng trống lớn như <p>"
     ],
     [
      "<hr>",
      "Tạo đường kẻ ngang",
      "Dùng để phân tách nội dung"
     ],
     [
      "<img>",
      "Chèn hình ảnh",
      "src (đường dẫn), alt (văn bản thay thế), width, height"
     ],
     [
      "<input>",
      "Tạo ô nhập liệu / nút lệnh trong biểu mẫu",
      "type (text, password, radio, checkbox, submit…), name, value"
     ],
     [
      "<meta>",
      "Khai báo thông tin trang web (bảng mã, mô tả…)",
      "Đặt trong <head>, ví dụ: <meta charset=\"utf-8\">"
     ],
     [
      "<link>",
      "Liên kết tệp tài nguyên bên ngoài (thường là CSS)",
      "<link rel=\"stylesheet\" href=\"style.css\">"
     ],
     [
      "<source>",
      "Khai báo nguồn âm thanh / video",
      "Đặt bên trong thẻ <audio> hoặc <video>"
     ]
    ]
   },
   {
    "type": "text",
    "text": "2. Các thẻ đôi (Có cặp thẻ mở <ten> và thẻ đóng </ten>)"
   },
   {
    "type": "table",
    "rows": [
     [
      "Nhóm thẻ",
      "Thẻ HTML",
      "Công dụng & Lưu ý thường gặp"
     ],
     [
      "Cấu trúc trang web",
      "<html>...</html>",
      "Bao bọc toàn bộ nội dung trang web."
     ],
     [
      "",
      "<head>...</head>",
      "Chứa thông tin khai báo (bảng mã, liên kết CSS, <style>)."
     ],
     [
      "",
      "<title>...</title>",
      "Tiêu đề trang hiển thị trên thanh tab trình duyệt."
     ],
     [
      "",
      "<body>...</body>",
      "Chứa toàn bộ nội dung hiển thị trên trang web."
     ],
     [
      "Văn bản & định dạng",
      "<h1>...</h1> đến <h6>...</h6>",
      "Tiêu đề (cỡ chữ giảm dần từ h1 lớn nhất đến h6 nhỏ nhất)."
     ],
     [
      "",
      "<p>...</p>",
      "Đoạn văn bản (tự động xuống dòng và tạo khoảng cách)."
     ],
     [
      "",
      "<strong>/<b>, <em>/<i>, <u>",
      "In đậm, in nghiêng, gạch chân văn bản."
     ],
     [
      "",
      "<div>...</div>, <span>...</span>",
      "<div> chia khối (block); <span> định dạng phần nhỏ trong dòng (inline)."
     ],
     [
      "Danh sách, Bảng biểu",
      "<ul>...</ul>, <ol>...</ol>, <li>...</li>",
      "<ul> không thứ tự; <ol> có thứ tự; <li> một mục trong danh sách."
     ],
     [
      "",
      "<table>, <tr>, <th>, <td>",
      "<table> tạo bảng; <tr> dòng; <th> tiêu đề (đậm, giữa); <td> dữ liệu (colspan/rowspan).- Gộp ô theo chiều NGANG: <td colspan=\"2\">Gộp 2 cột</td>.- Gộp ô theo chiều DỌC: <td rowspan=\"2\">Gộp 2 dòng</td>."
     ],
     [
      "Liên kết & đa phương tiện",
      "<a>...</a>",
      "Siêu liên kết: href=\"duongdan\" hoặc href=\"#ten_id\" (liên kết neo nội bộ)."
     ],
     [
      "",
      "<audio>, <video>, <iframe>",
      "Chèn âm thanh/video (kèm controls); <iframe> nhúng trang web khác (src=\"...\")."
     ],
     [
      "Biểu mẫu (Form)",
      "<form>...</form>",
      "Bao bọc các phần tử nhập liệu (thuộc tính action, method)."
     ],
     [
      "",
      "<label>, <textarea>",
      "<label> nhãn mô tả; <textarea> ô nhập văn bản nhiều dòng."
     ],
     [
      "",
      "<select>, <option>, <button>",
      "Danh sách thả xuống (<select>/<option>); <button> tạo nút lệnh."
     ]
    ]
   }
  ],
  "topicIds": [
   "tin-chuyen-de-12f-web"
  ]
 },
 {
  "id": 2,
  "title": "Chi tiết biểu mẫu (form) & các thuộc tính html hay bị “bẫy”",
  "blocks": [
   {
    "type": "text",
    "text": "★ Điểm hay ra thi 2025–2026 (đếm trên 170 đề thật, 3.220 câu — số lần xuất hiện của điểm kiến thức trong đề):"
   },
   {
    "type": "table",
    "rows": [
     [
      "★ Điểm kiến thức",
      "Bằng chứng đề thật 2025–2026",
      "Mức ưu tiên ôn"
     ],
     [
      "Thẻ <form> và action",
      "78 câu / 62 đề",
      "Thuộc chắc"
     ],
     [
      "name / value của input",
      "47 câu / 40 đề",
      "Bẫy: value là nhãn nút submit"
     ],
     [
      "input type=text/password",
      "44 câu / 41 đề",
      "Thuộc chắc"
     ],
     [
      "input radio (chọn 1, cùng name)",
      "39 câu / 34 đề",
      "Cặp với checkbox"
     ],
     [
      "method GET / POST",
      "33 câu / 29 đề",
      "Thuộc chắc bảng so sánh ở mục 1"
     ],
     [
      "input checkbox (chọn nhiều)",
      "32 câu / 29 đề",
      "Cặp với radio"
     ],
     [
      "submit / reset / button",
      "28 câu / 26 đề",
      "Phân biệt gửi đi và đặt lại"
     ],
     [
      "label / textarea / select / option",
      "25 câu / 23 đề",
      "Ra đều"
     ],
     [
      "input number/date/email/file",
      "11 câu / 10 đề",
      "Học nhận biết"
     ],
     [
      "placeholder, required",
      "mỗi loại 2 câu / 2 đề",
      "Ít ra — học nhận biết"
     ]
    ]
   },
   {
    "type": "text",
    "text": "1. Hai phương thức gửi dữ liệu (thuộc tính method trong thẻ <form>)"
   },
   {
    "type": "table",
    "rows": [
     [
      "Phương thức",
      "Cách gửi dữ liệu",
      "Ưu / Nhược điểm & Trường hợp dùng"
     ],
     [
      "method=\"GET\"(Mặc định)",
      "Dữ liệu được gắn trực tiếp lên thanh địa chỉ URL (sau dấu ?). Ví dụ:dangki.php?ten=An&lop=12A1",
      "• Dễ kiểm tra, có thể lưu dấu trang (bookmark).• Không bảo mật (lộ dữ liệu trên URL), giới hạn độ dài.→ Dùng cho tìm kiếm, lọc dữ liệu không nhạy cảm."
     ],
     [
      "method=\"POST\"",
      "Dữ liệu được gửi trong phần thân (body) của yêu cầu HTTP, không hiện trên URL.",
      "• Không lộ dữ liệu trên URL, gửi được lượng dữ liệu lớn và tệp (giới hạn tuỳ máy chủ).• Không lưu trực tiếp qua URL. Lưu ý: POST tự nó không mã hoá dữ liệu — vẫn cần HTTPS để bảo mật thật.→ Dùng cho đăng nhập (mật khẩu), đăng kí, gửi biểu mẫu."
     ]
    ]
   },
   {
    "type": "text",
    "text": "2. Các kiểu dữ liệu (thuộc tính type) thường dùng trong thẻ <input>"
   },
   {
    "type": "table",
    "rows": [
     [
      "Kiểu (type)",
      "Mô tả & Công dụng",
      "Ví dụ minh họa"
     ],
     [
      "text",
      "Ô nhập văn bản một dòng (mặc định nếu không ghi type).",
      "<input type=\"text\" name=\"hoten\">"
     ],
     [
      "password",
      "Ô nhập mật khẩu (kí tự bị ẩn thành dấu chấm/sao).",
      "<input type=\"password\" name=\"mk\">"
     ],
     [
      "radio",
      "Nút chọn 1 trong nhiều (các nút phải có cùng name).",
      "<input type=\"radio\" name=\"gt\" value=\"Nam\"> Nam"
     ],
     [
      "checkbox",
      "Hộp kiểm cho phép chọn nhiều mục cùng lúc.",
      "<input type=\"checkbox\" name=\"st\" value=\"Boi\"> Bơi"
     ],
     [
      "number",
      "Ô nhập số (kèm min, max, step nếu cần).",
      "<input type=\"number\" name=\"tuoi\" min=\"15\">"
     ],
     [
      "date",
      "Ô chọn ngày/tháng/năm từ lịch.",
      "<input type=\"date\" name=\"ngaysinh\">"
     ],
     [
      "email",
      "Ô nhập địa chỉ email (kiểm tra định dạng có @).",
      "<input type=\"email\" name=\"mail\">"
     ],
     [
      "file",
      "Nút chọn tệp tải lên từ máy tính.",
      "<input type=\"file\" name=\"anh\">"
     ],
     [
      "submit",
      "Nút gửi dữ liệu biểu mẫu đến địa chỉ ở action.",
      "<input type=\"submit\" name=\"gui\" value=\"Gửi\">"
     ]
    ]
   },
   {
    "type": "text",
    "text": "3. Bảng tổng hợp các thuộc tính HTML hay bị “bẫy” & từ khóa phụ trong <input>"
   },
   {
    "type": "table",
    "rows": [
     [
      "Thuộc tính",
      "Phạm vi sử dụng",
      "Bản chất & Lưu ý tránh “bẫy”"
     ],
     [
      "action",
      "Trong thẻ <form>",
      "Xác định địa chỉ/tệp xử lý dữ liệu khi nhấn submit (ví dụ: action=\"dangki.php\")."
     ],
     [
      "name / value",
      "Trên nút lệnh submit",
      "Trong <input type=\"submit\" name=\"gui\" value=\"Gửi\">, name là tên biến gửi đi, còn value mới là nhãn chữ hiển thị trên nút."
     ],
     [
      "id / class",
      "Gắn cho thẻ HTML",
      "id=\"ten\" định danh duy nhất 1 phần tử (#ten hoặc neo #ten); class=\"ten\" dùng chung cho nhiều phần tử (.ten)."
     ],
     [
      "src / href",
      "Nhúng / Liên kết",
      "src dùng cho tài nguyên nhúng (<img>, <video>, <iframe>, <source>); href dùng cho liên kết (<a>, <link>)."
     ],
     [
      "placeholder",
      "Trong <input>, <textarea>",
      "Dòng chữ gợi ý mờ bên trong ô nhập liệu (tự mất khi người dùng gõ chữ)."
     ],
     [
      "required",
      "Trong <input>, <textarea>",
      "Bắt buộc người dùng phải nhập/chọn trước khi gửi biểu mẫu."
     ]
    ]
   },
   {
    "type": "text",
    "text": "4. Phân biệt đường dẫn tương đối & tuyệt đối (hay dùng trong href, src)"
   },
   {
    "type": "table",
    "rows": [
     [
      "Loại đường dẫn",
      "Ví dụ cú pháp",
      "Ý nghĩa"
     ],
     [
      "Cùng thư mục",
      "href=\"hobbies.html\" | src=\"anh.jpg\"",
      "Tệp đích nằm cùng thư mục với tệp HTML hiện tại."
     ],
     [
      "Trong thư mục con",
      "src=\"totnghiep/kyyeu.mp4\"",
      "Đi vào thư mục con tên totnghiep rồi mở tệp kyyeu.mp4."
     ],
     [
      "Lùi ra thư mục cha",
      "src=\"../images/logo.png\"",
      "Dấu ../ dùng để lùi ra ngoài 1 cấp thư mục."
     ],
     [
      "Neo nội bộ (cùng trang)",
      "href=\"#phan1\"",
      "Cuộn tới phần tử có thuộc tính id=\"phan1\" trong cùng trang."
     ],
     [
      "Đường dẫn tuyệt đối",
      "href=\"https://example.com\"",
      "Gồm đầy đủ giao thức (http/https) và tên miền trên Internet."
     ]
    ]
   }
  ],
  "topicIds": [
   "tin-chuyen-de-12f-web"
  ]
 },
 {
  "id": 3,
  "title": "Tổng hợp thuộc tính css & bộ chọn nâng cao",
  "blocks": [
   {
    "type": "text",
    "text": "★ Điểm hay ra thi 2025–2026 (đếm trên 170 đề thật, 3.220 câu — số lần xuất hiện của điểm kiến thức trong đề):"
   },
   {
    "type": "table",
    "rows": [
     [
      "★ Điểm kiến thức",
      "Bằng chứng đề thật 2025–2026",
      "Mức ưu tiên ôn"
     ],
     [
      "color (màu chữ)",
      "150 câu / 86 đề",
      "Thuộc tính CSS hay ra nhất"
     ],
     [
      "background-color / background-image",
      "82 câu / 64 đề",
      "Phân biệt màu nền và ảnh nền"
     ],
     [
      "font-size / font-family",
      "80 câu / 60 đề",
      "Thuộc chắc"
     ],
     [
      "Đơn vị px / em / rem / %",
      "78 câu / 60 đề",
      "Hay gắn trong câu đọc mã CSS"
     ],
     [
      "border / border-style / border-radius",
      "74 câu / 55 đề",
      "Bẫy dashed/dotted/solid"
     ],
     [
      "font-weight / font-style",
      "48 câu / 37 đề",
      "Ra đều"
     ],
     [
      "text-align",
      "43 câu / 35 đề",
      "Nhớ thêm justify"
     ],
     [
      "width / height",
      "37 câu / 32 đề",
      "Ra đều"
     ],
     [
      "padding và margin (mô hình hộp)",
      "33 và 33 câu",
      "Bẫy: thứ tự Trên–Phải–Dưới–Trái"
     ],
     [
      "text-decoration / text-transform",
      "14 câu / 13 đề",
      "Học nhận biết"
     ],
     [
      "line-height, letter-spacing, word-spacing, text-indent, text-shadow",
      "6 câu / 6 đề (cả nhóm)",
      "Ít ra — học nhận biết"
     ],
     [
      "display (block/inline/none/inline-block)",
      "6 câu / 6 đề",
      "Ít ra hơn tưởng — học nhận biết"
     ],
     [
      "list-style",
      "3 câu / 2 đề",
      "Ít ra"
     ]
    ]
   },
   {
    "type": "text",
    "text": "1. Nhóm định dạng chữ và văn bản"
   },
   {
    "type": "table",
    "rows": [
     [
      "Thuộc tính",
      "Công dụng",
      "Ví dụ"
     ],
     [
      "color",
      "Thiết lập màu chữ",
      "color: red;"
     ],
     [
      "font-size",
      "Thiết lập cỡ chữ",
      "font-size: 20px;"
     ],
     [
      "font-family",
      "Thiết lập phông chữ",
      "font-family: Arial;"
     ],
     [
      "font-weight",
      "Thiết lập độ đậm của chữ",
      "font-weight: bold;"
     ],
     [
      "font-style",
      "Thiết lập kiểu chữ nghiêng",
      "font-style: italic;"
     ],
     [
      "text-align",
      "Căn chỉnh văn bản",
      "text-align: center;"
     ],
     [
      "text-decoration",
      "Trang trí chữ (gạch chân, bỏ gạch chân…)",
      "text-decoration: underline; / none;"
     ],
     [
      "text-transform",
      "Chuyển đổi chữ hoa / thường",
      "text-transform: uppercase;"
     ],
     [
      "line-height",
      "Thiết lập chiều cao dòng",
      "line-height: 1.5;"
     ],
     [
      "letter-spacing",
      "Khoảng cách giữa các chữ cái",
      "letter-spacing: 2px;"
     ],
     [
      "word-spacing",
      "Khoảng cách giữa các từ",
      "word-spacing: 5px;"
     ],
     [
      "text-indent",
      "Độ thụt đầu dòng",
      "text-indent: 30px;"
     ],
     [
      "text-shadow",
      "Tạo bóng cho chữ",
      "text-shadow: 2px 2px gray;"
     ]
    ]
   },
   {
    "type": "text",
    "text": "2. Nhóm màu nền, khung viền và mô hình hộp (Box Model)"
   },
   {
    "type": "table",
    "rows": [
     [
      "Thuộc tính",
      "Công dụng",
      "Ví dụ"
     ],
     [
      "background-color",
      "Màu nền của phần tử",
      "background-color: yellow;"
     ],
     [
      "border",
      "Đường viền (độ dày, kiểu nét, màu)",
      "border: 1px solid black;"
     ],
     [
      "border-style",
      "Kiểu nét viền (hay bẫy dashed / dotted)",
      "solid (liền), dashed (gạch đứt), dotted (chấm)"
     ],
     [
      "width / height",
      "Chiều rộng / chiều cao phần tử",
      "width: 200px; height: 100px;"
     ],
     [
      "padding",
      "Vùng đệm (nội dung → viền). Thứ tự 4 số: Trên–Phải–Dưới–Trái (theo chiều kim đồng hồ)",
      "padding: 10px 20px; (trên/dưới 10, trái/phải 20)"
     ],
     [
      "margin",
      "Vùng lề (viền → ngoài). Thứ tự 4 số: Trên–Phải–Dưới–Trái.",
      "margin: 5px 10px 15px 20px;"
     ],
     [
      "display",
      "Cách thức hiển thị của phần tử",
      "block, inline, none (ẩn)"
     ]
    ]
   },
   {
    "type": "text",
    "text": "3. Các bộ chọn CSS nâng cao (mối quan hệ giữa các thẻ)"
   },
   {
    "type": "table",
    "rows": [
     [
      "Bộ chọn",
      "Tên gọi",
      "Phạm vi áp dụng"
     ],
     [
      "div p",
      "Bộ chọn hậu duệ",
      "Chọn TẤT CẢ thẻ <p> nằm bên trong <div> (mọi cấp)."
     ],
     [
      "div > p",
      "Bộ chọn con trực tiếp",
      "Chỉ chọn thẻ <p> là CON trực tiếp của <div>."
     ],
     [
      "h1, h2",
      "Bộ chọn nhóm",
      "Áp dụng chung quy tắc CSS cho cả <h1> và <h2>."
     ],
     [
      "a:linka:hovera:activea:visited",
      "Lớp giả (pseudo-class)Ví dụ: :hover {color: red;}",
      "Chưa kích hoạt (link)Lướt qua (hover)Nhấn và giữ chuột (active)Đã truy cập (visited)"
     ]
    ]
   },
   {
    "type": "text",
    "text": "⚠ Bẫy thi: Khi viết đủ 4 lớp giả của liên kết, thứ tự đúng là :link → :visited → :hover → :active (nhớ “LVHA”). Viết :visited sau :hover/:active sẽ ghi đè mất hiệu ứng rê chuột và nhấn giữ. Bảng trên liệt kê theo ý nghĩa, không phải thứ tự nên viết."
   }
  ],
  "topicIds": [
   "tin-chuyen-de-12f-web"
  ]
 },
 {
  "id": 4,
  "title": "Cách chèn css, thứ tự ưu tiên & quy tắc “cộng gộp – ghi đè”",
  "blocks": [
   {
    "type": "text",
    "text": "★ Điểm hay ra thi 2025–2026 (đếm trên 170 đề thật, 3.220 câu — số lần xuất hiện của điểm kiến thức trong đề):"
   },
   {
    "type": "table",
    "rows": [
     [
      "★ Điểm kiến thức",
      "Bằng chứng đề thật 2025–2026",
      "Mức ưu tiên ôn"
     ],
     [
      "3 cách chèn CSS (inline/internal/external)",
      "109 câu / 66 đề; riêng 2 đề chính thức 2026 có 5 câu",
      "Điểm hay ra nhất của Phần 4 — thuộc chắc"
     ],
     [
      "id / class (# và .)",
      "87 câu / 65 đề",
      "Thuộc chắc, gắn với trọng số"
     ],
     [
      "<link rel=\"stylesheet\">",
      "48 câu / 42 đề",
      "Thuộc chắc cú pháp"
     ],
     [
      "Trọng số / thứ tự ưu tiên CSS",
      "10 câu / 10 đề (đếm theo từ khoá; câu dạng “màu nào hiển thị” có thể sót)",
      "Vẫn phải thuộc quy tắc, nhưng tần suất thấp hơn 3 cách chèn CSS"
     ],
     [
      "!important",
      "5 câu / 5 đề",
      "Học nhận biết vị trí cao nhất"
     ],
     [
      "Bộ chọn hậu duệ / con trực tiếp / nhóm",
      "4 câu / 4 đề",
      "Ít ra — học nhận biết"
     ],
     [
      "Kế thừa CSS",
      "1 câu / 1 đề",
      "Rất ít ra"
     ],
     [
      "@media",
      "0 câu trong 170 đề",
      "Chưa thấy ra thi — chỉ cần biết @media không phải mức ưu tiên"
     ]
    ]
   },
   {
    "type": "text",
    "text": "1. Ba cách chèn CSS vào trang web HTML"
   },
   {
    "type": "table",
    "rows": [
     [
      "Cách chèn",
      "Vị trí đặt & Đặc điểm",
      "Ví dụ minh họa"
     ],
     [
      "Nội tuyến(Inline CSS)",
      "Viết trong thuộc tính style của thẻ HTML. Chỉ áp dụng cho đúng thẻ đó.",
      "<p style=\"color: red; font-size: 18px;\">Đoạn văn đỏ</p>"
     ],
     [
      "Nội bộ(Internal CSS)",
      "Đặt trong cặp thẻ <style>...</style> ở phần <head>. Áp dụng cho cả 1 trang web.",
      "<style>p { color: blue; font-family: Arial; }</style>"
     ],
     [
      "Bên ngoài(External CSS)",
      "Viết trong tệp .css riêng, liên kết bằng <link> ở <head>. Dùng chung cho nhiều trang.",
      "<link rel=\"stylesheet\" href=\"style.css\">hay @import \"style.css\";"
     ]
    ]
   },
   {
    "type": "text",
    "text": "⚠ Bẫy thi: Trong mã HTML/CSS chỉ dùng dấu nháy thẳng \" \", không dùng dấu nháy cong “ ” — dấu nháy cong làm trình duyệt không nhận thuộc tính."
   },
   {
    "type": "text",
    "text": "2. Thứ tự ưu tiên khi áp dụng các quy tắc CSS (từ cao xuống thấp)"
   },
   {
    "type": "table",
    "rows": [
     [
      "STT",
      "Quy tắc / Mức ưu tiên",
      "Giải thích & Trọng số",
      "Ví dụ minh họa"
     ],
     [
      "1",
      "!important",
      "Cao nhất trong các khai báo thông thường của tác giả trang, ghi đè cả Inline CSS (trừ khi Inline cũng có !important).",
      "p { color: red !important; }"
     ],
     [
      "2",
      "Inline CSS",
      "Viết trực tiếp trong thuộc tính style.",
      "<p style=\"color: blue;\">"
     ],
     [
      "3",
      "Trọng số CSS(Specificity)",
      "ID (#) > Class (.), lớp giả (:hover), thuộc tính ([type]) > Thẻ > (*) . Cách nhớ 100–10–1–0 chỉ là mẹo nhớ: trọng số so theo từng cột, KHÔNG cộng dồn thành số thập phân (11 class vẫn thua 1 id).",
      "#tieude thắng .mau thắng h2"
     ],
     [
      "4",
      "Thứ tự cuối cùng",
      "Cùng trọng số → quy tắc viết sau cùng (dòng dưới) thắng.",
      "p{color:green;}p{color:red;} → đỏ"
     ],
     [
      "5",
      "Kế thừa từ cha",
      "Thẻ con thừa hưởng một số thuộc tính (màu chữ, phông chữ…) từ thẻ cha khi không có khai báo riêng. Không phải thuộc tính nào cũng kế thừa (ví dụ border, margin, padding thì không).",
      "body{color:navy;}→ <p> bên trong màu navy"
     ],
     [
      "6",
      "Mặc định trình duyệt",
      "Thấp nhất, áp dụng khi không có khai báo CSS nào.",
      "Thẻ <h1> tự đậm, lớn;<a> tự gạch chân"
     ]
    ]
   },
   {
    "type": "text",
    "text": "⚠ Bẫy thi: @media KHÔNG phải một mức ưu tiên riêng đứng trên trọng số. @media chỉ là điều kiện (ví dụ @media print { ... } chỉ áp dụng khi in); khi điều kiện đúng, các quy tắc bên trong vẫn xét ưu tiên theo !important → Inline → trọng số → thứ tự viết như bình thường. Xếp @media ở vị trí 3 trên trọng số như một số tài liệu tóm tắt là sai chuẩn CSS và dễ làm mất điểm câu hỏi về thứ tự ưu tiên."
   },
   {
    "type": "text",
    "text": "3. Ví dụ so sánh thứ tự ưu tiên & Quy tắc “Cộng gộp – Ghi đè” giữa #id và .class"
   },
   {
    "type": "table",
    "rows": [
     [
      "Tình huống",
      "Đoạn mã minh họa",
      "Cách xét & Kết quả hiển thị"
     ],
     [
      "So sánh!important &Inline CSS",
      "<style>p { color: green; }.chu { color: orange; }#doan { color: blue; }p { color: red !important; }</style><p id=\"doan\" class=\"chu\" style=\"color: purple;\">Xin chào</p>",
      "• Có !important → hiển thị màu đỏ (cao nhất).• Nếu bỏ !important → hiển thị màu tím (vì Inline CSS thắng #id)."
     ],
     [
      "Cộng gộp –Ghi đè(#id và .class)",
      "<style>.tieude { color: yellow; font-weight: bold; }#tieude { color: red; font-style: italic; }</style><h2 id=\"tieude\" class=\"tieude\">Tin học</h2>",
      "• Trùng thuộc tính color → lấy #tieude (màu đỏ).• Không trùng → cộng gộp cả hai (in đậm + in nghiêng).→ Kết quả: chữ đỏ, in đậm, in nghiêng."
     ]
    ]
   }
  ],
  "topicIds": [
   "tin-chuyen-de-12f-web"
  ]
 },
 {
  "id": 5,
  "title": "Bổ sung html & css hay ra thi còn thiếu trong bản gốc",
  "blocks": [
   {
    "type": "text",
    "text": "★ Điểm hay ra thi 2025–2026 (đếm trên 170 đề thật, 3.220 câu — số lần xuất hiện của điểm kiến thức trong đề):"
   },
   {
    "type": "table",
    "rows": [
     [
      "★ Điểm kiến thức",
      "Bằng chứng đề thật 2025–2026",
      "Mức ưu tiên ôn"
     ],
     [
      "target=\"_blank\"",
      "21 câu / 21 đề",
      "Mục bổ sung hay ra nhất — thuộc chắc"
     ],
     [
      "<meta charset>",
      "19 câu / 18 đề",
      "Thuộc chắc vị trí trong <head>"
     ],
     [
      "Màu hex / rgb",
      "17 câu / 16 đề",
      "Nhớ dấu # và rgb(255, 0, 0)"
     ],
     [
      "Chú thích <!-- --> và /* */",
      "15 câu / 14 đề",
      "Phân biệt hai loại chú thích"
     ],
     [
      "Lớp giả :hover/:link/:visited/:active",
      "15 câu / 14 đề",
      "Nhớ thứ tự viết LVHA"
     ],
     [
      "Đường dẫn ../ (thư mục cha)",
      "13 câu / 12 đề",
      "Ra đều"
     ],
     [
      "<!DOCTYPE html>",
      "11 câu / 9 đề",
      "Học nhận biết"
     ],
     [
      "Bộ chọn * và [thuộc tính]",
      "7 câu / 7 đề",
      "Học nhận biết"
     ],
     [
      "float / position / opacity",
      "2 câu / 2 đề",
      "Ít ra, có thể ngoài SGK"
     ],
     [
      "Thực thể HTML (&nbsp;...)",
      "1 câu / 1 đề",
      "Rất ít ra"
     ],
     [
      "checked/selected, disabled/readonly, maxlength",
      "0 câu trong 170 đề",
      "Chưa thấy ra thi — học nhận biết, không đào sâu"
     ]
    ]
   },
   {
    "type": "text",
    "text": "1. Cấu trúc trang, chú thích và kí tự đặc biệt"
   },
   {
    "type": "table",
    "rows": [
     [
      "Mục",
      "Cú pháp / Ý nghĩa",
      "Lưu ý tránh bẫy"
     ],
     [
      "<!DOCTYPE html>",
      "Khai báo tài liệu HTML5, đặt ở dòng đầu tiên, trước <html>.",
      "Không phải thẻ HTML, không có thẻ đóng."
     ],
     [
      "<!-- ... -->",
      "Chú thích trong HTML, trình duyệt không hiển thị.",
      "Phân biệt chú thích CSS: /* ... */. Đừng nhầm hai loại."
     ],
     [
      "&nbsp;",
      "Khoảng trắng không ngắt dòng.",
      "Gõ nhiều dấu cách thường trong HTML chỉ hiển thị 1 khoảng trắng."
     ],
     [
      "&lt; &gt; &amp;",
      "Hiển thị kí tự < , > , & trên trang.",
      "Muốn hiện chữ “<p>” trên trang phải viết &lt;p&gt;."
     ],
     [
      "<mark>",
      "Đánh dấu, tô sáng đoạn văn bản.",
      "Hay bị bỏ sót khi liệt kê thẻ định dạng."
     ],
     [
      "<strong> / <em>",
      "Nhấn mạnh nội dung (ý nghĩa ngữ nghĩa) + hiển thị đậm/nghiêng.",
      "<b>/<i> chỉ là trình bày; đề hỏi “thẻ nhấn mạnh” thì chọn strong/em."
     ]
    ]
   },
   {
    "type": "text",
    "text": "2. Liên kết, danh sách và bảng — thuộc tính hay hỏi"
   },
   {
    "type": "table",
    "rows": [
     [
      "Thuộc tính",
      "Dùng ở",
      "Ý nghĩa / Bẫy"
     ],
     [
      "target=\"_blank\"",
      "<a>",
      "Mở liên kết ở tab/cửa sổ mới. Mặc định _self mở ngay tại tab hiện tại."
     ],
     [
      "start",
      "<ol start=\"5\">",
      "Danh sách có thứ tự bắt đầu đánh số từ 5."
     ],
     [
      "type (của <ol>/<ul>)",
      "<ol type=\"A\">, <ul type=\"square\">",
      "Kiểu đánh số/kí hiệu đầu mục. Đừng nhầm với type của <input>."
     ],
     [
      "border (của <table>)",
      "<table border=\"1\">",
      "Độ dày đường viền bảng (cách cũ; CSS border là cách hiện đại)."
     ],
     [
      "colspan / rowspan",
      "<td>, <th>",
      "colspan gộp cột (ngang), rowspan gộp dòng (dọc) — cặp hay bị đảo ngược nhất."
     ],
     [
      "alt",
      "<img>",
      "Văn bản thay thế khi ảnh lỗi và cho trình đọc màn hình; không phải chú thích dưới ảnh."
     ],
     [
      "controls",
      "<audio>, <video>",
      "Hiện thanh điều khiển phát/dừng. Thiếu controls thì người dùng khó điều khiển."
     ],
     [
      "autoplay / loop / muted",
      "<audio>, <video>",
      "Tự phát / phát lặp / tắt tiếng. Trình duyệt thường chặn autoplay có tiếng."
     ]
    ]
   },
   {
    "type": "text",
    "text": "3. Biểu mẫu — thuộc tính trạng thái hay bị bẫy"
   },
   {
    "type": "table",
    "rows": [
     [
      "Thuộc tính / type",
      "Ý nghĩa",
      "Lưu ý"
     ],
     [
      "type=\"reset\"",
      "Nút đưa biểu mẫu về giá trị ban đầu.",
      "Khác submit (gửi đi). Cặp submit/reset hay ra thi."
     ],
     [
      "type=\"button\"",
      "Nút bấm thường, không tự gửi biểu mẫu.",
      "<button> không ghi type trong form mặc định là submit."
     ],
     [
      "checked",
      "Radio/checkbox được chọn sẵn khi tải trang.",
      "Với radio cùng name, chỉ một nút checked có hiệu lực cuối."
     ],
     [
      "selected",
      "<option> được chọn sẵn trong <select>.",
      "Phân biệt checked (ô chọn) và selected (danh sách thả xuống)."
     ],
     [
      "disabled",
      "Phần tử bị vô hiệu hoá, không nhập/chọn được, dữ liệu không gửi đi.",
      "Khác readonly."
     ],
     [
      "readonly",
      "Chỉ đọc, không sửa được nhưng dữ liệu vẫn gửi đi.",
      "Cặp disabled/readonly là bẫy kinh điển."
     ],
     [
      "maxlength / min / max / step",
      "Giới hạn độ dài kí tự / giá trị nhỏ nhất, lớn nhất, bước nhảy.",
      "min/max dùng cho number, date…; maxlength cho text/password."
     ],
     [
      "for (của <label>)",
      "<label for=\"hoten\"> gắn với <input id=\"hoten\">.",
      "Bấm vào nhãn sẽ đưa con trỏ vào đúng ô nhập."
     ],
     [
      "value (của radio/checkbox)",
      "Giá trị gửi đi khi mục được chọn.",
      "Chữ hiển thị bên cạnh không phải giá trị gửi đi."
     ]
    ]
   },
   {
    "type": "text",
    "text": "4. CSS — đơn vị, màu sắc và thuộc tính còn thiếu"
   },
   {
    "type": "table",
    "rows": [
     [
      "Mục",
      "Nội dung cốt lõi",
      "Ví dụ / Bẫy"
     ],
     [
      "Đơn vị độ dài",
      "px: điểm ảnh; %: theo phần tử cha; em: theo cỡ chữ phần tử cha/hiện tại; rem: theo cỡ chữ gốc.",
      "font-size: 120%; width: 50%;"
     ],
     [
      "Màu sắc",
      "Tên màu (red), mã hex #RRGGBB, rgb(r, g, b).",
      "#FF0000 = rgb(255, 0, 0) = red. Thiếu dấu # là sai."
     ],
     [
      "background-image",
      "Ảnh nền: background-image: url(\"anh.jpg\");",
      "Phân biệt background-color (màu nền)."
     ],
     [
      "background-repeat / background-size",
      "Lặp ảnh nền / kích thước ảnh nền (cover, contain).",
      "no-repeat: không lặp."
     ],
     [
      "list-style-type",
      "Kiểu kí hiệu đầu mục danh sách: disc, circle, square, none…",
      "list-style: none bỏ kí hiệu đầu mục."
     ],
     [
      "border-radius",
      "Bo góc phần tử.",
      "border-radius: 10px; 50% tạo hình tròn/ô-van."
     ],
     [
      "text-align: justify",
      "Căn đều hai bên.",
      "left / right / center / justify."
     ],
     [
      "float / clear",
      "Đẩy phần tử sang trái/phải, nội dung chảy quanh; clear ngắt dòng chảy.",
      "float: left; (ngoài SGK có thể chỉ ở mức nhận biết — cân nhắc khi ôn sâu)."
     ],
     [
      "position",
      "static (mặc định), relative, absolute, fixed.",
      "fixed cố định theo cửa sổ trình duyệt khi cuộn trang."
     ],
     [
      "display: inline-block",
      "Nằm cùng dòng như inline nhưng đặt được width/height như block.",
      "Bổ sung cho block/inline/none ở Phần 3."
     ],
     [
      "opacity",
      "Độ mờ của phần tử, từ 0 (trong suốt) đến 1 (đặc).",
      "opacity: 0 vẫn chiếm chỗ, khác display: none."
     ],
     [
      "Bộ chọn * và [thuộc tính]",
      "* chọn mọi phần tử; input[type=\"text\"] chọn theo thuộc tính.",
      "Trọng số: * bằng 0; [type] ngang class."
     ],
     [
      "div .mau / div.mau",
      "div .mau: phần tử class mau nằm trong div. div.mau: chính thẻ div có class mau.",
      "Dấu cách hay không có dấu cách cho kết quả khác hẳn."
     ]
    ]
   },
   {
    "type": "text",
    "text": "Câu mẫu tự soạn: Cho CSS: .a {color: red;} #b {color: blue;} p {color: green;} và thẻ <p id=\"b\" class=\"a\">Tin</p>. Màu hiển thị là xanh dương vì #id có trọng số cao nhất trong ba bộ chọn."
   },
   {
    "type": "text",
    "text": "⚠ Bẫy thi: Một số mục ở Phần 5 (float, position, opacity, bộ chọn thuộc tính, em/rem) có thể nằm ngoài phạm vi SGK Tin học 12 THUD Kết nối tri thức hoặc chỉ ở mức giới thiệu. Học để nhận biết khi gặp trong đề, không cần đào sâu như phần cốt lõi."
   }
  ],
  "topicIds": [
   "tin-chuyen-de-12f-web",
   "tin-chuyen-de-12e-web"
  ]
 },
 {
  "id": 6,
  "title": "Trí tuệ nhân tạo (chủ đề 1 – 12a)",
  "blocks": [
   {
    "type": "text",
    "text": "★ Điểm hay ra thi 2025–2026 (đếm trên 170 đề thật, 3.220 câu — số lần xuất hiện của điểm kiến thức trong đề):"
   },
   {
    "type": "table",
    "rows": [
     [
      "★ Điểm kiến thức",
      "Bằng chứng đề thật 2025–2026",
      "Mức ưu tiên ôn"
     ],
     [
      "Khái niệm và đặc trưng AI",
      "350 câu / 117 đề (câu AI nói chung)",
      "Nền tảng của cả phần"
     ],
     [
      "Xử lí ngôn ngữ tự nhiên, chatbot, trợ lí ảo",
      "96 câu / 70 đề; 5 câu trong 2 đề chính thức 2026",
      "Hay ra nhất trong các nhánh AI"
     ],
     [
      "Học máy (machine learning)",
      "68 câu / 56 đề",
      "Nhớ: học máy là nhánh của AI"
     ],
     [
      "Thị giác máy tính, nhận dạng",
      "65 câu / 51 đề",
      "Ra đều"
     ],
     [
      "Robot, hệ chuyên gia, cảm biến",
      "65 câu / 47 đề",
      "Nhớ ASIMO của Honda, MYCIN"
     ],
     [
      "Ứng dụng AI (y tế, giáo dục, giao thông...)",
      "46 câu / 37 đề",
      "Ra đều"
     ],
     [
      "AI hẹp/yếu – AI rộng/mạnh",
      "23 câu / 18 đề",
      "Học nhận biết"
     ],
     [
      "AI tạo sinh",
      "17 câu / 15 đề",
      "Xu hướng tăng — nắm khái niệm"
     ],
     [
      "Cảnh báo đạo đức, an ninh AI",
      "7 câu / 5 đề",
      "Ít ra"
     ],
     [
      "John McCarthy, Dartmouth, Turing",
      "1 câu / 1 đề",
      "Rất ít ra — không cần học thuộc năm tháng"
     ]
    ]
   },
   {
    "type": "table",
    "rows": [
     [
      "Nội dung",
      "Kiến thức cốt lõi",
      "Bẫy / Ví dụ"
     ],
     [
      "Khái niệm AI",
      "Trí tuệ nhân tạo là ngành khoa học nghiên cứu chế tạo máy móc có khả năng thực hiện các công việc trí tuệ của con người: suy luận, khái quát hoá, ra quyết định… Thuật ngữ AI do John McCarthy đề xuất năm 1955, hội nghị Dartmouth 1956.",
      "Đừng nhầm AI với tự động hoá thông thường theo chương trình cố định."
     ],
     [
      "Đặc trưng nhận biết AI",
      "Khả năng học; khả năng suy luận; khả năng nhận thức (qua cảm biến); hiểu ngôn ngữ; giải quyết vấn đề.",
      "Hệ chuyên gia MYCIN: ví dụ kinh điển về suy luận."
     ],
     [
      "Phân loại AI",
      "AI hẹp/yếu (ANI): làm tốt một việc cụ thể (nhận dạng khuôn mặt, trợ lí ảo, chatbot). AI rộng/mạnh (AGI): trí tuệ ngang con người ở nhiều lĩnh vực — chưa đạt được.",
      "ChatGPT hiện nay vẫn là AI hẹp dù làm được nhiều việc."
     ],
     [
      "Bài kiểm tra Turing",
      "Máy được coi là có trí tuệ nếu người hỏi không phân biệt được đang trao đổi với máy hay người.",
      "Không phải bài kiểm tra tốc độ tính toán."
     ],
     [
      "Lĩnh vực nghiên cứu",
      "Học máy; thị giác máy tính; xử lí ngôn ngữ tự nhiên; AI tạo sinh.",
      "Học máy là một nhánh của AI, không đồng nghĩa với AI."
     ],
     [
      "Ứng dụng",
      "Giáo dục (cá nhân hoá học tập), y tế (chẩn đoán bệnh), sản xuất – nông nghiệp, giao thông, tài chính, trợ lí ảo, nhận dạng tiếng nói/khuôn mặt/chữ viết tay.",
      "ASIMO là robot của Honda."
     ],
     [
      "Cảnh báo",
      "Đạo đức và tính đúng đắn (dữ liệu huấn luyện lệch), an ninh mạng (giả giọng, lừa đảo), quyền riêng tư dữ liệu, thay thế việc làm.",
      "AI có thể đưa thông tin sai nhưng trình bày rất tự tin — phải kiểm chứng."
     ]
    ]
   },
   {
    "type": "text",
    "text": "Câu mẫu tự soạn: Ứng dụng nào sau đây thể hiện khả năng học của AI? A. Máy tính bỏ túi cộng hai số. B. Hệ thống gợi ý video càng dùng càng đúng sở thích. C. Đèn giao thông chuyển màu theo chu kì cố định. D. Máy in in tài liệu. → Đáp án B."
   }
  ],
  "topicIds": [
   "tin-ai-tri-tue-nhan-tao"
  ]
 },
 {
  "id": 7,
  "title": "Mạng máy tính và internet (chủ đề 2)",
  "blocks": [
   {
    "type": "text",
    "text": "★ Điểm hay ra thi 2025–2026 (đếm trên 170 đề thật, 3.220 câu — số lần xuất hiện của điểm kiến thức trong đề):"
   },
   {
    "type": "table",
    "rows": [
     [
      "★ Điểm kiến thức",
      "Bằng chứng đề thật 2025–2026",
      "Mức ưu tiên ôn"
     ],
     [
      "LAN / WLAN / WAN",
      "245 câu / 107 đề",
      "Hay ra nhất phần Mạng"
     ],
     [
      "Router, định tuyến",
      "190 câu / 98 đề",
      "Phân biệt với switch, modem, AP"
     ],
     [
      "Switch",
      "186 câu / 97 đề",
      "Chuyển dữ liệu theo địa chỉ MAC trong LAN"
     ],
     [
      "Địa chỉ IP / IPv4",
      "146 câu / 86 đề",
      "Nhớ 32 bit, mỗi số 0–255"
     ],
     [
      "Access Point",
      "144 câu / 85 đề",
      "Điểm truy cập Wi-Fi vào LAN"
     ],
     [
      "Modem",
      "116 câu / 78 đề",
      "Điều chế/giải điều chế"
     ],
     [
      "Wi-Fi, Bluetooth, 4G/5G",
      "116 câu / 79 đề",
      "Ra đều"
     ],
     [
      "Giao thức mạng (khái niệm)",
      "112 câu / 77 đề",
      "Nền tảng"
     ],
     [
      "Gói tin, băng thông, tốc độ truyền",
      "78 câu / 59 đề",
      "Hay ra — xem mục bổ sung ở bảng 3 phần này"
     ],
     [
      "Chia sẻ thư mục/máy in, quyền truy cập",
      "56 câu / 46 đề",
      "Nhớ Read < Change < Full Control"
     ],
     [
      "TCP/IP",
      "54 câu / 47 đề",
      "Bộ giao thức nền tảng Internet"
     ],
     [
      "HTTP / HTTPS",
      "50 câu / 38 đề",
      "HTTPS có mã hoá"
     ],
     [
      "Card mạng, địa chỉ MAC",
      "32 câu / 27 đề",
      "Cặp bẫy MAC (vật lí) – IP (logic)"
     ],
     [
      "SMTP / POP3 / IMAP",
      "32 câu / 27 đề",
      "SMTP gửi, POP3/IMAP nhận"
     ],
     [
      "Máy chủ – máy khách",
      "25 câu / 19 đề",
      "Ra đều"
     ],
     [
      "Cáp xoắn đôi, UTP, RJ-45",
      "23 câu / 22 đề",
      "Học nhận biết"
     ],
     [
      "DNS, tên miền",
      "19 câu / 17 đề",
      "Tên miền → địa chỉ IP"
     ],
     [
      "Cáp quang",
      "18 câu / 16 đề",
      "Truyền bằng ánh sáng"
     ],
     [
      "DHCP, IP tĩnh/động",
      "18 câu / 14 đề",
      "Học nhận biết"
     ],
     [
      "FTP, mô hình topology",
      "16 và 14 câu",
      "Ít ra"
     ],
     [
      "IPv6",
      "4 câu / 4 đề",
      "Ít ra hơn IPv4 rất nhiều — nhớ 128 bit là đủ"
     ],
     [
      "URL (trong chuyên đề mạng)",
      "1 câu / 1 đề",
      "Ít ra ở phần Mạng"
     ],
     [
      "Gói tin (packet)",
      "Dữ liệu trên mạng được chia thành các gói tin; mỗi gói chứa một phần dữ liệu kèm địa chỉ nơi gửi, nơi nhận và thông tin kiểm soát để lắp ráp lại đúng thứ tự ở máy đích.",
      "Đề hay hỏi vì sao chia gói: truyền hiệu quả, gói lỗi chỉ gửi lại gói đó."
     ],
     [
      "Băng thông và tốc độ truyền",
      "Băng thông là lượng dữ liệu tối đa truyền được trong một đơn vị thời gian (bit/giây: Mbps, Gbps); tốc độ thực tế còn phụ thuộc thiết bị, khoảng cách và số người dùng chung.",
      "Phân biệt bit (b) và byte (B): 8 bit = 1 byte, đường truyền 80 Mbps tải tối đa khoảng 10 MB/s."
     ]
    ]
   },
   {
    "type": "text",
    "text": "1. Khái niệm và phân loại mạng"
   },
   {
    "type": "table",
    "rows": [
     [
      "Nội dung",
      "Kiến thức cốt lõi",
      "Bẫy / Ví dụ"
     ],
     [
      "Mạng máy tính",
      "Tập hợp các máy tính và thiết bị được kết nối để chia sẻ tài nguyên (dữ liệu, máy in, đường truyền) và trao đổi thông tin.",
      "Hai máy nối nhau để chia sẻ máy in đã là một mạng."
     ],
     [
      "LAN / WLAN",
      "LAN: mạng cục bộ trong phạm vi nhỏ (phòng, toà nhà). WLAN: LAN không dây dùng sóng điện từ (Wi-Fi).",
      "Wi-Fi là công nghệ của WLAN, không phải tên của Internet."
     ],
     [
      "WAN / Internet",
      "WAN: mạng diện rộng nối các LAN ở xa nhau. Internet là mạng WAN lớn nhất, toàn cầu.",
      "Internet không thuộc sở hữu của một tổ chức duy nhất."
     ],
     [
      "Máy chủ – máy khách",
      "Server cung cấp dịch vụ/tài nguyên; client gửi yêu cầu và sử dụng dịch vụ.",
      "Một máy có thể vừa là client vừa là server tuỳ dịch vụ."
     ]
    ]
   },
   {
    "type": "text",
    "text": "2. Thiết bị mạng thông dụng"
   },
   {
    "type": "table",
    "rows": [
     [
      "Thiết bị",
      "Chức năng",
      "Bẫy phân biệt"
     ],
     [
      "Switch",
      "Kết nối các thiết bị trong cùng mạng LAN bằng cáp, chuyển dữ liệu tới đúng cổng dựa trên địa chỉ MAC.",
      "Switch không cấp địa chỉ IP (trừ loại đặc biệt), không nối các mạng khác nhau."
     ],
     [
      "Access Point (AP)",
      "Điểm truy cập không dây: nối thiết bị Wi-Fi vào mạng có dây LAN.",
      "AP khác router: AP thường không định tuyến giữa các mạng."
     ],
     [
      "Router",
      "Định tuyến: nối các mạng khác nhau (ví dụ LAN nhà với Internet), chọn đường đi cho gói tin dựa trên địa chỉ IP.",
      "Router gia đình thường tích hợp cả switch + AP + DHCP."
     ],
     [
      "Modem",
      "Điều chế/giải điều chế: chuyển tín hiệu số của máy tính thành tín hiệu truyền trên đường dây của nhà mạng và ngược lại.",
      "Modem ≠ router, dù thiết bị gia đình hay gộp chung."
     ],
     [
      "Card mạng (NIC)",
      "Phần cứng giúp máy tính kết nối mạng, có địa chỉ MAC duy nhất.",
      "MAC là địa chỉ vật lí, IP là địa chỉ logic — cặp bẫy số một."
     ],
     [
      "Cáp xoắn đôi (UTP/STP)",
      "Cáp đồng xoắn từng cặp, đầu nối RJ-45, chuẩn CAT 5e/CAT 6.",
      "UTP không chống nhiễu bằng STP nhưng phổ biến, rẻ."
     ],
     [
      "Cáp quang",
      "Truyền bằng ánh sáng (laser/LED) qua lõi sợi thuỷ tinh, tốc độ cao, khoảng cách xa, chống nhiễu điện từ.",
      "Cáp quang không truyền tín hiệu điện."
     ]
    ]
   },
   {
    "type": "text",
    "text": "3. Giao thức mạng, địa chỉ IP và DNS"
   },
   {
    "type": "table",
    "rows": [
     [
      "Nội dung",
      "Kiến thức cốt lõi",
      "Bẫy / Ví dụ"
     ],
     [
      "Giao thức mạng",
      "Tập hợp quy tắc quy định cách trao đổi dữ liệu giữa các thiết bị trên mạng.",
      "Không có giao thức chung, các thiết bị không “hiểu” nhau."
     ],
     [
      "TCP/IP",
      "Bộ giao thức nền tảng của Internet. IP lo địa chỉ và định tuyến gói tin; TCP lo chia dữ liệu, đảm bảo truyền tin cậy, đúng thứ tự.",
      "TCP/IP là bộ giao thức, không phải một giao thức đơn lẻ."
     ],
     [
      "HTTP / HTTPS",
      "Giao thức truyền siêu văn bản trên web; HTTPS có mã hoá bảo mật.",
      "HTTPS bảo mật nội dung truyền, không đảm bảo trang web là thật."
     ],
     [
      "SMTP / POP3 / IMAP",
      "SMTP gửi thư điện tử; POP3/IMAP nhận thư.",
      "SMTP là gửi, đừng chọn SMTP khi hỏi nhận thư."
     ],
     [
      "FTP",
      "Giao thức truyền tệp.",
      "Phân biệt với HTTP (xem trang web)."
     ],
     [
      "IPv4",
      "Địa chỉ 32 bit, viết dạng 4 số thập phân 0–255 cách nhau dấu chấm (ví dụ 192.168.1.1), khoảng 4,3 tỉ địa chỉ.",
      "Mỗi số không vượt quá 255."
     ],
     [
      "IPv6",
      "Địa chỉ 128 bit, viết dạng thập lục phân, số địa chỉ 2^128, ra đời vì IPv4 cạn kiệt.",
      "IPv6 dài hơn IPv4, không phải “nhanh hơn” về bản chất."
     ],
     [
      "DNS",
      "Hệ thống tên miền: chuyển tên miền dễ nhớ (example.com) thành địa chỉ IP để máy tính kết nối.",
      "DNS không lưu trữ trang web."
     ],
     [
      "URL",
      "Địa chỉ tài nguyên trên web: giao thức://tên miền/đường dẫn.",
      "Phân biệt tên miền với địa chỉ IP."
     ],
     [
      "DHCP",
      "Cấp phát địa chỉ IP tự động cho thiết bị khi vào mạng.",
      "IP tĩnh do người quản trị gán cố định."
     ]
    ]
   },
   {
    "type": "text",
    "text": "4. Thực hành kết nối và chia sẻ tài nguyên"
   },
   {
    "type": "table",
    "rows": [
     [
      "Việc",
      "Điểm cốt lõi",
      "Bẫy"
     ],
     [
      "Kết nối Wi-Fi / cáp",
      "PC nối AP qua Wi-Fi hoặc nối switch bằng cáp UTP đầu RJ-45; điện thoại vào Wi-Fi hoặc dữ liệu di động 4G/5G.",
      "Có sóng Wi-Fi chưa chắc có Internet (mất đường truyền nhà mạng)."
     ],
     [
      "Chia sẻ thư mục",
      "Properties → Sharing → Advanced Sharing, cấp quyền cho người dùng/nhóm.",
      "Ba mức quyền: Read (chỉ đọc) < Change (đọc, sửa, xoá) < Full Control (toàn quyền)."
     ],
     [
      "Chia sẻ máy in",
      "Máy in nối với một máy tính hoặc nối trực tiếp vào mạng, các máy khác in qua mạng LAN.",
      "Máy chủ in tắt thì các máy khác không in được (trừ máy in mạng độc lập)."
     ]
    ]
   },
   {
    "type": "text",
    "text": "Câu mẫu tự soạn: Thiết bị nào chuyển dữ liệu trong mạng LAN tới đúng máy đích dựa trên địa chỉ MAC? A. Modem. B. Switch. C. Access Point. D. Router. → Đáp án B."
   }
  ],
  "topicIds": [
   "tin-cd3-thiet-bi-mang",
   "tin-12b-bai-4-giao-thuc-mang"
  ]
 },
 {
  "id": 8,
  "title": "Đạo đức, pháp luật & văn hoá số (chủ đề 3)",
  "blocks": [
   {
    "type": "text",
    "text": "★ Điểm hay ra thi 2025–2026 (đếm trên 170 đề thật, 3.220 câu — số lần xuất hiện của điểm kiến thức trong đề):"
   },
   {
    "type": "table",
    "rows": [
     [
      "★ Điểm kiến thức",
      "Bằng chứng đề thật 2025–2026",
      "Mức ưu tiên ôn"
     ],
     [
      "Quyền riêng tư, thông tin cá nhân",
      "91 câu / 66 đề",
      "Hay ra nhất phần này — xem dòng bổ sung trong bảng"
     ],
     [
      "Tin giả, kiểm chứng thông tin",
      "29 câu / 25 đề",
      "Ra đều"
     ],
     [
      "Luật An ninh mạng, pháp luật",
      "28 câu / 26 đề",
      "Nắm hành vi bị nghiêm cấm"
     ],
     [
      "Ưu điểm/hạn chế giao tiếp qua mạng",
      "28 câu / 23 đề",
      "Bẫy trộn ưu điểm vào hạn chế"
     ],
     [
      "Lừa đảo, phishing, OTP",
      "26 câu / 24 đề",
      "Không cung cấp OTP cho bất kì ai"
     ],
     [
      "Mật khẩu, xác minh 2 bước",
      "22 câu / 18 đề",
      "Ra đều"
     ],
     [
      "Bản quyền số",
      "18 câu / 17 đề",
      "Ra đều"
     ],
     [
      "Mã độc, virus, tường lửa",
      "12 câu / 12 đề",
      "Học nhận biết"
     ],
     [
      "Văn hoá ứng xử, quy tắc ứng xử",
      "4 câu / 4 đề",
      "Ít ra"
     ],
     [
      "Cơ quan quản lí (Bộ Công an)",
      "0 câu trong 170 đề",
      "Chưa thấy ra thi — học nhận biết"
     ]
    ]
   },
   {
    "type": "table",
    "rows": [
     [
      "Nội dung",
      "Kiến thức cốt lõi",
      "Bẫy / Ví dụ"
     ],
     [
      "Lừa đảo qua mạng (phishing)",
      "Giả mạo trang web, email, tin nhắn của tổ chức uy tín để lấy cắp thông tin cá nhân, mật khẩu, mã OTP, tiền.",
      "Dấu hiệu: địa chỉ web lạ, thúc giục gấp, yêu cầu OTP/mật khẩu. Không bao giờ cung cấp OTP cho bất kì ai."
     ],
     [
      "Bảo vệ tài khoản",
      "Mật khẩu mạnh, riêng cho từng tài khoản; bật xác minh 2 bước; kiểm tra địa chỉ trang trước khi đăng nhập.",
      "Xác minh 2 bước giảm rủi ro nhưng không thay thế cảnh giác."
     ],
     [
      "Bản quyền số",
      "Không sao chép, phát tán phần mềm, nhạc, phim, tài liệu có bản quyền khi chưa được phép; trích dẫn nguồn khi sử dụng.",
      "“Tải miễn phí trên mạng” không đồng nghĩa hợp pháp."
     ],
     [
      "Luật An ninh mạng",
      "Nghiêm cấm đăng tải thông tin sai sự thật, xúc phạm danh dự, xâm phạm quyền riêng tư, phát tán mã độc… trên không gian mạng.",
      "Cơ quan quản lí nhà nước về an ninh mạng là Bộ Công an."
     ],
     [
      "Văn hoá ứng xử",
      "“Thế giới ảo, cuộc sống thực”: tôn trọng người khác, tôn trọng quyền riêng tư, kiểm chứng thông tin trước khi chia sẻ, chịu trách nhiệm với lời nói của mình.",
      "Bộ quy tắc ứng xử trên mạng xã hội (Quyết định 874/QĐ-BTTTT): tôn trọng, trách nhiệm, an toàn, lành mạnh."
     ],
     [
      "Ưu điểm giao tiếp mạng",
      "Mọi lúc mọi nơi, mở rộng kết nối, tiết kiệm chi phí, lưu trữ và tra cứu lại được.",
      "—"
     ],
     [
      "Hạn chế giao tiếp mạng",
      "Thiếu ngôn ngữ hình thể, dễ hiểu nhầm, nghiện Internet, nguy cơ rò rỉ dữ liệu, bắt nạt trên mạng, phụ thuộc công nghệ.",
      "Câu hỏi Đúng/Sai hay trộn ưu điểm vào danh sách hạn chế."
     ],
     [
      "Ứng xử nhân văn",
      "Đồng cảm, lan toả việc tốt, phê phán hành vi xấu một cách văn minh, không “ném đá” tập thể.",
      "Chia sẻ thông tin chưa kiểm chứng dù ý tốt vẫn có thể gây hại."
     ],
     [
      "Quyền riêng tư và thông tin cá nhân",
      "Thông tin cá nhân (họ tên, ngày sinh, số CCCD, số điện thoại, vị trí, hình ảnh...) cần được bảo vệ: chỉ chia sẻ khi thật cần thiết, kiểm tra quyền riêng tư của ứng dụng/mạng xã hội, không đăng giấy tờ tuỳ thân lên mạng.",
      "Điểm hay ra nhất của Phần 8 trong đề thật (91 câu / 66 đề). Thu thập, mua bán, phát tán thông tin cá nhân của người khác khi chưa được phép là vi phạm pháp luật."
     ]
    ]
   },
   {
    "type": "text",
    "text": "Câu mẫu tự soạn: Hành vi nào vi phạm pháp luật trên không gian mạng? A. Chia sẻ bài học có ghi nguồn. B. Đăng thông tin sai sự thật gây hoang mang. C. Báo cáo tài khoản lừa đảo. D. Đặt mật khẩu mạnh. → Đáp án B."
   }
  ],
  "topicIds": [
   "tin-dao-duc-phap-luat-so"
  ]
 },
 {
  "id": 9,
  "title": "Hướng nghiệp với tin học, thiết bị số và google sites (chủ đề 5–7)",
  "blocks": [
   {
    "type": "text",
    "text": "★ Điểm hay ra thi 2025–2026 (đếm trên 170 đề thật, 3.220 câu — số lần xuất hiện của điểm kiến thức trong đề):"
   },
   {
    "type": "table",
    "rows": [
     [
      "★ Điểm kiến thức",
      "Bằng chứng đề thật 2025–2026",
      "Mức ưu tiên ôn"
     ],
     [
      "Kĩ thuật viên CNTT (sửa chữa, bảo trì)",
      "115 câu / 80 đề",
      "Hay ra nhất phần Hướng nghiệp"
     ],
     [
      "Quản trị mạng và hệ thống",
      "72 câu / 62 đề",
      "Phân biệt với an toàn thông tin"
     ],
     [
      "Ngành học, đào tạo CNTT",
      "69 câu / 56 đề",
      "Gắn nghề với ngành học"
     ],
     [
      "Kĩ sư an toàn thông tin",
      "46 câu / 38 đề",
      "Ra đều"
     ],
     [
      "Header / Footer / Menu trang web",
      "34 câu / 34 đề",
      "Cấu trúc trang web hay ra"
     ],
     [
      "Mobirise, phần mềm tạo trang web",
      "26 câu / 26 đề",
      "Mobirise ngoại tuyến, Google Sites trực tuyến"
     ],
     [
      "Xuất bản (Publish) / xem trước (Preview)",
      "16 câu / 15 đề",
      "Chưa xuất bản thì người ngoài chưa xem được"
     ],
     [
      "Google Sites",
      "13 câu / 13 đề",
      "Ra đều nhưng ít hơn Mobirise"
     ],
     [
      "Thiết bị số, HDMI, chia sẻ màn hình",
      "2 câu / 2 đề",
      "Ít ra trong đề đã phân tích"
     ],
     [
      "Tên miền, hosting",
      "2 câu / 2 đề",
      "Ít ra"
     ],
     [
      "Trang tĩnh / trang động",
      "1 câu / 1 đề",
      "Rất ít ra"
     ]
    ]
   },
   {
    "type": "text",
    "text": "1. Ba nhóm nghề dịch vụ và quản trị (12G)"
   },
   {
    "type": "table",
    "rows": [
     [
      "Nghề",
      "Công việc chính",
      "Kiến thức – kĩ năng / Ngành học"
     ],
     [
      "Kĩ thuật viên CNTT (sửa chữa, bảo trì máy tính)",
      "Lắp ráp, sửa chữa phần cứng; cài đặt hệ điều hành, phần mềm; hỗ trợ người dùng; khôi phục dữ liệu, xử lí phần mềm độc hại.",
      "Phần cứng, hệ điều hành, mạng LAN. Ngành: Kĩ thuật máy tính, Công nghệ thông tin."
     ],
     [
      "Quản trị mạng và hệ thống",
      "Thiết kế, vận hành, giám sát mạng và máy chủ; đảm bảo hiệu năng, độ ổn định; quản lí tài khoản, phân quyền.",
      "Mạng máy tính, hệ điều hành máy chủ, bảo mật cơ bản. Ngành: Mạng máy tính và truyền thông dữ liệu."
     ],
     [
      "Kĩ sư an toàn thông tin (bảo mật hệ thống)",
      "Triển khai giải pháp an ninh (tường lửa, phát hiện xâm nhập), tìm và vá lỗ hổng, ứng phó tấn công mạng.",
      "An ninh mạng, mật mã, pháp luật liên quan. Ngành: An toàn thông tin."
     ]
    ]
   },
   {
    "type": "text",
    "text": "⚠ Bẫy thi: Phân biệt: quản trị mạng lo kết nối và hiệu năng đường truyền; quản trị hệ thống lo máy chủ, dịch vụ, tài khoản; an toàn thông tin lo phòng chống tấn công và bảo vệ dữ liệu. Ba nghề hay bị trộn trong một câu Đúng/Sai."
   },
   {
    "type": "text",
    "text": "2. Thực hành kết nối thiết bị số (Bài 22)"
   },
   {
    "type": "table",
    "rows": [
     [
      "Nội dung",
      "Kiến thức cốt lõi",
      "Bẫy"
     ],
     [
      "Kết nối PC với thiết bị số",
      "Điện thoại, ti vi thông minh, vòng đeo tay thông minh, thiết bị thực tại ảo kết nối qua Wi-Fi, Bluetooth, cáp USB/HDMI.",
      "Bluetooth phạm vi ngắn, tốc độ thấp hơn Wi-Fi; HDMI truyền cả hình và tiếng."
     ],
     [
      "Chia sẻ màn hình / dữ liệu",
      "Chiếu màn hình điện thoại lên ti vi, đồng bộ dữ liệu vòng đeo tay với ứng dụng trên điện thoại.",
      "Cần cùng mạng Wi-Fi với nhiều tính năng chiếu không dây."
     ]
    ]
   },
   {
    "type": "text",
    "text": "3. Tạo trang web bằng Google Sites (Bài 23–28) và phần mềm tạo trang web (12E)"
   },
   {
    "type": "table",
    "rows": [
     [
      "Nội dung",
      "Kiến thức cốt lõi",
      "Bẫy"
     ],
     [
      "Google Sites",
      "Tạo trang web trực quan kéo – thả, không cần viết mã; chèn văn bản, hình ảnh, video, biểu mẫu, nhúng nội dung; cộng tác và xuất bản lên Internet.",
      "Google Sites là phần mềm tạo web trực tuyến; Mobirise là phần mềm ngoại tuyến cài trên máy."
     ],
     [
      "Cấu trúc trang web",
      "Đầu trang (Header), thân trang (Body), chân trang (Footer), thanh điều hướng (Menu), trang chủ (Home).",
      "Menu giúp di chuyển giữa các trang, không phải nội dung chính."
     ],
     [
      "Quy trình tạo website",
      "Xác định mục đích → thiết kế cấu trúc/nội dung → tạo trang → xem trước, kiểm thử trên nhiều thiết bị → xuất bản.",
      "Xem trước (Preview) khác xuất bản (Publish): chưa xuất bản thì người ngoài chưa xem được."
     ],
     [
      "Tên miền và hosting",
      "Tên miền (domain) là địa chỉ dễ nhớ của website; hosting là nơi lưu trữ tệp của website trên máy chủ.",
      "Có tên miền mà không có hosting thì website chưa hoạt động được."
     ],
     [
      "Trang web tĩnh",
      "Nội dung cố định, mọi người xem giống nhau; tệp HTML/CSS/JS.",
      "Phân biệt trang động (nội dung thay đổi theo người dùng, cần CSDL)."
     ]
    ]
   }
  ],
  "topicIds": [
   "tin-huong-nghiep-dich-vu",
   "tin-bai-22-thiet-bi-so",
   "tin-bai-23-28-tao-trang-web",
   "tin-chuyen-de-12e-web"
  ]
 },
 {
  "id": 10,
  "title": "Cơ sở dữ liệu quan hệ và sql (chủ đề 6 – 11f)",
  "blocks": [
   {
    "type": "text",
    "text": "★ Điểm hay ra thi 2025–2026 (đếm trên 170 đề thật, 3.220 câu — số lần xuất hiện của điểm kiến thức trong đề):"
   },
   {
    "type": "table",
    "rows": [
     [
      "★ Điểm kiến thức",
      "Bằng chứng đề thật 2025–2026",
      "Mức ưu tiên ôn"
     ],
     [
      "Khái niệm CSDL",
      "224 câu / 121 đề",
      "Nền tảng của cả phần"
     ],
     [
      "Khoá chính",
      "132 câu / 98 đề",
      "Không trùng, không rỗng — thuộc chắc"
     ],
     [
      "SELECT ... FROM",
      "103 câu / 84 đề",
      "Câu lệnh SQL hay ra nhất"
     ],
     [
      "Khoá ngoài, liên kết bảng",
      "94 câu / 76 đề",
      "Tham chiếu khoá chính bảng khác"
     ],
     [
      "WHERE (lọc điều kiện)",
      "89 câu / 76 đề",
      "Thuộc chắc"
     ],
     [
      "Truy vấn, truy xuất dữ liệu",
      "78 câu / 66 đề",
      "Ra đều"
     ],
     [
      "JOIN kết nối bảng",
      "67 câu / 61 đề",
      "Điều kiện ON khoá ngoài = khoá chính"
     ],
     [
      "CSDL tập trung / phân tán",
      "47 câu / 43 đề",
      "Ra đều"
     ],
     [
      "Bảng, hàng, cột, bản ghi, trường",
      "34 câu / 32 đề",
      "Thuật ngữ nền tảng"
     ],
     [
      "Hàm COUNT/SUM/AVG/MAX/MIN",
      "27 câu / 26 đề",
      "Ra đều"
     ],
     [
      "Hệ quản trị CSDL (DBMS)",
      "23 câu / 21 đề",
      "DBMS là phần mềm, CSDL là dữ liệu"
     ],
     [
      "Kiểu dữ liệu",
      "17 câu / 17 đề",
      "Số điện thoại lưu dạng xâu"
     ],
     [
      "Toàn vẹn, ràng buộc dữ liệu",
      "13 câu / 10 đề",
      "Học nhận biết"
     ],
     [
      "ORDER BY",
      "10 câu / 9 đề",
      "Ít ra hơn SELECT/WHERE nhiều"
     ],
     [
      "GROUP BY / HAVING",
      "8 câu / 8 đề",
      "Ít ra — nhớ WHERE lọc trước, HAVING lọc sau khi nhóm"
     ],
     [
      "INSERT / UPDATE / DELETE",
      "8 câu / 8 đề",
      "Ít ra — nhớ bẫy thiếu WHERE"
     ],
     [
      "DISTINCT",
      "3 câu / 3 đề",
      "Ít ra"
     ],
     [
      "Bài toán quản lí",
      "2 câu / 2 đề",
      "Ít ra"
     ],
     [
      "LIKE",
      "0 câu trong 170 đề",
      "Chưa thấy ra thi — học nhận biết"
     ]
    ]
   },
   {
    "type": "text",
    "text": "1. Khái niệm cơ bản"
   },
   {
    "type": "table",
    "rows": [
     [
      "Khái niệm",
      "Định nghĩa cốt lõi",
      "Bẫy phân biệt"
     ],
     [
      "Bài toán quản lí",
      "Lưu trữ, cập nhật (thêm, sửa, xoá) và khai thác thông tin phục vụ quản lí.",
      "Ba nhóm thao tác: cập nhật và khai thác là hai nhóm hay hỏi nhất."
     ],
     [
      "Cơ sở dữ liệu (CSDL)",
      "Tập hợp dữ liệu có tổ chức, lưu trữ trên máy tính, phục vụ nhiều người dùng/chương trình.",
      "Một tệp Excel đơn lẻ chưa hẳn là CSDL đúng nghĩa hệ thống."
     ],
     [
      "Hệ quản trị CSDL (DBMS)",
      "Phần mềm tạo lập, cập nhật, khai thác và bảo vệ CSDL (ví dụ MySQL, SQL Server, Access).",
      "DBMS là phần mềm; CSDL là dữ liệu — đừng đảo hai khái niệm."
     ],
     [
      "Hệ CSDL",
      "Gồm CSDL + hệ quản trị CSDL + các chương trình ứng dụng khai thác.",
      "—"
     ],
     [
      "CSDL tập trung / phân tán",
      "Tập trung: dữ liệu ở một máy chủ. Phân tán: dữ liệu chia ở nhiều máy chủ, vẫn khai thác như một thể thống nhất.",
      "Phân tán tăng độ sẵn sàng nhưng quản lí phức tạp hơn."
     ]
    ]
   },
   {
    "type": "text",
    "text": "2. CSDL quan hệ: bảng, khoá và ràng buộc"
   },
   {
    "type": "table",
    "rows": [
     [
      "Khái niệm",
      "Ý nghĩa",
      "Ví dụ / Bẫy"
     ],
     [
      "Bảng (table)",
      "Tổ chức dữ liệu theo hàng và cột; mỗi bảng lưu một loại đối tượng.",
      "Bảng HOCSINH, bảng LOP."
     ],
     [
      "Hàng (bản ghi/record)",
      "Một đối tượng cụ thể, gồm các giá trị của mọi cột.",
      "Một học sinh = một hàng."
     ],
     [
      "Cột (trường/field, thuộc tính)",
      "Một đặc điểm của đối tượng, có kiểu dữ liệu xác định.",
      "MaHS, HoTen, NgaySinh."
     ],
     [
      "Kiểu dữ liệu",
      "Số nguyên, số thực, xâu kí tự, ngày tháng, logic… quyết định giá trị được lưu và phép toán được làm.",
      "Số điện thoại nên lưu dạng xâu để giữ số 0 đầu."
     ],
     [
      "Khoá",
      "Tập thuộc tính xác định duy nhất một hàng trong bảng.",
      "—"
     ],
     [
      "Khoá chính (primary key)",
      "Khoá được chọn làm định danh chính: không trùng, không rỗng (NULL).",
      "MaHS là khoá chính; HoTen không thể vì trùng tên."
     ],
     [
      "Khoá ngoài (foreign key)",
      "Cột ở bảng này tham chiếu tới khoá chính của bảng khác, tạo liên kết giữa hai bảng.",
      "MaLop trong HOCSINH tham chiếu MaLop trong LOP."
     ],
     [
      "Toàn vẹn tham chiếu",
      "Giá trị khoá ngoài phải tồn tại ở bảng được tham chiếu (hoặc rỗng nếu cho phép).",
      "Không thể xếp học sinh vào lớp không tồn tại."
     ]
    ]
   },
   {
    "type": "text",
    "text": "3. Ngôn ngữ SQL — truy vấn dữ liệu"
   },
   {
    "type": "table",
    "rows": [
     [
      "Câu lệnh / Mệnh đề",
      "Công dụng",
      "Ví dụ / Bẫy"
     ],
     [
      "SELECT ... FROM ...",
      "Chọn cột cần hiển thị từ bảng.",
      "SELECT HoTen, Diem FROM HOCSINH;"
     ],
     [
      "SELECT *",
      "Chọn tất cả các cột.",
      "Dấu * là “tất cả cột”, không phải phép nhân."
     ],
     [
      "WHERE",
      "Lọc hàng theo điều kiện.",
      "WHERE Diem >= 8.0 — so sánh bằng dùng =, khác dùng <> hoặc !=."
     ],
     [
      "AND / OR / NOT",
      "Kết hợp điều kiện logic.",
      "AND chặt hơn OR; dùng ngoặc để rõ ý."
     ],
     [
      "ORDER BY ... ASC/DESC",
      "Sắp xếp kết quả tăng dần / giảm dần.",
      "Mặc định ASC (tăng dần)."
     ],
     [
      "DISTINCT",
      "Loại bỏ hàng trùng lặp trong kết quả.",
      "SELECT DISTINCT MaLop FROM HOCSINH;"
     ],
     [
      "COUNT / SUM / AVG / MAX / MIN",
      "Hàm tổng hợp: đếm, tổng, trung bình, lớn nhất, nhỏ nhất.",
      "COUNT(*) đếm số hàng."
     ],
     [
      "GROUP BY / HAVING",
      "Nhóm hàng theo cột; HAVING lọc sau khi nhóm (WHERE lọc trước khi nhóm).",
      "Cặp WHERE/HAVING là bẫy thường gặp."
     ],
     [
      "INNER JOIN ... ON ...",
      "Kết nối hai bảng theo điều kiện khớp (thường là khoá ngoài = khoá chính).",
      "FROM HOCSINH INNER JOIN LOP ON HOCSINH.MaLop = LOP.MaLop"
     ],
     [
      "INSERT INTO ... VALUES ...",
      "Thêm hàng mới.",
      "Giá trị xâu đặt trong dấu nháy đơn."
     ],
     [
      "UPDATE ... SET ... WHERE ...",
      "Cập nhật dữ liệu. Thiếu WHERE sẽ sửa mọi hàng.",
      "Bẫy nguy hiểm nhất của UPDATE/DELETE."
     ],
     [
      "DELETE FROM ... WHERE ...",
      "Xoá hàng thoả điều kiện.",
      "DELETE xoá hàng, không xoá cấu trúc bảng."
     ],
     [
      "LIKE",
      "Tìm theo mẫu xâu: % thay nhiều kí tự, _ thay một kí tự.",
      "WHERE HoTen LIKE 'Nguyễn%'"
     ]
    ]
   },
   {
    "type": "text",
    "text": "Câu mẫu tự soạn: Cho bảng HOCSINH(MaHS, HoTen, MaLop, Diem). Câu lệnh lấy họ tên học sinh lớp 12A1 có điểm từ 8 trở lên: SELECT HoTen FROM HOCSINH WHERE MaLop = '12A1' AND Diem >= 8;"
   },
   {
    "type": "text",
    "text": "⚠ Bẫy thi: Thứ tự viết câu truy vấn: SELECT → FROM → JOIN/ON → WHERE → GROUP BY → HAVING → ORDER BY. Đề hay đảo vị trí WHERE và ORDER BY để bẫy."
   }
  ],
  "topicIds": [
   "tin-co-so-du-lieu-sql"
  ]
 },
 {
  "id": 11,
  "title": "Nền tảng lớp 10/11 — python và thông tin",
  "blocks": [
   {
    "type": "text",
    "text": "★ Điểm hay ra thi 2025–2026 (đếm trên 170 đề thật, 3.220 câu — số lần xuất hiện của điểm kiến thức trong đề):"
   },
   {
    "type": "table",
    "rows": [
     [
      "★ Điểm kiến thức",
      "Bằng chứng đề thật 2025–2026",
      "Mức ưu tiên ôn"
     ],
     [
      "Kiểu dữ liệu int/float/str/bool",
      "92 câu / 70 đề",
      "Hay ra nhất phần Python"
     ],
     [
      "input / print / ép kiểu",
      "75 câu / 61 đề",
      "input() luôn trả về xâu"
     ],
     [
      "Vòng lặp for, range",
      "64 câu / 56 đề",
      "range(m, n) không gồm n"
     ],
     [
      "Rẽ nhánh if / elif / else",
      "54 câu / 45 đề",
      "Nhớ dấu hai chấm và thụt lề"
     ],
     [
      "So sánh == và logic and/or/not",
      "49 câu / 42 đề",
      "Một dấu = là gán, == là so sánh"
     ],
     [
      "Hàm def / return",
      "38 câu / 33 đề",
      "print khác return"
     ],
     [
      "Biến, phép gán",
      "29 câu / 25 đề",
      "a = a + 1 hợp lệ"
     ],
     [
      "Ngôn ngữ bậc cao, thông dịch/biên dịch",
      "19 câu / 9 đề; 6 câu trong 2 đề chính thức 2026",
      "Đề chính thức hay hỏi — nắm chắc"
     ],
     [
      "Vòng lặp while",
      "15 câu / 13 đề",
      "Tránh lặp vô hạn"
     ],
     [
      "Phép toán //, %, **",
      "12 câu / 11 đề",
      "Ít ra hơn tưởng — vẫn là bẫy tính nhầm"
     ],
     [
      "Xâu kí tự, len, cắt xâu",
      "12 câu / 12 đề",
      "Chỉ số từ 0"
     ],
     [
      "Danh sách list, append",
      "11 câu / 11 đề",
      "Học nhận biết"
     ],
     [
      "Bit/byte, đơn vị dung lượng 1024",
      "7 câu / 5 đề",
      "Ít ra — nhớ hệ số 1024"
     ],
     [
      "Mã hoá, ASCII/Unicode/UTF-8",
      "2 câu / 2 đề",
      "Ít ra"
     ]
    ]
   },
   {
    "type": "text",
    "text": "1. Lập trình Python (Chuyên đề 10F)"
   },
   {
    "type": "table",
    "rows": [
     [
      "Nội dung",
      "Kiến thức cốt lõi",
      "Bẫy / Ví dụ"
     ],
     [
      "Ngôn ngữ lập trình",
      "Ngôn ngữ bậc cao gần ngôn ngữ tự nhiên, độc lập phần cứng (Python, C++…); Scratch là môi trường lập trình trực quan kéo – thả.",
      "Python là ngôn ngữ thông dịch, phân biệt chữ hoa/thường."
     ],
     [
      "Biến và phép gán",
      "Biến là vùng nhớ có tên; phép gán: bien = biểu thức. Vế phải tính trước, kết quả gán cho biến bên trái.",
      "a = a + 1 hợp lệ trong lập trình, không phải đẳng thức toán."
     ],
     [
      "Kiểu dữ liệu",
      "int (số nguyên), float (số thực), str (xâu), bool (True/False). type(x) cho biết kiểu.",
      "input() luôn trả về xâu; muốn tính số phải ép kiểu int()/float()."
     ],
     [
      "Vào – ra",
      "input() nhập từ bàn phím; print() in ra màn hình, các giá trị cách nhau dấu phẩy tự thêm khoảng trắng.",
      "print(\"a\", \"b\") in: a b"
     ],
     [
      "Phép toán",
      "+ - * / (chia thực) // (chia nguyên) % (chia lấy dư) ** (luỹ thừa).",
      "7/2 = 3.5; 7//2 = 3; 7%2 = 1; 2**3 = 8. Đề thật: nhóm phép toán này ra ít hơn kiểu dữ liệu và vòng lặp (xem bảng ★), nhưng vẫn là bẫy tính nhầm kinh điển."
     ],
     [
      "So sánh và logic",
      "== bằng, != khác, <, >, <=, >=; and, or, not.",
      "Một dấu = là gán, hai dấu == mới là so sánh bằng."
     ],
     [
      "Rẽ nhánh",
      "if điều_kiện: ... elif ...: ... else: ... Khối lệnh xác định bằng thụt lề.",
      "Thiếu dấu hai chấm sau điều kiện là lỗi cú pháp."
     ],
     [
      "Lặp for",
      "for i in range(m, n): lặp i = m, m+1, …, n−1 (không gồm n).",
      "range(5) cho 0,1,2,3,4 — năm giá trị, không có 5."
     ],
     [
      "Lặp while",
      "while điều_kiện: lặp khi điều kiện còn đúng; phải thay đổi biến điều kiện để tránh lặp vô hạn.",
      "while dùng khi chưa biết trước số lần lặp."
     ],
     [
      "Hàm",
      "def ten_ham(tham_so): ... return kết_quả. Hàm không return trả về None.",
      "print trong hàm khác return giá trị ra ngoài."
     ],
     [
      "Xâu kí tự (str)",
      "Chỉ số từ 0; len(s) độ dài; s[m:n] cắt từ m đến n−1; + ghép xâu; count, find, replace.",
      "\"Tin\"[0] = 'T'; \"Tin\"[0:2] = \"Ti\"."
     ],
     [
      "Danh sách (list)",
      "ds = [1, 2, 3]; ds[i] phần tử thứ i (từ 0); len, append thêm cuối, duyệt bằng for x in ds.",
      "ds[-1] là phần tử cuối cùng."
     ]
    ]
   },
   {
    "type": "text",
    "text": "Câu mẫu tự soạn: Đoạn chương trình: s = 0; for i in range(1, 5): s = s + i; print(s). Kết quả in ra 10 (cộng 1+2+3+4, không gồm 5)."
   },
   {
    "type": "text",
    "text": "2. Thông tin, dữ liệu và đơn vị dung lượng (Bài 1 lớp 10)"
   },
   {
    "type": "table",
    "rows": [
     [
      "Nội dung",
      "Kiến thức cốt lõi",
      "Bẫy"
     ],
     [
      "Thông tin / dữ liệu",
      "Dữ liệu là các kí hiệu, số liệu… chưa qua xử lí; thông tin là dữ liệu đã được xử lí, có ý nghĩa với người nhận.",
      "Cùng một dữ liệu có thể cho thông tin khác nhau tuỳ cách xử lí."
     ],
     [
      "Bit và byte",
      "Bit là đơn vị nhỏ nhất (0 hoặc 1); 1 byte = 8 bit.",
      "Đừng nhầm bit (b) với byte (B) khi tính tốc độ mạng/dung lượng."
     ],
     [
      "Đơn vị dung lượng",
      "1 KB = 1024 byte; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB (theo quy ước SGK).",
      "Hệ số 1024 = 2^10, không phải 1000 trong bài tập SGK."
     ],
     [
      "Mã hoá thông tin",
      "Chuyển thông tin thành dãy bit để máy tính lưu trữ, xử lí; bảng mã ASCII, Unicode/UTF-8 cho văn bản.",
      "UTF-8 mã hoá được tiếng Việt có dấu."
     ]
    ]
   }
  ],
  "topicIds": [
   "tin-lap-trinh-python",
   "tin-lop-10-bai-1-thong-tin"
  ]
 },
 {
  "id": 12,
  "title": "Chiến thuật làm đề tn thpt môn tin học (24 + 4)",
  "blocks": [
   {
    "type": "text",
    "text": "★ Điểm hay ra thi 2025–2026 (đếm trên 170 đề thật, 3.220 câu — số lần xuất hiện của điểm kiến thức trong đề):"
   },
   {
    "type": "table",
    "rows": [
     [
      "★ Điểm kiến thức",
      "Bằng chứng đề thật 2025–2026",
      "Mức ưu tiên ôn"
     ],
     [
      "Câu Đúng/Sai theo chuyên đề (568 câu Đ/S trong 170 đề)",
      "CSDL/SQL 195 câu, HTML/CSS 87, Thiết bị mạng 75, AI 65, Google Sites 42",
      "Phần II hay rơi vào CSDL và HTML/CSS — ôn kĩ hai phần này cho Đúng/Sai"
     ],
     [
      "Câu trắc nghiệm có mã lệnh",
      "HTML/CSS 736 câu, Python 95, CSDL/SQL 84",
      "Kĩ năng đọc mã quyết định điểm — luyện đọc mã mỗi ngày"
     ],
     [
      "Câu trắc nghiệm dạng phủ định (“không đúng”, “ngoại trừ”...)",
      "173 / 2.652 câu trắc nghiệm (6,5%)",
      "Gạch chân từ phủ định trước khi chọn"
     ],
     [
      "Ý Đúng/Sai chứa từ tuyệt đối (luôn luôn, tất cả, chỉ, duy nhất...)",
      "442 / 2.272 ý; trong đó 298 ý sai (67%), 144 ý đúng",
      "Ý có từ tuyệt đối thường sai, nhưng không phải luôn sai — vẫn phải xét nội dung"
     ]
    ]
   },
   {
    "type": "table",
    "rows": [
     [
      "Phần đề",
      "Cấu trúc và điểm",
      "Cách làm"
     ],
     [
      "Phần I: Trắc nghiệm",
      "24 câu, mỗi câu 0,25 điểm, tổng 6,0 điểm.",
      "Làm câu dễ – chắc trước, đánh dấu câu khó quay lại sau. Loại trừ phương án sai rõ ràng trước khi chọn."
     ],
     [
      "Phần II: Đúng/Sai",
      "4 câu, mỗi câu 4 ý a–d, tổng 4,0 điểm. Đúng 1 ý: 0,1; đúng 2 ý: 0,25; đúng 3 ý: 0,5; đúng cả 4 ý: 1,0 điểm.",
      "Xét từng ý độc lập, không suy ý này từ ý kia. Ý chứa từ tuyệt đối (“luôn luôn”, “tất cả”, “chỉ”) thường sai. Không bỏ trống ý nào."
     ],
     [
      "Thời gian",
      "50 phút cho 28 câu.",
      "Gợi ý: Phần I khoảng 25 phút, Phần II khoảng 20 phút, 5 phút cuối soát lại câu đã đánh dấu và tô đáp án."
     ]
    ]
   },
   {
    "type": "text",
    "text": "Checklist tự rà trước khi nộp bài"
   },
   {
    "type": "text",
    "text": "☐  Đã tô đủ 24 câu Phần I và đủ 16 ý Đúng/Sai của Phần II chưa? Không để trống ô nào."
   },
   {
    "type": "text",
    "text": "☐  Câu có mã HTML/CSS/SQL/Python: đã kiểm tra dấu ngoặc, dấu nháy thẳng, dấu hai chấm, thụt lề chưa?"
   },
   {
    "type": "text",
    "text": "☐  Câu về thứ tự ưu tiên CSS: đã xét !important → Inline → trọng số (#id > .class > thẻ) → thứ tự viết chưa?"
   },
   {
    "type": "text",
    "text": "☐  Câu Đúng/Sai: đã đọc kĩ từ phủ định (“không”, “ngoại trừ”) và từ tuyệt đối trong từng ý chưa?"
   },
   {
    "type": "text",
    "text": "☐  Số liệu đơn vị dung lượng: đã dùng hệ số 1024 và phân biệt bit/byte chưa?"
   },
   {
    "type": "text",
    "text": "Chúc các em học tốt, chuyên cần và đạt kết quả cao trong kỳ thi tốt nghiệp THPT"
   }
  ],
  "topicIds": [
   "tin-giai-de-tong-hop",
   "tin-giai-de-mau"
  ]
 }
];
export function camNangForTopic(topicId: string): CamNangPart[] { return CAM_NANG_PARTS.filter(p => p.topicIds.includes(topicId)); }
