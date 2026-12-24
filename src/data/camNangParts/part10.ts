// Cẩm nang chi tiết Phần 10 — tải lười khi mở phần.
import type { CamNangPartData } from "@/data/camNang";
const data: CamNangPartData = {
 "starRows": [
  [
   "★ Điểm kiến thức",
   "Mức ưu tiên ôn"
  ],
  [
   "Khái niệm CSDL",
   "Nền tảng của cả phần"
  ],
  [
   "Khoá chính",
   "Không trùng, không rỗng — thuộc chắc"
  ],
  [
   "SELECT ... FROM",
   "Câu lệnh SQL hay ra nhất"
  ],
  [
   "Khoá ngoài, liên kết bảng",
   "Tham chiếu khoá chính bảng khác"
  ],
  [
   "WHERE (lọc điều kiện)",
   "Thuộc chắc"
  ],
  [
   "Truy vấn, truy xuất dữ liệu",
   "Ra đều"
  ],
  [
   "JOIN kết nối bảng",
   "Điều kiện ON khoá ngoài = khoá chính"
  ],
  [
   "CSDL tập trung / phân tán",
   "Ra đều"
  ],
  [
   "Bảng, hàng, cột, bản ghi, trường",
   "Thuật ngữ nền tảng"
  ],
  [
   "Hàm COUNT/SUM/AVG/MAX/MIN",
   "Ra đều"
  ],
  [
   "Hệ quản trị CSDL (DBMS)",
   "DBMS là phần mềm, CSDL là dữ liệu"
  ],
  [
   "Kiểu dữ liệu",
   "Số điện thoại lưu dạng xâu"
  ],
  [
   "Toàn vẹn, ràng buộc dữ liệu",
   "Học nhận biết"
  ],
  [
   "ORDER BY",
   "Ít ra hơn SELECT/WHERE nhiều"
  ],
  [
   "GROUP BY / HAVING",
   "Ít ra — nhớ WHERE lọc trước, HAVING lọc sau khi nhóm"
  ],
  [
   "INSERT / UPDATE / DELETE",
   "Ít ra — nhớ bẫy thiếu WHERE"
  ],
  [
   "DISTINCT",
   "Ít ra"
  ],
  [
   "Bài toán quản lí",
   "Ít ra"
  ],
  [
   "LIKE",
   "Chưa thấy ra thi — học nhận biết"
  ]
 ],
 "blocks": [
  {
   "type": "text",
   "text": "Mục tiêu: phân biệt đúng CSDL – hệ quản trị CSDL – hệ CSDL; đọc được cấu trúc bảng, khoá chính, khoá ngoài; viết và đọc được truy vấn SELECT có lọc, sắp xếp, nhóm, nối bảng; nhận biết INSERT, UPDATE, DELETE và các bẫy làm sai kết quả hoặc sửa nhầm toàn bộ bảng. Ví dụ xuyên suốt dùng hai bảng LOP(MaLop, TenLop, SiSo) và HOCSINH(MaHS, HoTen, MaLop, Diem), trong đó MaLop ở HOCSINH là khoá ngoài tham chiếu MaLop ở LOP."
  },
  {
   "type": "text",
   "text": "1. Khái niệm nền: bài toán quản lí, CSDL, hệ quản trị CSDL"
  },
  {
   "type": "table",
   "rows": [
    [
     "Khái niệm",
     "Ý nghĩa cốt lõi",
     "Ví dụ ngắn"
    ],
    [
     "Bài toán quản lí",
     "Lưu trữ, cập nhật (thêm, sửa, xoá) và khai thác thông tin để phục vụ công việc quản lí.",
     "Quản lí học sinh: thêm học sinh, sửa điểm, tra cứu danh sách lớp."
    ],
    [
     "Dữ liệu trong quản lí",
     "Thông tin về đối tượng được lưu có cấu trúc để máy tính xử lí được.",
     "HS01, An, 12A1, 8.5 là dữ liệu về một học sinh."
    ],
    [
     "Cơ sở dữ liệu (CSDL)",
     "Tập hợp dữ liệu có tổ chức, lưu trên máy tính, đáp ứng nhu cầu khai thác của nhiều người dùng hoặc chương trình.",
     "CSDL trường học gồm bảng LOP, HOCSINH, MONHOC, DIEM."
    ],
    [
     "Hệ quản trị CSDL (DBMS)",
     "Phần mềm dùng để tạo lập, cập nhật, khai thác, bảo vệ và quản lí CSDL.",
     "MySQL, SQL Server, PostgreSQL, Microsoft Access."
    ],
    [
     "Hệ CSDL",
     "Hệ thống gồm CSDL, hệ quản trị CSDL và các chương trình ứng dụng khai thác CSDL đó.",
     "Phần mềm quản lí trường học chạy trên MySQL."
    ],
    [
     "Chương trình ứng dụng",
     "Chương trình giao tiếp với người dùng và gửi yêu cầu tới hệ quản trị CSDL.",
     "Trang tra cứu điểm của học sinh."
    ],
    [
     "Người quản trị CSDL",
     "Người cấp quyền, sao lưu, bảo trì, bảo đảm an toàn và hiệu năng cho CSDL.",
     "Cấp tài khoản giáo viên chỉ được xem lớp mình phụ trách."
    ],
    [
     "CSDL tập trung",
     "Toàn bộ dữ liệu lưu tại một máy chủ hoặc một vị trí trung tâm.",
     "Máy chủ của trường lưu toàn bộ dữ liệu học sinh."
    ],
    [
     "CSDL phân tán",
     "Dữ liệu được chia hoặc sao lưu ở nhiều máy chủ nhưng người dùng khai thác như một CSDL thống nhất.",
     "Chi nhánh ở nhiều tỉnh cùng dùng một hệ thống bán hàng."
    ],
    [
     "Ưu điểm của CSDL",
     "Giảm trùng lặp, tăng tính nhất quán, chia sẻ được, bảo mật và sao lưu tốt hơn lưu rời rạc.",
     "Tên lớp sửa một chỗ trong bảng LOP, mọi truy vấn đều thấy tên mới."
    ],
    [
     "Truy vấn (query)",
     "Yêu cầu khai thác dữ liệu gửi tới hệ quản trị CSDL, thường viết bằng SQL.",
     "Lấy họ tên học sinh có Diem từ 8 trở lên."
    ],
    [
     "Cập nhật dữ liệu",
     "Thêm, sửa hoặc xoá dữ liệu; khác với truy vấn chỉ đọc dữ liệu.",
     "Thêm học sinh mới là cập nhật; xem danh sách là truy vấn."
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: CSDL là dữ liệu, hệ quản trị CSDL là phần mềm. Câu nói “MySQL là một CSDL” sai về khái niệm; đúng là MySQL là hệ quản trị CSDL dùng để quản lí CSDL."
  },
  {
   "type": "text",
   "text": "2. CSDL quan hệ: bảng, bản ghi, trường, kiểu dữ liệu"
  },
  {
   "type": "table",
   "rows": [
    [
     "Khái niệm",
     "Ý nghĩa cốt lõi",
     "Ví dụ ngắn"
    ],
    [
     "CSDL quan hệ",
     "CSDL tổ chức dữ liệu thành các bảng có quan hệ với nhau qua khoá.",
     "LOP liên hệ với HOCSINH qua MaLop."
    ],
    [
     "Bảng (table)",
     "Tập hợp dữ liệu về một loại đối tượng, gồm các hàng và cột.",
     "Bảng HOCSINH lưu mọi học sinh."
    ],
    [
     "Hàng / bản ghi (record)",
     "Một đối tượng cụ thể; gồm giá trị của tất cả các cột trong bảng.",
     "HS01, An, 12A1, 8.5 là một bản ghi."
    ],
    [
     "Cột / trường (field)",
     "Một thuộc tính của đối tượng; mọi giá trị trong cột cùng kiểu dữ liệu.",
     "Cột Diem chứa điểm của từng học sinh."
    ],
    [
     "Thuộc tính",
     "Tên gọi khác của cột xét theo ý nghĩa mô tả đối tượng.",
     "HoTen, NgaySinh, MaLop là các thuộc tính."
    ],
    [
     "Miền giá trị",
     "Tập giá trị hợp lệ mà một cột được phép nhận.",
     "Diem chỉ nhận giá trị từ 0 đến 10."
    ],
    [
     "Kiểu số nguyên",
     "Lưu số không có phần thập phân, dùng để đếm hoặc tính toán nguyên.",
     "SiSo = 40."
    ],
    [
     "Kiểu số thực",
     "Lưu số có phần thập phân.",
     "Diem = 8.5."
    ],
    [
     "Kiểu xâu kí tự",
     "Lưu văn bản, mã, số điện thoại; giá trị viết trong dấu nháy đơn trong SQL.",
     "HoTen = 'An'; SoDienThoai = '0901234567'."
    ],
    [
     "Kiểu ngày tháng",
     "Lưu ngày, tháng, năm để so sánh và sắp xếp theo thời gian.",
     "NgaySinh = '2009-03-15' theo định dạng năm-tháng-ngày."
    ],
    [
     "Kiểu logic",
     "Chỉ nhận đúng hoặc sai tuỳ hệ quản trị.",
     "DaTotNghiep nhận TRUE hoặc FALSE."
    ],
    [
     "Giá trị NULL",
     "Giá trị rỗng, chưa có dữ liệu; không phải số 0 và không phải xâu rỗng.",
     "Học sinh chưa có điểm thì Diem là NULL."
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: Số điện thoại, mã học sinh có số 0 ở đầu phải lưu dạng xâu. Nếu lưu dạng số, 0901234567 có thể bị mất số 0 đầu và không còn đúng số điện thoại."
  },
  {
   "type": "text",
   "text": "3. Khoá, ràng buộc và quan hệ giữa các bảng"
  },
  {
   "type": "table",
   "rows": [
    [
     "Khái niệm",
     "Quy tắc phải nhớ",
     "Ví dụ ngắn"
    ],
    [
     "Khoá",
     "Một hoặc một nhóm thuộc tính xác định duy nhất một hàng trong bảng.",
     "MaHS xác định duy nhất một học sinh."
    ],
    [
     "Khoá chính (primary key)",
     "Khoá được chọn làm định danh chính của bảng; không trùng và không được NULL.",
     "MaHS là khoá chính của HOCSINH."
    ],
    [
     "Khoá chính gồm nhiều cột",
     "Nhiều cột kết hợp mới xác định duy nhất một hàng.",
     "Bảng DIEM dùng cặp MaHS và MaMon làm khoá chính."
    ],
    [
     "Ứng viên khoá",
     "Thuộc tính có thể làm khoá chính vì cũng duy nhất và không rỗng.",
     "SoCCCD có thể là ứng viên khoá của bảng người dân."
    ],
    [
     "Vì sao HoTen không làm khoá chính",
     "Họ tên có thể trùng và có thể thay đổi cách viết.",
     "Hai học sinh cùng tên Nguyễn Văn An."
    ],
    [
     "Khoá ngoài (foreign key)",
     "Cột ở bảng này tham chiếu tới khoá chính của bảng khác để tạo liên kết.",
     "HOCSINH.MaLop tham chiếu LOP.MaLop."
    ],
    [
     "Bảng tham chiếu / bảng được tham chiếu",
     "Bảng chứa khoá ngoài là bảng tham chiếu; bảng chứa khoá chính được trỏ tới là bảng được tham chiếu.",
     "HOCSINH tham chiếu LOP."
    ],
    [
     "Toàn vẹn thực thể",
     "Khoá chính không trùng, không NULL để mỗi hàng là một thực thể phân biệt được.",
     "Không thể có hai hàng cùng MaHS = 'HS01'."
    ],
    [
     "Toàn vẹn tham chiếu",
     "Giá trị khoá ngoài phải tồn tại ở bảng được tham chiếu, hoặc NULL nếu cột cho phép rỗng.",
     "Không xếp học sinh vào MaLop = '12A9' nếu lớp này chưa có trong LOP."
    ],
    [
     "Ràng buộc duy nhất",
     "Giá trị trong cột không được lặp lại dù không phải khoá chính.",
     "Email đăng nhập không trùng nhau."
    ],
    [
     "Ràng buộc kiểm tra miền giá trị",
     "Chỉ cho phép giá trị thoả điều kiện đặt ra.",
     "Diem phải từ 0 đến 10; SiSo không âm."
    ],
    [
     "Ràng buộc không rỗng",
     "Cột bắt buộc phải có giá trị khi thêm hàng.",
     "HoTen không được để trống."
    ],
    [
     "Quan hệ một – nhiều",
     "Một hàng ở bảng này liên hệ với nhiều hàng ở bảng kia; khoá ngoài đặt ở phía nhiều.",
     "Một lớp có nhiều học sinh; MaLop nằm trong HOCSINH."
    ],
    [
     "Quan hệ một – một",
     "Một hàng ở bảng này liên hệ tối đa một hàng ở bảng kia.",
     "Một học sinh có một thẻ thư viện."
    ],
    [
     "Quan hệ nhiều – nhiều",
     "Nhiều hàng hai phía liên hệ nhau; thường tách thành bảng trung gian.",
     "Học sinh học nhiều môn, một môn có nhiều học sinh; bảng DIEM ở giữa."
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: Khoá ngoài được phép trùng nhau. Nhiều học sinh cùng MaLop = '12A1' là bình thường; chỉ khoá chính mới bắt buộc duy nhất trong bảng của nó."
  },
  {
   "type": "text",
   "text": "4. SQL và truy vấn SELECT cơ bản"
  },
  {
   "type": "table",
   "rows": [
    [
     "Mệnh đề / cách viết",
     "Công dụng",
     "Ví dụ ngắn"
    ],
    [
     "SQL",
     "Ngôn ngữ truy vấn có cấu trúc dùng để tạo, cập nhật và khai thác CSDL quan hệ.",
     "SELECT HoTen FROM HOCSINH;"
    ],
    [
     "SELECT cột",
     "Chọn các cột cần hiển thị trong kết quả.",
     "SELECT HoTen, Diem FROM HOCSINH;"
    ],
    [
     "SELECT *",
     "Chọn tất cả các cột của bảng; dấu * nghĩa là mọi cột.",
     "SELECT * FROM LOP;"
    ],
    [
     "FROM bảng",
     "Chỉ định bảng lấy dữ liệu.",
     "FROM HOCSINH"
    ],
    [
     "WHERE điều kiện",
     "Lọc chỉ giữ các hàng thoả điều kiện.",
     "WHERE Diem >= 8"
    ],
    [
     "ORDER BY cột ASC",
     "Sắp xếp kết quả tăng dần; ASC là mặc định.",
     "ORDER BY Diem ASC"
    ],
    [
     "ORDER BY cột DESC",
     "Sắp xếp kết quả giảm dần.",
     "ORDER BY Diem DESC"
    ],
    [
     "ORDER BY nhiều cột",
     "Sắp theo cột đầu, trùng nhau mới xét cột tiếp theo.",
     "ORDER BY MaLop ASC, Diem DESC"
    ],
    [
     "DISTINCT",
     "Loại bỏ các hàng kết quả trùng lặp.",
     "SELECT DISTINCT MaLop FROM HOCSINH;"
    ],
    [
     "Tên cột có tiền tố bảng",
     "Viết Bảng.Cột để tránh nhầm khi hai bảng có cột cùng tên.",
     "HOCSINH.MaLop = LOP.MaLop"
    ],
    [
     "Đặt tên hiển thị AS (ngoài SGK, học để nhận biết)",
     "Đổi tên cột trong kết quả hiển thị, không đổi tên cột gốc.",
     "SELECT COUNT(*) AS SoHS FROM HOCSINH;"
    ],
    [
     "Dấu chấm phẩy ;",
     "Kết thúc một câu lệnh SQL.",
     "SELECT * FROM LOP;"
    ],
    [
     "Xâu trong SQL",
     "Giá trị xâu đặt trong dấu nháy đơn.",
     "WHERE MaLop = '12A1'"
    ],
    [
     "Số trong SQL",
     "Giá trị số viết trực tiếp, phần thập phân dùng dấu chấm.",
     "WHERE Diem >= 8.5"
    ]
   ]
  },
  {
   "type": "text",
   "text": "5. Điều kiện lọc trong WHERE: so sánh và logic"
  },
  {
   "type": "table",
   "rows": [
    [
     "Toán tử / từ khoá",
     "Ý nghĩa",
     "Ví dụ ngắn và kết quả cần nhớ"
    ],
    [
     "=",
     "Bằng.",
     "WHERE MaLop = '12A1'"
    ],
    [
     "<> hoặc !=",
     "Khác.",
     "WHERE MaLop <> '12A1'"
    ],
    [
     ">, >=, <, <=",
     "Lớn hơn, lớn hơn hoặc bằng, nhỏ hơn, nhỏ hơn hoặc bằng.",
     "WHERE Diem >= 8 gồm cả điểm đúng bằng 8."
    ],
    [
     "AND",
     "Cả hai điều kiện cùng đúng mới giữ hàng.",
     "WHERE MaLop = '12A1' AND Diem >= 8"
    ],
    [
     "OR",
     "Chỉ cần một trong hai điều kiện đúng.",
     "WHERE MaLop = '12A1' OR Diem >= 9"
    ],
    [
     "NOT",
     "Phủ định điều kiện theo sau.",
     "WHERE NOT (MaLop = '12A1')"
    ],
    [
     "Thứ tự ưu tiên logic",
     "NOT xét trước, rồi AND, cuối cùng OR; dùng ngoặc để ép thứ tự mong muốn.",
     "A OR B AND C được hiểu là A OR (B AND C)."
    ],
    [
     "BETWEEN ... AND ...",
     "Nằm trong khoảng, gồm cả hai đầu mút.",
     "WHERE Diem BETWEEN 7 AND 8.5 gồm 7 và 8.5."
    ],
    [
     "IN (danh sách)",
     "Bằng một trong các giá trị liệt kê.",
     "WHERE MaLop IN ('12A1', '12A2')"
    ],
    [
     "NOT IN",
     "Không bằng bất kì giá trị nào trong danh sách.",
     "WHERE MaLop NOT IN ('12A1', '12A2')"
    ],
    [
     "LIKE 'mẫu%'",
     "Khớp mẫu xâu; % thay cho dãy kí tự bất kì, kể cả rỗng.",
     "WHERE HoTen LIKE 'Nguyễn%' tìm họ tên bắt đầu bằng Nguyễn."
    ],
    [
     "LIKE '_a%'",
     "Dấu gạch dưới _ thay đúng một kí tự.",
     "'An' khớp '_n'; 'Lan' không khớp '_n' vì dài hơn."
    ],
    [
     "IS NULL",
     "Kiểm tra giá trị rỗng; không dùng = NULL.",
     "WHERE Diem IS NULL"
    ],
    [
     "IS NOT NULL",
     "Kiểm tra đã có giá trị.",
     "WHERE Diem IS NOT NULL"
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: Diem = NULL không cho kết quả đúng như mong đợi vì NULL là chưa biết giá trị. Muốn tìm hàng chưa có điểm phải viết Diem IS NULL."
  },
  {
   "type": "text",
   "text": "6. Hàm tổng hợp, GROUP BY, HAVING và JOIN nối bảng"
  },
  {
   "type": "table",
   "rows": [
    [
     "Hàm / mệnh đề",
     "Công dụng",
     "Ví dụ ngắn"
    ],
    [
     "COUNT(*)",
     "Đếm số hàng, kể cả hàng có cột NULL.",
     "SELECT COUNT(*) FROM HOCSINH;"
    ],
    [
     "COUNT(cột)",
     "Đếm số hàng mà cột đó không NULL.",
     "COUNT(Diem) không đếm học sinh chưa có điểm."
    ],
    [
     "SUM(cột)",
     "Tính tổng các giá trị số không NULL.",
     "SELECT SUM(Diem) FROM HOCSINH;"
    ],
    [
     "AVG(cột)",
     "Tính trung bình các giá trị không NULL.",
     "SELECT AVG(Diem) FROM HOCSINH;"
    ],
    [
     "MAX(cột) / MIN(cột)",
     "Giá trị lớn nhất / nhỏ nhất.",
     "SELECT MAX(Diem), MIN(Diem) FROM HOCSINH;"
    ],
    [
     "GROUP BY cột",
     "Gom các hàng cùng giá trị thành một nhóm để tính tổng hợp theo nhóm.",
     "SELECT MaLop, COUNT(*) FROM HOCSINH GROUP BY MaLop;"
    ],
    [
     "HAVING điều kiện",
     "Lọc các nhóm sau khi đã nhóm và tính tổng hợp.",
     "HAVING COUNT(*) >= 3"
    ],
    [
     "WHERE trước GROUP BY",
     "WHERE lọc từng hàng trước khi nhóm; không dùng hàm tổng hợp trong WHERE thông thường.",
     "WHERE Diem >= 5 rồi mới GROUP BY MaLop."
    ],
    [
     "INNER JOIN ... ON ...",
     "Nối hai bảng, chỉ giữ các cặp hàng khớp điều kiện nối.",
     "FROM HOCSINH INNER JOIN LOP ON HOCSINH.MaLop = LOP.MaLop"
    ],
    [
     "Điều kiện ON",
     "Thường đặt khoá ngoài bằng khoá chính tương ứng.",
     "ON HOCSINH.MaLop = LOP.MaLop"
    ],
    [
     "LEFT JOIN (ngoài SGK, học để nhận biết)",
     "Giữ mọi hàng bảng trái; hàng không khớp bên phải nhận NULL ở các cột bên phải.",
     "LOP LEFT JOIN HOCSINH giữ cả lớp chưa có học sinh."
    ],
    [
     "JOIN thiếu ON",
     "Dễ tạo kết hợp chéo mọi hàng hai bảng, kết quả phình to và sai ý nghĩa.",
     "Hai bảng 40 và 4 hàng có thể cho 160 cặp."
    ],
    [
     "COUNT sau LEFT JOIN",
     "Đếm cột của bảng phải để lớp không có học sinh cho kết quả 0.",
     "COUNT(HOCSINH.MaHS) cho 0 với lớp trống; COUNT(*) cho 1."
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: WHERE lọc hàng trước khi nhóm, HAVING lọc nhóm sau khi nhóm. Muốn giữ lớp có từ 3 học sinh trở lên phải dùng HAVING COUNT(*) >= 3, không viết điều kiện đó trong WHERE."
  },
  {
   "type": "text",
   "text": "7. INSERT, UPDATE, DELETE và thứ tự truy vấn"
  },
  {
   "type": "table",
   "rows": [
    [
     "Câu lệnh / thứ tự",
     "Quy tắc",
     "Ví dụ ngắn"
    ],
    [
     "INSERT INTO ... VALUES ...",
     "Thêm một hàng mới; số giá trị phải khớp số cột được liệt kê.",
     "INSERT INTO LOP (MaLop, TenLop, SiSo) VALUES ('12A4', '12A4', 0);"
    ],
    [
     "INSERT thiếu cột",
     "Cột không liệt kê nhận giá trị mặc định hoặc NULL nếu được phép.",
     "INSERT INTO HOCSINH (MaHS, HoTen, MaLop) VALUES ('HS06', 'Lan', '12A1');"
    ],
    [
     "UPDATE ... SET ...",
     "Sửa giá trị cột của các hàng thoả WHERE.",
     "UPDATE HOCSINH SET Diem = 9 WHERE MaHS = 'HS02';"
    ],
    [
     "UPDATE nhiều cột",
     "Các cặp cột = giá trị cách nhau dấu phẩy trong SET.",
     "UPDATE HOCSINH SET MaLop = '12A2', Diem = 8 WHERE MaHS = 'HS02';"
    ],
    [
     "DELETE FROM ... WHERE ...",
     "Xoá các hàng thoả điều kiện; không xoá cấu trúc bảng.",
     "DELETE FROM HOCSINH WHERE MaHS = 'HS06';"
    ],
    [
     "Thiếu WHERE khi UPDATE",
     "Sửa mọi hàng trong bảng.",
     "UPDATE HOCSINH SET Diem = 0; đặt điểm mọi học sinh thành 0."
    ],
    [
     "Thiếu WHERE khi DELETE",
     "Xoá mọi hàng trong bảng.",
     "DELETE FROM HOCSINH; xoá toàn bộ học sinh."
    ],
    [
     "Thứ tự viết truy vấn",
     "SELECT → FROM → JOIN/ON → WHERE → GROUP BY → HAVING → ORDER BY.",
     "Viết ORDER BY trước WHERE là sai cú pháp."
    ],
    [
     "Thứ tự thực thi ý nghĩa",
     "FROM/JOIN lấy và nối bảng → WHERE lọc hàng → GROUP BY nhóm → HAVING lọc nhóm → SELECT chọn cột → ORDER BY sắp xếp.",
     "Vì vậy ORDER BY dùng được tên cột kết quả, còn WHERE xét trên hàng gốc."
    ],
    [
     "Đọc một truy vấn dài",
     "Đọc FROM trước để biết bảng, WHERE để biết hàng nào còn lại, GROUP BY/HAVING để biết nhóm, cuối cùng SELECT và ORDER BY.",
     "Cách đọc này tránh nhầm cột hiển thị với điều kiện lọc."
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: UPDATE và DELETE không có WHERE tác động lên toàn bộ bảng. Trước khi chạy, luôn tự hỏi: điều kiện WHERE đã chỉ đúng hàng cần sửa hoặc xoá chưa?"
  },
  {
   "type": "text",
   "text": "Câu mẫu 1 (trắc nghiệm): Cho bảng LOP(MaLop, TenLop) có các hàng ('12A1','12A1'), ('12A2','12A2') và bảng HOCSINH(MaHS, HoTen, MaLop, Diem) có các hàng ('HS01','An','12A1',8.5), ('HS02','Bình','12A1',7.0), ('HS03','Chi','12A2',9.0), ('HS05','Hà','12A1',8.0). Truy vấn: SELECT HoTen FROM HOCSINH INNER JOIN LOP ON HOCSINH.MaLop = LOP.MaLop WHERE LOP.MaLop = '12A1' AND Diem >= 8 ORDER BY Diem DESC; Kết quả đúng là:\nA. An, Hà\nB. Hà, An\nC. Chi, An, Hà\nD. An, Bình, Hà\nĐáp án: A\n– INNER JOIN nối mỗi học sinh với lớp của mình qua HOCSINH.MaLop = LOP.MaLop.\n– WHERE giữ lớp 12A1 và Diem >= 8 nên còn An (8.5) và Hà (8.0); Bình bị loại vì 7.0, Chi bị loại vì lớp 12A2.\n– ORDER BY Diem DESC sắp giảm dần nên An đứng trước Hà; phương án B sai thứ tự, C quên điều kiện lớp, D quên điều kiện điểm."
  },
  {
   "type": "text",
   "text": "Câu mẫu 2 (đúng/sai): Cho bảng HOCSINH(MaHS, HoTen, MaLop, Diem) có 5 hàng: HS01 An 12A1 8.5; HS02 Bình 12A1 7.0; HS03 Chi 12A2 9.0; HS04 Dũng 12A2 NULL; HS05 Hà 12A1 8.0. Xét truy vấn: SELECT MaLop, COUNT(*) AS SoHS, AVG(Diem) AS DiemTB FROM HOCSINH GROUP BY MaLop HAVING COUNT(*) >= 3; Các ý sau đúng hay sai?\na) Kết quả chỉ có một hàng là lớp 12A1.\nb) SoHS của lớp 12A1 bằng 3 và DiemTB bằng 8.5.\nc) Nếu thay HAVING COUNT(*) >= 3 bằng WHERE COUNT(*) >= 3 đặt trước GROUP BY thì truy vấn vẫn đúng ý nghĩa.\nd) AVG(Diem) của toàn bảng bằng (8.5 + 7.0 + 9.0 + 8.0) / 4 vì NULL không được tính.\nĐáp án: a) Đúng; b) Sai; c) Sai; d) Đúng\n– a) Đúng: GROUP BY tạo nhóm 12A1 có 3 hàng và 12A2 có 2 hàng; HAVING COUNT(*) >= 3 chỉ giữ 12A1.\n– b) Sai: SoHS = 3 đúng nhưng DiemTB = (8.5 + 7.0 + 8.0) / 3 = 23.5 / 3, xấp xỉ 7.83, không phải 8.5.\n– c) Sai: COUNT(*) là hàm tổng hợp trên nhóm, điều kiện lọc nhóm phải đặt ở HAVING sau GROUP BY, không đặt trong WHERE.\n– d) Đúng: AVG bỏ qua NULL nên mẫu số là 4 giá trị có điểm, không phải 5 hàng."
  },
  {
   "type": "text",
   "text": "Checklist tự kiểm — Phần 10\n☐ Tôi phân biệt được CSDL, hệ quản trị CSDL và hệ CSDL bằng ví dụ.\n☐ Tôi chỉ đúng bảng, bản ghi, trường trong một bảng cho sẵn.\n☐ Tôi giải thích được khoá chính không trùng, không NULL và chọn được khoá chính hợp lí.\n☐ Tôi chỉ được khoá ngoài và nói rõ nó tham chiếu khoá chính của bảng nào.\n☐ Tôi phân biệt được toàn vẹn thực thể với toàn vẹn tham chiếu.\n☐ Tôi viết được SELECT ... FROM ... WHERE ... ORDER BY ... đúng thứ tự.\n☐ Tôi dùng đúng AND, OR, NOT, BETWEEN, IN, LIKE và IS NULL.\n☐ Tôi phân biệt được COUNT(*) với COUNT(cột) khi có NULL.\n☐ Tôi phân biệt được WHERE lọc hàng với HAVING lọc nhóm.\n☐ Tôi viết được INNER JOIN với ON khoá ngoài = khoá chính và nhận biết LEFT JOIN.\n☐ Tôi nhận biết INSERT, UPDATE, DELETE và luôn kiểm tra WHERE trước khi sửa hoặc xoá.\n☐ Tôi đọc truy vấn theo thứ tự FROM/JOIN, WHERE, GROUP BY, HAVING, SELECT, ORDER BY."
  }
 ]
};
export default data;
