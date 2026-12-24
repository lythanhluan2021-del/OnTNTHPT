// Cẩm nang chi tiết Phần 1 — tải lười khi mở phần.
import type { CamNangPartData } from "@/data/camNang";
const data: CamNangPartData = {
 "starRows": [
  [
   "★ Điểm kiến thức",
   "Mức ưu tiên ôn"
  ],
  [
   "Thẻ h1–h6, p (tiêu đề, đoạn văn)",
   "Hay ra nhất phần HTML — thuộc chắc"
  ],
  [
   "Thẻ <a> và href (liên kết, neo #id)",
   "Hay ra nhất phần HTML — thuộc chắc"
  ],
  [
   "Danh sách ul/ol/li",
   "Thuộc chắc, phân biệt ul/ol"
  ],
  [
   "Cấu trúc html/head/title/body",
   "Thuộc chắc vị trí từng thẻ"
  ],
  [
   "Bảng table/tr/th/td",
   "Thuộc chắc vai trò tr/th/td"
  ],
  [
   "strong/em/b/i/mark; gạch chân/chữ lớn bằng CSS",
   "Bẫy: strong/em là nhấn mạnh ngữ nghĩa"
  ],
  [
   "Thẻ <img>, src/alt",
   "Bẫy: alt là văn bản thay thế"
  ],
  [
   "src phân biệt href",
   "Cặp bẫy kinh điển"
  ],
  [
   "div/span, block/inline",
   "Phân biệt khối và nội tuyến"
  ],
  [
   "audio/video/iframe/source, controls",
   "Nhớ controls, autoplay"
  ],
  [
   "br/hr",
   "Ra đều, dễ lấy điểm"
  ],
  [
   "colspan / rowspan",
   "Ít ra hơn nhiều người tưởng — học nhận biết, đừng dành quá nhiều thời gian"
  ]
 ],
 "blocks": [
  {
   "type": "text",
   "text": "Phần này tra cứu toàn bộ thẻ HTML cơ bản thuộc Chủ đề 4 (HTML và CSS) của SGK Tin học 12 KNTT: cấu trúc trang, văn bản, danh sách, bảng, liên kết, ảnh và đa phương tiện, thẻ khối/nội tuyến và thuộc tính chung. Mục ghi (ngoài SGK, học để nhận biết) chỉ cần nhận ra khi gặp trong đề, không cần học thuộc sâu. Nguyên tắc đọc mã khi làm bài: xác định thẻ mở, thẻ đóng, thuộc tính nằm trong thẻ mở và nội dung nằm giữa cặp thẻ."
  },
  {
   "type": "text",
   "text": "1. Cấu trúc một trang HTML và phần khai báo trong head"
  },
  {
   "type": "text",
   "text": "Mọi trang HTML đều theo một khung cố định: khai báo loại tài liệu, thẻ html bao ngoài cùng, head chứa thông tin khai báo không hiển thị trực tiếp thành nội dung trang, body chứa toàn bộ nội dung người dùng nhìn thấy. Đề thi thường hỏi vị trí đúng của từng thẻ, thẻ nào nằm trong head, thẻ nào hiển thị trên tab trình duyệt."
  },
  {
   "type": "table",
   "rows": [
    [
     "Thẻ / khai báo",
     "Ý nghĩa",
     "Ví dụ",
     "Bẫy / lưu ý thi"
    ],
    [
     "<!DOCTYPE html>",
     "Khai báo tài liệu dùng HTML5; không phải thẻ HTML, không có thẻ đóng",
     "<!DOCTYPE html> ở dòng đầu tiên của tệp",
     "Phải đặt trước thẻ html; viết sai hoặc thiếu có thể khiến trình duyệt hiển thị theo chế độ tương thích cũ"
    ],
    [
     "<html>...</html>",
     "Phần tử gốc, bao toàn bộ trang; thường kèm thuộc tính lang khai báo ngôn ngữ",
     "<html lang=\"vi\">...</html>",
     "lang=\"vi\" là tiếng Việt; mọi nội dung trang đều nằm trong cặp thẻ này"
    ],
    [
     "<head>...</head>",
     "Chứa thông tin khai báo: bảng mã, tiêu đề tab, liên kết CSS, khối style",
     "<head><title>Trang chủ</title></head>",
     "Nội dung trong head không hiện thành đoạn văn trên trang; đừng đặt h1, p vào head"
    ],
    [
     "<title>...</title>",
     "Tiêu đề trang, hiện trên tab trình duyệt, dấu trang và kết quả tìm kiếm",
     "<title>Ôn thi Tin học 12</title>",
     "Đặt trong head; khác h1 là tiêu đề lớn hiện trong thân trang"
    ],
    [
     "<body>...</body>",
     "Chứa toàn bộ nội dung hiển thị: chữ, ảnh, bảng, biểu mẫu, liên kết",
     "<body><h1>Xin chào</h1></body>",
     "Chỉ có một body trong một trang; thẻ hiển thị đặt ngoài body là sai cấu trúc"
    ],
    [
     "<meta charset=\"utf-8\">",
     "Khai báo bảng mã kí tự UTF-8 để hiển thị đúng tiếng Việt có dấu; thẻ rỗng",
     "<meta charset=\"utf-8\">",
     "Đặt trong head, nên đặt sớm; thiếu khai báo này chữ tiếng Việt có thể bị lỗi dấu"
    ],
    [
     "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"> (ngoài SGK, học để nhận biết)",
     "Giúp trang co giãn đúng trên màn hình điện thoại",
     "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">",
     "Là thẻ meta trong head, không hiển thị nội dung; đừng nhầm với thẻ tạo khung hình"
    ],
    [
     "<link>",
     "Liên kết tài nguyên ngoài, thường là tệp CSS; thẻ rỗng, dùng href",
     "<link rel=\"stylesheet\" href=\"style.css\">",
     "Đặt trong head; link dùng href chứ không dùng src; rel=\"stylesheet\" cho biết đó là tệp định dạng"
    ],
    [
     "<style>...</style>",
     "Chứa mã CSS nội bộ áp dụng cho chính trang đó",
     "<style>p { color: blue; }</style>",
     "Thường đặt trong head; khác thuộc tính style viết ngay trong một thẻ"
    ],
    [
     "<script>...</script> (ngoài SGK, học để nhận biết)",
     "Chứa mã JavaScript hoặc liên kết tệp JavaScript bằng src",
     "<script src=\"app.js\"></script>",
     "Có thẻ đóng dù dùng src; script dùng src, còn link dùng href"
    ],
    [
     "<!-- chú thích -->",
     "Chú thích trong mã nguồn, trình duyệt không hiển thị",
     "<!-- Phần tiêu đề -->",
     "Chú thích HTML mở bằng <!-- và đóng bằng -->; khác chú thích CSS /* ... */"
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: title và h1 đều là “tiêu đề” nhưng khác vị trí và nơi hiển thị. title nằm trong head, hiện trên tab trình duyệt; h1 nằm trong body, hiện to đậm trên trang. Phương án nào nói title hiển thị thành dòng chữ lớn đầu trang là sai."
  },
  {
   "type": "text",
   "text": "2. Thẻ tiêu đề, đoạn văn và xuống dòng"
  },
  {
   "type": "text",
   "text": "Nhóm này tạo khung văn bản của trang. h1 đến h6 là sáu cấp tiêu đề, p là đoạn văn. Chọn cấp tiêu đề theo thứ bậc nội dung, không chọn chỉ vì cỡ chữ to hay nhỏ, vì cỡ chữ có thể đổi bằng CSS."
  },
  {
   "type": "table",
   "rows": [
    [
     "Thẻ",
     "Ý nghĩa",
     "Ví dụ",
     "Bẫy / lưu ý thi"
    ],
    [
     "<h1>...</h1>",
     "Tiêu đề cấp cao nhất, thường là tiêu đề chính của trang, chữ lớn và đậm nhất trong nhóm h",
     "<h1>Giới thiệu trường</h1>",
     "Một trang thường có một h1 chính; h1 nằm trong body, không nằm trong head"
    ],
    [
     "<h2>...</h2>",
     "Tiêu đề cấp hai, mục lớn dưới h1",
     "<h2>Hoạt động nổi bật</h2>",
     "Cấp số càng lớn, tiêu đề càng nhỏ và càng ở cấp dưới"
    ],
    [
     "<h3>...</h3>",
     "Tiêu đề cấp ba, mục con của h2",
     "<h3>Câu lạc bộ Tin học</h3>",
     "Đừng nhảy cấp tuỳ tiện, ví dụ từ h1 xuống thẳng h4, khi xét cấu trúc văn bản"
    ],
    [
     "<h4>...</h4>",
     "Tiêu đề cấp bốn",
     "<h4>Thành viên</h4>",
     "Vẫn là thẻ khối, tự xuống dòng và có khoảng cách trên dưới"
    ],
    [
     "<h5>...</h5>",
     "Tiêu đề cấp năm",
     "<h5>Lịch sinh hoạt</h5>",
     "Chữ nhỏ hơn h4 nhưng vẫn đậm theo mặc định trình duyệt"
    ],
    [
     "<h6>...</h6>",
     "Tiêu đề cấp thấp nhất trong sáu cấp",
     "<h6>Ghi chú nhỏ</h6>",
     "Không có thẻ h7 trong HTML; phương án nhắc h7 là sai"
    ],
    [
     "<p>...</p>",
     "Đoạn văn bản; thẻ khối, tự tách đoạn bằng khoảng cách trên dưới",
     "<p>Trường thành lập năm 1990.</p>",
     "Nhiều khoảng trắng và dấu xuống dòng trong mã nguồn bị trình duyệt gộp lại; muốn tách đoạn phải dùng p mới"
    ],
    [
     "<br>",
     "Xuống dòng ngay trong đoạn, không tạo khoảng cách đoạn; thẻ rỗng",
     "Dòng một<br>Dòng hai",
     "br không có thẻ đóng; dùng nhiều br liên tiếp để tạo khoảng trống là cách làm không chuẩn"
    ],
    [
     "<hr>",
     "Đường kẻ ngang phân tách chủ đề nội dung; thẻ rỗng",
     "<p>Phần trên</p><hr><p>Phần dưới</p>",
     "hr là thẻ rỗng, không chứa nội dung; khác br chỉ xuống dòng"
    ],
    [
     "<pre>...</pre> (ngoài SGK, học để nhận biết)",
     "Giữ nguyên khoảng trắng và xuống dòng như trong mã nguồn, chữ thường dùng phông đơn cách",
     "<pre>Dòng 1\n  Dòng 2</pre>",
     "Khác p ở chỗ pre không gộp khoảng trắng; hay gặp khi trình bày mã lệnh"
    ],
    [
     "<blockquote>...</blockquote> (ngoài SGK, học để nhận biết)",
     "Khối trích dẫn dài từ nguồn khác, thường được thụt lề",
     "<blockquote>Học, học nữa, học mãi.</blockquote>",
     "Là thẻ khối; trích dẫn ngắn trong dòng dùng thẻ q (ngoài SGK, học để nhận biết)"
    ]
   ]
  },
  {
   "type": "text",
   "text": "3. Thẻ định dạng văn bản trong dòng"
  },
  {
   "type": "text",
   "text": "Các thẻ này nằm trong đoạn văn, chỉ tác động lên phần chữ được bao. Cặp hay bị hỏi nhất là strong với b, em với i: hình thức giống nhau nhưng ý nghĩa ngữ nghĩa khác nhau."
  },
  {
   "type": "table",
   "rows": [
    [
     "Thẻ",
     "Ý nghĩa",
     "Ví dụ",
     "Bẫy / lưu ý thi"
    ],
    [
     "<strong>...</strong>",
     "Nhấn mạnh nội dung quan trọng, hiển thị in đậm",
     "<strong>Lưu ý:</strong> nộp bài đúng hạn",
     "strong mang ý nghĩa quan trọng, không chỉ là in đậm trang trí"
    ],
    [
     "<b>...</b>",
     "In đậm về mặt trình bày, không nhấn mạnh tầm quan trọng",
     "<b>Từ khoá</b> trong bài",
     "Hiển thị giống strong nhưng khác ngữ nghĩa; đề hay hỏi điểm này"
    ],
    [
     "<em>...</em>",
     "Nhấn giọng, nhấn mạnh ý, hiển thị in nghiêng",
     "<em>không</em> được tự ý sửa đáp án",
     "em là nhấn mạnh ngữ nghĩa, cặp với strong"
    ],
    [
     "<i>...</i>",
     "In nghiêng về mặt trình bày, ví dụ thuật ngữ, tên tác phẩm",
     "<i>HTML</i> là ngôn ngữ đánh dấu",
     "Hiển thị giống em nhưng không mang ý nhấn giọng"
    ],
    [
     "Gạch chân / chữ lớn bằng CSS (không dùng thẻ trình bày)",
     "HTML5 không hỗ trợ thẻ trình bày big (chữ lớn) và không dùng u để gạch chân trang trí: gạch chân bằng CSS text-decoration: underline; chữ lớn bằng CSS font-size",
     "<span style=\"text-decoration: underline\">điểm cần nhớ</span>; <span style=\"font-size: 24px\">tiêu đề lớn</span>",
     "⚠ Bẫy: phương án dùng <big> hoặc <u> để trình bày là sai chuẩn HTML5; chữ gạch chân dễ nhầm liên kết, liên kết thật phải dùng thẻ a"
    ],
    [
     "<mark>...</mark>",
     "Đánh dấu, tô sáng đoạn chữ như bút dạ quang",
     "<mark>hạn nộp 20/12</mark>",
     "mark là tô sáng nổi bật, không phải đổi màu chữ bằng CSS color"
    ],
    [
     "<small>...</small> (ngoài SGK, học để nhận biết)",
     "Chữ nhỏ cho ghi chú phụ, bản quyền, điều khoản",
     "<small>© 2026 Tổ Tin học</small>",
     "small chỉ làm chữ nhỏ đi một cấp, không phải thẻ tiêu đề"
    ],
    [
     "<sup>...</sup> (ngoài SGK, học để nhận biết)",
     "Chỉ số trên, dùng cho số mũ, chú thích",
     "x<sup>2</sup> hiển thị x²",
     "sup là trên, sub là dưới; hai thẻ này hay bị đảo trong phương án nhiễu"
    ],
    [
     "<sub>...</sub> (ngoài SGK, học để nhận biết)",
     "Chỉ số dưới, dùng cho công thức hoá học",
     "H<sub>2</sub>O hiển thị H₂O",
     "Đừng nhầm sub với gạch chân CSS text-decoration"
    ],
    [
     "<del>...</del> và <ins>...</ins> (ngoài SGK, học để nhận biết)",
     "del là nội dung đã xoá, gạch ngang; ins là nội dung mới chèn, gạch chân",
     "Giá <del>200.000</del> <ins>150.000</ins>",
     "del gạch ngang chứ không gạch chân; ins mới là gạch chân"
    ],
    [
     "<code>...</code> (ngoài SGK, học để nhận biết)",
     "Đoạn mã lệnh ngắn trong dòng, phông đơn cách",
     "Dùng thẻ <code>p</code> cho đoạn văn",
     "Muốn hiện dấu nhỏ hơn trong văn bản phải viết thực thể &lt; để trình duyệt không hiểu nhầm là thẻ"
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: strong/em và b/i cho hình thức giống hệt nhau (đậm/nghiêng) nhưng khác ý nghĩa. Câu hỏi hỏi “nhấn mạnh nội dung quan trọng” thì đáp án là strong, hỏi “nhấn giọng” là em; b và i chỉ là trình bày. ⚠ HTML5 không hỗ trợ thẻ trình bày big/u: muốn chữ lớn dùng CSS font-size, gạch chân dùng CSS text-decoration: underline; gạch chân không tạo liên kết, mark tô sáng không phải đổi màu chữ."
  },
  {
   "type": "text",
   "text": "4. Danh sách có thứ tự, không thứ tự và danh sách lồng nhau"
  },
  {
   "type": "text",
   "text": "Danh sách gồm thẻ bao ngoài quyết định kiểu danh sách và thẻ li cho từng mục. Khi đọc mã, hãy đếm số li để biết số mục, và xem li nào chứa danh sách con để biết cấu trúc lồng nhau."
  },
  {
   "type": "table",
   "rows": [
    [
     "Thẻ / thuộc tính",
     "Ý nghĩa",
     "Ví dụ",
     "Bẫy / lưu ý thi"
    ],
    [
     "<ul>...</ul>",
     "Danh sách không thứ tự, mỗi mục có dấu chấm đầu dòng theo mặc định",
     "<ul><li>Toán</li><li>Tin</li></ul>",
     "ul là unordered list; thứ tự các mục không mang ý xếp hạng"
    ],
    [
     "<ol>...</ol>",
     "Danh sách có thứ tự, tự đánh số 1, 2, 3... theo mặc định",
     "<ol><li>Bước 1</li><li>Bước 2</li></ol>",
     "ol là ordered list; thêm hoặc xoá mục, số thứ tự tự cập nhật"
    ],
    [
     "<li>...</li>",
     "Một mục trong danh sách, dùng chung cho cả ul và ol",
     "<li>Học HTML</li>",
     "li phải nằm trong ul hoặc ol; li đứng một mình ngoài danh sách là sai cấu trúc"
    ],
    [
     "type của ol: type=\"1\"",
     "Đánh số thập phân 1, 2, 3 (mặc định)",
     "<ol type=\"1\"><li>Mục một</li></ol>",
     "type của ol quyết định kiểu kí hiệu thứ tự, khác type của input"
    ],
    [
     "type=\"A\" và type=\"a\" của ol",
     "Đánh thứ tự bằng chữ cái hoa A, B, C hoặc chữ thường a, b, c",
     "<ol type=\"A\"><li>Mục A</li></ol>",
     "A hoa và a thường cho kết quả khác nhau; đọc kĩ chữ hoa/thường trong mã"
    ],
    [
     "type=\"I\" và type=\"i\" của ol",
     "Đánh thứ tự bằng số La Mã hoa I, II, III hoặc thường i, ii, iii",
     "<ol type=\"I\"><li>Chương một</li></ol>",
     "I hoa là La Mã hoa, i thường là La Mã thường"
    ],
    [
     "start của ol",
     "Số bắt đầu đánh thứ tự",
     "<ol start=\"5\"><li>Mục năm</li></ol>",
     "start chỉ dùng cho ol; mục đầu tiên mang số ở start rồi tăng dần"
    ],
    [
     "reversed của ol (ngoài SGK, học để nhận biết)",
     "Đánh số ngược, giảm dần",
     "<ol reversed><li>Ba</li><li>Hai</li></ol>",
     "reversed là thuộc tính không cần giá trị; chỉ có ý nghĩa với ol"
    ],
    [
     "Danh sách lồng nhau",
     "Danh sách con đặt bên trong một li của danh sách cha",
     "<ul><li>Web<ul><li>HTML</li></ul></li></ul>",
     "Danh sách con phải nằm trong li, không đặt trực tiếp trong ul/ol cha"
    ],
    [
     "<dl>, <dt>, <dd> (ngoài SGK, học để nhận biết)",
     "Danh sách mô tả: dl bao ngoài, dt là thuật ngữ, dd là phần giải thích",
     "<dl><dt>HTML</dt><dd>Ngôn ngữ đánh dấu</dd></dl>",
     "dl không dùng li; dt là tên mục, dd là mô tả của mục đó"
    ]
   ]
  },
  {
   "type": "text",
   "text": "5. Bảng: dòng, ô tiêu đề, ô dữ liệu và gộp ô"
  },
  {
   "type": "text",
   "text": "Bảng được dựng theo dòng: table bao ngoài, mỗi tr là một dòng, trong dòng có th là ô tiêu đề hoặc td là ô dữ liệu. Đếm số tr để biết số dòng, đếm số ô trong một dòng để biết số cột, chú ý ô gộp làm thay đổi số ô thực tế."
  },
  {
   "type": "table",
   "rows": [
    [
     "Thẻ / thuộc tính",
     "Ý nghĩa",
     "Ví dụ",
     "Bẫy / lưu ý thi"
    ],
    [
     "<table>...</table>",
     "Bao toàn bộ bảng",
     "<table>...</table>",
     "Nội dung bảng phải nằm trong tr, không viết chữ trực tiếp trong table"
    ],
    [
     "<tr>...</tr>",
     "Một dòng của bảng (table row)",
     "<tr><td>An</td><td>9</td></tr>",
     "Số thẻ tr bằng số dòng; tr không tự tạo cột"
    ],
    [
     "<th>...</th>",
     "Ô tiêu đề, mặc định in đậm và căn giữa",
     "<th>Họ tên</th>",
     "th thường ở dòng đầu hoặc cột đầu; khác td là ô dữ liệu thường"
    ],
    [
     "<td>...</td>",
     "Ô dữ liệu thường, mặc định căn trái",
     "<td>Nguyễn Văn An</td>",
     "td và th đều là ô; chỉ khác vai trò và định dạng mặc định"
    ],
    [
     "colspan=\"n\"",
     "Gộp n ô theo chiều ngang, tức gộp n cột thành một ô",
     "<td colspan=\"2\">Gộp hai cột</td>",
     "colspan gộp cột (ngang); dòng chứa ô gộp sẽ ít thẻ td hơn số cột"
    ],
    [
     "rowspan=\"n\"",
     "Gộp n ô theo chiều dọc, tức một ô chiếm n dòng",
     "<td rowspan=\"3\">Gộp ba dòng</td>",
     "rowspan gộp dòng (dọc); các dòng dưới bị ô này chiếm chỗ nên ít ô hơn"
    ],
    [
     "<caption>...</caption> (ngoài SGK, học để nhận biết)",
     "Tiêu đề của bảng, đặt ngay sau thẻ mở table",
     "<caption>Bảng điểm</caption>",
     "caption là tiêu đề bảng, khác th là tiêu đề của một cột/dòng"
    ],
    [
     "<thead>, <tbody>, <tfoot> (ngoài SGK, học để nhận biết)",
     "Nhóm các dòng thành phần đầu, thân và chân bảng",
     "<thead><tr><th>Tên</th></tr></thead>",
     "Ba thẻ này nhóm dòng tr, không thay thế tr; thứ tự viết thead, tbody, tfoot"
    ],
    [
     "border của table (cách cũ, không nên dùng)",
     "Thuộc tính cũ tạo đường viền bảng; HTML5 khuyến nghị dùng CSS border",
     "<table border=\"1\">...</table>",
     "Gặp trong đề để nhận biết; làm trang thật nên định dạng viền bằng CSS"
    ],
    [
     "scope của th (ngoài SGK, học để nhận biết)",
     "Cho biết th là tiêu đề của cột (col) hay của dòng (row), hỗ trợ đọc màn hình",
     "<th scope=\"col\">Điểm</th>",
     "scope chỉ gắn cho th; không làm thay đổi hình thức hiển thị"
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: colspan và rowspan rất dễ đảo. Nhớ theo tên: col là cột nên colspan gộp theo cột, trải ngang; row là dòng nên rowspan gộp theo dòng, trải dọc. Khi đếm cột của bảng có ô gộp, phải cộng cả phần cột bị ô gộp chiếm, không chỉ đếm số thẻ td."
  },
  {
   "type": "text",
   "text": "6. Liên kết, neo trong trang và cách mở liên kết"
  },
  {
   "type": "text",
   "text": "Thẻ a tạo siêu liên kết: href cho biết đích đến, nội dung giữa cặp thẻ là phần người dùng nhìn thấy và bấm vào. Đích đến có thể là trang khác, một vị trí trong cùng trang, địa chỉ thư điện tử hoặc số điện thoại."
  },
  {
   "type": "table",
   "rows": [
    [
     "Thẻ / thuộc tính",
     "Ý nghĩa",
     "Ví dụ",
     "Bẫy / lưu ý thi"
    ],
    [
     "<a href=\"...\">...</a>",
     "Tạo siêu liên kết; href chứa địa chỉ đích",
     "<a href=\"gioithieu.html\">Giới thiệu</a>",
     "Chữ hiển thị nằm giữa cặp thẻ a; href không hiển thị thành chữ trên trang"
    ],
    [
     "href=\"#ten_id\"",
     "Neo nội bộ: bấm vào cuộn tới phần tử có id trùng tên trong cùng trang",
     "<a href=\"#lichhoc\">Xem lịch học</a> tới <h2 id=\"lichhoc\">",
     "Phải có phần tử mang id tương ứng; dấu # đứng trước tên id, không viết id=\"#lichhoc\""
    ],
    [
     "href=\"trang.html#ten_id\"",
     "Mở trang khác rồi cuộn tới vị trí có id đó trong trang đích",
     "<a href=\"lop.html#to1\">Tổ 1</a>",
     "Phần trước # là tệp trang, phần sau # là vị trí trong trang đó"
    ],
    [
     "target=\"_blank\"",
     "Mở liên kết ở tab hoặc cửa sổ mới",
     "<a href=\"https://example.com\" target=\"_blank\">Mở trang</a>",
     "_blank có dấu gạch dưới ở đầu; viết blank thiếu gạch dưới là sai giá trị chuẩn"
    ],
    [
     "target=\"_self\"",
     "Mở liên kết ngay tại tab hiện tại, là cách mặc định",
     "<a href=\"trang2.html\" target=\"_self\">Trang 2</a>",
     "Không ghi target thì trình duyệt cũng mở tại tab hiện tại như _self"
    ],
    [
     "title của thẻ a",
     "Chú thích hiện khi di chuột qua liên kết",
     "<a href=\"a.html\" title=\"Trang giới thiệu\">Giới thiệu</a>",
     "title là chú thích khi rê chuột, khác chữ hiển thị của liên kết và khác alt của ảnh"
    ],
    [
     "href=\"mailto:...\"",
     "Liên kết mở chương trình gửi thư tới địa chỉ thư điện tử",
     "<a href=\"mailto:to@example.com\">Gửi thư</a>",
     "Sau mailto: là địa chỉ thư, không có dấu //"
    ],
    [
     "href=\"tel:...\" (ngoài SGK, học để nhận biết)",
     "Liên kết gọi điện, hữu ích trên điện thoại",
     "<a href=\"tel:0901234567\">Gọi ngay</a>",
     "Sau tel: là số điện thoại; trên máy tính có thể không có ứng dụng gọi"
    ],
    [
     "download (ngoài SGK, học để nhận biết)",
     "Yêu cầu trình duyệt tải tệp về thay vì mở xem",
     "<a href=\"tailieu.pdf\" download>Tải tài liệu</a>",
     "download gắn cho thẻ a; không phải thuộc tính của img hay form"
    ],
    [
     "rel=\"noopener\" (ngoài SGK, học để nhận biết)",
     "Tăng an toàn khi mở liên kết tab mới bằng target=\"_blank\"",
     "<a href=\"https://example.com\" target=\"_blank\" rel=\"noopener\">Mở</a>",
     "rel mô tả quan hệ với trang đích; rel của link CSS nhận giá trị stylesheet"
    ]
   ]
  },
  {
   "type": "text",
   "text": "7. Ảnh, âm thanh, video và khung nội tuyến"
  },
  {
   "type": "text",
   "text": "Nhóm này nhúng tài nguyên vào trang nên dùng thuộc tính src để chỉ nguồn tệp, trừ ảnh còn có alt là văn bản thay thế. Phân biệt rõ src của thẻ nhúng với href của thẻ liên kết là điểm bẫy kinh điển."
  },
  {
   "type": "table",
   "rows": [
    [
     "Thẻ / thuộc tính",
     "Ý nghĩa",
     "Ví dụ",
     "Bẫy / lưu ý thi"
    ],
    [
     "<img src=\"...\" alt=\"...\">",
     "Chèn ảnh; thẻ rỗng, không có thẻ đóng",
     "<img src=\"lop.jpg\" alt=\"Ảnh lớp 12A1\">",
     "img dùng src, không dùng href; không viết thẻ đóng </img>"
    ],
    [
     "src của img",
     "Đường dẫn tới tệp ảnh được nhúng vào trang",
     "src=\"images/lop.jpg\"",
     "src chỉ nguồn tài nguyên nhúng; href mới là đích của liên kết bấm vào"
    ],
    [
     "alt của img",
     "Văn bản thay thế: hiện khi ảnh lỗi, được đọc cho người khiếm thị, hỗ trợ tìm kiếm",
     "alt=\"Sơ đồ mạng LAN\"",
     "alt không phải chú thích rê chuột; chú thích rê chuột là title. Ảnh trang trí thuần tuý để alt=\"\""
    ],
    [
     "width, height của img",
     "Chiều rộng, chiều cao hiển thị của ảnh, ghi số đo bằng điểm ảnh",
     "<img src=\"a.jpg\" alt=\"A\" width=\"300\" height=\"200\">",
     "Trong thuộc tính HTML ghi số không kèm đơn vị px; chỉ đặt một chiều thì chiều còn lại tự co theo tỉ lệ"
    ],
    [
     "<audio>...</audio>",
     "Nhúng âm thanh, thường kèm controls để hiện nút phát",
     "<audio controls src=\"baihat.mp3\"></audio>",
     "audio là thẻ đôi, có thẻ đóng; thiếu controls người dùng khó điều khiển phát"
    ],
    [
     "<video>...</video>",
     "Nhúng video, thường kèm controls, width, height",
     "<video controls width=\"640\" src=\"baihoc.mp4\"></video>",
     "video dùng src hoặc thẻ source bên trong; không dùng href"
    ],
    [
     "<source>",
     "Khai báo nguồn tệp cho audio/video, cho phép liệt kê nhiều định dạng dự phòng; thẻ rỗng",
     "<source src=\"baihoc.mp4\" type=\"video/mp4\">",
     "source đặt bên trong audio hoặc video; trình duyệt chọn nguồn đầu tiên phát được"
    ],
    [
     "controls",
     "Hiện thanh điều khiển phát/tạm dừng, âm lượng, tua",
     "<video controls src=\"v.mp4\"></video>",
     "controls là thuộc tính không cần giá trị; viết controls=\"controls\" vẫn đúng nhưng không bắt buộc"
    ],
    [
     "autoplay",
     "Tự động phát khi tải trang",
     "<audio autoplay muted src=\"nhac.mp3\"></audio>",
     "Trình duyệt thường chặn tự phát có tiếng; autoplay kèm muted mới dễ được phép phát"
    ],
    [
     "loop và muted",
     "loop phát lặp lại; muted tắt tiếng ban đầu",
     "<video autoplay muted loop src=\"nen.mp4\"></video>",
     "muted chỉ tắt tiếng lúc đầu, người dùng vẫn bật tiếng lại được bằng controls"
    ],
    [
     "poster của video (ngoài SGK, học để nhận biết)",
     "Ảnh bìa hiện trước khi video phát",
     "<video poster=\"bia.jpg\" controls src=\"v.mp4\"></video>",
     "poster là đường dẫn ảnh bìa, không phải tệp video"
    ],
    [
     "<iframe src=\"...\">...</iframe>",
     "Khung nội tuyến: nhúng một trang web khác vào trong trang hiện tại",
     "<iframe src=\"bando.html\" width=\"600\" height=\"400\"></iframe>",
     "iframe dùng src như img/video; iframe có thẻ đóng, khác img là thẻ rỗng"
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: src và href không thay thế cho nhau. Thẻ nhúng tài nguyên vào trang (img, audio, video, source, iframe, script) dùng src; thẻ tạo liên kết để bấm chuyển đi (a, link) dùng href. Cặp bẫy thứ hai: alt là văn bản thay thế của ảnh, title là chú thích khi di chuột; hai thuộc tính này không đổi chỗ cho nhau."
  },
  {
   "type": "text",
   "text": "8. Thẻ div, span và phân biệt phần tử khối với phần tử nội tuyến"
  },
  {
   "type": "text",
   "text": "div và span là hai thẻ chứa đa năng không mang ý nghĩa nội dung riêng: div chia khối lớn, span bọc đoạn nhỏ trong dòng, chủ yếu để gắn id, class rồi định dạng bằng CSS. Nắm chắc tính khối/nội tuyến giúp dự đoán bố cục khi đọc mã."
  },
  {
   "type": "table",
   "rows": [
    [
     "Thẻ / khái niệm",
     "Ý nghĩa",
     "Ví dụ",
     "Bẫy / lưu ý thi"
    ],
    [
     "<div>...</div>",
     "Thẻ chứa dạng khối, chia trang thành các khối lớn để bố cục và định dạng",
     "<div class=\"hop\">Nội dung khối</div>",
     "div tự xuống dòng, chiếm hết chiều ngang; div không tự có màu nền hay viền nếu không định dạng CSS"
    ],
    [
     "<span>...</span>",
     "Thẻ chứa nội tuyến, bọc một đoạn ngắn trong dòng để định dạng riêng",
     "Chữ <span class=\"do\">màu đỏ</span> trong câu",
     "span không xuống dòng, không tạo khoảng cách đoạn; muốn chia khối lớn phải dùng div"
    ],
    [
     "Phần tử khối (block)",
     "Bắt đầu trên dòng mới, chiếm hết chiều ngang sẵn có; ví dụ h1–h6, p, div, ul, ol, table, form",
     "<p>Đoạn một</p><p>Đoạn hai</p> hiện thành hai đoạn tách nhau",
     "Hai phần tử khối liên tiếp không nằm chung một dòng theo mặc định"
    ],
    [
     "Phần tử nội tuyến (inline)",
     "Nằm trong dòng chữ, chỉ chiếm vừa nội dung; ví dụ a, span, strong, em, img, label",
     "Xem <a href=\"a.html\">trang này</a> ngay tại đây",
     "img là phần tử nội tuyến nên ảnh nhỏ có thể nằm cùng dòng với chữ"
    ],
    [
     "<header>, <footer> (ngoài SGK, học để nhận biết)",
     "Phần đầu trang và chân trang, thẻ ngữ nghĩa dạng khối",
     "<header>Logo và menu</header>",
     "Về hiển thị chúng giống div; khác ở ý nghĩa cấu trúc, không tự có định dạng đặc biệt"
    ],
    [
     "<nav> (ngoài SGK, học để nhận biết)",
     "Khối chứa liên kết điều hướng chính của trang",
     "<nav><a href=\"a.html\">Trang chủ</a></nav>",
     "nav chứa các liên kết menu; bản thân nav không tạo liên kết"
    ],
    [
     "<main>, <section>, <article>, <aside> (ngoài SGK, học để nhận biết)",
     "main là nội dung chính, section là một mục, article là bài độc lập, aside là nội dung phụ bên lề",
     "<section><h2>Tin tức</h2></section>",
     "Cả bốn đều dạng khối như div; đề chỉ yêu cầu nhận biết ý nghĩa"
    ]
   ]
  },
  {
   "type": "text",
   "text": "9. Thuộc tính chung gắn được cho hầu hết các thẻ"
  },
  {
   "type": "text",
   "text": "Thuộc tính luôn viết trong thẻ mở, theo dạng ten=\"gia tri\". Một số thuộc tính dùng chung cho gần như mọi thẻ, quan trọng nhất là id và class vì chúng là cầu nối sang CSS, neo liên kết và xử lí tương tác."
  },
  {
   "type": "table",
   "rows": [
    [
     "Thuộc tính",
     "Ý nghĩa",
     "Ví dụ",
     "Bẫy / lưu ý thi"
    ],
    [
     "id=\"ten\"",
     "Định danh duy nhất của một phần tử trong trang; dùng cho neo #ten và bộ chọn CSS #ten",
     "<h2 id=\"lichhoc\">Lịch học</h2>",
     "Một id chỉ dùng cho một phần tử; tên id không chứa khoảng trắng và phân biệt chữ hoa/thường"
    ],
    [
     "class=\"ten\"",
     "Gán lớp dùng chung cho nhiều phần tử; bộ chọn CSS viết .ten",
     "<p class=\"do\">Đoạn đỏ</p>",
     "Một phần tử có thể mang nhiều class cách nhau bằng khoảng trắng: class=\"do dam\""
    ],
    [
     "style=\"...\"",
     "CSS nội tuyến, định dạng riêng cho đúng thẻ đó",
     "<p style=\"color: red;\">Chữ đỏ</p>",
     "style là thuộc tính trong thẻ mở; khác thẻ style chứa CSS cho cả trang trong head"
    ],
    [
     "title=\"...\"",
     "Chú thích hiện khi di chuột qua phần tử",
     "<p title=\"Ghi chú thêm\">Đoạn văn</p>",
     "title không hiện thường trực trên trang; đừng nhầm với thẻ title trong head"
    ],
    [
     "lang=\"vi\"",
     "Khai báo ngôn ngữ của phần tử, thường đặt ở thẻ html",
     "<html lang=\"vi\">",
     "lang giúp trình đọc màn hình và công cụ tìm kiếm; vi là tiếng Việt, en là tiếng Anh"
    ],
    [
     "hidden (ngoài SGK, học để nhận biết)",
     "Ẩn phần tử khỏi trang, không hiển thị",
     "<p hidden>Đoạn đang ẩn</p>",
     "hidden là thuộc tính không cần giá trị; nội dung vẫn còn trong mã nguồn"
    ],
    [
     "dir=\"ltr\" / dir=\"rtl\" (ngoài SGK, học để nhận biết)",
     "Hướng đọc văn bản: trái sang phải hoặc phải sang trái",
     "<p dir=\"ltr\">Văn bản tiếng Việt</p>",
     "Tiếng Việt dùng ltr; rtl dành cho ngôn ngữ đọc phải sang trái như tiếng Ả Rập"
    ],
    [
     "tabindex (ngoài SGK, học để nhận biết)",
     "Thứ tự nhận tiêu điểm khi nhấn phím Tab",
     "<div tabindex=\"0\">Khối bấm Tab tới được</div>",
     "tabindex=\"0\" đưa phần tử vào thứ tự Tab tự nhiên; giá trị âm loại khỏi thứ tự Tab"
    ],
    [
     "data-* (ngoài SGK, học để nhận biết)",
     "Thuộc tính dữ liệu tự đặt cho trang, tên bắt đầu bằng data-",
     "<li data-diem=\"9\">An</li>",
     "data-* không hiển thị trên trang; dùng để lưu dữ liệu phụ cho mã xử lí"
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: id và class khác nhau ở tính duy nhất và dấu viết trong CSS. id dùng cho một phần tử, CSS viết #ten và neo liên kết viết href=\"#ten\"; class dùng chung cho nhiều phần tử, CSS viết .ten. Đảo dấu # và . là lỗi sai kinh điển trong đề."
  },
  {
   "type": "text",
   "text": "Câu mẫu 1 (trắc nghiệm): Để chữ “Trang chủ” khi bấm vào sẽ mở tệp trangchu.html ở một tab mới, đoạn mã nào đúng?\nA. <a src=\"trangchu.html\" target=\"_blank\">Trang chủ</a>\nB. <a href=\"trangchu.html\" target=\"_blank\">Trang chủ</a>\nC. <a href=\"trangchu.html\" target=\"_self\">Trang chủ</a>\nD. <img href=\"trangchu.html\" alt=\"Trang chủ\">\nĐáp án: B\n– A sai vì thẻ a dùng href để chỉ đích liên kết, không dùng src; src dành cho thẻ nhúng tài nguyên như img, video, iframe.\n– B đúng vì href=\"trangchu.html\" chỉ đích đến, target=\"_blank\" mở ở tab mới, chữ “Trang chủ” nằm giữa cặp thẻ a là phần hiển thị để bấm.\n– C sai vì target=\"_self\" mở ngay tại tab hiện tại, trái yêu cầu mở tab mới.\n– D sai vì img là thẻ chèn ảnh dùng src và alt, không tạo liên kết bấm chuyển trang, và img cũng không dùng href."
  },
  {
   "type": "text",
   "text": "Câu mẫu 2 (đúng/sai): Cho đoạn mã sau:\n<h2 id=\"muc1\">Danh sách môn học</h2>\n<ul>\n<li>Tin học</li>\n<li>Toán</li>\n</ul>\n<img src=\"lop.jpg\" alt=\"Ảnh lớp học\" width=\"300\">\n<a href=\"#muc1\">Về đầu mục</a>\nXét tính đúng/sai của các phát biểu sau:\na) Danh sách trên tự động đánh số 1, 2 trước mỗi môn học.\nb) Bấm vào liên kết “Về đầu mục” sẽ cuộn tới tiêu đề có id=\"muc1\" trong cùng trang.\nc) Thuộc tính alt chứa đường dẫn tới tệp ảnh lop.jpg.\nd) Thẻ img trong đoạn mã là thẻ rỗng, không cần thẻ đóng.\nĐáp án: a) Sai; b) Đúng; c) Sai; d) Đúng\n– a) Sai vì ul là danh sách không thứ tự, hiện dấu chấm đầu dòng; muốn tự đánh số phải dùng ol.\n– b) Đúng vì href=\"#muc1\" là neo nội bộ trỏ tới phần tử có id=\"muc1\" trong cùng trang.\n– c) Sai vì đường dẫn tệp ảnh nằm ở src=\"lop.jpg\"; alt=\"Ảnh lớp học\" là văn bản thay thế hiện khi ảnh không tải được.\n– d) Đúng vì img là thẻ rỗng, chỉ có thẻ mở kèm thuộc tính, không có thẻ đóng </img>."
  },
  {
   "type": "text",
   "text": "Checklist tự kiểm — Phần 1 (tự đánh dấu mỗi mục theo 3 mức: Chưa biết / Biết sơ / Làm chắc)"
  },
  {
   "type": "text",
   "text": "☐ Viết được khung trang đầy đủ: DOCTYPE, html lang, head có meta charset và title, body chứa nội dung"
  },
  {
   "type": "text",
   "text": "☐ Phân biệt title trong head với h1 trong body và biết h1–h6 là sáu cấp tiêu đề, không có h7"
  },
  {
   "type": "text",
   "text": "☐ Biết p tách đoạn, br xuống dòng trong đoạn, hr kẻ đường ngang phân tách"
  },
  {
   "type": "text",
   "text": "☐ Phân biệt strong/em (ngữ nghĩa) với b/i (trình bày), biết gạch chân bằng CSS text-decoration, chữ lớn bằng font-size (không dùng big/u trình bày), mark là tô sáng"
  },
  {
   "type": "text",
   "text": "☐ Dựng được ul, ol, li, danh sách lồng nhau và biết type, start của ol"
  },
  {
   "type": "text",
   "text": "☐ Dựng được bảng table, tr, th, td và phân biệt colspan gộp cột với rowspan gộp dòng"
  },
  {
   "type": "text",
   "text": "☐ Tạo được liên kết a href, neo #id, target=\"_blank\" mở tab mới, mailto gửi thư"
  },
  {
   "type": "text",
   "text": "☐ Chèn được img với src và alt, audio/video có controls, iframe nhúng trang khác"
  },
  {
   "type": "text",
   "text": "☐ Phân biệt div dạng khối với span nội tuyến và kể được ví dụ phần tử khối, phần tử nội tuyến"
  },
  {
   "type": "text",
   "text": "☐ Dùng đúng id duy nhất với dấu # và class dùng chung với dấu ., biết style, title, lang"
  }
 ]
};
export default data;
