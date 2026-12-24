// Cẩm nang chi tiết Phần 4 — tải lười khi mở phần.
import type { CamNangPartData } from "@/data/camNang";
const data: CamNangPartData = {
 "starRows": [
  [
   "★ Điểm kiến thức",
   "Mức ưu tiên ôn"
  ],
  [
   "3 cách chèn CSS (inline/internal/external)",
   "Điểm hay ra nhất của Phần 4 — thuộc chắc"
  ],
  [
   "id / class (# và .)",
   "Thuộc chắc, gắn với trọng số"
  ],
  [
   "<link rel=\"stylesheet\">",
   "Thuộc chắc cú pháp"
  ],
  [
   "Trọng số / thứ tự ưu tiên CSS",
   "Vẫn phải thuộc quy tắc, nhưng tần suất thấp hơn 3 cách chèn CSS"
  ],
  [
   "!important",
   "Học nhận biết vị trí cao nhất"
  ],
  [
   "Bộ chọn hậu duệ / con trực tiếp / nhóm",
   "Ít ra — học nhận biết"
  ],
  [
   "Kế thừa CSS",
   "Rất ít ra"
  ],
  [
   "@media",
   "Chưa thấy ra thi — chỉ cần biết @media không phải mức ưu tiên"
  ]
 ],
 "blocks": [
  {
   "type": "text",
   "text": "Phần này trả lời hai câu hỏi: CSS viết ở đâu, và khi nhiều quy tắc cùng tranh một thuộc tính thì quy tắc nào thắng. Nắm chắc ba cách chèn, trọng số bộ chọn và quy tắc cộng gộp – ghi đè là đọc được hầu hết câu hỏi dạng màu nào hiển thị."
  },
  {
   "type": "text",
   "text": "1. Ba cách chèn CSS vào trang web"
  },
  {
   "type": "table",
   "rows": [
    [
     "Cách chèn",
     "Vị trí đặt và phạm vi áp dụng",
     "Ví dụ ngắn",
     "Bẫy hay gặp"
    ],
    [
     "Nội tuyến (inline)",
     "Trong thuộc tính style của chính thẻ; chỉ áp cho đúng phần tử đó",
     "<p style=\"color: red;\">Đoạn văn</p>",
     "Không viết được lớp giả hover và không dùng lại cho thẻ khác"
    ],
    [
     "Nội bộ (internal)",
     "Trong cặp thẻ style đặt ở head; áp cho toàn bộ một trang",
     "<style>p { color: blue; }</style>",
     "Chỉ một trang; trang khác muốn dùng phải chép lại"
    ],
    [
     "Bên ngoài (external)",
     "Tệp .css riêng, nối bằng thẻ link ở head; dùng chung nhiều trang",
     "<link rel=\"stylesheet\" href=\"style.css\">",
     "Sửa một tệp là đổi giao diện mọi trang đang nối tới"
    ],
    [
     "Thẻ link",
     "Thẻ rỗng nối tài nguyên ngoài; rel cho biết quan hệ, href là đường dẫn",
     "<link rel=\"stylesheet\" href=\"css/style.css\">",
     "Dùng href, không dùng src như thẻ img"
    ],
    [
     "Thuộc tính rel",
     "Giá trị stylesheet báo đây là bảng kiểu CSS",
     "rel=\"stylesheet\"",
     "Thiếu hoặc sai rel thì trình duyệt không áp tệp CSS"
    ],
    [
     "Thuộc tính href của link",
     "Đường dẫn tới tệp CSS, tương đối hoặc tuyệt đối",
     "href=\"../css/style.css\"",
     "Đường dẫn tính từ tệp HTML chứa thẻ link"
    ],
    [
     "@import",
     "Nạp tệp CSS khác từ trong thẻ style hoặc đầu tệp CSS",
     "@import \"style.css\";",
     "Phải đứng đầu, trước các quy tắc thường; nạp chậm hơn link"
    ],
    [
     "Nhiều tệp CSS ngoài",
     "Nối nhiều thẻ link, áp dụng theo thứ tự xuất hiện",
     "<link rel=\"stylesheet\" href=\"a.css\"> rồi tới b.css",
     "Cùng trọng số thì tệp nối sau thắng tệp nối trước"
    ],
    [
     "CSS nội bộ và bên ngoài cùng có",
     "Không cách nào tự thắng; xét trọng số rồi thứ tự xuất hiện trong head",
     "style đặt sau link thì thắng khi cùng trọng số",
     "Bẫy kinh điển: tưởng internal luôn thắng external hoặc ngược lại"
    ],
    [
     "Ưu điểm external",
     "Tách nội dung và trình bày, tái sử dụng, trình duyệt lưu đệm tệp CSS",
     "Một style.css cho toàn bộ website",
     "Đổi giao diện toàn site chỉ sửa một nơi"
    ],
    [
     "Nhược điểm inline",
     "Trộn trình bày vào HTML, khó bảo trì, lặp lại nhiều lần",
     "Mỗi đoạn văn một style riêng",
     "Inline có trọng số rất cao nên khó ghi đè khi cần sửa"
    ],
    [
     "Chú thích CSS",
     "Nằm giữa /* và */, trình duyệt bỏ qua",
     "/* màu tiêu đề */ p { color: red; }",
     "Khác chú thích HTML <!-- -->; dùng nhầm là hỏng quy tắc"
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: Trong mã chỉ dùng dấu nháy thẳng, không dùng dấu nháy cong do phần mềm soạn thảo tự đổi. Nháy cong quanh giá trị thuộc tính làm trình duyệt không nhận thuộc tính đó, trang mất định dạng mà nhìn qua tưởng mã đúng."
  },
  {
   "type": "text",
   "text": "2. Cú pháp một quy tắc CSS"
  },
  {
   "type": "table",
   "rows": [
    [
     "Thành phần",
     "Ý nghĩa",
     "Ví dụ ngắn",
     "Bẫy hay gặp"
    ],
    [
     "Bộ chọn (selector)",
     "Chỉ định phần tử nào được áp dụng, đứng trước dấu ngoặc nhọn mở",
     "p { color: red; }",
     "Bộ chọn sai một dấu chấm, dấu thăng là áp nhầm đối tượng"
    ],
    [
     "Khối khai báo",
     "Phần trong ngoặc nhọn chứa các cặp thuộc tính và giá trị",
     "{ color: red; font-size: 16px; }",
     "Thiếu ngoặc đóng làm các quy tắc sau bị nuốt mất"
    ],
    [
     "Thuộc tính (property)",
     "Tên đặc tính cần chỉnh, viết thường, nối bằng dấu gạch ngang",
     "background-color",
     "Viết background color có dấu cách là sai tên thuộc tính"
    ],
    [
     "Dấu hai chấm",
     "Ngăn thuộc tính và giá trị",
     "color: red",
     "Dùng dấu bằng như HTML là sai cú pháp CSS"
    ],
    [
     "Giá trị (value)",
     "Mức áp dụng cho thuộc tính, kèm đơn vị nếu là độ dài",
     "font-size: 16px",
     "font-size: 16 thiếu px bị bỏ qua; riêng 0 không cần đơn vị"
    ],
    [
     "Dấu chấm phẩy",
     "Kết thúc mỗi khai báo, ngăn các khai báo với nhau",
     "color: red; font-size: 16px;",
     "Thiếu chấm phẩy giữa hai khai báo làm khai báo sau hỏng"
    ],
    [
     "Nhiều khai báo một quy tắc",
     "Một bộ chọn chỉnh nhiều thuộc tính cùng lúc",
     "p { color: red; font-weight: bold; }",
     "Thứ tự khai báo khác thuộc tính không ảnh hưởng nhau"
    ],
    [
     "Cùng thuộc tính hai lần",
     "Khai báo sau ghi đè khai báo trước trong cùng khối",
     "p { color: red; color: blue; } cho màu xanh dương",
     "Đọc tới khai báo cuối cùng mới kết luận"
    ],
    [
     "Tên thuộc tính và giá trị",
     "Không phân biệt hoa thường với từ khoá CSS thông thường",
     "COLOR: RED; vẫn hiểu",
     "Nhưng tên lớp và id phân biệt hoa thường: .Mau khác .mau"
    ],
    [
     "Dấu cách thừa",
     "CSS bỏ qua khoảng trắng và xuống dòng thừa giữa các thành phần",
     "p{color:red} vẫn đúng",
     "Riêng dấu cách trong bộ chọn là quan hệ hậu duệ, không phải thừa"
    ],
    [
     "Khai báo sai bị bỏ qua",
     "Trình duyệt bỏ khai báo không hiểu, giữ các khai báo còn lại",
     "p { color: red; co chu: to; } vẫn đỏ",
     "Một dòng sai không làm hỏng toàn bộ tệp CSS"
    ],
    [
     "Viết tắt và viết dài",
     "Thuộc tính viết tắt đặt lại các thành phần không nêu về mặc định",
     "background: yellow; sau background-image sẽ xoá ảnh nền",
     "Thứ tự viết tắt và viết dài quyết định kết quả cuối"
    ]
   ]
  },
  {
   "type": "text",
   "text": "3. Thứ tự ưu tiên khi các quy tắc tranh nhau"
  },
  {
   "type": "table",
   "rows": [
    [
     "Mức ưu tiên",
     "Quy tắc",
     "Ví dụ ngắn",
     "Bẫy hay gặp"
    ],
    [
     "1. !important",
     "Khai báo gắn !important thắng các khai báo thường của tác giả trang, kể cả inline thường",
     "p { color: red !important; }",
     "Viết sau giá trị, trước dấu chấm phẩy: red !important;"
    ],
    [
     "Inline có !important",
     "Inline gắn !important thắng !important trong tệp CSS",
     "<p style=\"color: blue !important;\">",
     "Cả hai cùng !important thì inline vẫn cao hơn"
    ],
    [
     "2. Inline thường",
     "Thuộc tính style thắng mọi bộ chọn trong style và tệp ngoài",
     "<p style=\"color: purple;\">",
     "Thắng cả #id, dù id là bộ chọn mạnh nhất trong bảng kiểu"
    ],
    [
     "3. Trọng số bộ chọn",
     "id thắng class, thuộc tính, lớp giả; nhóm này thắng thẻ, phần tử giả",
     "#doan thắng .chu thắng p",
     "So theo từng cột, không cộng thành một số thập phân"
    ],
    [
     "4. Thứ tự xuất hiện",
     "Cùng mức và cùng trọng số thì quy tắc viết sau thắng",
     "p { color: green; } p { color: red; } cho màu đỏ",
     "Áp dụng cả giữa các tệp nối sau, nối trước"
    ],
    [
     "5. Kế thừa",
     "Không có khai báo riêng thì nhận giá trị kế thừa từ cha với thuộc tính có kế thừa",
     "body { color: navy; } đoạn con màu navy",
     "Kế thừa yếu hơn mọi khai báo trực tiếp, kể cả bộ chọn toàn bộ"
    ],
    [
     "6. Mặc định trình duyệt",
     "Không khai báo nào thì dùng kiểu mặc định của trình duyệt",
     "h1 tự đậm và lớn, a tự gạch chân",
     "Muốn bỏ gạch chân liên kết phải khai báo text-decoration: none"
    ],
    [
     "@media không phải mức ưu tiên",
     "@media chỉ là điều kiện áp dụng; quy tắc bên trong vẫn xét ưu tiên như thường",
     "@media print { p { color: black; } }",
     "Xếp @media trên trọng số là sai chuẩn và mất điểm"
    ],
    [
     "Điều kiện @media",
     "Chỉ khi điều kiện đúng, ví dụ in ấn hoặc màn hình hẹp, quy tắc mới tham gia xét",
     "@media (max-width: 600px) { p { font-size: 14px; } }",
     "Điều kiện sai thì quy tắc bên trong coi như không tồn tại"
    ],
    [
     "Nhiều !important tranh nhau",
     "Giữa các !important lại xét inline, trọng số, thứ tự như thường",
     "#a { color: red !important; } thắng .b { color: blue !important; }",
     "!important không xoá bỏ trọng số, chỉ nâng cả nhóm lên trước"
    ],
    [
     "Lạm dụng !important",
     "Dùng tràn lan làm mã khó ghi đè và khó bảo trì",
     "Mọi quy tắc đều !important",
     "Chỉ dùng khi thật cần thắng inline hoặc thư viện ngoài"
    ],
    [
     "Thứ tự xét tóm tắt",
     "!important, inline, trọng số, thứ tự viết, kế thừa, mặc định",
     "Đọc câu hỏi màu nào hiển thị theo đúng trình tự này",
     "Nhảy thẳng vào trọng số mà quên inline là sai lầm thường gặp"
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: @media không đứng trên trọng số. Nếu trong @media là p { color: red; } còn ngoài là #doan { color: blue; } và điều kiện media đúng, chữ vẫn xanh dương vì #id nặng hơn thẻ p. Media chỉ quyết định quy tắc có được tham gia hay không."
  },
  {
   "type": "text",
   "text": "4. Trọng số bộ chọn (specificity) theo từng cột"
  },
  {
   "type": "table",
   "rows": [
    [
     "Bộ chọn",
     "Cột trọng số (id, lớp, thẻ)",
     "Ví dụ ngắn",
     "Bẫy hay gặp"
    ],
    [
     "#tieude",
     "Một id: cột đầu bằng 1",
     "#tieude { color: red; }",
     "Một id thắng bất kì số lượng class nào"
    ],
    [
     ".mau",
     "Một class: cột giữa bằng 1",
     ".mau { color: red; }",
     "Mười một class vẫn thua một id vì so cột đầu trước"
    ],
    [
     "[type=\"text\"]",
     "Một thuộc tính: cột giữa bằng 1, ngang class",
     "input[type=\"text\"] { width: 200px; }",
     "Thuộc tính không ngang id, chỉ ngang class"
    ],
    [
     ":hover",
     "Một lớp giả: cột giữa bằng 1, ngang class",
     "a:hover { color: red; }",
     "Lớp giả một dấu hai chấm tính như class"
    ],
    [
     "p",
     "Một thẻ: cột cuối bằng 1",
     "p { color: red; }",
     "Thẻ yếu hơn class dù viết sau"
    ],
    [
     "::first-line",
     "Một phần tử giả: cột cuối bằng 1, ngang thẻ (ngoài SGK, học để nhận biết)",
     "p::first-line { font-weight: bold; }",
     "Phần tử giả hai dấu hai chấm tính như thẻ, không như class"
    ],
    [
     "*",
     "Bộ chọn toàn bộ: cả ba cột bằng 0",
     "* { color: gray; }",
     "Yếu nhất nhưng vẫn thắng kế thừa vì là khai báo trực tiếp"
    ],
    [
     "div p",
     "Hai thẻ: cột cuối bằng 2",
     "div p { color: green; }",
     "Dấu cách hậu duệ không cộng trọng số"
    ],
    [
     "div > p",
     "Hai thẻ: cột cuối bằng 2, bằng div p",
     "div > p { color: green; }",
     "Dấu lớn không nặng hơn dấu cách; cùng trọng số thì viết sau thắng"
    ],
    [
     "p.mau",
     "Một class và một thẻ: cột giữa 1, cột cuối 1",
     "p.mau { color: red; }",
     "Nặng hơn .mau đơn độc, nhẹ hơn hai class"
    ],
    [
     ".a.b",
     "Hai class: cột giữa bằng 2",
     ".a.b { color: purple; }",
     "Vẫn thua một id duy nhất"
    ],
    [
     "#a .b p",
     "Một id, một class, một thẻ",
     "#a .b p { color: navy; }",
     "Cộng theo từng cột riêng, không gộp thành một số"
    ],
    [
     "h1, #tieude",
     "Nhóm: mỗi bộ chọn tính trọng số riêng",
     "h1, #tieude { color: teal; }",
     "Phần tử khớp h1 nhận trọng số thẻ, khớp #tieude nhận trọng số id"
    ],
    [
     "Mẹo nhớ 100-10-1",
     "Chỉ là mẹo nhớ thứ bậc, không phải phép cộng thập phân",
     "11 class không thành 110 để thắng id",
     "Đề hay bẫy đúng chỗ cộng dồn này"
    ]
   ]
  },
  {
   "type": "text",
   "text": "5. Cộng gộp, ghi đè và kế thừa"
  },
  {
   "type": "table",
   "rows": [
    [
     "Tình huống",
     "Cách xét và kết quả",
     "Ví dụ ngắn",
     "Bẫy hay gặp"
    ],
    [
     "Khác thuộc tính thì cộng gộp",
     "Hai quy tắc cùng áp một phần tử, thuộc tính không trùng thì nhận cả hai",
     ".a { font-weight: bold; } #b { font-style: italic; } cho chữ đậm và nghiêng",
     "Không phải quy tắc thắng xoá toàn bộ quy tắc thua"
    ],
    [
     "Trùng thuộc tính thì ghi đè",
     "Thuộc tính trùng chỉ lấy giá trị của quy tắc thắng",
     ".a { color: yellow; } #b { color: red; } cho màu đỏ",
     "Chỉ thuộc tính trùng bị ghi đè, thuộc tính khác vẫn cộng gộp"
    ],
    [
     "Ví dụ đầy đủ id và class",
     "Chữ đỏ do id, đậm do class, nghiêng do id",
     "<h2 id=\"b\" class=\"a\">Tin học</h2>",
     "Kết luận phải liệt kê đủ cả ba đặc điểm hiển thị"
    ],
    [
     "Nhiều lớp trên một phần tử",
     "class ghi nhiều tên cách nhau dấu cách, nhận quy tắc của mọi lớp",
     "<p class=\"a b\">Chữ</p>",
     "Thứ tự tên lớp trong HTML không quyết định thắng thua, thứ tự trong CSS mới quyết"
    ],
    [
     "Cùng lớp viết hai nơi",
     "Cùng trọng số, quy tắc viết sau trong CSS thắng",
     ".a { color: red; } .a { color: blue; } cho xanh dương",
     "Đổi thứ tự tên trong thuộc tính class không đổi kết quả"
    ],
    [
     "id trùng nhau",
     "HTML yêu cầu id duy nhất; CSS vẫn áp cho mọi phần tử mang id đó",
     "Hai thẻ cùng id=\"b\" đều nhận #b",
     "Trùng id là mã không chuẩn dù vẫn hiển thị"
    ],
    [
     "Kế thừa màu và phông",
     "color, font-family, font-size, line-height, text-align thường kế thừa",
     "div { color: navy; } chữ con màu navy",
     "Đặt ở body là cách đặt kiểu chung cho cả trang"
    ],
    [
     "Không kế thừa hộp",
     "border, margin, padding, background, width không tự truyền xuống con",
     "div { border: 1px solid black; } đoạn con không có viền riêng",
     "Viền thấy quanh khối cha không phải viền của thẻ con"
    ],
    [
     "Khai báo riêng thắng kế thừa",
     "Phần tử có quy tắc riêng thì dùng của mình, không lấy của cha",
     "div { color: navy; } p { color: red; } đoạn p màu đỏ",
     "Kể cả bộ chọn thẻ yếu cũng thắng kế thừa"
    ],
    [
     "Từ khoá inherit",
     "Ép nhận giá trị từ cha kể cả thuộc tính không tự kế thừa (ngoài SGK, học để nhận biết)",
     "p { border: inherit; }",
     "Chỉ dùng khi thật muốn con giống cha ở thuộc tính đó"
    ],
    [
     "Ghi đè bằng viết tắt",
     "Viết tắt sau đặt lại thành phần không nêu, có thể xoá khai báo dài trước",
     "background-image: url(\"a.jpg\"); background: yellow; mất ảnh nền",
     "Muốn giữ ảnh thì viết dài sau viết tắt"
    ],
    [
     "Ghi đè một phía hộp",
     "Khai báo phía riêng sau dạng viết tắt chỉ đổi phía đó",
     "padding: 10px; padding-left: 30px;",
     "Ba phía còn lại giữ nguyên 10px"
    ],
    [
     "Trạng thái hover ghi đè",
     "Quy tắc hover nặng hơn quy tắc thẻ thường nên thắng khi rê chuột",
     "a { color: blue; } a:hover { color: red; }",
     "Hết rê chuột thì trở về màu của quy tắc thường"
    ],
    [
     "Đọc câu hỏi hiển thị",
     "Liệt kê mọi quy tắc khớp, loại theo !important, inline, trọng số, thứ tự",
     "Khoanh thuộc tính đang tranh trước khi so",
     "Đừng so trọng số của quy tắc không chứa thuộc tính đang hỏi"
    ]
   ]
  },
  {
   "type": "text",
   "text": "6. @media, thứ tự tệp và lỗi cú pháp hay gặp"
  },
  {
   "type": "table",
   "rows": [
    [
     "Mục",
     "Nội dung cốt lõi",
     "Ví dụ ngắn",
     "Bẫy hay gặp"
    ],
    [
     "@media print",
     "Quy tắc chỉ áp khi in trang",
     "@media print { body { font-size: 12pt; } }",
     "Trên màn hình quy tắc này không tham gia"
    ],
    [
     "@media screen",
     "Quy tắc chỉ áp khi hiển thị trên màn hình",
     "@media screen { p { color: black; } }",
     "Không phải mức ưu tiên riêng"
    ],
    [
     "@media (max-width: ...)",
     "Áp khi khung nhìn hẹp không quá mốc, dùng cho điện thoại (ngoài SGK, học để nhận biết)",
     "@media (max-width: 600px) { .menu { display: none; } }",
     "Mốc tính theo chiều rộng khung nhìn, không theo thẻ cha"
    ],
    [
     "@media (min-width: ...)",
     "Áp khi khung nhìn rộng ít nhất mốc (ngoài SGK, học để nhận biết)",
     "@media (min-width: 1024px) { p { font-size: 18px; } }",
     "min là từ mốc trở lên, max là tới mốc trở xuống"
    ],
    [
     "Thuộc tính media của link",
     "Nối tệp CSS chỉ cho một loại hiển thị",
     "<link rel=\"stylesheet\" href=\"in.css\" media=\"print\">",
     "Tệp vẫn tải nhưng chỉ áp khi in"
    ],
    [
     "Thứ tự link và style",
     "Cái xuất hiện sau trong head thắng khi cùng trọng số",
     "link trước, style sau thì style thắng",
     "Không có luật internal luôn thắng external"
    ],
    [
     "@import phải đứng đầu",
     "Đặt sau quy tắc thường thì bị bỏ qua",
     "@import \"a.css\"; p { color: red; }",
     "Đây là lỗi im lặng: không báo, chỉ mất định dạng"
    ],
    [
     "Thiếu dấu chấm phẩy cuối",
     "Khai báo cuối trong khối được phép thiếu chấm phẩy",
     "p { color: red } vẫn đúng",
     "Nhưng thiếu ở giữa hai khai báo thì hỏng khai báo sau"
    ],
    [
     "Nháy cong",
     "Nháy cong quanh giá trị làm thuộc tính không được nhận",
     "style=\"color: red;\" phải dùng nháy thẳng",
     "Lỗi hay sinh khi chép mã từ tài liệu soạn thảo"
    ],
    [
     "Sai tên thuộc tính",
     "Trình duyệt bỏ qua khai báo không nhận diện được",
     "colour: red; không có tác dụng",
     "CSS dùng color, không dùng colour"
    ],
    [
     "Sai đơn vị",
     "Đơn vị không hợp lệ làm khai báo bị bỏ qua",
     "font-size: 16pix; bị bỏ qua",
     "Đơn vị đúng là px, em, rem, phần trăm"
    ],
    [
     "Giá trị màu thiếu dấu thăng",
     "Mã hex bắt buộc có dấu thăng",
     "color: FF0000; sai, phải là #FF0000",
     "Tên màu red thì không có dấu thăng, mã hex thì phải có"
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: Internal và external không có thứ hạng cố định. Nếu thẻ link nối tệp ngoài đặt sau thẻ style trong head, quy tắc cùng trọng số trong tệp ngoài thắng quy tắc nội bộ. Chỉ inline và !important mới có vị trí cố định cao hơn bảng kiểu."
  },
  {
   "type": "text",
   "text": "Câu mẫu 1 (trắc nghiệm): Cho CSS trong head theo thứ tự: .chu { color: orange; } #doan { color: blue; } p { color: green; } và thẻ <p id=\"doan\" class=\"chu\" style=\"color: purple;\">Xin chào</p>. Chữ hiển thị màu gì?\nA. Cam vì class viết trước\nB. Xanh dương vì id nặng nhất trong bảng kiểu\nC. Tím vì inline thắng mọi bộ chọn trong bảng kiểu\nD. Xanh lá vì quy tắc p viết sau cùng\nĐáp án: C\n– A sai vì thứ tự viết chỉ xét khi cùng trọng số, class nhẹ hơn id và inline.\n– B sai vì id chỉ nặng nhất trong bảng kiểu, vẫn thua inline thường.\n– C đúng vì không có !important nên inline là mức cao nhất đang có mặt.\n– D sai vì viết sau chỉ thắng khi cùng trọng số, thẻ p nhẹ hơn class và id."
  },
  {
   "type": "text",
   "text": "Câu mẫu 2 (đúng/sai): Cho CSS: .tieude { color: yellow; font-weight: bold; } #tieude { color: red; font-style: italic; } @media print { h2 { color: black; } } và thẻ <h2 id=\"tieude\" class=\"tieude\">Tin học</h2> đang hiển thị trên màn hình. Xét các ý sau:\na) Chữ hiển thị màu đỏ.\nb) Chữ vừa in đậm vừa in nghiêng.\nc) Quy tắc trong @media print làm chữ thành màu đen trên màn hình.\nd) Nếu bỏ quy tắc #tieude thì chữ màu vàng và in đậm.\nĐáp án: a Đúng, b Đúng, c Sai, d Đúng\n– a đúng vì color trùng nhau và id nặng hơn class nên lấy màu đỏ.\n– b đúng vì font-weight và font-style không trùng nên cộng gộp cả hai.\n– c sai vì điều kiện print không đúng trên màn hình nên quy tắc không tham gia; kể cả khi in, thẻ h2 vẫn nhẹ hơn id.\n– d đúng vì khi không còn id, class quyết định màu vàng và độ đậm."
  },
  {
   "type": "text",
   "text": "Checklist tự kiểm — Phần 4\n☐ Viết đúng ba cách chèn: inline trong style, internal trong thẻ style, external bằng link\n☐ Nhớ link dùng rel và href, không dùng src\n☐ Biết @import phải đứng đầu và chú thích CSS là /* */\n☐ Đọc đúng một quy tắc: bộ chọn, thuộc tính, dấu hai chấm, giá trị, dấu chấm phẩy\n☐ Xếp đúng thứ tự !important, inline, trọng số, thứ tự viết, kế thừa, mặc định\n☐ So trọng số theo cột id, class, thẻ và không cộng thành số thập phân\n☐ Nhớ thuộc tính và lớp giả ngang class, phần tử giả ngang thẻ, bộ chọn toàn bộ bằng 0\n☐ Giải thích được @media chỉ là điều kiện, không phải mức ưu tiên\n☐ Phân biệt cộng gộp thuộc tính khác nhau và ghi đè thuộc tính trùng\n☐ Nhớ thứ tự tên lớp trong HTML không quyết định thắng thua\n☐ Liệt kê thuộc tính kế thừa và không kế thừa tiêu biểu\n☐ Biết internal và external xét theo trọng số rồi thứ tự xuất hiện"
  }
 ]
};
export default data;
