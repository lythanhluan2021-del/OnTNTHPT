// Cẩm nang chi tiết Phần 5 — tải lười khi mở phần.
import type { CamNangPartData } from "@/data/camNang";
const data: CamNangPartData = {
 "starRows": [
  [
   "★ Điểm kiến thức",
   "Mức ưu tiên ôn"
  ],
  [
   "target=\"_blank\"",
   "Mục bổ sung hay ra nhất — thuộc chắc"
  ],
  [
   "<meta charset>",
   "Thuộc chắc vị trí trong <head>"
  ],
  [
   "Màu hex / rgb",
   "Nhớ dấu # và rgb(255, 0, 0)"
  ],
  [
   "Chú thích <!-- --> và /* */",
   "Phân biệt hai loại chú thích"
  ],
  [
   "Lớp giả :hover/:link/:visited/:active",
   "Nhớ thứ tự viết LVHA"
  ],
  [
   "Đường dẫn ../ (thư mục cha)",
   "Ra đều"
  ],
  [
   "<!DOCTYPE html>",
   "Học nhận biết"
  ],
  [
   "Bộ chọn * và [thuộc tính]",
   "Học nhận biết"
  ],
  [
   "float / position / opacity",
   "Ít ra, có thể ngoài SGK"
  ],
  [
   "Thực thể HTML (&nbsp;...)",
   "Rất ít ra"
  ],
  [
   "checked/selected, disabled/readonly, maxlength",
   "Chưa thấy ra thi — học nhận biết, không đào sâu"
  ]
 ],
 "blocks": [
  {
   "type": "text",
   "text": "Phần này gom các điểm dễ bị bỏ sót: khai báo đầu trang, chú thích, kí tự đặc biệt, thuộc tính liên kết và biểu mẫu, cùng các thuộc tính CSS còn thiếu. Chỗ nào đã học ở phần trước, phần này chỉ đào sâu khía cạnh bẫy."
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
     "Cú pháp và ý nghĩa",
     "Ví dụ ngắn",
     "Bẫy hay gặp"
    ],
    [
     "<!DOCTYPE html>",
     "Khai báo tài liệu HTML5, đặt dòng đầu tiên trước thẻ html",
     "<!DOCTYPE html>",
     "Không phải thẻ HTML, không có thẻ đóng, không chứa nội dung"
    ],
    [
     "<html lang=\"vi\">",
     "Thẻ gốc bao toàn trang, lang khai báo ngôn ngữ nội dung",
     "<html lang=\"vi\">",
     "lang giúp trình đọc màn hình và công cụ tìm kiếm, không đổi chữ hiển thị"
    ],
    [
     "<head>",
     "Chứa khai báo: bảng mã, tiêu đề, liên kết CSS, thẻ style",
     "<head><title>Trang chủ</title></head>",
     "Nội dung trong head không hiện ở thân trang, trừ tiêu đề trên tab"
    ],
    [
     "<meta charset=\"utf-8\">",
     "Khai báo bảng mã kí tự, đặt sớm trong head",
     "<meta charset=\"utf-8\">",
     "Thiếu hoặc sai bảng mã làm tiếng Việt hiển thị lỗi"
    ],
    [
     "<meta name=\"viewport\">",
     "Khai báo cách hiển thị trên màn hình nhỏ (ngoài SGK, học để nhận biết)",
     "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">",
     "Thiếu viewport trang điện thoại bị thu nhỏ khó đọc"
    ],
    [
     "<title>",
     "Tiêu đề trên tab trình duyệt và kết quả tìm kiếm",
     "<title>Ôn thi Tin học</title>",
     "Không phải tiêu đề lớn trong thân trang như h1"
    ],
    [
     "<body>",
     "Chứa toàn bộ nội dung hiển thị",
     "<body><h1>Xin chào</h1></body>",
     "Thẻ hiển thị đặt ngoài body là mã không chuẩn"
    ],
    [
     "Chú thích HTML",
     "Nằm giữa <!-- và -->, trình duyệt không hiển thị",
     "<!-- ghi chú -->",
     "Không lồng chú thích trong chú thích"
    ],
    [
     "Chú thích CSS",
     "Nằm giữa /* và */, dùng trong thẻ style và tệp CSS",
     "/* màu chính */",
     "Dùng chú thích HTML trong CSS làm hỏng quy tắc"
    ],
    [
     "&nbsp;",
     "Khoảng trắng không ngắt dòng, giữ hai từ cùng một dòng",
     "10&nbsp;điểm",
     "Gõ nhiều dấu cách thường chỉ hiển thị một khoảng trắng"
    ],
    [
     "&lt; và &gt;",
     "Hiển thị dấu nhỏ hơn và lớn hơn trên trang",
     "&lt;p&gt; hiện chữ <p>",
     "Muốn hiện tên thẻ phải dùng thực thể, viết thẳng thành thẻ thật"
    ],
    [
     "&amp;",
     "Hiển thị dấu và",
     "Cá &amp; thịt",
     "Dấu và trần có thể bị hiểu là bắt đầu thực thể"
    ],
    [
     "&quot; và &apos;",
     "Hiển thị dấu nháy kép, nháy đơn trong văn bản",
     "&quot;Tin học&quot;",
     "Hữu ích khi nháy nằm trong giá trị thuộc tính cùng loại"
    ],
    [
     "&copy; &reg; &trade;",
     "Kí hiệu bản quyền, đã đăng kí, thương hiệu (ngoài SGK, học để nhận biết)",
     "&copy; 2026",
     "Thực thể kết thúc bằng dấu chấm phẩy, thiếu là có thể không hiện"
    ],
    [
     "&deg; &times; &divide;",
     "Kí hiệu độ, nhân, chia (ngoài SGK, học để nhận biết)",
     "30&deg;C, 2 &times; 3",
     "Đừng gõ chữ x thay dấu nhân trong văn bản trình bày"
    ],
    [
     "Thực thể số",
     "Viết kí tự theo mã số thập phân hoặc thập lục phân (ngoài SGK, học để nhận biết)",
     "&#169; là kí hiệu bản quyền",
     "Dấu thăng sau dấu và là dấu hiệu thực thể số"
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: Ba loại dấu dễ lẫn là chú thích và thực thể. <!-- --> là chú thích HTML, /* */ là chú thích CSS, còn &lt; là thực thể để hiển thị dấu nhỏ hơn. Đặt nhầm loại vào sai ngôn ngữ thì hoặc mất nội dung, hoặc hỏng định dạng."
  },
  {
   "type": "text",
   "text": "2. Liên kết, hình ảnh và đa phương tiện"
  },
  {
   "type": "table",
   "rows": [
    [
     "Thuộc tính / thẻ",
     "Dùng ở đâu và ý nghĩa",
     "Ví dụ ngắn",
     "Bẫy hay gặp"
    ],
    [
     "href",
     "Địa chỉ đích của liên kết hoặc tệp nối ngoài",
     "<a href=\"bai1.html\">Bài 1</a>",
     "Thẻ a và link dùng href; img, video, iframe dùng src"
    ],
    [
     "target=\"_self\"",
     "Mở liên kết ngay tại tab hiện tại, là mặc định",
     "<a href=\"bai1.html\" target=\"_self\">Bài 1</a>",
     "Không ghi target cũng là _self"
    ],
    [
     "target=\"_blank\"",
     "Mở liên kết ở tab hoặc cửa sổ mới",
     "<a href=\"https://example.com\" target=\"_blank\">Mở mới</a>",
     "Giá trị có dấu gạch dưới ở đầu; blank không gạch dưới là tên khung"
    ],
    [
     "target=\"_parent\" / \"_top\"",
     "Mở ở khung cha, khung ngoài cùng (ngoài SGK, học để nhận biết)",
     "target=\"_top\"",
     "Chỉ khác _self khi trang nằm trong khung nhúng"
    ],
    [
     "rel=\"noopener\"",
     "Đi kèm _blank để trang mới không điều khiển trang cũ (ngoài SGK, học để nhận biết)",
     "<a href=\"https://example.com\" target=\"_blank\" rel=\"noopener\">Mở mới</a>",
     "Là thuộc tính an toàn, không đổi cách mở tab"
    ],
    [
     "href=\"#id\"",
     "Liên kết neo tới phần tử có id tương ứng trong trang",
     "<a href=\"#phan2\">Tới phần 2</a>",
     "Dấu thăng trỏ tới id, không phải class"
    ],
    [
     "href=\"mailto:\" / \"tel:\"",
     "Liên kết mở thư điện tử, gọi điện (ngoài SGK, học để nhận biết)",
     "<a href=\"mailto:lop@example.com\">Gửi thư</a>",
     "Không có dấu gạch chéo sau dấu hai chấm trong mailto"
    ],
    [
     "download",
     "Gợi ý tải tệp xuống thay vì mở",
     "<a href=\"tailieu.pdf\" download>Tải tài liệu</a>",
     "Là thuộc tính không cần giá trị trong dạng đơn giản"
    ],
    [
     "title của liên kết",
     "Chữ gợi ý hiện khi rê chuột qua",
     "<a href=\"bai1.html\" title=\"Mở bài 1\">Bài 1</a>",
     "Khác thẻ title của trang và khác alt của ảnh"
    ],
    [
     "src của img",
     "Đường dẫn tệp ảnh",
     "<img src=\"anh.jpg\" alt=\"Sân trường\">",
     "Ảnh dùng src, không dùng href"
    ],
    [
     "alt của img",
     "Văn bản thay thế khi ảnh lỗi và cho trình đọc màn hình",
     "alt=\"Sân trường buổi sáng\"",
     "Không phải chú thích dưới ảnh; ảnh trang trí để alt rỗng"
    ],
    [
     "width / height của img",
     "Kích thước hiển thị của ảnh",
     "<img src=\"anh.jpg\" alt=\"Ảnh\" width=\"300\">",
     "Đặt một chiều thì chiều còn lại tự theo tỉ lệ trong đa số trường hợp"
    ],
    [
     "<figure> và <figcaption>",
     "Khối hình kèm chú thích chính thức dưới hình (ngoài SGK, học để nhận biết)",
     "<figure><img src=\"a.jpg\" alt=\"A\"><figcaption>Hình 1</figcaption></figure>",
     "Chú thích nằm trong figcaption, không nằm trong alt"
    ],
    [
     "controls",
     "Hiện thanh điều khiển của audio, video",
     "<video src=\"bai.mp4\" controls></video>",
     "Thiếu controls người dùng khó phát và dừng"
    ],
    [
     "autoplay / muted / loop",
     "Tự phát, tắt tiếng, phát lặp",
     "<video src=\"bai.mp4\" autoplay muted loop></video>",
     "Trình duyệt thường chặn tự phát có tiếng nên hay đi kèm muted"
    ],
    [
     "poster",
     "Ảnh bìa hiện trước khi video phát (ngoài SGK, học để nhận biết)",
     "<video src=\"bai.mp4\" poster=\"bia.jpg\" controls></video>",
     "Poster là ảnh, không phải tệp video"
    ],
    [
     "<source>",
     "Khai báo nguồn và định dạng dự phòng trong audio, video",
     "<source src=\"bai.mp4\" type=\"video/mp4\">",
     "Trình duyệt chọn nguồn đầu tiên nó hỗ trợ"
    ],
    [
     "<iframe>",
     "Nhúng một trang web khác vào trang hiện tại",
     "<iframe src=\"trang.html\" title=\"Trang nhúng\"></iframe>",
     "Dùng src và nên có title mô tả cho hỗ trợ tiếp cận"
    ]
   ]
  },
  {
   "type": "text",
   "text": "3. Danh sách và bảng: thuộc tính hay hỏi"
  },
  {
   "type": "table",
   "rows": [
    [
     "Thuộc tính / thẻ",
     "Ý nghĩa",
     "Ví dụ ngắn",
     "Bẫy hay gặp"
    ],
    [
     "<ul> / <ol> / <li>",
     "Danh sách không thứ tự, có thứ tự, một mục danh sách",
     "<ul><li>Táo</li><li>Lê</li></ul>",
     "li phải nằm trong ul hoặc ol, không đứng một mình"
    ],
    [
     "start của ol",
     "Số bắt đầu đánh số danh sách có thứ tự",
     "<ol start=\"5\"> bắt đầu từ 5",
     "start chỉ dùng cho ol, không dùng cho ul"
    ],
    [
     "reversed của ol",
     "Đánh số ngược giảm dần (ngoài SGK, học để nhận biết)",
     "<ol reversed>",
     "Là thuộc tính không cần giá trị"
    ],
    [
     "type của ol",
     "Kiểu đánh số: 1, A, a, I, i",
     "<ol type=\"A\"> cho A, B, C",
     "Đừng nhầm type của ol với type của input"
    ],
    [
     "value của li",
     "Đặt lại số thứ tự cho mục đó và các mục sau trong ol",
     "<li value=\"10\">Mục mười</li>",
     "Chỉ có ý nghĩa trong danh sách có thứ tự"
    ],
    [
     "type của ul",
     "Kiểu kí hiệu đầu mục cách cũ: disc, circle, square",
     "<ul type=\"square\">",
     "Cách hiện đại dùng CSS list-style-type thay thế"
    ],
    [
     "<dl> <dt> <dd>",
     "Danh sách định nghĩa: thuật ngữ và phần giải thích (ngoài SGK, học để nhận biết)",
     "<dl><dt>HTML</dt><dd>Ngôn ngữ đánh dấu</dd></dl>",
     "dt là thuật ngữ, dd là định nghĩa, dễ đảo"
    ],
    [
     "<table> <tr> <th> <td>",
     "Bảng, dòng, ô tiêu đề, ô dữ liệu",
     "<tr><th>Tên</th><td>An</td></tr>",
     "th mặc định đậm và căn giữa, td căn trái"
    ],
    [
     "colspan",
     "Gộp ô theo chiều ngang qua nhiều cột",
     "<td colspan=\"2\">Gộp hai cột</td>",
     "col là cột nên gộp ngang; cặp hay đảo nhất"
    ],
    [
     "rowspan",
     "Gộp ô theo chiều dọc qua nhiều dòng",
     "<td rowspan=\"2\">Gộp hai dòng</td>",
     "row là dòng nên gộp dọc"
    ],
    [
     "<caption>",
     "Tiêu đề của bảng, đặt đầu bảng",
     "<caption>Bảng điểm</caption>",
     "Caption là tiêu đề bảng, không phải một dòng dữ liệu"
    ],
    [
     "<thead> <tbody> <tfoot>",
     "Nhóm dòng đầu bảng, thân bảng, cuối bảng (ngoài SGK, học để nhận biết)",
     "<thead><tr><th>Tên</th></tr></thead>",
     "Giúp trình duyệt và CSS xử lí từng phần bảng"
    ],
    [
     "scope của th",
     "Cho biết ô tiêu đề áp cho cột hay dòng (ngoài SGK, học để nhận biết)",
     "<th scope=\"col\">Tên</th>",
     "Hỗ trợ trình đọc màn hình, không đổi hiển thị"
    ],
    [
     "border của table",
     "Độ dày viền bảng theo cách cũ",
     "<table border=\"1\">",
     "Cách hiện đại dùng CSS border cho table, th, td"
    ]
   ]
  },
  {
   "type": "text",
   "text": "4. Biểu mẫu: thuộc tính trạng thái và ràng buộc"
  },
  {
   "type": "table",
   "rows": [
    [
     "Thuộc tính",
     "Ý nghĩa",
     "Ví dụ ngắn",
     "Bẫy hay gặp"
    ],
    [
     "action / method",
     "Địa chỉ xử lí và phương thức gửi của form",
     "<form action=\"dangki.php\" method=\"post\">",
     "method viết thường hay hoa đều được; giá trị là get hoặc post"
    ],
    [
     "name",
     "Tên biến gửi đi khi nộp biểu mẫu",
     "<input type=\"text\" name=\"hoten\">",
     "Thiếu name thì dữ liệu ô đó thường không được gửi"
    ],
    [
     "value",
     "Giá trị gửi đi, hoặc nhãn nút với submit",
     "<input type=\"submit\" value=\"Gửi\">",
     "Với radio, chữ bên cạnh không phải giá trị gửi đi"
    ],
    [
     "placeholder",
     "Chữ gợi ý mờ trong ô, mất khi gõ",
     "<input type=\"text\" placeholder=\"Nhập họ tên\">",
     "Placeholder không phải giá trị thật và không thay nhãn label"
    ],
    [
     "required",
     "Bắt buộc nhập hoặc chọn trước khi gửi",
     "<input type=\"email\" required>",
     "Trình duyệt chặn gửi và báo lỗi khi để trống"
    ],
    [
     "checked",
     "Radio hoặc checkbox được chọn sẵn khi tải trang",
     "<input type=\"radio\" name=\"gt\" value=\"Nam\" checked>",
     "Radio cùng name chỉ một nút chọn cuối có hiệu lực"
    ],
    [
     "selected",
     "Option được chọn sẵn trong select",
     "<option value=\"12\" selected>Lớp 12</option>",
     "checked cho ô chọn, selected cho danh sách thả xuống"
    ],
    [
     "disabled",
     "Vô hiệu hoá: không nhập, không chọn, dữ liệu không gửi",
     "<input type=\"text\" name=\"ma\" disabled>",
     "Khác readonly ở chỗ dữ liệu không gửi đi"
    ],
    [
     "readonly",
     "Chỉ đọc: không sửa được nhưng dữ liệu vẫn gửi",
     "<input type=\"text\" name=\"ma\" value=\"HS01\" readonly>",
     "Cặp disabled và readonly là bẫy kinh điển"
    ],
    [
     "maxlength / minlength",
     "Giới hạn số kí tự tối đa, tối thiểu của ô chữ",
     "<input type=\"text\" maxlength=\"10\">",
     "maxlength đếm kí tự, không giới hạn giá trị số"
    ],
    [
     "min / max / step",
     "Giá trị nhỏ nhất, lớn nhất, bước nhảy cho số và ngày",
     "<input type=\"number\" min=\"0\" max=\"10\" step=\"0.5\">",
     "step quyết định mức tăng giảm khi bấm mũi tên"
    ],
    [
     "pattern",
     "Mẫu biểu thức chính quy kiểm tra định dạng (ngoài SGK, học để nhận biết)",
     "<input type=\"text\" pattern=\"[0-9]{10}\">",
     "Sai mẫu thì trình duyệt chặn gửi"
    ],
    [
     "multiple / accept",
     "Chọn nhiều tệp, giới hạn loại tệp cho ô file (ngoài SGK, học để nhận biết)",
     "<input type=\"file\" accept=\"image/*\" multiple>",
     "accept chỉ gợi ý lọc tệp, không bảo đảm an toàn"
    ],
    [
     "for của label",
     "Gắn nhãn với ô nhập qua id tương ứng",
     "<label for=\"hoten\">Họ tên</label><input id=\"hoten\">",
     "for trỏ tới id, không trỏ tới name"
    ],
    [
     "type của button",
     "button thường, submit gửi, reset đặt lại",
     "<button type=\"button\">Bấm</button>",
     "button trong form không ghi type mặc định là submit"
    ],
    [
     "type reset",
     "Đưa biểu mẫu về giá trị ban đầu",
     "<input type=\"reset\" value=\"Làm lại\">",
     "Reset không xoá trắng mọi ô, nó khôi phục giá trị ban đầu"
    ],
    [
     "<fieldset> và <legend>",
     "Nhóm các ô liên quan kèm tiêu đề nhóm (ngoài SGK, học để nhận biết)",
     "<fieldset><legend>Thông tin</legend></fieldset>",
     "legend là tiêu đề của nhóm, đặt đầu fieldset"
    ],
    [
     "autocomplete / autofocus",
     "Gợi ý tự điền; tự đưa con trỏ vào ô khi tải trang (ngoài SGK, học để nhận biết)",
     "<input type=\"email\" autocomplete=\"email\" autofocus>",
     "Chỉ nên một ô autofocus trên trang"
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: disabled và readonly trông giống nhau vì đều không sửa được, nhưng dữ liệu của ô disabled không gửi đi còn ô readonly vẫn gửi. Tương tự, checked dành cho radio và checkbox, selected dành cho option; đổi chỗ hai thuộc tính này là sai."
  },
  {
   "type": "text",
   "text": "5. Thuộc tính CSS còn thiếu hay ra thi"
  },
  {
   "type": "table",
   "rows": [
    [
     "Thuộc tính",
     "Công dụng và giá trị thường gặp",
     "Ví dụ ngắn",
     "Bẫy hay gặp"
    ],
    [
     "background-image",
     "Ảnh nền của phần tử",
     "background-image: url(\"nen.jpg\");",
     "Phân biệt background-color là màu nền"
    ],
    [
     "background-repeat",
     "Cách lặp ảnh nền: repeat, no-repeat, repeat-x, repeat-y",
     "background-repeat: no-repeat;",
     "Mặc định lặp cả ngang lẫn dọc"
    ],
    [
     "background-size",
     "Kích thước ảnh nền: cover phủ kín, contain hiện trọn",
     "background-size: cover;",
     "cover có thể cắt ảnh, contain có thể chừa khoảng trống"
    ],
    [
     "list-style-type",
     "Kiểu kí hiệu hoặc số đầu mục: disc, circle, square, decimal, none",
     "list-style-type: square;",
     "none bỏ kí hiệu; dùng cho ul và ol"
    ],
    [
     "list-style-position",
     "Kí hiệu nằm ngoài hay trong dòng nội dung (ngoài SGK, học để nhận biết)",
     "list-style-position: inside;",
     "inside làm kí hiệu thụt cùng nội dung khi xuống dòng"
    ],
    [
     "list-style (viết tắt)",
     "Gộp kiểu, vị trí, ảnh kí hiệu danh sách",
     "list-style: none;",
     "Thường dùng để bỏ kí hiệu khi làm menu"
    ],
    [
     "border-radius",
     "Bo góc; bốn giá trị theo góc trên trái, trên phải, dưới phải, dưới trái",
     "border-radius: 10px 20px;",
     "50 phần trăm trên hộp vuông cho hình tròn"
    ],
    [
     "display",
     "Cách hiển thị: block, inline, inline-block, none, flex, grid (flex và grid ngoài SGK, học để nhận biết)",
     "display: inline-block;",
     "inline-block đặt được width và height, inline thì không"
    ],
    [
     "visibility",
     "Hiện hoặc ẩn nhưng vẫn giữ chỗ: visible, hidden",
     "visibility: hidden;",
     "Ẩn mà vẫn chiếm chỗ, khác display: none"
    ],
    [
     "opacity",
     "Độ đặc của toàn phần tử từ 0 đến 1",
     "opacity: 0.5;",
     "opacity 0 vẫn chiếm chỗ và vẫn bấm được trong nhiều trường hợp"
    ],
    [
     "overflow",
     "Xử lí nội dung tràn: visible, hidden, scroll, auto (ngoài SGK, học để nhận biết)",
     "overflow: auto;",
     "auto chỉ hiện thanh cuộn khi nội dung thật sự tràn"
    ],
    [
     "position: static",
     "Vị trí mặc định theo dòng chảy trang",
     "position: static;",
     "top, left không có tác dụng với static"
    ],
    [
     "position: relative",
     "Dịch khỏi vị trí gốc nhưng vẫn giữ chỗ cũ, làm mốc cho con absolute",
     "position: relative; top: 10px;",
     "Chỗ gốc vẫn bị chiếm, phần tử xung quanh không dồn lên"
    ],
    [
     "position: absolute",
     "Đặt theo tổ tiên gần nhất có position khác static, rời khỏi dòng chảy",
     "position: absolute; top: 0; right: 0;",
     "Không có tổ tiên làm mốc thì tính theo khung chứa ban đầu của trang"
    ],
    [
     "position: fixed",
     "Cố định theo khung nhìn, cuộn trang vẫn đứng yên",
     "position: fixed; bottom: 10px; right: 10px;",
     "Hay dùng cho nút quay lên đầu trang"
    ],
    [
     "position: sticky",
     "Dính lại khi cuộn tới mốc đã đặt (ngoài SGK, học để nhận biết)",
     "position: sticky; top: 0;",
     "Phải kèm mốc như top mới thấy hiệu ứng dính"
    ],
    [
     "top / right / bottom / left",
     "Khoảng cách tới cạnh mốc khi phần tử có position",
     "top: 20px; left: 30px;",
     "Chỉ có tác dụng khi position khác static"
    ],
    [
     "z-index",
     "Thứ tự xếp chồng, số lớn nằm trên (ngoài SGK, học để nhận biết)",
     "z-index: 10;",
     "Chủ yếu áp cho phần tử có position; số lớn không thắng mọi ngữ cảnh xếp chồng"
    ],
    [
     "float / clear",
     "Đẩy phần tử sang trái hoặc phải cho nội dung chảy quanh; clear ngắt dòng chảy (ngoài SGK, học để nhận biết)",
     "float: left; clear: both;",
     "clear both ngắt cả hai phía; float không phải căn giữa"
    ],
    [
     "cursor",
     "Hình con trỏ khi rê qua: pointer, default, text, not-allowed (ngoài SGK, học để nhận biết)",
     "cursor: pointer;",
     "pointer là bàn tay, hay dùng cho phần tử bấm được"
    ],
    [
     "text-align: justify",
     "Căn đều hai bên trái và phải",
     "text-align: justify;",
     "Dòng cuối đoạn thường vẫn căn trái"
    ],
    [
     "max-width: 100% cho ảnh",
     "Ảnh không vượt chiều rộng khung chứa",
     "img { max-width: 100%; height: auto; }",
     "Giữ tỉ lệ ảnh khi thu nhỏ theo khung"
    ]
   ]
  },
  {
   "type": "text",
   "text": "6. Bộ chọn bổ sung và đường dẫn hay bẫy"
  },
  {
   "type": "table",
   "rows": [
    [
     "Mục",
     "Ý nghĩa",
     "Ví dụ ngắn",
     "Bẫy hay gặp"
    ],
    [
     "*",
     "Chọn mọi phần tử, trọng số bằng 0 (ngoài SGK, học để nhận biết)",
     "* { box-sizing: border-box; }",
     "Yếu nhất nhưng vẫn thắng kế thừa"
    ],
    [
     "[thuộc tính]",
     "Chọn phần tử có thuộc tính đó (ngoài SGK, học để nhận biết)",
     "input[required] { border-color: red; }",
     "Trọng số ngang một class"
    ],
    [
     "div.mau",
     "Chính thẻ div mang class mau, không dấu cách",
     "div.mau { color: red; }",
     "Khác div .mau là phần tử con mang class"
    ],
    [
     "div .mau",
     "Phần tử class mau nằm trong div, có dấu cách",
     "div .mau { color: red; }",
     "Một dấu cách đổi đối tượng được chọn"
    ],
    [
     "Đường dẫn cùng thư mục",
     "Chỉ ghi tên tệp",
     "src=\"anh.jpg\"",
     "Tệp đích nằm cạnh tệp HTML hiện tại"
    ],
    [
     "Đường dẫn thư mục con",
     "Ghi tên thư mục rồi gạch chéo rồi tên tệp",
     "src=\"hinh/anh.jpg\"",
     "Dùng gạch chéo xuôi, không dùng gạch chéo ngược"
    ],
    [
     "../ thư mục cha",
     "Mỗi ../ lùi một cấp thư mục",
     "src=\"../hinh/anh.jpg\"",
     "Hai lần ../../ lùi hai cấp"
    ],
    [
     "Đường dẫn gốc trang",
     "Bắt đầu bằng gạch chéo, tính từ gốc website (ngoài SGK, học để nhận biết)",
     "src=\"/hinh/anh.jpg\"",
     "Khác đường dẫn tương đối khi mở tệp trực tiếp trên máy"
    ],
    [
     "Đường dẫn tuyệt đối",
     "Đầy đủ giao thức và tên miền",
     "href=\"https://example.com/bai.html\"",
     "Có https:// ở đầu là dấu hiệu nhận biết"
    ],
    [
     "Neo trong trang",
     "Dấu thăng cộng id phần tử đích",
     "href=\"#ketluan\"",
     "id đích phải tồn tại trong trang"
    ],
    [
     "Đường dẫn trong tệp CSS",
     "url trong CSS ngoài tính từ vị trí tệp CSS",
     "background-image: url(\"../hinh/nen.jpg\");",
     "Không tính từ tệp HTML đang nối CSS; bẫy rất hay gặp"
    ],
    [
     "Tên tệp phân biệt hoa thường",
     "Máy chủ nhiều nơi coi Anh.jpg khác anh.jpg",
     "src=\"anh.jpg\" phải khớp tên thật",
     "Chạy trên máy mình được chưa chắc lên máy chủ được"
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: Ba cách ẩn phần tử khác nhau ở chỗ chiếm chỗ. display: none ẩn và không chiếm chỗ; visibility: hidden ẩn nhưng giữ nguyên chỗ; opacity: 0 trong suốt, giữ chỗ và thường vẫn nhận thao tác bấm. Đề hỏi ẩn mà bố cục không xô lệch thì không chọn display: none."
  },
  {
   "type": "text",
   "text": "Câu mẫu 1 (trắc nghiệm): Cho đoạn mã: <a href=\"https://example.com\" target=\"_blank\">Trang ngoài</a> và <img src=\"anh.jpg\" alt=\"Sân trường\">. Phát biểu nào đúng?\nA. Liên kết mở ngay tại tab hiện tại và alt là chú thích dưới ảnh\nB. Liên kết mở ở tab mới và alt là văn bản thay thế khi ảnh không tải được\nC. Liên kết mở ở tab mới và ảnh dùng href để chỉ đường dẫn\nD. Liên kết tải tệp xuống và alt là đường dẫn của ảnh\nĐáp án: B\n– A sai vì _blank mở tab mới, còn alt không phải chú thích dưới ảnh.\n– B đúng vì target _blank mở tab mới và alt thay thế ảnh khi lỗi hoặc cho trình đọc màn hình.\n– C sai ở vế sau: ảnh dùng src, không dùng href.\n– D sai vì muốn tải xuống phải có thuộc tính download, và đường dẫn ảnh nằm ở src."
  },
  {
   "type": "text",
   "text": "Câu mẫu 2 (đúng/sai): Cho biểu mẫu có ô mã học sinh ghi readonly kèm giá trị HS01, ô ghi chú ghi disabled, một radio ghi checked và một option ghi selected. Xét các ý sau:\na) Ô mã học sinh không sửa được nhưng giá trị HS01 vẫn được gửi đi.\nb) Dữ liệu của ô ghi chú disabled vẫn được gửi đi như ô thường.\nc) Radio ghi checked được chọn sẵn khi trang tải xong.\nd) Option ghi selected là lựa chọn mặc định của danh sách thả xuống.\nĐáp án: a Đúng, b Sai, c Đúng, d Đúng\n– a đúng vì readonly chỉ chặn sửa, không chặn gửi dữ liệu.\n– b sai vì disabled vô hiệu hoá phần tử và dữ liệu của nó không gửi đi.\n– c đúng vì checked đặt trạng thái chọn sẵn cho radio và checkbox.\n– d đúng vì selected đặt lựa chọn sẵn cho option trong select."
  },
  {
   "type": "text",
   "text": "Checklist tự kiểm — Phần 5\n☐ Đặt DOCTYPE dòng đầu, meta charset trong head, phân biệt title với h1\n☐ Phân biệt chú thích HTML, chú thích CSS và thực thể kí tự đặc biệt\n☐ Nhớ target _blank mở tab mới, _self là mặc định, neo dùng dấu thăng và id\n☐ Phân biệt href của a và link với src của img, video, iframe\n☐ Nhớ alt là văn bản thay thế, chú thích hình nằm ở figcaption\n☐ Phân biệt colspan gộp ngang và rowspan gộp dọc\n☐ Phân biệt checked với selected, disabled với readonly\n☐ Nhớ name là tên biến gửi đi, value là giá trị gửi đi, placeholder không phải giá trị\n☐ Viết đúng background-image, list-style, border-radius\n☐ Phân biệt display: none, visibility: hidden, opacity: 0\n☐ Nhớ position relative, absolute, fixed và mốc tính của absolute\n☐ Tính đúng đường dẫn ../ và đường dẫn url trong tệp CSS ngoài"
  }
 ]
};
export default data;
