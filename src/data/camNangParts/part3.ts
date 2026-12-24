// Cẩm nang chi tiết Phần 3 — tải lười khi mở phần.
import type { CamNangPartData } from "@/data/camNang";
const data: CamNangPartData = {
 "starRows": [
  [
   "★ Điểm kiến thức",
   "Mức ưu tiên ôn"
  ],
  [
   "color (màu chữ)",
   "Thuộc tính CSS hay ra nhất"
  ],
  [
   "background-color / background-image",
   "Phân biệt màu nền và ảnh nền"
  ],
  [
   "font-size / font-family",
   "Thuộc chắc"
  ],
  [
   "Đơn vị px / em / rem / %",
   "Hay gắn trong câu đọc mã CSS"
  ],
  [
   "border / border-style / border-radius",
   "Bẫy dashed/dotted/solid"
  ],
  [
   "font-weight / font-style",
   "Ra đều"
  ],
  [
   "text-align",
   "Nhớ thêm justify"
  ],
  [
   "width / height",
   "Ra đều"
  ],
  [
   "padding và margin (mô hình hộp)",
   "Bẫy: thứ tự Trên–Phải–Dưới–Trái"
  ],
  [
   "text-decoration / text-transform",
   "Học nhận biết"
  ],
  [
   "line-height, letter-spacing, word-spacing, text-indent, text-shadow",
   "Ít ra — học nhận biết"
  ],
  [
   "display (block/inline/none/inline-block)",
   "Ít ra hơn tưởng — học nhận biết"
  ],
  [
   "list-style",
   "Ít ra"
  ]
 ],
 "blocks": [
  {
   "type": "text",
   "text": "Phần này là bảng tra cứu thuộc tính CSS theo nhóm công dụng và các bộ chọn theo quan hệ giữa các thẻ. Cách học: nhìn tên thuộc tính đoán được nó chỉnh cái gì, nhìn giá trị đoán được kết quả hiển thị, và luôn kiểm tra dấu hai chấm, dấu chấm phẩy, đơn vị đi kèm."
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
     "Công dụng và giá trị thường gặp",
     "Ví dụ ngắn",
     "Bẫy hay gặp"
    ],
    [
     "color",
     "Màu chữ của phần tử và chữ con kế thừa",
     "color: red;",
     "color là màu chữ, không phải màu nền"
    ],
    [
     "font-size",
     "Cỡ chữ; nhận px, em, rem, phần trăm, từ khoá small, medium, large",
     "font-size: 20px;",
     "Thiếu đơn vị với số khác 0 thì khai báo bị bỏ qua"
    ],
    [
     "font-family",
     "Phông chữ; nên liệt kê phông dự phòng, tên có dấu cách đặt trong nháy",
     "font-family: Arial, sans-serif;",
     "Arial không có trên máy thì trình duyệt dùng phông dự phòng tiếp theo"
    ],
    [
     "font-weight",
     "Độ đậm: normal, bold hoặc số 100 đến 900",
     "font-weight: bold;",
     "bold tương đương mức 700; không viết font-weight: italic"
    ],
    [
     "font-style",
     "Kiểu chữ: normal, italic, oblique",
     "font-style: italic;",
     "italic là nghiêng; đừng nhầm với font-weight là đậm"
    ],
    [
     "text-align",
     "Căn ngang nội dung trong khối: left, right, center, justify",
     "text-align: center;",
     "center căn nội dung bên trong, không tự căn giữa chính khối"
    ],
    [
     "text-decoration",
     "Trang trí chữ: underline, overline, line-through, none",
     "text-decoration: none;",
     "none thường dùng để bỏ gạch chân mặc định của liên kết"
    ],
    [
     "text-transform",
     "Đổi dạng chữ: uppercase, lowercase, capitalize, none",
     "text-transform: uppercase;",
     "Chỉ đổi cách hiển thị, không đổi chữ gốc trong mã HTML"
    ],
    [
     "line-height",
     "Chiều cao dòng; số không đơn vị là bội số của cỡ chữ",
     "line-height: 1.5;",
     "1.5 nghĩa là gấp rưỡi cỡ chữ, không phải 1.5px"
    ],
    [
     "letter-spacing",
     "Khoảng cách giữa các kí tự",
     "letter-spacing: 2px;",
     "Tăng cả khoảng sau kí tự cuối dòng trong nhiều trường hợp"
    ],
    [
     "word-spacing",
     "Khoảng cách cộng thêm giữa các từ",
     "word-spacing: 5px;",
     "Khác letter-spacing ở chỗ chỉ tác động giữa các từ"
    ],
    [
     "text-indent",
     "Thụt đầu dòng đầu tiên của đoạn",
     "text-indent: 30px;",
     "Chỉ dòng đầu, không thụt toàn bộ đoạn như padding-left"
    ],
    [
     "text-shadow",
     "Bóng chữ: lệch ngang, lệch dọc, độ mờ, màu",
     "text-shadow: 2px 2px 4px gray;",
     "Thứ tự lệch ngang trước, lệch dọc sau"
    ],
    [
     "font (viết tắt)",
     "Gộp font-style, font-weight, font-size, line-height, font-family",
     "font: italic bold 16px/1.5 Arial, sans-serif;",
     "Viết tắt thiếu font-size hoặc font-family dễ bị trình duyệt bỏ qua"
    ],
    [
     "vertical-align",
     "Căn dọc phần tử inline hoặc ô bảng: top, middle, bottom, baseline",
     "vertical-align: middle;",
     "Không phải cách căn giữa mọi khối theo chiều dọc"
    ],
    [
     "white-space",
     "Cách xử lí khoảng trắng và ngắt dòng: normal, nowrap, pre (ngoài SGK, học để nhận biết)",
     "white-space: nowrap;",
     "nowrap giữ nội dung trên một dòng, có thể tràn ngang"
    ]
   ]
  },
  {
   "type": "text",
   "text": "2. Nhóm màu nền, ảnh nền và khung viền"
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
     "background-color",
     "Màu nền của phần tử",
     "background-color: yellow;",
     "Khác color là màu chữ"
    ],
    [
     "background-image",
     "Ảnh nền bằng url, hoặc none",
     "background-image: url(\"anh.jpg\");",
     "Đường dẫn tính từ tệp CSS khi viết trong tệp CSS ngoài"
    ],
    [
     "background-repeat",
     "Lặp ảnh nền: repeat, no-repeat, repeat-x, repeat-y",
     "background-repeat: no-repeat;",
     "Mặc định ảnh nền lặp cả hai chiều"
    ],
    [
     "background-position",
     "Vị trí ảnh nền: left, center, right, top, bottom hoặc toạ độ",
     "background-position: center;",
     "center ở đây là vị trí ảnh, không phải căn chữ"
    ],
    [
     "background-size",
     "Kích thước ảnh nền: auto, cover, contain hoặc độ dài (ngoài SGK, học để nhận biết)",
     "background-size: cover;",
     "cover phủ kín và có thể cắt ảnh; contain hiện trọn ảnh"
    ],
    [
     "background (viết tắt)",
     "Gộp màu nền, ảnh nền, lặp, vị trí, kích thước",
     "background: yellow url(\"anh.jpg\") no-repeat center;",
     "Viết tắt đặt lại các thành phần nền không nêu về mặc định"
    ],
    [
     "border-width",
     "Độ dày viền: thin, medium, thick hoặc độ dài",
     "border-width: 2px;",
     "Chỉ dày mà không có kiểu nét thì thường không thấy viền"
    ],
    [
     "border-style",
     "Kiểu nét: solid liền, dashed gạch đứt, dotted chấm, double nét đôi, none",
     "border-style: dashed;",
     "dashed là gạch đứt, dotted là chấm; cặp dễ đảo nhất"
    ],
    [
     "border-color",
     "Màu viền",
     "border-color: blue;",
     "Không khai báo thì viền thường lấy màu chữ hiện tại"
    ],
    [
     "border (viết tắt)",
     "Gộp độ dày, kiểu nét, màu viền, thứ tự linh hoạt",
     "border: 1px solid black;",
     "Thiếu kiểu nét như border: 1px black thường không hiện viền"
    ],
    [
     "border-top / right / bottom / left",
     "Viền riêng từng cạnh",
     "border-bottom: 2px dotted red;",
     "Chỉ cạnh được nêu mới có viền đó"
    ],
    [
     "border-radius",
     "Bo góc phần tử; một giá trị áp cho bốn góc",
     "border-radius: 10px;",
     "50 phần trăm trên hộp vuông tạo hình tròn"
    ],
    [
     "outline",
     "Đường bao ngoài viền, không chiếm chỗ trong bố cục (ngoài SGK, học để nhận biết)",
     "outline: 2px solid orange;",
     "Khác border: outline không làm tăng kích thước hộp"
    ],
    [
     "box-shadow",
     "Bóng của hộp: lệch ngang, lệch dọc, mờ, màu (ngoài SGK, học để nhận biết)",
     "box-shadow: 3px 3px 6px gray;",
     "Là bóng của cả hộp, khác text-shadow là bóng chữ"
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: border: 2px red; nhìn tưởng đủ nhưng thiếu kiểu nét nên viền không hiện. Muốn thấy viền phải có border-style khác none, ví dụ border: 2px solid red;. Tương tự, background-color chỉnh nền còn color chỉnh chữ; đề hay đổi hai thuộc tính này cho nhau."
  },
  {
   "type": "text",
   "text": "3. Mô hình hộp, kích thước và cách hiển thị"
  },
  {
   "type": "table",
   "rows": [
    [
     "Thuộc tính / khái niệm",
     "Công dụng và giá trị thường gặp",
     "Ví dụ ngắn",
     "Bẫy hay gặp"
    ],
    [
     "content",
     "Nội dung thật của hộp, lớp trong cùng của mô hình hộp",
     "width: 200px; đặt cho vùng nội dung mặc định",
     "Bốn lớp từ trong ra: nội dung, padding, border, margin"
    ],
    [
     "padding",
     "Đệm trong, từ nội dung tới viền; nền kéo dài qua vùng padding",
     "padding: 10px;",
     "Padding nằm trong viền, margin nằm ngoài viền"
    ],
    [
     "padding 1 giá trị",
     "Bốn phía bằng nhau",
     "padding: 10px;",
     "Cả trên, phải, dưới, trái đều 10px"
    ],
    [
     "padding 2 giá trị",
     "Giá trị đầu cho trên và dưới, giá trị sau cho trái và phải",
     "padding: 10px 20px;",
     "Không phải trên rồi trái; nhớ cặp dọc trước, ngang sau"
    ],
    [
     "padding 3 giá trị",
     "Trên, trái-phải, dưới",
     "padding: 5px 10px 15px;",
     "Giá trị giữa dùng chung cho cả trái và phải"
    ],
    [
     "padding 4 giá trị",
     "Trên, phải, dưới, trái theo chiều kim đồng hồ",
     "padding: 5px 10px 15px 20px;",
     "Thứ tự bắt đầu từ trên, không bắt đầu từ trái"
    ],
    [
     "padding-top / right / bottom / left",
     "Đệm riêng từng phía",
     "padding-left: 24px;",
     "Viết sau dạng viết tắt thì ghi đè phía tương ứng"
    ],
    [
     "margin",
     "Lề ngoài, từ viền ra phần tử xung quanh; trong suốt, không nhận màu nền của hộp",
     "margin: 16px;",
     "Margin âm kéo phần tử lại gần; padding không nhận giá trị âm"
    ],
    [
     "margin 1 đến 4 giá trị",
     "Cùng quy tắc rút gọn như padding: trên, phải, dưới, trái",
     "margin: 5px 10px 15px 20px;",
     "Hai giá trị là dọc rồi ngang, giống padding"
    ],
    [
     "margin: auto",
     "Chia đều lề ngang còn thừa, căn giữa khối có chiều rộng xác định",
     "width: 300px; margin: 0 auto;",
     "Không đặt width thì khối chiếm hết chiều ngang, auto không còn chỗ để chia"
    ],
    [
     "width / height",
     "Chiều rộng, chiều cao; nhận độ dài, phần trăm, auto",
     "width: 200px; height: 100px;",
     "Phần trăm của width tính theo chiều rộng vùng chứa của cha"
    ],
    [
     "max-width / min-width",
     "Giới hạn chiều rộng lớn nhất, nhỏ nhất (ngoài SGK, học để nhận biết)",
     "max-width: 800px;",
     "Ảnh max-width: 100 phần trăm không tràn khỏi khung chứa"
    ],
    [
     "box-sizing",
     "Cách tính kích thước: content-box mặc định, border-box gồm cả padding và border (ngoài SGK, học để nhận biết)",
     "box-sizing: border-box;",
     "Mặc định width chưa gồm padding và border nên hộp thật rộng hơn width"
    ],
    [
     "display: block",
     "Khối riêng một dòng, chiếm hết chiều ngang khả dụng, đặt được width và height",
     "display: block;",
     "div, p, h1 đến h6 mặc định là block"
    ],
    [
     "display: inline",
     "Nằm cùng dòng với chữ, width và height không có tác dụng như khối",
     "display: inline;",
     "span, a, strong, em mặc định là inline"
    ],
    [
     "display: inline-block",
     "Cùng dòng như inline nhưng đặt được width, height, margin dọc như block",
     "display: inline-block;",
     "Là dạng lai, hay dùng cho nút và mục menu"
    ],
    [
     "display: none",
     "Ẩn hẳn phần tử và không chiếm chỗ",
     "display: none;",
     "Khác visibility: hidden là ẩn nhưng vẫn chiếm chỗ"
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: Với box-sizing mặc định, hộp width: 200px; padding: 10px; border: 5px solid black; có chiều rộng hiển thị 230px vì cộng padding hai phía và border hai phía. Muốn tổng đúng 200px thì dùng box-sizing: border-box. Đừng cộng margin vào chiều rộng của chính hộp."
  },
  {
   "type": "text",
   "text": "4. Đơn vị độ dài và cách viết màu"
  },
  {
   "type": "table",
   "rows": [
    [
     "Đơn vị / cách viết màu",
     "Ý nghĩa",
     "Ví dụ ngắn",
     "Bẫy hay gặp"
    ],
    [
     "px",
     "Điểm ảnh CSS, đơn vị tuyệt đối trên màn hình",
     "font-size: 16px;",
     "Số khác 0 phải kèm đơn vị; riêng 0 được viết không đơn vị"
    ],
    [
     "phần trăm (%)",
     "Tỉ lệ theo một mốc: width theo chiều rộng cha, font-size theo cỡ chữ cha",
     "width: 50%;",
     "Cùng dấu phần trăm nhưng mốc tính tuỳ thuộc tính"
    ],
    [
     "em",
     "Theo cỡ chữ: font-size tính theo cha, thuộc tính khác tính theo cỡ chữ của chính phần tử",
     "font-size: 1.5em;",
     "em lồng nhau nhân dồn nên dễ phình to ngoài dự tính"
    ],
    [
     "rem",
     "Theo cỡ chữ của phần tử gốc html, không nhân dồn theo cha",
     "font-size: 1.5rem;",
     "rem ổn định hơn em khi lồng nhiều cấp"
    ],
    [
     "vw / vh",
     "Phần trăm chiều rộng, chiều cao khung nhìn trình duyệt (ngoài SGK, học để nhận biết)",
     "width: 50vw; height: 100vh;",
     "100vw là toàn bộ chiều rộng khung nhìn, không phải của thẻ cha"
    ],
    [
     "pt / cm / mm",
     "Đơn vị in ấn, ít dùng cho màn hình (ngoài SGK, học để nhận biết)",
     "font-size: 12pt;",
     "Đừng đổi lẫn pt với px khi đọc mã"
    ],
    [
     "Tên màu",
     "Tên tiếng Anh có sẵn như red, blue, green, yellow, black, white, gray",
     "color: green;",
     "Tên màu viết liền, không có dấu thăng"
    ],
    [
     "Mã hex 6 kí tự",
     "#RRGGBB, mỗi cặp là đỏ, lục, lam dạng thập lục phân",
     "color: #FF0000; là đỏ",
     "Thiếu dấu thăng là sai; FF là mức cao nhất, 00 là thấp nhất"
    ],
    [
     "Mã hex rút gọn 3 kí tự",
     "#RGB, mỗi kí tự được nhân đôi khi hiểu",
     "color: #F00; tương đương #FF0000",
     "#F00 không phải màu khác #FF0000"
    ],
    [
     "rgb(r, g, b)",
     "Ba thành phần đỏ, lục, lam từ 0 đến 255",
     "color: rgb(255, 0, 0); là đỏ",
     "Thứ tự là đỏ, lục, lam; đảo số là đổi màu"
    ],
    [
     "rgba(r, g, b, a)",
     "Như rgb cộng độ đặc a từ 0 trong suốt đến 1 đặc hoàn toàn",
     "background-color: rgba(255, 0, 0, 0.5);",
     "a bằng 0 là trong suốt, ngược với phần trăm độ mờ"
    ],
    [
     "hsl / hsla",
     "Màu theo sắc độ, độ bão hoà, độ sáng (ngoài SGK, học để nhận biết)",
     "color: hsl(0, 100%, 50%); là đỏ",
     "Hai thành phần sau bắt buộc có dấu phần trăm"
    ],
    [
     "transparent",
     "Trong suốt hoàn toàn, dùng cho nền hoặc viền",
     "background-color: transparent;",
     "Trong suốt vẫn thấy nội dung phía dưới, khác màu trắng"
    ],
    [
     "currentColor",
     "Lấy màu chữ hiện tại của phần tử (ngoài SGK, học để nhận biết)",
     "border: 1px solid currentColor;",
     "Đổi color thì viền dùng currentColor đổi theo"
    ]
   ]
  },
  {
   "type": "text",
   "text": "5. Bộ chọn cơ bản và bộ chọn quan hệ"
  },
  {
   "type": "table",
   "rows": [
    [
     "Bộ chọn",
     "Tên gọi và phạm vi áp dụng",
     "Ví dụ ngắn",
     "Bẫy hay gặp"
    ],
    [
     "p",
     "Bộ chọn phần tử: mọi thẻ p",
     "p { color: navy; }",
     "Áp cho mọi p trên trang, không phân biệt vị trí"
    ],
    [
     ".mau",
     "Bộ chọn lớp: mọi phần tử có class mau",
     ".mau { color: red; }",
     "Dấu chấm là class; thiếu dấu chấm thành chọn thẻ mau không tồn tại"
    ],
    [
     "#tieude",
     "Bộ chọn định danh: phần tử có id tieude",
     "#tieude { color: blue; }",
     "Dấu thăng là id; id nên duy nhất trên một trang"
    ],
    [
     "*",
     "Bộ chọn toàn bộ: mọi phần tử (ngoài SGK, học để nhận biết)",
     "* { margin: 0; }",
     "Trọng số bằng 0, yếu nhất trong các bộ chọn"
    ],
    [
     "h1, h2",
     "Bộ chọn nhóm: áp cùng quy tắc cho h1 và h2",
     "h1, h2 { color: teal; }",
     "Dấu phẩy là hoặc; thiếu dấu phẩy thành quan hệ hậu duệ"
    ],
    [
     "div p",
     "Hậu duệ: mọi p nằm trong div ở bất kì cấp nào",
     "div p { color: green; }",
     "Dấu cách là nằm bên trong, sâu bao nhiêu cấp cũng chọn"
    ],
    [
     "div > p",
     "Con trực tiếp: chỉ p là con ngay của div",
     "div > p { color: green; }",
     "p nằm trong một thẻ trung gian trong div thì không được chọn"
    ],
    [
     "h1 + p",
     "Anh em kề: p ngay sau h1, cùng cha (ngoài SGK, học để nhận biết)",
     "h1 + p { font-weight: bold; }",
     "Chỉ phần tử ngay sát phía sau, cách một phần tử là mất"
    ],
    [
     "h1 ~ p",
     "Anh em chung: mọi p đứng sau h1, cùng cha (ngoài SGK, học để nhận biết)",
     "h1 ~ p { color: gray; }",
     "p đứng trước h1 không được chọn"
    ],
    [
     "p.mau",
     "Ghép không dấu cách: chính thẻ p có class mau",
     "p.mau { color: red; }",
     "Khác p .mau là phần tử class mau nằm trong p"
    ],
    [
     "div .mau",
     "Có dấu cách: phần tử class mau nằm trong div",
     "div .mau { color: red; }",
     "Một dấu cách đổi hẳn đối tượng được chọn"
    ],
    [
     ".a.b",
     "Phần tử mang đồng thời cả hai lớp a và b",
     ".a.b { color: purple; }",
     "Thiếu một trong hai lớp thì không khớp"
    ],
    [
     "[type]",
     "Bộ chọn thuộc tính: phần tử có thuộc tính type (ngoài SGK, học để nhận biết)",
     "input[type] { border: 1px solid gray; }",
     "Ngoặc vuông là thuộc tính, không phải lớp giả"
    ],
    [
     "[type=\"text\"]",
     "Thuộc tính bằng đúng giá trị text (ngoài SGK, học để nhận biết)",
     "input[type=\"text\"] { width: 200px; }",
     "Giá trị trong ngoặc vuông thường đặt trong nháy thẳng"
    ],
    [
     "[href^=\"https\"] / [href$=\".pdf\"] / [href*=\"tin\"]",
     "Bắt đầu bằng, kết thúc bằng, chứa chuỗi (ngoài SGK, học để nhận biết)",
     "a[href$=\".pdf\"] { color: brown; }",
     "Mũ là bắt đầu, đô la là kết thúc, sao là chứa ở đâu cũng được"
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: Ba cách viết trông gần nhau cho ba kết quả khác nhau. h1, h2 chọn cả hai thẻ; h1 h2 chọn h2 nằm trong h1; h1 > h2 chỉ chọn h2 là con trực tiếp của h1. Khi đọc mã, hãy đọc dấu phẩy, dấu cách và dấu lớn trước khi đọc tên thẻ."
  },
  {
   "type": "text",
   "text": "6. Lớp giả và phần tử giả hay gặp"
  },
  {
   "type": "table",
   "rows": [
    [
     "Lớp giả / phần tử giả",
     "Khi nào áp dụng",
     "Ví dụ ngắn",
     "Bẫy hay gặp"
    ],
    [
     "a:link",
     "Liên kết chưa được truy cập",
     "a:link { color: blue; }",
     "Chỉ áp cho liên kết có href"
    ],
    [
     "a:visited",
     "Liên kết đã được truy cập",
     "a:visited { color: purple; }",
     "Trình duyệt giới hạn thuộc tính đổi được ở visited vì riêng tư"
    ],
    [
     "a:hover",
     "Khi con trỏ rê qua phần tử",
     "a:hover { color: red; }",
     "Hover dùng được cho nhiều thẻ, không riêng liên kết"
    ],
    [
     "a:active",
     "Khi đang nhấn giữ chuột trên phần tử",
     "a:active { color: orange; }",
     "Active là khoảnh khắc nhấn giữ, không phải liên kết đang mở"
    ],
    [
     "Thứ tự LVHA",
     "Viết link, visited, hover, active theo đúng thứ tự này",
     "a:link, a:visited, a:hover, a:active viết thành bốn quy tắc riêng",
     "Cùng trọng số nên viết sau ghi đè trước; visited viết cuối sẽ nuốt hover và active"
    ],
    [
     ":focus",
     "Phần tử đang nhận tiêu điểm, ví dụ ô nhập đang gõ",
     "input:focus { border-color: blue; }",
     "Khác hover: focus do bấm vào hoặc phím Tab, không cần rê chuột"
    ],
    [
     ":checked",
     "Radio hoặc checkbox đang được chọn (ngoài SGK, học để nhận biết)",
     "input:checked { outline: 2px solid green; }",
     "Chỉ khớp khi ô đang ở trạng thái chọn"
    ],
    [
     ":disabled / :enabled",
     "Phần tử biểu mẫu bị vô hiệu hoá hoặc đang dùng được (ngoài SGK, học để nhận biết)",
     "input:disabled { background-color: #EEEEEE; }",
     "Disabled không nhập được và dữ liệu không gửi đi"
    ],
    [
     ":first-child / :last-child",
     "Phần tử là con đầu tiên, con cuối cùng của cha (ngoài SGK, học để nhận biết)",
     "li:first-child { font-weight: bold; }",
     "Xét vị trí trong cha, không xét thứ tự xuất hiện của riêng loại thẻ đó"
    ],
    [
     ":nth-child(n)",
     "Con thứ n của cha; nhận odd, even, biểu thức như 2n (ngoài SGK, học để nhận biết)",
     "tr:nth-child(even) { background-color: #F2F2F2; }",
     "Đếm bắt đầu từ 1, không bắt đầu từ 0"
    ],
    [
     ":first-of-type",
     "Phần tử đầu tiên thuộc loại thẻ đó trong cha (ngoài SGK, học để nhận biết)",
     "p:first-of-type { font-size: 18px; }",
     "Khác first-child ở chỗ chỉ so với các thẻ cùng loại"
    ],
    [
     ":empty / :root",
     "Phần tử không có nội dung con; phần tử gốc html (ngoài SGK, học để nhận biết)",
     ":root { font-size: 16px; }",
     "rem tính theo cỡ chữ đặt ở gốc này"
    ],
    [
     "::before / ::after",
     "Chèn nội dung giả trước, sau nội dung thật (ngoài SGK, học để nhận biết)",
     "p::before { content: \"» \"; }",
     "Hai dấu hai chấm là phần tử giả; bắt buộc có content mới hiện"
    ],
    [
     "::first-line / ::first-letter",
     "Dòng đầu tiên, chữ cái đầu tiên của đoạn (ngoài SGK, học để nhận biết)",
     "p::first-letter { font-size: 32px; }",
     "Chỉ áp cho một số thuộc tính chữ nhất định"
    ],
    [
     "::marker / ::selection",
     "Kí hiệu đầu mục danh sách; vùng văn bản đang bôi chọn (ngoài SGK, học để nhận biết)",
     "li::marker { color: red; }",
     "Đừng nhầm marker với chính nội dung mục li"
    ]
   ]
  },
  {
   "type": "text",
   "text": "Câu mẫu 1 (trắc nghiệm): Cho CSS: div > p { color: red; } div span p { color: blue; } và HTML: một thẻ div chứa trực tiếp một thẻ p có chữ A, đồng thời chứa một thẻ span, trong span có một thẻ p có chữ B. Hỏi chữ A và chữ B hiển thị màu gì?\nA. Cả A và B đều đỏ\nB. A đỏ, B xanh dương\nC. A xanh dương, B đỏ\nD. Cả A và B đều xanh dương\nĐáp án: B\n– A sai vì p chứa B không phải con trực tiếp của div nên không nhận màu đỏ từ div > p.\n– B đúng vì p chứa A là con trực tiếp của div nên đỏ; p chứa B nằm trong span trong div nên khớp div span p và có màu xanh dương.\n– C sai vì đảo ngược hai trường hợp: con trực tiếp mới là đối tượng của dấu lớn.\n– D sai vì p chứa A không nằm trong span nên không khớp div span p."
  },
  {
   "type": "text",
   "text": "Câu mẫu 2 (đúng/sai): Cho CSS: .hop { width: 200px; padding: 10px 20px; border: 5px solid black; margin: 10px; } với box-sizing mặc định. Xét các ý sau:\na) Padding trên và dưới là 10px, padding trái và phải là 20px.\nb) Chiều rộng hiển thị của hộp gồm nội dung, padding và border là 250px.\nc) Margin 10px được cộng vào chiều rộng của chính hộp.\nd) Nếu thêm box-sizing: border-box thì tổng chiều rộng hiển thị là 200px.\nĐáp án: a Đúng, b Đúng, c Sai, d Đúng\n– a đúng vì dạng hai giá trị là dọc trước, ngang sau.\n– b đúng vì 200 cộng padding ngang 40 và border ngang 10 bằng 250.\n– c sai vì margin là lề ngoài hộp, tạo khoảng cách với xung quanh chứ không thuộc chiều rộng hộp.\n– d đúng vì border-box tính width đã gồm padding và border."
  },
  {
   "type": "text",
   "text": "Checklist tự kiểm — Phần 3\n☐ Phân biệt color là màu chữ, background-color là màu nền\n☐ Viết đúng font-size, font-family kèm phông dự phòng, font-weight, font-style\n☐ Nhớ text-align có left, right, center, justify và center không tự căn giữa khối\n☐ Phân biệt dashed gạch đứt với dotted chấm, và border phải có kiểu nét mới hiện\n☐ Đọc đúng padding, margin dạng 1, 2, 3, 4 giá trị theo trên, phải, dưới, trái\n☐ Tính được chiều rộng hộp mặc định và khi có box-sizing: border-box\n☐ Phân biệt px, phần trăm, em, rem, vw, vh theo mốc tính\n☐ Đổi qua lại tên màu, mã hex, rgb, rgba của cùng một màu\n☐ Phân biệt dấu phẩy, dấu cách, dấu lớn, dấu cộng, dấu ngã trong bộ chọn\n☐ Phân biệt p.mau với p .mau và .a.b với .a, .b\n☐ Viết bốn lớp giả liên kết theo thứ tự LVHA\n☐ Phân biệt display: none, visibility: hidden và opacity: 0 về chỗ chiếm"
  }
 ]
};
export default data;
