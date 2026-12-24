// Cẩm nang chi tiết Phần 2 — tải lười khi mở phần.
import type { CamNangPartData } from "@/data/camNang";
const data: CamNangPartData = {
 "starRows": [
  [
   "★ Điểm kiến thức",
   "Mức ưu tiên ôn"
  ],
  [
   "Thẻ <form> và action",
   "Thuộc chắc"
  ],
  [
   "name / value của input",
   "Bẫy: value là nhãn nút submit"
  ],
  [
   "input type=text/password",
   "Thuộc chắc"
  ],
  [
   "input radio (chọn 1, cùng name)",
   "Cặp với checkbox"
  ],
  [
   "method GET / POST",
   "Thuộc chắc bảng so sánh ở mục 1"
  ],
  [
   "input checkbox (chọn nhiều)",
   "Cặp với radio"
  ],
  [
   "submit / reset / button",
   "Phân biệt gửi đi và đặt lại"
  ],
  [
   "label / textarea / select / option",
   "Ra đều"
  ],
  [
   "input number/date/email/file",
   "Học nhận biết"
  ],
  [
   "placeholder, required",
   "Ít ra — học nhận biết"
  ]
 ],
 "blocks": [
  {
   "type": "text",
   "text": "Phần này tra cứu biểu mẫu (form) thuộc Chủ đề 4 của SGK Tin học 12 KNTT cùng các thuộc tính HTML hay bị bẫy: cách gửi dữ liệu GET/POST, đầy đủ các kiểu input, label, select, textarea, button, nhóm thuộc tính name, value, placeholder, required, checked, selected, disabled, readonly, maxlength, đường dẫn tương đối/tuyệt đối và các cặp thuộc tính dễ nhầm. Mục ghi (ngoài SGK, học để nhận biết) chỉ cần nhận ra khi gặp trong đề."
  },
  {
   "type": "text",
   "text": "1. Thẻ form và các thuộc tính điều khiển việc gửi dữ liệu"
  },
  {
   "type": "text",
   "text": "form bao quanh các ô nhập liệu; khi người dùng bấm nút gửi, trình duyệt gom dữ liệu của các ô có name trong form và gửi tới địa chỉ ghi ở action theo phương thức ghi ở method."
  },
  {
   "type": "table",
   "rows": [
    [
     "Thuộc tính / thẻ",
     "Ý nghĩa",
     "Ví dụ",
     "Bẫy / lưu ý thi"
    ],
    [
     "<form>...</form>",
     "Bao quanh biểu mẫu, chứa các ô nhập, nút chọn, nút gửi",
     "<form action=\"dangki.php\" method=\"post\">...</form>",
     "Ô nhập nằm ngoài form sẽ không được gửi cùng biểu mẫu đó"
    ],
    [
     "action=\"...\"",
     "Địa chỉ hoặc tệp xử lí dữ liệu khi gửi biểu mẫu",
     "action=\"dangki.php\"",
     "action là nơi nhận dữ liệu; đừng nhầm với href là đích của liên kết bấm vào"
    ],
    [
     "method=\"get\"",
     "Gửi dữ liệu gắn trên địa chỉ URL; là phương thức mặc định nếu không ghi method",
     "method=\"get\" cho ô tìm kiếm",
     "Không ghi method thì mặc định là GET, dữ liệu sẽ hiện trên thanh địa chỉ"
    ],
    [
     "method=\"post\"",
     "Gửi dữ liệu trong phần thân yêu cầu, không hiện trên URL",
     "method=\"post\" cho đăng nhập",
     "POST không tự mã hoá dữ liệu; vẫn cần HTTPS để bảo mật thật"
    ],
    [
     "enctype=\"multipart/form-data\" (ngoài SGK, học để nhận biết)",
     "Cách đóng gói dữ liệu bắt buộc khi biểu mẫu có tải tệp lên, đi cùng method post",
     "<form method=\"post\" enctype=\"multipart/form-data\">",
     "Có input type=\"file\" mà thiếu enctype này thì tệp không được gửi đúng"
    ],
    [
     "target của form (ngoài SGK, học để nhận biết)",
     "Nơi hiển thị kết quả sau khi gửi, ví dụ _blank mở tab mới",
     "<form target=\"_blank\" action=\"tim.php\">",
     "target của form giống target của thẻ a; _self là mặc định tại tab hiện tại"
    ],
    [
     "autocomplete=\"off\" (ngoài SGK, học để nhận biết)",
     "Tắt gợi ý tự điền của trình duyệt cho biểu mẫu hoặc từng ô",
     "<input type=\"text\" name=\"ma\" autocomplete=\"off\">",
     "autocomplete chỉ tắt gợi ý điền, không xoá dữ liệu người dùng đã nhập"
    ],
    [
     "novalidate (ngoài SGK, học để nhận biết)",
     "Tắt kiểm tra hợp lệ tự động của trình duyệt khi gửi form",
     "<form novalidate action=\"gui.php\">",
     "Có novalidate thì required, kiểm tra email... bị bỏ qua phía trình duyệt"
    ]
   ]
  },
  {
   "type": "text",
   "text": "2. So sánh hai phương thức gửi dữ liệu GET và POST"
  },
  {
   "type": "text",
   "text": "Đây là bảng so sánh kinh điển: cùng một biểu mẫu, đổi method sẽ đổi cách dữ liệu đi và mức độ lộ thông tin. Học thuộc theo từng tiêu chí, đề thường hỏi một tiêu chí cụ thể như “dữ liệu hiện trên URL” hay “phù hợp gửi mật khẩu”."
  },
  {
   "type": "table",
   "rows": [
    [
     "Tiêu chí",
     "GET",
     "POST",
     "Ví dụ / lưu ý thi"
    ],
    [
     "Nơi chứa dữ liệu",
     "Gắn sau dấu ? trên địa chỉ URL, dạng ten=gia_tri&ten2=gia_tri2",
     "Nằm trong phần thân (body) của yêu cầu HTTP, không hiện trên URL",
     "GET: tim.php?tukhoa=html&lop=12A1; POST: URL chỉ còn gui.php"
    ],
    [
     "Hiện trên thanh địa chỉ",
     "Có, người dùng nhìn thấy và sao chép được",
     "Không hiện trên thanh địa chỉ",
     "Thấy dữ liệu trên URL là dấu hiệu nhận biết GET"
    ],
    [
     "Lưu dấu trang, chia sẻ liên kết",
     "Được, vì điều kiện tìm kiếm nằm ngay trong URL",
     "Không lưu trực tiếp bằng URL được",
     "Trang kết quả tìm kiếm thường dùng GET để chia sẻ liên kết"
    ],
    [
     "Độ dài dữ liệu",
     "Bị giới hạn bởi độ dài URL trình duyệt và máy chủ chấp nhận",
     "Gửi được lượng dữ liệu lớn hơn nhiều, giới hạn tuỳ máy chủ",
     "Đừng nói POST không giới hạn tuyệt đối; vẫn có giới hạn của máy chủ"
    ],
    [
     "Gửi tệp đính kèm",
     "Không gửi tệp được",
     "Gửi được tệp khi kèm enctype=\"multipart/form-data\"",
     "Biểu mẫu tải ảnh lên bắt buộc dùng POST"
    ],
    [
     "Bảo mật thông tin nhạy cảm",
     "Kém: mật khẩu lộ trên URL, lịch sử duyệt, nhật kí máy chủ",
     "Tốt hơn vì không lộ trên URL, nhưng bản thân POST không mã hoá",
     "Đăng nhập, đăng kí dùng POST kèm HTTPS; nói POST tự mã hoá là sai"
    ],
    [
     "Phương thức mặc định",
     "Là mặc định khi form không ghi method",
     "Phải ghi rõ method=\"post\" mới dùng",
     "Đề hay bẫy: form thiếu method thì dữ liệu vẫn gửi theo GET"
    ],
    [
     "Trường hợp dùng điển hình",
     "Tìm kiếm, lọc, phân trang, xem dữ liệu không nhạy cảm",
     "Đăng nhập, đăng kí, gửi bài, cập nhật dữ liệu, tải tệp",
     "Hỏi “phù hợp cho ô tìm kiếm” chọn GET; “gửi mật khẩu” chọn POST"
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: POST chỉ giấu dữ liệu khỏi thanh địa chỉ, không tự mã hoá. Phát biểu “dùng POST thì mật khẩu được mã hoá an toàn tuyệt đối” là sai; muốn bảo mật thật phải có HTTPS. Bẫy thứ hai: form không ghi method vẫn gửi được dữ liệu, theo GET mặc định."
  },
  {
   "type": "text",
   "text": "3. Đầy đủ các kiểu của thẻ input theo thuộc tính type"
  },
  {
   "type": "text",
   "text": "input là thẻ rỗng; thuộc tính type quyết định ô nhập trông thế nào và nhận loại dữ liệu gì. Không ghi type thì mặc định là text. Nhóm cốt lõi cần thuộc chắc là text, password, radio, checkbox, number, date, email, file, submit, reset, button; các kiểu còn lại học để nhận biết."
  },
  {
   "type": "table",
   "rows": [
    [
     "type",
     "Ý nghĩa",
     "Ví dụ",
     "Bẫy / lưu ý thi"
    ],
    [
     "text",
     "Ô nhập văn bản một dòng, là kiểu mặc định khi không ghi type",
     "<input type=\"text\" name=\"hoten\">",
     "Thiếu type vẫn là ô text; text nhập được cả chữ và số"
    ],
    [
     "password",
     "Ô nhập mật khẩu, kí tự bị che thành dấu chấm hoặc sao",
     "<input type=\"password\" name=\"matkhau\">",
     "password chỉ che khi hiển thị, không tự mã hoá khi gửi; gửi mật khẩu nên dùng POST và HTTPS"
    ],
    [
     "radio",
     "Nút tròn chọn một trong nhiều lựa chọn cùng nhóm",
     "<input type=\"radio\" name=\"gt\" value=\"Nam\"> Nam",
     "Các radio cùng name mới loại trừ nhau; khác name sẽ chọn được nhiều nút cùng lúc"
    ],
    [
     "checkbox",
     "Hộp kiểm vuông, cho phép chọn nhiều mục cùng lúc",
     "<input type=\"checkbox\" name=\"st\" value=\"Boi\"> Bơi",
     "checkbox chọn nhiều, radio chọn một; đây là cặp phân biệt kinh điển"
    ],
    [
     "number",
     "Ô nhập số, có nút tăng giảm, kèm min, max, step",
     "<input type=\"number\" name=\"tuoi\" min=\"15\" max=\"20\">",
     "number chỉ nhận số; muốn nhập số điện thoại giữ số 0 đầu nên dùng tel hoặc text"
    ],
    [
     "date",
     "Ô chọn ngày tháng năm bằng lịch của trình duyệt",
     "<input type=\"date\" name=\"ngaysinh\">",
     "date chọn ngày; chọn giờ dùng time (ngoài SGK, học để nhận biết)"
    ],
    [
     "email",
     "Ô nhập thư điện tử, trình duyệt kiểm tra định dạng có dấu @",
     "<input type=\"email\" name=\"mail\">",
     "email kiểm tra định dạng cơ bản, không đảm bảo hộp thư có thật"
    ],
    [
     "file",
     "Nút chọn tệp từ máy để tải lên",
     "<input type=\"file\" name=\"anh\">",
     "Form có file phải dùng method post và enctype multipart/form-data"
    ],
    [
     "submit",
     "Nút gửi dữ liệu biểu mẫu tới action",
     "<input type=\"submit\" value=\"Gửi\">",
     "Chữ trên nút submit lấy từ value; bấm submit mới gửi form"
    ],
    [
     "reset",
     "Nút đặt lại các ô về giá trị ban đầu",
     "<input type=\"reset\" value=\"Làm lại\">",
     "reset không gửi dữ liệu và không xoá trắng mọi ô, chỉ khôi phục giá trị đầu"
    ],
    [
     "button",
     "Nút bấm thường, không tự gửi hay đặt lại, chờ mã xử lí gắn vào",
     "<input type=\"button\" value=\"Kiểm tra\">",
     "button không gửi form; muốn gửi phải dùng submit"
    ],
    [
     "hidden (ngoài SGK, học để nhận biết)",
     "Ô ẩn chứa dữ liệu gửi kèm, người dùng không nhìn thấy",
     "<input type=\"hidden\" name=\"malop\" value=\"12A1\">",
     "hidden vẫn gửi dữ liệu đi; không dùng để giấu thông tin bí mật vì xem mã nguồn là thấy"
    ],
    [
     "search (ngoài SGK, học để nhận biết)",
     "Ô nhập từ khoá tìm kiếm, thường có nút xoá nhanh",
     "<input type=\"search\" name=\"tukhoa\">",
     "search gần giống text, khác ở gợi ý giao diện tìm kiếm"
    ],
    [
     "tel (ngoài SGK, học để nhận biết)",
     "Ô nhập số điện thoại, trên điện thoại hiện bàn phím số",
     "<input type=\"tel\" name=\"sdt\">",
     "tel không tự kiểm tra định dạng số điện thoại chặt như email"
    ],
    [
     "url (ngoài SGK, học để nhận biết)",
     "Ô nhập địa chỉ trang web, kiểm tra dạng địa chỉ hợp lệ",
     "<input type=\"url\" name=\"web\">",
     "url yêu cầu địa chỉ đầy đủ, thường phải có https:// mới hợp lệ"
    ],
    [
     "time (ngoài SGK, học để nhận biết)",
     "Ô chọn giờ phút",
     "<input type=\"time\" name=\"giohoc\">",
     "time chỉ có giờ; date chỉ có ngày; cả ngày lẫn giờ dùng datetime-local"
    ],
    [
     "datetime-local (ngoài SGK, học để nhận biết)",
     "Ô chọn cả ngày và giờ địa phương",
     "<input type=\"datetime-local\" name=\"hen\">",
     "Tên kiểu có dấu gạch nối; viết datetime là sai tên kiểu chuẩn"
    ],
    [
     "month và week (ngoài SGK, học để nhận biết)",
     "month chọn tháng năm; week chọn tuần của năm",
     "<input type=\"month\" name=\"thang\">",
     "Hai kiểu này ít được trình duyệt hỗ trợ đồng đều, chỉ học nhận biết"
    ],
    [
     "range (ngoài SGK, học để nhận biết)",
     "Thanh trượt chọn số trong khoảng min đến max",
     "<input type=\"range\" name=\"diem\" min=\"0\" max=\"10\">",
     "range chọn số bằng trượt; muốn gõ số chính xác dùng number"
    ],
    [
     "color (ngoài SGK, học để nhận biết)",
     "Nút mở bảng chọn màu",
     "<input type=\"color\" name=\"mauchu\">",
     "color gửi giá trị màu dạng mã hex, ví dụ #ff0000"
    ],
    [
     "image (ngoài SGK, học để nhận biết)",
     "Ảnh đóng vai nút gửi biểu mẫu, dùng src chỉ ảnh",
     "<input type=\"image\" src=\"nutgui.png\" alt=\"Gửi\">",
     "image gửi form như submit nhưng hiển thị bằng ảnh; cần alt mô tả nút"
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: radio chọn một, checkbox chọn nhiều, và điều kiện để radio loại trừ nhau là cùng name. Nếu các nút radio ghi name khác nhau, người dùng chọn được nhiều nút cùng lúc, đó là lỗi mã hay được đưa vào đề. Ngược lại, checkbox cùng name vẫn chọn được nhiều mục."
  },
  {
   "type": "text",
   "text": "4. Nhãn label, danh sách chọn select, ô nhiều dòng textarea và nút button"
  },
  {
   "type": "text",
   "text": "Ngoài input, biểu mẫu còn có label làm nhãn, select với option tạo danh sách thả xuống, textarea nhập nhiều dòng và button tạo nút có nội dung phong phú. Chú ý textarea và button là thẻ đôi, khác input là thẻ rỗng."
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
     "<label>...</label>",
     "Nhãn mô tả cho ô nhập; bấm vào nhãn sẽ đưa tiêu điểm tới ô",
     "<label for=\"hoten\">Họ tên:</label>",
     "label giúp người dùng biết phải nhập gì; placeholder không thay thế được label"
    ],
    [
     "for của label và id của ô",
     "for trỏ tới id của ô nhập để gắn nhãn với ô",
     "<label for=\"mail\">Thư:</label><input id=\"mail\" type=\"email\">",
     "for phải trùng id của ô, không trùng name; đây là bẫy hay gặp"
    ],
    [
     "Bọc ô trong label",
     "Cách gắn nhãn thứ hai: đặt ô nhập ngay trong label",
     "<label>Họ tên: <input type=\"text\" name=\"hoten\"></label>",
     "Cách này không cần for và id; cả hai cách đều đúng"
    ],
    [
     "<select>...</select>",
     "Danh sách thả xuống để chọn một hoặc nhiều mục",
     "<select name=\"lop\"><option>12A1</option></select>",
     "select là thẻ đôi chứa các option; name đặt ở select, không đặt ở option"
    ],
    [
     "<option>...</option>",
     "Một mục chọn trong select; chữ giữa cặp thẻ là chữ hiển thị",
     "<option value=\"12A1\">Lớp 12A1</option>",
     "Giá trị gửi đi là value; không ghi value thì gửi chữ hiển thị của option"
    ],
    [
     "selected của option",
     "Đánh dấu mục được chọn sẵn khi tải trang",
     "<option value=\"12A2\" selected>Lớp 12A2</option>",
     "selected dùng cho option; checked dùng cho radio và checkbox, hai từ này hay bị đảo"
    ],
    [
     "multiple của select (ngoài SGK, học để nhận biết)",
     "Cho phép chọn nhiều mục cùng lúc trong danh sách",
     "<select name=\"mon\" multiple>...</select>",
     "Có multiple danh sách thường hiện dạng hộp nhiều dòng, giữ phím Ctrl để chọn thêm"
    ],
    [
     "size của select (ngoài SGK, học để nhận biết)",
     "Số mục hiển thị sẵn của danh sách",
     "<select name=\"lop\" size=\"4\">...</select>",
     "size của select là số dòng hiện; khác size của input là độ rộng ô"
    ],
    [
     "<optgroup> (ngoài SGK, học để nhận biết)",
     "Nhóm các option dưới một tiêu đề nhóm qua thuộc tính label",
     "<optgroup label=\"Khối 12\"><option>12A1</option></optgroup>",
     "optgroup chỉ nhóm và đặt tên nhóm, không phải mục chọn được"
    ],
    [
     "<textarea>...</textarea>",
     "Ô nhập văn bản nhiều dòng; rows là số dòng, cols là số cột hiển thị",
     "<textarea name=\"ghichu\" rows=\"4\" cols=\"40\"></textarea>",
     "textarea là thẻ đôi; nội dung mặc định viết giữa cặp thẻ, không ghi ở value"
    ],
    [
     "rows và cols của textarea",
     "rows quyết định chiều cao theo số dòng, cols quyết định chiều rộng theo số kí tự",
     "rows=\"5\" cols=\"50\"",
     "Đảo rows với cols là bẫy; rows là dòng (cao), cols là cột (rộng)"
    ],
    [
     "<button>...</button>",
     "Nút bấm chứa được chữ và cả thẻ khác như ảnh, chữ đậm",
     "<button type=\"submit\">Gửi bài</button>",
     "button là thẻ đôi; trong form, button không ghi type mặc định là submit"
    ],
    [
     "type của button: submit, reset, button",
     "submit gửi form, reset đặt lại, button chỉ bấm chờ xử lí",
     "<button type=\"button\">Kiểm tra</button>",
     "button type=\"button\" không gửi form; thiếu type trong form lại thành submit"
    ]
   ]
  },
  {
   "type": "text",
   "text": "5. Thuộc tính của ô nhập: name, value, placeholder, required và các thuộc tính trạng thái"
  },
  {
   "type": "text",
   "text": "Nhóm thuộc tính này quyết định dữ liệu nào được gửi đi, ô nào bắt buộc, ô nào chọn sẵn, ô nào bị khoá. Đề thi thường cho một đoạn mã rồi hỏi dữ liệu gửi đi là gì, nên phải phân biệt rõ name là tên biến, value là giá trị."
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
     "name=\"...\"",
     "Tên của ô dữ liệu khi gửi đi, là khoá trong cặp ten=gia_tri",
     "<input type=\"text\" name=\"hoten\"> gửi hoten=An",
     "Ô không có name sẽ không được gửi dữ liệu, dù người dùng đã nhập"
    ],
    [
     "value=\"...\" ở ô text, password, number...",
     "Giá trị ban đầu hiện sẵn trong ô",
     "<input type=\"text\" name=\"lop\" value=\"12A1\">",
     "Người dùng sửa được giá trị này; value không phải chữ gợi ý mờ như placeholder"
    ],
    [
     "value ở radio, checkbox",
     "Giá trị được gửi đi khi mục đó được chọn",
     "<input type=\"radio\" name=\"gt\" value=\"Nu\"> Nữ gửi gt=Nu",
     "Không ghi value, radio/checkbox được chọn sẽ gửi giá trị mặc định on"
    ],
    [
     "value ở submit, reset, button (input)",
     "Chữ nhãn hiển thị trên nút",
     "<input type=\"submit\" name=\"gui\" value=\"Gửi\"> hiện nút chữ Gửi",
     "Nhãn nút là value, không phải name; name của nút chỉ gửi kèm khi nút đó được bấm"
    ],
    [
     "placeholder=\"...\"",
     "Chữ gợi ý mờ trong ô, tự mất khi người dùng gõ",
     "<input type=\"text\" name=\"hoten\" placeholder=\"Nhập họ tên\">",
     "placeholder không phải giá trị, không được gửi đi và không thay thế label"
    ],
    [
     "required",
     "Bắt buộc nhập hoặc chọn trước khi gửi; trình duyệt chặn gửi nếu để trống",
     "<input type=\"email\" name=\"mail\" required>",
     "required là thuộc tính không cần giá trị; nó kiểm tra ở trình duyệt, không thay kiểm tra ở máy chủ"
    ],
    [
     "checked",
     "Đánh dấu radio hoặc checkbox được chọn sẵn khi tải trang",
     "<input type=\"checkbox\" name=\"st\" value=\"Boi\" checked> Bơi",
     "checked chỉ cho radio/checkbox; mục của select dùng selected"
    ],
    [
     "disabled",
     "Vô hiệu hoá ô: mờ đi, không sửa được và dữ liệu không được gửi",
     "<input type=\"text\" name=\"ma\" value=\"HS01\" disabled>",
     "disabled thì không gửi dữ liệu; đây là điểm khác readonly quan trọng nhất"
    ],
    [
     "readonly",
     "Chỉ đọc: không sửa được nhưng vẫn chọn, sao chép và dữ liệu vẫn được gửi",
     "<input type=\"text\" name=\"ma\" value=\"HS01\" readonly>",
     "readonly áp dụng cho ô chữ, số, ngày...; không có tác dụng với checkbox, radio, select"
    ],
    [
     "maxlength=\"n\"",
     "Giới hạn số kí tự tối đa nhập vào ô text hoặc textarea",
     "<input type=\"text\" name=\"ma\" maxlength=\"10\">",
     "maxlength đếm kí tự; vượt quá trình duyệt không cho gõ thêm"
    ],
    [
     "minlength=\"n\" (ngoài SGK, học để nhận biết)",
     "Số kí tự tối thiểu phải nhập, thường đi cùng required",
     "<input type=\"password\" name=\"mk\" minlength=\"8\" required>",
     "minlength kiểm tra khi gửi; maxlength chặn ngay lúc gõ"
    ],
    [
     "min, max, step",
     "Giá trị nhỏ nhất, lớn nhất và bước nhảy cho number, date, range",
     "<input type=\"number\" name=\"diem\" min=\"0\" max=\"10\" step=\"0.5\">",
     "step=\"0.5\" cho phép số lẻ nửa điểm; min/max không dùng cho ô text thường"
    ],
    [
     "pattern (ngoài SGK, học để nhận biết)",
     "Mẫu biểu thức chính quy dữ liệu phải khớp mới gửi được",
     "<input type=\"text\" name=\"ma\" pattern=\"[0-9]{6}\">",
     "pattern kiểm tra định dạng chặt hơn required; sai mẫu trình duyệt chặn gửi"
    ],
    [
     "autofocus (ngoài SGK, học để nhận biết)",
     "Tự đưa con trỏ vào ô khi trang vừa tải",
     "<input type=\"text\" name=\"hoten\" autofocus>",
     "Một trang chỉ nên có một autofocus; không phải thuộc tính bắt buộc nhập"
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: disabled và readonly đều không cho sửa nhưng khác nhau ở dữ liệu gửi đi. Ô disabled bị loại khỏi dữ liệu gửi, ô readonly vẫn gửi giá trị của nó. Cặp bẫy thứ hai: checked dành cho radio/checkbox, selected dành cho option của select; placeholder là chữ gợi ý không được gửi, value mới là giá trị thật."
  },
  {
   "type": "text",
   "text": "6. Các cặp thuộc tính và thẻ dễ nhầm lẫn"
  },
  {
   "type": "text",
   "text": "Bảng này gom các cặp bẫy xuất hiện xuyên suốt phần HTML và biểu mẫu. Khi làm câu hỏi phủ định dạng “phát biểu nào sai”, hãy rà từng cặp này trước."
  },
  {
   "type": "table",
   "rows": [
    [
     "Cặp dễ nhầm",
     "Phân biệt đúng",
     "Ví dụ",
     "Bẫy / lưu ý thi"
    ],
    [
     "src và href",
     "src nhúng tài nguyên vào trang (img, video, audio, iframe, source, script); href là đích liên kết (a, link)",
     "<img src=\"a.jpg\"> và <a href=\"b.html\">B</a>",
     "Viết <a src=...> hoặc <img href=...> đều sai thuộc tính"
    ],
    [
     "alt và title của ảnh",
     "alt là văn bản thay thế khi ảnh lỗi hoặc cho người khiếm thị; title là chú thích khi di chuột",
     "<img src=\"a.jpg\" alt=\"Sơ đồ\" title=\"Xem sơ đồ\">",
     "Hỏi “hiện khi ảnh không tải được” chọn alt; “rê chuột hiện chú thích” chọn title"
    ],
    [
     "name và id",
     "name là tên dữ liệu gửi đi và gom nhóm radio; id là định danh duy nhất cho label, neo, CSS",
     "<input id=\"mail\" name=\"thudientu\" type=\"email\">",
     "label for trỏ tới id; dữ liệu gửi theo name; hai vai trò không thay nhau"
    ],
    [
     "value và placeholder",
     "value là giá trị thật ban đầu, được gửi đi; placeholder là chữ gợi ý mờ, không gửi",
     "value=\"12A1\" hiện chữ thật; placeholder=\"Nhập lớp\" hiện chữ mờ",
     "Ô chỉ có placeholder mà để trống thì gửi giá trị rỗng"
    ],
    [
     "checked và selected",
     "checked chọn sẵn radio/checkbox; selected chọn sẵn option trong select",
     "<input type=\"radio\" checked> và <option selected>",
     "Đảo hai thuộc tính này cho nhau là sai cú pháp chuẩn"
    ],
    [
     "disabled và readonly",
     "disabled: không sửa, không gửi dữ liệu; readonly: không sửa, vẫn gửi dữ liệu",
     "Ô mã HS01 readonly vẫn gửi ma=HS01",
     "Câu hỏi về dữ liệu gửi đi thường bẫy đúng cặp này"
    ],
    [
     "submit, reset, button",
     "submit gửi form tới action; reset khôi phục giá trị ban đầu; button không tự làm gì",
     "<input type=\"submit\" value=\"Gửi\">",
     "reset không gửi dữ liệu; button không gửi form nếu không có mã xử lí"
    ],
    [
     "action và href",
     "action là địa chỉ xử lí dữ liệu của form; href là đích của liên kết a hoặc link",
     "<form action=\"gui.php\"> và <a href=\"gui.php\">Mở</a>",
     "Cùng trỏ tới một tệp nhưng action gửi kèm dữ liệu form, href chỉ chuyển trang"
    ],
    [
     "type của input và type của button",
     "input type quyết định loại ô/nút; button type chỉ có submit, reset, button",
     "<button type=\"submit\">Gửi</button>",
     "button không có type text hay checkbox; input mới có các kiểu đó"
    ],
    [
     "for của label và name của ô",
     "for gắn nhãn với id của ô; name là tên dữ liệu, không dùng để gắn nhãn",
     "<label for=\"sdt\">Số điện thoại</label><input id=\"sdt\" name=\"dienthoai\">",
     "for trùng name mà khác id thì bấm nhãn không đưa tới ô"
    ]
   ]
  },
  {
   "type": "text",
   "text": "7. Đường dẫn tương đối, tuyệt đối và neo trong href, src, action"
  },
  {
   "type": "text",
   "text": "Đường dẫn cho biết trình duyệt tìm tệp ở đâu, tính từ vị trí của trang hiện tại đối với đường dẫn tương đối, hoặc ghi đầy đủ địa chỉ đối với đường dẫn tuyệt đối. Kĩ năng cần luyện là từ một đường dẫn suy ra tệp nằm ở thư mục nào."
  },
  {
   "type": "table",
   "rows": [
    [
     "Loại đường dẫn",
     "Ý nghĩa",
     "Ví dụ",
     "Bẫy / lưu ý thi"
    ],
    [
     "Cùng thư mục",
     "Chỉ ghi tên tệp, tệp đích nằm cùng thư mục với trang hiện tại",
     "href=\"gioithieu.html\" hoặc src=\"anh.jpg\"",
     "Không có dấu / ở đầu nghĩa là tính từ thư mục hiện tại"
    ],
    [
     "./ten_tep",
     "Dấu ./ chỉ thư mục hiện tại, tương đương ghi thẳng tên tệp",
     "src=\"./anh.jpg\"",
     "./ và ghi thẳng tên tệp cho cùng kết quả; đừng nhầm với ../"
    ],
    [
     "Thư mục con: thumuc/ten_tep",
     "Đi vào thư mục con rồi mở tệp bên trong",
     "src=\"images/lop.jpg\" là ảnh trong thư mục images",
     "Dấu / ngăn cách các cấp thư mục; viết ngược dấu \\ là sai chuẩn đường dẫn web"
    ],
    [
     "../ten_tep",
     "Lùi ra thư mục cha một cấp rồi mở tệp",
     "src=\"../logo.png\"",
     "Mỗi cụm ../ lùi một cấp; ../../ lùi hai cấp"
    ],
    [
     "../../thumuc/ten_tep",
     "Lùi hai cấp rồi đi vào thư mục khác",
     "href=\"../../index.html\"",
     "Đếm số cụm ../ để biết lùi bao nhiêu cấp; lùi quá gốc trang web sẽ lỗi"
    ],
    [
     "/ten_tep (từ gốc trang web)",
     "Bắt đầu từ thư mục gốc của trang web, không phụ thuộc trang hiện tại ở đâu",
     "src=\"/images/logo.png\"",
     "Dấu / ở đầu là từ gốc trang web; khác đường dẫn tương đối không có / đầu"
    ],
    [
     "Đường dẫn tuyệt đối",
     "Ghi đầy đủ giao thức và tên miền, dùng cho tài nguyên trên Internet",
     "href=\"https://example.com/trang.html\"",
     "Thiếu https:// thì trình duyệt hiểu là đường dẫn tương đối trong trang của mình"
    ],
    [
     "Neo cùng trang: #ten_id",
     "Cuộn tới phần tử có id tương ứng trong cùng trang",
     "href=\"#dauTrang\" tới <body id=\"dauTrang\">",
     "Sau # là tên id, không kèm dấu # trong id; id phải tồn tại mới cuộn được"
    ],
    [
     "Trang kèm neo: trang.html#ten_id",
     "Mở trang khác rồi cuộn tới vị trí có id trong trang đó",
     "href=\"lop.html#to2\"",
     "Phần trước # là tệp, phần sau # là vị trí; đảo thứ tự là sai"
    ],
    [
     "mailto: và tel:",
     "Liên kết đặc biệt mở chương trình thư hoặc gọi điện, không phải đường dẫn tệp",
     "href=\"mailto:to@example.com\"; href=\"tel:0901234567\"",
     "Sau mailto: và tel: không có dấu // như địa chỉ web"
    ],
    [
     "//tenmien/ten_tep (ngoài SGK, học để nhận biết)",
     "Đường dẫn giữ nguyên giao thức hiện tại của trang",
     "src=\"//example.com/anh.jpg\"",
     "Hai dấu // ở đầu khác một dấu / từ gốc trang web; chỉ học nhận biết"
    ]
   ]
  },
  {
   "type": "text",
   "text": "8. Dữ liệu nào thật sự được gửi đi khi bấm nút gửi"
  },
  {
   "type": "text",
   "text": "Khi đọc một biểu mẫu trong đề, hãy tự liệt kê các cặp ten=gia_tri sẽ gửi: chỉ ô có name, không bị disabled, và với radio/checkbox/option chỉ mục được chọn mới gửi. Bảng dưới đây là các tình huống hay được hỏi nhất."
  },
  {
   "type": "table",
   "rows": [
    [
     "Tình huống trong mã",
     "Dữ liệu gửi đi",
     "Ví dụ",
     "Bẫy / lưu ý thi"
    ],
    [
     "Ô text có name, người dùng đã nhập",
     "Gửi ten=gia_tri_nguoi_dung_nhap",
     "name=\"hoten\", nhập An thì gửi hoten=An",
     "Giá trị gửi là chữ người dùng nhập, không phải placeholder"
    ],
    [
     "Ô nhập không có name",
     "Không gửi gì từ ô đó",
     "<input type=\"text\" id=\"hoten\"> nhập An vẫn không gửi",
     "Có id mà thiếu name vẫn không gửi; id không thay được name"
    ],
    [
     "Radio được chọn, có value",
     "Chỉ gửi một cặp name=value của nút được chọn",
     "name=\"gt\" chọn value=\"Nu\" gửi gt=Nu",
     "Các radio cùng nhóm không được chọn không gửi gì"
    ],
    [
     "Radio hoặc checkbox được chọn, thiếu value",
     "Gửi name=on",
     "<input type=\"checkbox\" name=\"dongy\" checked> gửi dongy=on",
     "Giá trị mặc định on là bẫy hay hỏi; muốn gửi giá trị rõ nghĩa phải ghi value"
    ],
    [
     "Checkbox chọn nhiều mục cùng name",
     "Gửi nhiều cặp cùng name, mỗi mục một cặp",
     "st=Boi&st=DaBong khi chọn Bơi và Đá bóng",
     "Khác radio chỉ gửi một cặp duy nhất"
    ],
    [
     "Select chọn một mục",
     "Gửi name của select bằng value của option được chọn",
     "<select name=\"lop\"><option value=\"12A1\">Lớp 12A1</option></select> gửi lop=12A1",
     "Chữ hiển thị “Lớp 12A1” không gửi nếu đã có value=\"12A1\""
    ],
    [
     "Option không ghi value",
     "Gửi chữ hiển thị của option",
     "<option>12A1</option> trong select name=\"lop\" gửi lop=12A1",
     "Thiếu value thì chữ giữa cặp thẻ option là giá trị gửi"
    ],
    [
     "Textarea có name",
     "Gửi name bằng toàn bộ nội dung nhiều dòng người dùng nhập",
     "name=\"ghichu\" gửi ghichu=Noi dung...",
     "Nội dung mặc định của textarea viết giữa cặp thẻ, không viết ở value"
    ],
    [
     "Ô disabled",
     "Không gửi dữ liệu của ô đó",
     "name=\"ma\" value=\"HS01\" disabled thì không có ma=HS01",
     "Muốn hiện giá trị cố định mà vẫn gửi, dùng readonly thay disabled"
    ],
    [
     "Ô readonly",
     "Vẫn gửi name=value của ô",
     "name=\"ma\" value=\"HS01\" readonly gửi ma=HS01",
     "readonly chỉ khoá sửa, không loại khỏi dữ liệu gửi"
    ],
    [
     "Nút submit được bấm, có name và value",
     "Gửi kèm name=value của chính nút đó",
     "<input type=\"submit\" name=\"gui\" value=\"Gửi\"> gửi gui=Gửi",
     "Nút submit không được bấm, hoặc nút reset/button, không gửi cặp của mình"
    ],
    [
     "Ô hidden có name và value",
     "Gửi name=value dù người dùng không nhìn thấy ô",
     "<input type=\"hidden\" name=\"malop\" value=\"12A1\"> gửi malop=12A1",
     "hidden gửi dữ liệu thật; xem mã nguồn trang là thấy giá trị"
    ]
   ]
  },
  {
   "type": "text",
   "text": "Câu mẫu 1 (trắc nghiệm): Một biểu mẫu đăng nhập có ô mật khẩu. Cách viết thẻ mở form nào phù hợp nhất để dữ liệu mật khẩu không hiện trên thanh địa chỉ và được gửi tới tệp dangnhap.php?\nA. <form action=\"dangnhap.php\" method=\"get\">\nB. <form href=\"dangnhap.php\" method=\"post\">\nC. <form action=\"dangnhap.php\" method=\"post\">\nD. <form action=\"dangnhap.php\">\nĐáp án: C\n– A sai vì method=\"get\" gắn dữ liệu, kể cả mật khẩu, lên địa chỉ URL sau dấu ?, lộ thông tin trên thanh địa chỉ và lịch sử duyệt.\n– B sai vì form dùng action để chỉ nơi xử lí dữ liệu, không dùng href; href là thuộc tính của thẻ a và link.\n– C đúng vì action=\"dangnhap.php\" chỉ tệp xử lí, method=\"post\" gửi dữ liệu trong phần thân yêu cầu nên không hiện trên URL.\n– D sai vì không ghi method thì mặc định là GET, dữ liệu vẫn hiện trên thanh địa chỉ như phương án A."
  },
  {
   "type": "text",
   "text": "Câu mẫu 2 (đúng/sai): Cho đoạn mã biểu mẫu sau:\n<form action=\"dangki.php\" method=\"post\">\n<label for=\"hoten\">Họ tên:</label>\n<input type=\"text\" id=\"hoten\" name=\"hoten\" placeholder=\"Nhập họ tên\" required>\n<input type=\"radio\" name=\"gt\" value=\"Nam\" checked> Nam\n<input type=\"radio\" name=\"gt\" value=\"Nu\"> Nữ\n<input type=\"checkbox\" name=\"st\" value=\"Boi\"> Bơi\n<input type=\"checkbox\" name=\"st\" value=\"Ve\" checked> Vẽ\n<select name=\"lop\">\n<option value=\"12A1\">Lớp 12A1</option>\n<option value=\"12A2\" selected>Lớp 12A2</option>\n</select>\n<input type=\"submit\" value=\"Đăng kí\">\n</form>\nXét tính đúng/sai của các phát biểu sau:\na) Bấm vào chữ “Họ tên:” sẽ đưa con trỏ vào ô nhập họ tên.\nb) Người dùng có thể chọn đồng thời cả Nam và Nữ.\nc) Nếu giữ nguyên lựa chọn mặc định, dữ liệu gửi đi có gt=Nam, st=Ve và lop=12A2.\nd) Chữ “Nhập họ tên” ở placeholder sẽ được gửi đi nếu người dùng để trống ô họ tên.\nĐáp án: a) Đúng; b) Sai; c) Đúng; d) Sai\n– a) Đúng vì label có for=\"hoten\" trùng id=\"hoten\" của ô nhập nên bấm nhãn sẽ đưa tiêu điểm tới ô đó.\n– b) Sai vì hai radio cùng name=\"gt\" nên chỉ chọn được một trong hai; muốn chọn nhiều phải dùng checkbox.\n– c) Đúng vì radio checked là Nam nên gửi gt=Nam, checkbox checked là Vẽ nên gửi st=Ve, option selected có value 12A2 nên gửi lop=12A2.\n– d) Sai vì placeholder chỉ là chữ gợi ý mờ, không phải giá trị và không được gửi; hơn nữa ô có required nên để trống trình duyệt sẽ chặn gửi."
  },
  {
   "type": "text",
   "text": "Checklist tự kiểm — Phần 2 (tự đánh dấu mỗi mục theo 3 mức: Chưa biết / Biết sơ / Làm chắc)"
  },
  {
   "type": "text",
   "text": "☐ Biết form dùng action chỉ nơi xử lí, method chỉ cách gửi, thiếu method mặc định là GET"
  },
  {
   "type": "text",
   "text": "☐ So sánh được GET và POST theo nơi chứa dữ liệu, hiện trên URL, gửi tệp, bảo mật và trường hợp dùng"
  },
  {
   "type": "text",
   "text": "☐ Kể và dùng đúng các type cốt lõi: text, password, radio, checkbox, number, date, email, file, submit, reset, button"
  },
  {
   "type": "text",
   "text": "☐ Phân biệt radio chọn một cùng name với checkbox chọn nhiều, biết checked chọn sẵn"
  },
  {
   "type": "text",
   "text": "☐ Gắn được label bằng for trùng id, dựng được select với option, selected và textarea rows, cols"
  },
  {
   "type": "text",
   "text": "☐ Phân biệt name là tên dữ liệu, value là giá trị hoặc nhãn nút, placeholder là chữ gợi ý không gửi đi"
  },
  {
   "type": "text",
   "text": "☐ Biết required bắt buộc nhập, maxlength giới hạn kí tự, min, max, step cho ô số"
  },
  {
   "type": "text",
   "text": "☐ Phân biệt disabled không gửi dữ liệu với readonly vẫn gửi dữ liệu"
  },
  {
   "type": "text",
   "text": "☐ Phân biệt các cặp bẫy src/href, alt/title, name/id, checked/selected, submit/reset/button"
  },
  {
   "type": "text",
   "text": "☐ Đọc đúng đường dẫn cùng thư mục, thư mục con, ../ lùi cấp, đường dẫn tuyệt đối và neo #id"
  },
  {
   "type": "text",
   "text": "☐ Liệt kê được các cặp ten=gia_tri thật sự gửi đi từ một đoạn mã biểu mẫu cho sẵn"
  }
 ]
};
export default data;
