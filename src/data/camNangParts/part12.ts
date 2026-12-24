// Cẩm nang chi tiết Phần 12 — tải lười khi mở phần.
import type { CamNangPartData } from "@/data/camNang";
const data: CamNangPartData = {
 "starRows": [
  [
   "★ Điểm kiến thức",
   "Mức ưu tiên ôn"
  ],
  [
   "Câu Đúng/Sai theo chuyên đề",
   "Phần II hay rơi vào CSDL và HTML/CSS — ôn kĩ hai phần này cho Đúng/Sai"
  ],
  [
   "Câu trắc nghiệm có mã lệnh",
   "Kĩ năng đọc mã quyết định điểm — luyện đọc mã mỗi ngày"
  ],
  [
   "Câu trắc nghiệm dạng phủ định (“không đúng”, “ngoại trừ”...)",
   "Gạch chân từ phủ định trước khi chọn"
  ],
  [
   "Ý Đúng/Sai chứa từ tuyệt đối (luôn luôn, tất cả, chỉ, duy nhất...)",
   "Ý có từ tuyệt đối thường sai, nhưng không phải luôn sai — vẫn phải xét nội dung"
  ]
 ],
 "blocks": [
  {
   "type": "text",
   "text": "1. Cấu trúc đề và thang điểm — hiểu rõ để không mất điểm oan\nĐề Tin học gồm 28 câu trong 50 phút: Phần I có 24 câu trắc nghiệm 4 phương án, Phần II có 4 câu đúng/sai, mỗi câu 4 ý. Tổng điểm 10,0. Phần I chiếm 6,0 điểm, Phần II chiếm 4,0 điểm. Biết rõ thang điểm giúp em quyết định đúng khi phân vân: một câu trắc nghiệm đúng được 0,25 điểm, còn ở Phần II, thêm một ý đúng có thể tăng điểm không đều, đặc biệt từ 3 ý lên 4 ý tăng tới 0,5 điểm cho một câu. Vì vậy cuối giờ, thời gian rà soát một ý đúng/sai còn phân vân thường đáng giá hơn việc cố giải một câu trắc nghiệm hoàn toàn xa lạ."
  },
  {
   "type": "table",
   "rows": [
    [
     "Phần",
     "Cấu trúc",
     "Điểm tối đa",
     "Điều cần nhớ khi làm"
    ],
    [
     "Phần I — Trắc nghiệm",
     "24 câu, mỗi câu 4 phương án A, B, C, D",
     "24 × 0,25 = 6,0 điểm",
     "Mỗi câu chỉ chọn một phương án. Sai và bỏ trắng đều 0 điểm cho câu đó, nên không bao giờ bỏ trắng."
    ],
    [
     "Phần II — Đúng/Sai",
     "4 câu, mỗi câu 4 ý a, b, c, d; tổng 16 ý",
     "4 × 1,0 = 4,0 điểm",
     "Mỗi ý phải chọn Đúng hoặc Sai. Xét từng ý độc lập, không để trống ý nào."
    ],
    [
     "Toàn bài",
     "28 câu trong 50 phút",
     "10,0 điểm",
     "Trung bình chưa tới 2 phút cho một câu, nhưng không câu nào giống câu nào: câu dễ làm nhanh để dành thời gian cho câu code, câu bảng dữ liệu và câu đúng/sai dài."
    ],
    [
     "Nguyên tắc không bỏ trắng",
     "Mọi ô trả lời đều phải có lựa chọn",
     "Không bị trừ điểm vì trả lời sai theo thang điểm đã nêu",
     "Đoán có căn cứ sau khi loại trừ vẫn có cơ hội đúng; bỏ trắng chắc chắn 0 điểm cho phần đó."
    ]
   ]
  },
  {
   "type": "text",
   "text": "Thang điểm Phần II không chia đều cho từng ý. Đúng 1 ý được 0,1 điểm; đúng 2 ý được 0,25 điểm; đúng 3 ý được 0,5 điểm; đúng cả 4 ý được 1,0 điểm. Chênh lệch khi tăng thêm một ý đúng lần lượt là: từ 0 lên 1 ý tăng 0,1; từ 1 lên 2 ý tăng 0,15; từ 2 lên 3 ý tăng 0,25; từ 3 lên 4 ý tăng 0,5. Điều này có hai hệ quả quan trọng. Thứ nhất, một câu đúng/sai làm chắc 3 ý vẫn còn một ý rất đáng rà lại vì ý cuối đáng 0,5 điểm, bằng hai câu trắc nghiệm. Thứ hai, không được vì sợ sai một ý mà đổi cả các ý đã chắc: mỗi ý xét bằng kiến thức của chính ý đó."
  },
  {
   "type": "table",
   "rows": [
    [
     "Số ý đúng trong một câu Đ/S",
     "Điểm của câu",
     "Tăng thêm so với mức trước",
     "Chiến lược"
    ],
    [
     "0 ý",
     "0 điểm",
     "—",
     "Không để xảy ra do bỏ trắng: chọn cho đủ 4 ý, kể cả khi phải đoán sau loại trừ."
    ],
    [
     "1 ý",
     "0,1 điểm",
     "Tăng 0,1",
     "Đã có điểm khởi đầu; cố tìm thêm ý chắc chắn nhất trong các ý còn lại."
    ],
    [
     "2 ý",
     "0,25 điểm",
     "Tăng 0,15",
     "Bằng một câu trắc nghiệm đúng. Hai ý còn lại vẫn đáng xét kĩ."
    ],
    [
     "3 ý",
     "0,5 điểm",
     "Tăng 0,25",
     "Mức khá. Ý còn lại là ý đáng rà soát nhất ở cuối giờ."
    ],
    [
     "4 ý",
     "1,0 điểm",
     "Tăng 0,5",
     "Trọn điểm một câu. Muốn đạt mức này phải kiểm chứng cả ý chứa số liệu, code và từ tuyệt đối."
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: Nhiều em nghĩ mỗi ý đúng/sai đều đáng 0,25 điểm nên xem nhẹ ý thứ tư, hoặc nghĩ chọn sai bị trừ điểm nên bỏ trắng câu khó. Cả hai đều làm mất điểm: ý thứ tư khi đã đúng 3 ý đáng tới 0,5 điểm, còn bỏ trắng thì chắc chắn không có điểm, trong khi một lựa chọn sau loại trừ vẫn có thể đúng."
  },
  {
   "type": "text",
   "text": "2. Phân bổ 50 phút theo vòng — làm chắc trước, quay lại sau\nĐừng làm đề theo thứ tự cứng từ câu 1 đến câu 28 và sa lầy ở một câu khó. Hãy làm theo vòng: vòng 1 lấy hết câu dễ và chắc, vòng 2 xử lí câu trung bình và câu cần tính toán, vòng 3 dành cho câu khó đã đánh dấu và rà soát. Khi gặp câu chưa nghĩ ra hướng sau khoảng một phút, đánh dấu rõ, chọn tạm một phương án có căn cứ nhất rồi chuyển câu. Chọn tạm giúp em không bỏ trắng nếu hết giờ, và khi quay lại em chỉ cần kiểm chứng lại thay vì bắt đầu từ đầu."
  },
  {
   "type": "table",
   "rows": [
    [
     "Mốc thời gian",
     "Việc làm",
     "Mục tiêu đạt được",
     "Nếu chậm hơn mốc"
    ],
    [
     "Phút 0–2",
     "Đọc lướt toàn đề, nhận diện câu code dài, câu bảng dữ liệu, 4 câu đúng/sai; ghi nhanh thứ tự ưu tiên.",
     "Biết trước phần nào tốn thời gian, không bị bất ngờ ở cuối đề.",
     "Không đọc kĩ từng câu ở bước này; chỉ lướt để lập bản đồ đề."
    ],
    [
     "Phút 2–17",
     "Vòng 1 Phần I: làm các câu trắc nghiệm chắc chắn, câu lí thuyết ngắn; câu khó đánh dấu và chọn tạm.",
     "Thu về phần lớn điểm chắc của Phần I với tốc độ cao.",
     "Câu nào nghĩ quá lâu thì đánh dấu, không tranh luận với chính mình."
    ],
    [
     "Phút 17–32",
     "Làm Phần II: xét từng ý a, b, c, d; ý chắc ghi ngay, ý phân vân đánh dấu riêng từng ý.",
     "Hoàn thành đủ 16 ý ở mức xét lần đầu, không ý nào trống.",
     "Ý chứa code hoặc số liệu để vòng sau kiểm chứng, nhưng vẫn chọn tạm Đúng/Sai."
    ],
    [
     "Phút 32–42",
     "Vòng 2: quay lại câu trắc nghiệm đã đánh dấu, câu code, câu bảng dữ liệu và ý đúng/sai phân vân.",
     "Giải quyết các câu cần tính toán, truy vết code, đối chiếu bảng.",
     "Ưu tiên ý đúng/sai thứ tư của câu đã chắc 3 ý và câu trắc nghiệm đã loại được 2 phương án."
    ],
    [
     "Phút 42–47",
     "Vòng 3: câu khó còn lại; nếu vẫn chưa ra, loại trừ tối đa rồi chốt lựa chọn có căn cứ nhất.",
     "Không còn câu nào bỏ trắng; mọi lựa chọn đều có lí do tối thiểu.",
     "Không mở thêm hướng giải hoàn toàn mới nếu chưa rà soát đáp án đã tô."
    ],
    [
     "Phút 47–50",
     "Rà soát cuối: đếm đủ 24 câu Phần I và 16 ý Phần II, kiểm tra tô lệch dòng, câu đánh dấu đã chốt chưa.",
     "Tránh mất điểm vì tô nhầm, tô thiếu, tô hai ô.",
     "Chỉ sửa khi có căn cứ rõ; không đổi đáp án chỉ vì cảm giác lo lắng."
    ]
   ]
  },
  {
   "type": "text",
   "text": "Mốc trên là khung tham khảo, không phải luật cứng. Nếu Phần I có nhiều câu code dài, em có thể lấy thêm vài phút từ vòng câu khó, nhưng phải giữ lại ít nhất 3 phút cuối để đếm và soát đáp án. Ngược lại, nếu làm nhanh, đừng nộp sớm ngay: dùng thời gian thừa rà lại ý đúng/sai chứa từ tuyệt đối, câu phủ định và câu có số liệu."
  },
  {
   "type": "text",
   "text": "3. Kĩ thuật làm trắc nghiệm Phần I — loại trừ có hệ thống\nBước một: đọc câu hỏi và gạch chân từ khoá, đặc biệt là từ phủ định như không, không đúng, ngoại trừ, sai, trừ. Bước hai: tự trả lời trong đầu trước khi nhìn kĩ các phương án, nếu làm được, để tránh bị phương án nhiễu dẫn dắt. Bước ba: loại các phương án sai rõ ràng, sai thuật ngữ, sai đơn vị, trái với điều kiện đề. Bước bốn: so sánh các phương án còn lại ở điểm khác nhau duy nhất của chúng, vì đáp án đúng thường nằm ở chi tiết phân biệt đó. Bước năm: chọn và chuyển câu; nếu còn phân vân giữa hai phương án, đánh dấu để quay lại."
  },
  {
   "type": "table",
   "rows": [
    [
     "Dấu hiệu trong câu",
     "Nguy cơ",
     "Cách xử lí"
    ],
    [
     "Từ phủ định: không, không đúng, ngoại trừ, sai",
     "Đọc nhanh sẽ chọn phương án đúng về kiến thức nhưng sai yêu cầu đề.",
     "Gạch chân từ phủ định, tự nhắc: đề đang hỏi phương án sai hoặc phương án không thuộc nhóm. Kiểm tra lại trước khi tô."
    ],
    [
     "Từ tuyệt đối: luôn luôn, tất cả, chỉ, duy nhất, không bao giờ, mọi",
     "Phương án tuyệt đối hoá thường sai vì chỉ cần một trường hợp ngoại lệ, nhưng không phải lúc nào cũng sai.",
     "Tìm một phản ví dụ. Nếu không tìm được phản ví dụ và kiến thức khẳng định điều đó đúng trong mọi trường hợp, vẫn có thể chọn."
    ],
    [
     "Hai phương án trái ngược nhau",
     "Một trong hai thường là đáp án, nhưng cũng có thể cả hai đều sai ở chi tiết khác.",
     "Đối chiếu từng từ khác nhau với định nghĩa, điều kiện và ví dụ trong đề."
    ],
    [
     "Phương án dài, nhiều mệnh đề",
     "Chỉ cần một mệnh đề sai là cả phương án sai.",
     "Chia phương án thành từng mệnh đề nhỏ, kiểm tra lần lượt; gặp mệnh đề sai thì loại cả phương án."
    ],
    [
     "Phương án chứa số liệu, đơn vị",
     "Sai do nhầm bit với byte, nhân 1000 thay vì 1024, nhầm đơn vị thời gian hoặc dung lượng.",
     "Viết phép tính ra nháp, ghi đơn vị ở mỗi bước, kiểm tra lại hệ số quy đổi."
    ],
    [
     "Phương án quen mắt nhưng thiếu điều kiện",
     "Đúng trong trường hợp chung, sai trong tình huống cụ thể của đề.",
     "Đọc lại tình huống: đối tượng, phạm vi, thời điểm, điều kiện cho trước."
    ],
    [
     "Câu hỏi hỏi nguyên nhân, mục đích, kết quả",
     "Chọn nhầm phương án đúng kiến thức nhưng không trả lời đúng điều được hỏi.",
     "Gạch chân từ hỏi: vì sao, để làm gì, kết quả là gì, bước tiếp theo là gì."
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: Thấy phương án có từ “luôn luôn” hoặc “tất cả” là loại ngay mà không xét nội dung. Từ tuyệt đối là tín hiệu cảnh báo để kiểm chứng, không phải đáp án tự động. Có những khẳng định tuyệt đối vẫn đúng, ví dụ một quy tắc cú pháp bắt buộc hoặc một định nghĩa không có ngoại lệ trong phạm vi bài học. Loại trừ phải dựa trên kiến thức và phản ví dụ, không dựa trên mẹo máy móc."
  },
  {
   "type": "text",
   "text": "Câu mẫu 1 (trắc nghiệm): Trong một trang web, đoạn mã sau được dùng để tạo liên kết tới trang gioi-thieu.html và mở trong thẻ trình duyệt mới. Phương án nào KHÔNG đúng về đoạn mã này?\nMã: <a href=\"gioi-thieu.html\" target=\"_blank\">Giới thiệu</a>\nA. Thuộc tính href chỉ định địa chỉ đích của liên kết.\nB. Thuộc tính target=\"_blank\" yêu cầu mở liên kết trong thẻ hoặc cửa sổ mới.\nC. Nội dung hiển thị để người dùng bấm vào là chữ Giới thiệu.\nD. Thuộc tính href dùng để đổi màu chữ của liên kết thành màu xanh.\nĐáp án: D.\nPhân tích từng phương án:\n– A. Đúng về kiến thức: href chứa địa chỉ đích gioi-thieu.html, nên A không phải phương án cần chọn vì đề hỏi phương án KHÔNG đúng.\n– B. Đúng về kiến thức: target=\"_blank\" mở liên kết ở thẻ hoặc cửa sổ mới, nên loại B khỏi đáp án cần tìm.\n– C. Đúng về kiến thức: phần chữ giữa thẻ mở và thẻ đóng là nội dung hiển thị của liên kết, nên loại C.\n– D. Sai về kiến thức: href không quy định màu chữ; màu chữ thuộc về CSS, ví dụ thuộc tính color. Vì đề hỏi phương án KHÔNG đúng, D là đáp án.\nBài học rút ra: gạch chân chữ KHÔNG ngay từ đầu. Nếu đọc sót từ phủ định, em dễ chọn A vì A đúng và quen thuộc, trong khi đề yêu cầu điều ngược lại."
  },
  {
   "type": "text",
   "text": "4. Kĩ thuật làm đúng/sai Phần II — mỗi ý là một câu hỏi riêng\nBốn ý a, b, c, d trong một câu thường cùng một tình huống nhưng không nhất thiết cùng đúng hoặc cùng sai. Hãy che các ý khác, đọc một ý, tự hỏi: khẳng định này đúng hay sai, căn cứ là gì? Ghi Đúng hoặc Sai ngay, rồi mới sang ý tiếp theo. Không suy luận kiểu ý a đúng nên ý b cũng đúng, và không cố cân bằng số ý đúng sai theo cảm tính. Một câu có thể có 1, 2, 3 hoặc 4 ý đúng; cũng có thể không ý nào đúng về mặt nội dung nếu đề thiết kế như vậy, nhưng em vẫn phải chọn đủ cho từng ý."
  },
  {
   "type": "table",
   "rows": [
    [
     "Loại ý",
     "Cách kiểm chứng",
     "Lỗi thường gặp"
    ],
    [
     "Ý lí thuyết, định nghĩa",
     "Đối chiếu với định nghĩa chính xác, chú ý phạm vi và điều kiện đi kèm.",
     "Nhớ mang máng rồi chọn theo cảm giác quen thuộc."
    ],
    [
     "Ý chứa từ tuyệt đối",
     "Tìm phản ví dụ; kiểm tra xem có ngoại lệ nào trong phạm vi bài học không.",
     "Thấy luôn luôn, tất cả, chỉ là kết luận Sai ngay mà không xét nội dung."
    ],
    [
     "Ý đúng một nửa",
     "Chia ý thành hai mệnh đề: mệnh đề đầu và mệnh đề sau. Một mệnh đề sai thì cả ý Sai.",
     "Thấy nửa đầu đúng nên chọn Đúng, bỏ qua nửa sau sai."
    ],
    [
     "Ý chứa số liệu, phép tính",
     "Tính lại bằng nháp, ghi đơn vị, kiểm tra hệ số quy đổi và làm tròn nếu đề yêu cầu.",
     "Nhẩm nhanh, nhầm bit/byte, nhầm 1000 với 1024, sai dấu thập phân."
    ],
    [
     "Ý chứa code",
     "Truy vết từng dòng với giá trị cụ thể; kiểm tra dấu ngoặc, dấu nháy, thụt lề, thứ tự thực hiện.",
     "Đọc lướt code và đoán kết quả theo ý định của người viết thay vì điều code thật sự làm."
    ],
    [
     "Ý về bảng dữ liệu, truy vấn",
     "Đối chiếu từng hàng, từng cột, điều kiện lọc, khoá chính, quan hệ giữa các bảng.",
     "Nhìn một hàng mẫu rồi suy ra cho toàn bộ bảng."
    ],
    [
     "Ý phủ định hoặc phủ định kép",
     "Viết lại ý thành câu khẳng định đơn giản trước khi chọn Đúng/Sai.",
     "Đọc sót chữ không, hoặc hiểu ngược hai lớp phủ định."
    ],
    [
     "Ý so sánh hơn, nhất, đầu tiên, cuối cùng",
     "Kiểm tra đối tượng so sánh và tiêu chí so sánh có đúng như đề nêu không.",
     "Đúng về thứ tự nhưng sai về tiêu chí, hoặc ngược lại."
    ]
   ]
  },
  {
   "type": "text",
   "text": "Câu mẫu 2 (đúng/sai): Một bảng HOC_SINH gồm các trường MaHS, HoTen, Lop, DiemTB. MaHS là khoá chính. Xét các ý sau:\na) MaHS dùng để phân biệt duy nhất mỗi học sinh trong bảng.\nb) Hai học sinh khác nhau có thể có cùng giá trị MaHS nếu họ học cùng một lớp.\nc) Truy vấn SELECT HoTen, DiemTB FROM HOC_SINH WHERE DiemTB >= 8.0; sẽ lấy họ tên và điểm trung bình của những học sinh có điểm trung bình từ 8,0 trở lên.\nd) Muốn sắp xếp kết quả truy vấn theo DiemTB giảm dần, chỉ cần thêm ORDER BY DiemTB; vào cuối truy vấn.\nĐáp án: a Đúng, b Sai, c Đúng, d Sai.\nPhân tích từng ý:\n– a. Đúng: khoá chính có vai trò xác định duy nhất mỗi bản ghi, ở đây mỗi học sinh được phân biệt bằng MaHS.\n– b. Sai: nếu hai học sinh có cùng MaHS thì khoá chính bị trùng, vi phạm tính duy nhất; việc học cùng lớp không làm cho trùng khoá chính trở thành hợp lệ. Ý này mâu thuẫn trực tiếp với ý a, nhưng phải kết luận bằng kiến thức khoá chính, không phải bằng cảm tính cân bằng.\n– c. Đúng: SELECT HoTen, DiemTB chọn hai trường cần hiển thị, FROM HOC_SINH chỉ định bảng, WHERE DiemTB >= 8.0 lọc các bản ghi có điểm từ 8,0 trở lên.\n– d. Sai một nửa: ORDER BY DiemTB; có sắp xếp theo DiemTB nhưng mặc định là tăng dần; muốn giảm dần phải viết ORDER BY DiemTB DESC;. Đây là bẫy ý đúng một nửa điển hình: đúng về mệnh đề sắp xếp, sai về chiều sắp xếp.\nBài học rút ra: ý d là ý dễ làm mất 0,5 điểm nhất nếu ba ý còn lại đã chắc, vì nhiều em đọc thấy ORDER BY là chọn Đúng ngay. Hãy kiểm tra từ cuối cùng của ý, nơi chi tiết quyết định thường nằm."
  },
  {
   "type": "text",
   "text": "5. Xử lí câu code và câu bảng dữ liệu dài\nCâu code dài không khó vì dài, mà khó vì em đọc không có phương pháp. Hãy đọc câu hỏi trước để biết đề hỏi điều gì: kết quả hiển thị, giá trị biến, lỗi cú pháp, hay tác dụng của một dòng. Sau đó mới đọc code theo đúng nhu cầu đó. Với HTML/CSS, xác định thẻ, thuộc tính, bộ chọn và thứ tự ưu tiên. Với Python, truy vết biến theo từng dòng bằng bảng nháp. Với SQL, tách truy vấn thành bốn phần: chọn trường nào, từ bảng nào, điều kiện lọc gì, sắp xếp ra sao. Với bảng dữ liệu, khoanh hàng và cột liên quan, đừng đọc toàn bộ bảng một cách dàn trải."
  },
  {
   "type": "table",
   "rows": [
    [
     "Dạng câu",
     "Trình tự xử lí",
     "Điểm kiểm tra bắt buộc"
    ],
    [
     "HTML",
     "Tìm thẻ mở, thẻ đóng, thuộc tính và giá trị thuộc tính; xác định nội dung hiển thị.",
     "href, src, alt, target có đúng vai trò không; thẻ có đóng đúng thứ tự không."
    ],
    [
     "CSS",
     "Xác định bộ chọn áp dụng cho phần tử nào, thuộc tính nào bị ghi đè.",
     "Thứ tự ưu tiên: !important, kiểu nội tuyến, trọng số bộ chọn, thứ tự viết sau ghi đè trước khi cùng trọng số."
    ],
    [
     "Python",
     "Lập bảng biến: giá trị ban đầu, sau mỗi dòng lệnh, điều kiện rẽ nhánh, số lần lặp.",
     "Thụt lề, dấu hai chấm, dấu ngoặc, kiểu dữ liệu, phép chia nguyên và chia thường, chỉ số bắt đầu từ 0."
    ],
    [
     "SQL",
     "Tách SELECT, FROM, WHERE, ORDER BY; đối chiếu tên trường và tên bảng.",
     "Điều kiện lọc dùng AND hay OR, dấu so sánh, DESC cho giảm dần, khoá chính và khoá ngoại."
    ],
    [
     "Bảng dữ liệu",
     "Đọc tiêu đề cột trước, khoanh hàng thoả điều kiện, đếm hoặc tính trên phần đã khoanh.",
     "Đơn vị, hàng tiêu đề không tính là dữ liệu, giá trị trống, trùng lặp."
    ],
    [
     "Sơ đồ mạng, thiết bị",
     "Xác định thiết bị, đường kết nối, chiều truyền dữ liệu, vai trò từng thiết bị.",
     "Phân biệt modem, bộ chuyển mạch, bộ định tuyến, điểm truy cập không dây theo chức năng."
    ],
    [
     "Câu tình huống dài",
     "Gạch chân dữ kiện số, điều kiện, yêu cầu cuối cùng; bỏ qua chi tiết trang trí.",
     "Đề hỏi điều gì ở câu cuối; dữ kiện nào thật sự dùng để trả lời."
    ]
   ]
  },
  {
   "type": "text",
   "text": "Khi truy vết code, viết ra nháp thay vì giữ trong đầu. Một bảng biến ba cột gồm dòng lệnh, biến thay đổi, giá trị mới sẽ ngăn lỗi nhầm lẫn khi vòng lặp chạy nhiều lần. Với câu CSS có nhiều quy tắc cùng áp dụng, liệt kê các quy tắc cạnh tranh và xếp theo thứ tự ưu tiên trước khi kết luận màu, cỡ chữ hay căn lề cuối cùng."
  },
  {
   "type": "text",
   "text": "6. Rà soát cuối giờ và lỗi tô đáp án\nBa đến năm phút cuối không phải để học thêm kiến thức mới, mà để bảo vệ điểm đã làm được. Rà soát theo thứ tự cố định: đếm đủ số câu, kiểm tra câu đánh dấu, kiểm tra tô lệch, rồi mới xem lại các ý phân vân có giá trị điểm cao. Nếu phát hiện tô lệch một dòng, sửa ngay từ điểm lệch và kiểm tra lại toàn bộ các câu phía sau, vì lệch một dòng thường kéo theo lệch hàng loạt."
  },
  {
   "type": "table",
   "rows": [
    [
     "Lỗi",
     "Hậu quả",
     "Cách phòng tránh"
    ],
    [
     "Bỏ trắng câu khó",
     "Chắc chắn 0 điểm cho câu hoặc ý đó.",
     "Chọn tạm ngay khi đánh dấu câu khó; cuối giờ đếm đủ 24 câu và 16 ý."
    ],
    [
     "Tô lệch dòng sau khi bỏ qua một câu",
     "Nhiều câu đúng thành sai hàng loạt.",
     "Tô theo từng câu ngay khi làm xong, hoặc tô theo cụm nhỏ và đối chiếu số câu."
    ],
    [
     "Tô hai ô cho một câu trắc nghiệm",
     "Câu đó không được tính đúng.",
     "Tẩy sạch ô cũ khi đổi đáp án; kiểm tra các câu đã sửa."
    ],
    [
     "Đổi đáp án vì lo lắng, không có căn cứ mới",
     "Đáp án đúng ban đầu bị đổi thành sai.",
     "Chỉ đổi khi tìm được lỗi cụ thể: đọc sót phủ định, tính sai, nhầm đơn vị, truy vết lại ra kết quả khác."
    ],
    [
     "Nhầm cột Đúng/Sai ở Phần II",
     "Cả ý bị ngược kết quả.",
     "Đọc lại tiêu đề cột trước khi tô Phần II; tô từng ý a, b, c, d theo thứ tự."
    ],
    [
     "Viết đáp án ở nháp nhưng quên tô",
     "Làm đúng mà không có điểm.",
     "Cuối giờ đối chiếu nháp của câu đánh dấu với phiếu trả lời."
    ],
    [
     "Sửa đáp án nhưng tẩy không sạch",
     "Máy chấm có thể đọc nhầm.",
     "Tẩy kĩ, không gạch chéo chồng lên ô cũ."
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: Cuối giờ thấy một câu đúng/sai có cả 4 ý đều chọn Đúng hoặc đều chọn Sai rồi tự ý đổi một ý cho cân bằng. Đề không có quy luật cân bằng như vậy. Chỉ đổi ý khi em chỉ ra được căn cứ kiến thức cụ thể cho việc đổi; cảm giác lạ không phải căn cứ."
  },
  {
   "type": "text",
   "text": "7. Tâm lí phòng thi — giữ nhịp, không để một câu khó kéo cả bài\nGặp câu khó là chuyện bình thường trong một đề 28 câu; câu khó xuất hiện không có nghĩa là em làm bài kém. Điều nguy hiểm là dành quá nhiều phút cho một câu 0,25 điểm rồi thiếu thời gian cho nhiều câu dễ phía sau. Khi thấy mình đọc đi đọc lại một câu mà không tiến triển, hãy đánh dấu, chọn tạm, chuyển câu và tự nhắc: quay lại ở vòng 2. Việc chuyển câu không phải bỏ cuộc, đó là cách bảo vệ điểm của toàn bài."
  },
  {
   "type": "table",
   "rows": [
    [
     "Tình huống",
     "Phản ứng nên làm",
     "Điều tránh"
    ],
    [
     "Câu đầu tiên đã khó",
     "Đánh dấu, chọn tạm, làm câu dễ phía sau để lấy nhịp.",
     "Ngồi lì ở câu 1 và mất tự tin ngay từ đầu."
    ],
    [
     "Một ý đúng/sai không chắc",
     "Chọn tạm, đánh dấu riêng ý đó, xét tiếp các ý còn lại.",
     "Để ý đó trống và quên quay lại."
    ],
    [
     "Thấy bạn bên cạnh làm nhanh hơn",
     "Tập trung vào mốc thời gian của chính mình.",
     "Tăng tốc máy móc, đọc sót phủ định và đơn vị."
    ],
    [
     "Còn 10 phút mà còn nhiều câu đánh dấu",
     "Ưu tiên ý đúng/sai giá trị cao và câu đã loại được 2 phương án.",
     "Cố giải câu xa lạ nhất trước."
    ],
    [
     "Phát hiện một câu làm sai ở cuối giờ",
     "Sửa nếu có căn cứ rõ, rồi rà soát tiếp theo thứ tự.",
     "Hoảng loạn sửa hàng loạt đáp án không căn cứ."
    ],
    [
     "Mệt, đọc chữ không vào",
     "Dừng vài giây, hít thở chậm, đọc lại câu hỏi và gạch chân từ khoá.",
     "Đọc lướt nhanh hơn để bù thời gian."
    ]
   ]
  },
  {
   "type": "text",
   "text": "8. Kế hoạch ôn 4 tuần cuối — gắn chiến thuật với chuyên đề\nBốn tuần cuối không học dàn trải mọi thứ như nhau. Mỗi tuần vừa củng cố một nhóm chuyên đề, vừa luyện một kĩ thuật làm đề, và cuối tuần làm một đề trọn 50 phút theo đúng vòng thời gian ở mục 2. Sau mỗi đề luyện, ghi lại lỗi theo loại: sai kiến thức, đọc sót phủ định, tính sai số liệu, truy vết code sai, tô nhầm. Tuần sau ôn đúng loại lỗi chiếm nhiều nhất, vì sửa một thói quen lỗi thường tăng điểm nhanh hơn học thêm một phần kiến thức mới."
  },
  {
   "type": "table",
   "rows": [
    [
     "Tuần",
     "Chuyên đề trọng tâm",
     "Kĩ thuật luyện kèm",
     "Sản phẩm cuối tuần"
    ],
    [
     "Tuần 1",
     "AI và ứng dụng, mạng máy tính và thiết bị mạng, đạo đức và pháp luật số",
     "Loại trừ trắc nghiệm, gạch chân từ phủ định và từ tuyệt đối.",
     "Một đề 50 phút; bảng thống kê lỗi theo loại."
    ],
    [
     "Tuần 2",
     "HTML/CSS, tạo trang web, Google Sites và thiết bị số",
     "Đọc code HTML/CSS, thứ tự ưu tiên CSS, kiểm tra thuộc tính và bộ chọn.",
     "Một đề 50 phút; danh sách lỗi code hay gặp của bản thân."
    ],
    [
     "Tuần 3",
     "Cơ sở dữ liệu và SQL, Python và thuật toán",
     "Truy vết code bằng bảng biến, tách truy vấn SQL, xét ý đúng/sai chứa code và số liệu.",
     "Một đề 50 phút; rà lại mọi ý đúng/sai sai do đúng một nửa."
    ],
    [
     "Tuần 4",
     "Tổng hợp tất cả chuyên đề, ưu tiên phần còn yếu nhất theo thống kê lỗi",
     "Làm đề trọn theo vòng thời gian, rà soát cuối giờ, không bỏ trắng.",
     "Hai đề 50 phút cách nhau ít nhất một ngày; checklist cá nhân trước ngày thi."
    ],
    [
     "Ngày trước thi",
     "Chỉ xem lại checklist, công thức quy đổi đơn vị, lỗi hay gặp của bản thân",
     "Ngủ đủ, chuẩn bị giấy tờ và dụng cụ theo quy định của điểm thi.",
     "Không học kiến thức hoàn toàn mới vào đêm trước thi."
    ]
   ]
  },
  {
   "type": "text",
   "text": "Khi luyện đề ở nhà, hãy bấm giờ thật và tô đáp án như thi thật, kể cả việc chọn tạm câu khó và dành 3 phút cuối rà soát. Luyện không bấm giờ chỉ kiểm tra kiến thức; luyện có bấm giờ mới kiểm tra được chiến thuật, tốc độ và thói quen tô đáp án. Sau khi chấm, với mỗi câu sai, viết một dòng nguyên nhân và một dòng cách tránh lặp lại; đó là tài liệu ôn tập giá trị nhất trong tuần cuối."
  },
  {
   "type": "text",
   "text": "Checklist tự kiểm — Phần 12\n☐ Tôi nói được cấu trúc đề: Phần I 24 câu trắc nghiệm, mỗi câu 0,25 điểm; Phần II 4 câu đúng/sai, mỗi câu 4 ý.\n☐ Tôi thuộc thang điểm đúng/sai: đúng 1 ý 0,1; 2 ý 0,25; 3 ý 0,5; 4 ý 1,0 điểm.\n☐ Tôi không bao giờ bỏ trắng: câu khó được đánh dấu và chọn tạm ngay.\n☐ Tôi làm đề theo vòng: câu chắc trước, câu khó quay lại, giữ ít nhất 3 phút cuối rà soát.\n☐ Tôi gạch chân từ phủ định như không, không đúng, ngoại trừ trước khi chọn đáp án.\n☐ Tôi kiểm chứng từ tuyệt đối bằng phản ví dụ, không loại trừ máy móc.\n☐ Tôi xét từng ý đúng/sai độc lập, không suy ý này từ ý kia và không cân bằng số ý đúng sai theo cảm tính.\n☐ Tôi chia ý đúng một nửa thành từng mệnh đề và kiểm tra cả mệnh đề cuối cùng.\n☐ Tôi tính lại ý chứa số liệu bằng nháp, ghi đơn vị và kiểm tra hệ số quy đổi.\n☐ Tôi truy vết code bằng bảng biến, kiểm tra dấu ngoặc, dấu nháy, thụt lề và thứ tự ưu tiên CSS.\n☐ Tôi đếm đủ 24 câu Phần I và 16 ý Phần II, kiểm tra tô lệch dòng và tô hai ô trước khi nộp.\n☐ Tôi chỉ đổi đáp án khi có căn cứ cụ thể, không đổi vì lo lắng hoặc cảm giác lạ."
  },
  {
   "type": "text",
   "text": "Chúc các em giữ vững nhịp làm bài, không bỏ trắng câu nào và đạt kết quả cao trong kỳ thi tốt nghiệp THPT."
  }
 ]
};
export default data;
