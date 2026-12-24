// Cẩm nang chi tiết Phần 11 — tải lười khi mở phần.
import type { CamNangPartData } from "@/data/camNang";
const data: CamNangPartData = {
 "starRows": [
  [
   "★ Điểm kiến thức",
   "Mức ưu tiên ôn"
  ],
  [
   "Kiểu dữ liệu int/float/str/bool",
   "Hay ra nhất phần Python"
  ],
  [
   "input / print / ép kiểu",
   "input() luôn trả về xâu"
  ],
  [
   "Vòng lặp for, range",
   "range(m, n) không gồm n"
  ],
  [
   "Rẽ nhánh if / elif / else",
   "Nhớ dấu hai chấm và thụt lề"
  ],
  [
   "So sánh == và logic and/or/not",
   "Một dấu = là gán, == là so sánh"
  ],
  [
   "Hàm def / return",
   "print khác return"
  ],
  [
   "Biến, phép gán",
   "a = a + 1 hợp lệ"
  ],
  [
   "Ngôn ngữ bậc cao, thông dịch/biên dịch",
   "Đề chính thức hay hỏi — nắm chắc"
  ],
  [
   "Vòng lặp while",
   "Tránh lặp vô hạn"
  ],
  [
   "Phép toán //, %, **",
   "Ít ra hơn tưởng — vẫn là bẫy tính nhầm"
  ],
  [
   "Xâu kí tự, len, cắt xâu",
   "Chỉ số từ 0"
  ],
  [
   "Danh sách list, append",
   "Học nhận biết"
  ],
  [
   "Bit/byte, đơn vị dung lượng 1024",
   "Ít ra — nhớ hệ số 1024"
  ],
  [
   "Mã hoá, ASCII/Unicode/UTF-8",
   "Ít ra"
  ]
 ],
 "blocks": [
  {
   "type": "text",
   "text": "Mục tiêu: đọc và dự đoán kết quả đoạn chương trình Python ngắn; nắm kiểu dữ liệu, nhập/xuất, ép kiểu, toán tử, rẽ nhánh, vòng lặp, hàm, xâu và danh sách; quy đổi đúng đơn vị dung lượng và đọc được số nhị phân cơ bản. Mọi ví dụ đều viết ngắn để tự kiểm tra bằng cách chạy thử trong đầu từng dòng."
  },
  {
   "type": "text",
   "text": "1. Ngôn ngữ lập trình, biến và kiểu dữ liệu"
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
     "Ngôn ngữ lập trình",
     "Ngôn ngữ dùng để viết chương trình cho máy tính thực hiện.",
     "Python, C++, Java."
    ],
    [
     "Ngôn ngữ bậc cao",
     "Gần ngôn ngữ tự nhiên và kí hiệu toán học, ít phụ thuộc phần cứng.",
     "print('Xin chào') dễ đọc hơn mã máy."
    ],
    [
     "Ngôn ngữ máy",
     "Dãy bit 0 và 1 mà bộ xử lí thực hiện trực tiếp.",
     "10110000 là một đoạn mã máy."
    ],
    [
     "Thông dịch",
     "Chương trình được dịch và thực hiện từng phần trong lúc chạy; Python thuộc nhóm này.",
     "Sửa một dòng Python rồi chạy lại ngay."
    ],
    [
     "Biên dịch",
     "Toàn bộ chương trình nguồn được dịch thành chương trình đích trước khi chạy.",
     "Chương trình C++ thường biên dịch thành tệp thực thi."
    ],
    [
     "Lập trình trực quan",
     "Kéo thả khối lệnh để tạo chương trình.",
     "Scratch dùng khối lệnh kéo – thả."
    ],
    [
     "Biến",
     "Vùng nhớ có tên dùng để lưu giá trị; giá trị có thể thay đổi khi chạy.",
     "diem = 8.5"
    ],
    [
     "Phép gán",
     "Tính biểu thức bên phải trước rồi gán kết quả cho biến bên trái.",
     "a = a + 1 tăng a thêm 1."
    ],
    [
     "Tên biến hợp lệ",
     "Gồm chữ, số, dấu gạch dưới; không bắt đầu bằng số; phân biệt hoa thường.",
     "diem_tb hợp lệ; 1diem không hợp lệ; Diem khác diem."
    ],
    [
     "int",
     "Kiểu số nguyên.",
     "n = 12; type(n) cho int."
    ],
    [
     "float",
     "Kiểu số thực, viết phần thập phân bằng dấu chấm.",
     "x = 2.5; type(x) cho float."
    ],
    [
     "str",
     "Kiểu xâu kí tự, viết trong dấu nháy đơn hoặc nháy kép.",
     "ten = 'An'"
    ],
    [
     "bool",
     "Kiểu logic chỉ có True hoặc False, viết hoa chữ đầu.",
     "da_dat = True"
    ],
    [
     "type(x)",
     "Cho biết kiểu dữ liệu của giá trị x.",
     "type('12') là str, không phải int."
    ],
    [
     "Hằng số theo quy ước",
     "Tên viết hoa để báo giá trị không nên đổi, Python không tự cấm gán lại.",
     "PI = 3.14"
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: '12' là xâu, 12 là số nguyên. Hai giá trị trông giống nhau trên màn hình nhưng phép toán khác hẳn: '12' + '1' cho '121', còn 12 + 1 cho 13."
  },
  {
   "type": "text",
   "text": "2. Nhập, xuất, ép kiểu và toán tử"
  },
  {
   "type": "table",
   "rows": [
    [
     "Lệnh / toán tử",
     "Ý nghĩa",
     "Ví dụ ngắn và kết quả"
    ],
    [
     "input()",
     "Đọc một dòng từ bàn phím và luôn trả về xâu.",
     "Gõ 12 thì input() nhận '12'."
    ],
    [
     "input('Nhập điểm: ')",
     "Hiển thị lời nhắc rồi đọc dữ liệu, vẫn trả về xâu.",
     "diem = input('Nhập điểm: ')"
    ],
    [
     "int(x)",
     "Ép x thành số nguyên nếu x là xâu số nguyên hoặc số thực.",
     "int('12') + 1 cho 13; int(2.9) cho 2."
    ],
    [
     "float(x)",
     "Ép x thành số thực.",
     "float('2.5') + 1 cho 3.5."
    ],
    [
     "str(x)",
     "Ép x thành xâu để ghép với xâu khác.",
     "str(12) + 'A' cho '12A'."
    ],
    [
     "bool(x)",
     "Ép thành logic: 0, 0.0, xâu rỗng và danh sách rỗng cho False.",
     "bool(0) là False; bool('0') là True vì xâu không rỗng."
    ],
    [
     "print(a, b)",
     "In các giá trị cách nhau một khoảng trắng rồi xuống dòng.",
     "print('a', 'b') in: a b"
    ],
    [
     "print(a, b, sep='-')",
     "Đổi kí tự ngăn cách giữa các giá trị.",
     "print('a', 'b', sep='-') in: a-b"
    ],
    [
     "print(..., end=' ')",
     "Không xuống dòng sau khi in mà in thêm khoảng trắng.",
     "Dùng khi in nhiều giá trị trên cùng một dòng."
    ],
    [
     "+ - *",
     "Cộng, trừ, nhân; với xâu, + ghép xâu và * lặp xâu.",
     "'ab' * 3 cho 'ababab'."
    ],
    [
     "/",
     "Chia thực, kết quả luôn là số thực.",
     "7 / 2 cho 3.5; 6 / 2 cho 3.0."
    ],
    [
     "//",
     "Chia lấy phần nguyên theo hướng làm tròn xuống.",
     "7 // 2 cho 3; -7 // 2 cho -4."
    ],
    [
     "%",
     "Chia lấy phần dư.",
     "7 % 2 cho 1; 10 % 3 cho 1."
    ],
    [
     "**",
     "Luỹ thừa.",
     "2 ** 3 cho 8."
    ],
    [
     "Thứ tự ưu tiên",
     "Ngoặc trước, rồi **, rồi * / // %, cuối cùng + -.",
     "2 + 3 * 4 cho 14, không phải 20."
    ],
    [
     "Gán rút gọn",
     "+=, -=, *= cập nhật biến tại chỗ.",
     "s += i tương đương s = s + i."
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: Quên ép kiểu sau input() là lỗi kinh điển. n = input() rồi n + 1 sẽ lỗi vì n là xâu; phải viết n = int(input()) nếu muốn cộng số."
  },
  {
   "type": "text",
   "text": "3. So sánh, logic và rẽ nhánh if – elif – else"
  },
  {
   "type": "table",
   "rows": [
    [
     "Cấu trúc",
     "Quy tắc",
     "Ví dụ ngắn"
    ],
    [
     "==",
     "So sánh bằng, trả về True hoặc False.",
     "3 == 3 cho True."
    ],
    [
     "!=",
     "So sánh khác.",
     "3 != 3 cho False."
    ],
    [
     "<, <=, >, >=",
     "Nhỏ hơn, nhỏ hơn hoặc bằng, lớn hơn, lớn hơn hoặc bằng.",
     "8 >= 8 cho True."
    ],
    [
     "So sánh nối tiếp",
     "Python cho phép viết chuỗi so sánh.",
     "1 < 2 < 3 cho True."
    ],
    [
     "and",
     "Đúng khi cả hai vế cùng đúng.",
     "3 > 2 and 2 > 1 cho True."
    ],
    [
     "or",
     "Đúng khi ít nhất một vế đúng.",
     "3 < 2 or 2 > 1 cho True."
    ],
    [
     "not",
     "Phủ định giá trị logic.",
     "not True cho False."
    ],
    [
     "if điều kiện:",
     "Nếu điều kiện đúng thì thực hiện khối thụt lề phía dưới.",
     "if diem >= 8: print('Giỏi')"
    ],
    [
     "elif điều kiện:",
     "Xét điều kiện tiếp theo khi điều kiện trước sai; có thể có nhiều elif.",
     "elif diem >= 6.5: print('Khá')"
    ],
    [
     "else:",
     "Thực hiện khi mọi điều kiện trước đều sai; else không có điều kiện.",
     "else: print('Cần cố gắng')"
    ],
    [
     "Dấu hai chấm và thụt lề",
     "Sau if, elif, else, for, while, def phải có dấu hai chấm; khối lệnh xác định bằng thụt lề nhất quán.",
     "Thiếu dấu hai chấm gây lỗi cú pháp."
    ],
    [
     "Thứ tự xét điều kiện",
     "Python xét từ trên xuống, gặp nhánh đúng đầu tiên thì thực hiện và bỏ qua các nhánh còn lại.",
     "diem = 9 thoả cả >= 8 và >= 6.5 nhưng chỉ vào nhánh đầu."
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: Một dấu = là gán, hai dấu == mới là so sánh bằng. Viết if x = 5: là lỗi cú pháp; phải viết if x == 5:."
  },
  {
   "type": "text",
   "text": "4. Vòng lặp for, range và while"
  },
  {
   "type": "table",
   "rows": [
    [
     "Cấu trúc",
     "Quy tắc",
     "Ví dụ ngắn và kết quả"
    ],
    [
     "range(n)",
     "Sinh dãy 0, 1, ..., n-1; không gồm n.",
     "list(range(5)) cho [0, 1, 2, 3, 4]."
    ],
    [
     "range(m, n)",
     "Sinh dãy m, m+1, ..., n-1; không gồm n.",
     "list(range(1, 5)) cho [1, 2, 3, 4]."
    ],
    [
     "range(m, n, k)",
     "Sinh dãy bắt đầu m, bước nhảy k, dừng trước n.",
     "list(range(1, 10, 3)) cho [1, 4, 7]."
    ],
    [
     "range bước âm",
     "Bước âm để đếm ngược, vẫn không gồm điểm dừng.",
     "list(range(5, 0, -2)) cho [5, 3, 1]."
    ],
    [
     "for i in range(...):",
     "Lặp với i nhận lần lượt từng giá trị trong dãy.",
     "for i in range(3): print(i) in 0, 1, 2 mỗi số một dòng."
    ],
    [
     "for x in danh_sach:",
     "Duyệt trực tiếp từng phần tử của danh sách hoặc xâu.",
     "for ch in 'Tin': print(ch) in T, i, n."
    ],
    [
     "while điều kiện:",
     "Lặp khi điều kiện còn đúng; kiểm tra điều kiện trước mỗi vòng.",
     "while n > 0: n = n - 1"
    ],
    [
     "Biến điều khiển vòng while",
     "Phải thay đổi trong vòng lặp để điều kiện có lúc thành sai.",
     "Quên giảm n dễ gây lặp vô hạn."
    ],
    [
     "for hay while",
     "Biết trước số lần lặp hoặc duyệt dãy thì dùng for; chưa biết số lần lặp thì dùng while.",
     "Đọc số đến khi nhập 0 thì dùng while."
    ],
    [
     "Cộng dồn trong vòng lặp",
     "Khởi tạo biến tổng trước vòng lặp rồi cộng từng phần tử.",
     "s = 0; for i in range(1, 5): s += i cho s = 10."
    ],
    [
     "Đếm trong vòng lặp",
     "Khởi tạo biến đếm bằng 0, tăng 1 khi thoả điều kiện.",
     "Đếm số chẵn trong danh sách."
    ],
    [
     "break / continue (ngoài SGK, học để nhận biết)",
     "break thoát vòng lặp ngay; continue bỏ qua phần còn lại của vòng hiện tại.",
     "Gặp số 0 thì break để dừng đọc."
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: range(1, 5) không gồm 5. Cộng 1 + 2 + 3 + 4 cho 10; nếu tính cả 5 sẽ ra 15 và sai đáp án."
  },
  {
   "type": "text",
   "text": "5. Hàm def và return"
  },
  {
   "type": "table",
   "rows": [
    [
     "Khái niệm",
     "Quy tắc",
     "Ví dụ ngắn"
    ],
    [
     "Định nghĩa hàm",
     "def tên_hàm(tham_số): rồi khối lệnh thụt lề.",
     "def binh_phuong(x): return x * x"
    ],
    [
     "Tham số",
     "Tên biến nhận giá trị khi hàm được gọi.",
     "x là tham số của binh_phuong."
    ],
    [
     "Đối số",
     "Giá trị thật truyền vào khi gọi hàm.",
     "binh_phuong(4) truyền đối số 4, cho kết quả 16."
    ],
    [
     "return giá trị",
     "Trả giá trị ra nơi gọi và kết thúc hàm ngay.",
     "return x * x"
    ],
    [
     "Hàm không return",
     "Trả về None.",
     "Hàm chỉ print mà không return thì kết quả gọi hàm là None."
    ],
    [
     "print khác return",
     "print hiển thị ra màn hình; return đưa giá trị về để tính tiếp.",
     "y = binh_phuong(4) + 1 cho y = 17."
    ],
    [
     "Nhiều tham số",
     "Các tham số cách nhau dấu phẩy, truyền đúng thứ tự.",
     "def tong(a, b): return a + b; tong(2, 3) cho 5."
    ],
    [
     "Biến trong hàm",
     "Biến tạo trong hàm chỉ dùng trong hàm đó.",
     "Biến s trong hàm không tự xuất hiện ngoài hàm."
    ],
    [
     "Gọi hàm nhiều lần",
     "Một hàm viết một lần, gọi nhiều lần với đối số khác nhau.",
     "binh_phuong(2) cho 4; binh_phuong(5) cho 25."
    ]
   ]
  },
  {
   "type": "text",
   "text": "6. Xâu kí tự: chỉ số, cắt lát và phương thức hay dùng"
  },
  {
   "type": "table",
   "rows": [
    [
     "Thao tác",
     "Quy tắc",
     "Ví dụ ngắn và kết quả"
    ],
    [
     "Chỉ số xâu",
     "Kí tự đầu có chỉ số 0; chỉ số âm đếm từ cuối.",
     "s = 'Tin hoc'; s[0] là 'T', s[-1] là 'c'."
    ],
    [
     "len(s)",
     "Độ dài xâu, tính cả khoảng trắng.",
     "len('Tin hoc') cho 7."
    ],
    [
     "s[m:n]",
     "Cắt từ chỉ số m đến n-1, không gồm n.",
     "s[0:3] cho 'Tin'."
    ],
    [
     "s[m:] / s[:n]",
     "Bỏ đầu mút để cắt tới cuối hoặc từ đầu.",
     "s[4:] cho 'hoc'; s[:3] cho 'Tin'."
    ],
    [
     "s[::k]",
     "Cắt với bước nhảy k.",
     "s[::2] cho 'Tnhc'."
    ],
    [
     "s[::-1]",
     "Đảo ngược xâu.",
     "s[::-1] cho 'coh niT'."
    ],
    [
     "Ghép và lặp xâu",
     "+ ghép hai xâu; * lặp xâu nhiều lần.",
     "'Tin' + ' hoc' cho 'Tin hoc'."
    ],
    [
     "in / not in",
     "Kiểm tra xâu con có nằm trong xâu hay không.",
     "'hoc' in 'Tin hoc' cho True."
    ],
    [
     "upper() / lower()",
     "Chuyển thành chữ hoa / chữ thường, trả xâu mới.",
     "s.upper() cho 'TIN HOC'."
    ],
    [
     "strip()",
     "Bỏ khoảng trắng ở hai đầu xâu.",
     "' a b '.strip() cho 'a b'."
    ],
    [
     "count(x)",
     "Đếm số lần xuất hiện của xâu con x.",
     "s.count('o') cho 1."
    ],
    [
     "find(x)",
     "Vị trí đầu tiên của xâu con x; không thấy cho -1.",
     "s.find('hoc') cho 4."
    ],
    [
     "replace(a, b)",
     "Thay mọi đoạn a bằng b, trả xâu mới.",
     "s.replace('Tin', 'Mon') cho 'Mon hoc'."
    ],
    [
     "split(dấu)",
     "Tách xâu thành danh sách theo dấu ngăn cách.",
     "'a,b,c'.split(',') cho ['a', 'b', 'c']."
    ],
    [
     "Xâu không sửa tại chỗ",
     "Không gán s[0] = 'M' được; phải tạo xâu mới.",
     "s = 'M' + s[1:] tạo xâu mới bắt đầu bằng M."
    ]
   ]
  },
  {
   "type": "text",
   "text": "7. Danh sách list: tạo, truy cập và các phương thức hay dùng"
  },
  {
   "type": "table",
   "rows": [
    [
     "Thao tác",
     "Quy tắc",
     "Ví dụ ngắn và kết quả"
    ],
    [
     "Tạo danh sách",
     "Các phần tử trong ngoặc vuông, cách nhau dấu phẩy.",
     "ds = [3, 1, 2]"
    ],
    [
     "Truy cập phần tử",
     "Chỉ số từ 0; chỉ số âm đếm từ cuối.",
     "ds[0] là 3; ds[-1] là 2."
    ],
    [
     "Sửa phần tử",
     "Gán giá trị mới cho vị trí chỉ định.",
     "ds[0] = 9 làm ds thành [9, 1, 2]."
    ],
    [
     "len(ds)",
     "Số phần tử trong danh sách.",
     "len([3, 1, 2]) cho 3."
    ],
    [
     "Cắt lát danh sách",
     "Giống cắt xâu: gồm đầu, không gồm cuối.",
     "ds[0:2] cho [3, 1] với ds = [3, 1, 2]."
    ],
    [
     "append(x)",
     "Thêm x vào cuối danh sách.",
     "ds = [3, 1, 2]; ds.append(4) cho [3, 1, 2, 4]."
    ],
    [
     "insert(i, x)",
     "Chèn x vào vị trí i, các phần tử sau dịch sang phải.",
     "ds.insert(1, 9) chèn 9 thành phần tử thứ hai."
    ],
    [
     "remove(x)",
     "Xoá phần tử đầu tiên bằng x; không có x sẽ lỗi.",
     "ds.remove(9) xoá số 9 đầu tiên."
    ],
    [
     "pop() / pop(i)",
     "Lấy ra và xoá phần tử cuối hoặc phần tử tại i, trả về giá trị đó.",
     "ds = [4, 3, 2, 1]; ds.pop() cho 1 và ds còn [4, 3, 2]."
    ],
    [
     "sort()",
     "Sắp xếp danh sách tăng dần tại chỗ.",
     "ds = [3, 1, 2]; ds.sort() cho ds = [1, 2, 3]."
    ],
    [
     "sort(reverse=True)",
     "Sắp xếp giảm dần tại chỗ.",
     "ds.sort(reverse=True) cho [3, 2, 1] từ [1, 2, 3]."
    ],
    [
     "sum, max, min",
     "Tổng, phần tử lớn nhất, nhỏ nhất của danh sách số.",
     "sum([4, 3, 2]) cho 9; max cho 4; min cho 2."
    ],
    [
     "in / not in",
     "Kiểm tra phần tử có trong danh sách hay không.",
     "2 in [3, 1, 2] cho True."
    ],
    [
     "Duyệt danh sách",
     "for x in ds: xử lí từng phần tử.",
     "Cộng các số chẵn trong ds bằng vòng for và if."
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: append, insert, remove, sort sửa danh sách tại chỗ và không trả về danh sách mới. Viết ds = ds.append(4) sẽ làm ds thành None."
  },
  {
   "type": "text",
   "text": "8. Thông tin, dữ liệu, đơn vị dung lượng và hệ nhị phân"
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
     "Dữ liệu",
     "Kí hiệu, số liệu, hình ảnh, âm thanh được ghi lại, chưa qua xử lí thành ý nghĩa.",
     "Các số 8, 7, 9 ghi trong sổ điểm."
    ],
    [
     "Thông tin",
     "Dữ liệu đã được xử lí, có ý nghĩa với người nhận trong ngữ cảnh cụ thể.",
     "Điểm trung bình 8.0 cho biết học lực khá giỏi."
    ],
    [
     "Xử lí thông tin",
     "Thu thập, lưu trữ, biến đổi, truyền và đưa ra thông tin.",
     "Máy tính nhận điểm, tính trung bình, hiển thị kết quả."
    ],
    [
     "Bit",
     "Đơn vị thông tin nhỏ nhất, chỉ nhận giá trị 0 hoặc 1; viết tắt là b.",
     "Một bit phân biệt hai trạng thái."
    ],
    [
     "Byte",
     "1 byte = 8 bit; viết tắt là B, dùng đo dung lượng lưu trữ.",
     "Một kí tự ASCII thường chiếm 1 byte."
    ],
    [
     "KB",
     "1 KB = 1024 byte theo quy ước SGK.",
     "2 KB = 2048 byte."
    ],
    [
     "MB",
     "1 MB = 1024 KB.",
     "3 MB = 3072 KB."
    ],
    [
     "GB",
     "1 GB = 1024 MB.",
     "1 GB = 1048576 KB."
    ],
    [
     "TB",
     "1 TB = 1024 GB.",
     "2 TB = 2048 GB."
    ],
    [
     "Hệ số 1024",
     "1024 = 2 mũ 10; bài tập SGK quy đổi theo 1024, không theo 1000.",
     "1 MB = 1024 x 1024 = 1048576 byte."
    ],
    [
     "Quy đổi ngược",
     "Đi từ đơn vị lớn xuống nhỏ thì nhân 1024; từ nhỏ lên lớn thì chia 1024.",
     "2048 KB = 2 MB."
    ],
    [
     "Mã hoá thông tin",
     "Chuyển thông tin thành dãy bit để máy tính lưu trữ và xử lí.",
     "Chữ, ảnh, âm thanh đều lưu thành dãy bit."
    ],
    [
     "ASCII / Unicode / UTF-8",
     "Bảng mã gán mã số cho kí tự; UTF-8 mã hoá được tiếng Việt có dấu.",
     "Chữ 'ế' lưu được nhờ Unicode/UTF-8."
    ],
    [
     "Hệ nhị phân",
     "Hệ đếm cơ số 2 chỉ dùng hai chữ số 0 và 1.",
     "1011 trong hệ nhị phân bằng 11 trong hệ thập phân."
    ],
    [
     "Đổi nhị phân sang thập phân",
     "Nhân mỗi bit với luỹ thừa của 2 theo vị trí từ phải sang trái rồi cộng.",
     "1011 = 1x8 + 0x4 + 1x2 + 1x1 = 11."
    ],
    [
     "Đổi thập phân sang nhị phân",
     "Chia liên tiếp cho 2, đọc số dư từ dưới lên.",
     "13 chia 2 liên tiếp cho dãy dư đọc ngược là 1101."
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: bit viết tắt b, byte viết tắt B. Tốc độ mạng thường tính theo bit mỗi giây, dung lượng tệp tính theo byte; nhầm hai đơn vị sẽ sai gấp 8 lần."
  },
  {
   "type": "text",
   "text": "Câu mẫu 1 (trắc nghiệm): Đoạn chương trình sau in ra kết quả nào?\nds = [2, 5, 3, 8]\ntong = 0\nfor x in ds:\n    if x % 2 == 0:\n        tong += x\nprint(tong, ds[1:3], len(ds))\nA. 10 [5, 3] 4\nB. 18 [5, 3, 8] 4\nC. 10 [2, 5] 4\nD. 8 [5, 3] 3\nĐáp án: A\n– Vòng for duyệt lần lượt 2, 5, 3, 8; điều kiện x % 2 == 0 chỉ đúng với 2 và 8 nên tong = 2 + 8 = 10.\n– ds[1:3] lấy phần tử chỉ số 1 và 2, không gồm chỉ số 3, cho [5, 3].\n– len(ds) bằng 4 vì danh sách có bốn phần tử.\n– Phương án B cộng cả số lẻ và cắt lát thừa phần tử; C cắt sai vị trí; D đếm thiếu phần tử và tính tổng thiếu số 2."
  },
  {
   "type": "text",
   "text": "Câu mẫu 2 (đúng/sai): Xét đoạn chương trình và các phát biểu sau:\ndef f(n):\n    if n % 2 == 0:\n        return n // 2\n    return n * 3 + 1\nprint(f(6), f(5))\na) Chương trình in ra 3 16.\nb) Nếu thay return bằng print trong hàm thì f(6) vẫn dùng để tính f(6) + 1 được như cũ.\nc) list(range(1, 6, 2)) cho [1, 3, 5].\nd) Sau lệnh x = input() và người dùng gõ 6, biểu thức x + 1 cho kết quả 7.\nĐáp án: a) Đúng; b) Sai; c) Đúng; d) Sai\n– a) Đúng: f(6) vào nhánh chẵn, trả 6 // 2 = 3; f(5) vào dòng return cuối, trả 5 * 3 + 1 = 16.\n– b) Sai: print chỉ hiển thị, hàm không return sẽ trả None; None + 1 gây lỗi, không tính tiếp được.\n– c) Đúng: range(1, 6, 2) bắt đầu 1, bước 2, dừng trước 6 nên cho 1, 3, 5.\n– d) Sai: input() trả xâu '6'; '6' + 1 lỗi vì cộng xâu với số, phải ép int(x) + 1 mới cho 7."
  },
  {
   "type": "text",
   "text": "Checklist tự kiểm — Phần 11\n☐ Tôi phân biệt được int, float, str, bool và dùng type() kiểm tra.\n☐ Tôi nhớ input() luôn trả xâu và ép kiểu trước khi tính số.\n☐ Tôi tính đúng /, //, %, ** và thứ tự ưu tiên phép toán.\n☐ Tôi phân biệt = gán với == so sánh và dùng đúng and, or, not.\n☐ Tôi viết được if – elif – else với dấu hai chấm và thụt lề đúng.\n☐ Tôi dự đoán đúng dãy range(m, n, k) và nhớ không gồm điểm dừng.\n☐ Tôi viết được vòng while có biến điều khiển thay đổi để không lặp vô hạn.\n☐ Tôi phân biệt print với return và biết hàm không return trả None.\n☐ Tôi dùng đúng chỉ số, len, cắt lát và các phương thức xâu hay gặp.\n☐ Tôi dùng đúng append, insert, remove, pop, sort trên danh sách.\n☐ Tôi quy đổi được bit, byte, KB, MB, GB, TB theo hệ số 1024.\n☐ Tôi đổi được số nhị phân ngắn sang thập phân và ngược lại."
  }
 ]
};
export default data;
