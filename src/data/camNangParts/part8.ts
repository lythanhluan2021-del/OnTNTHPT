// Cẩm nang chi tiết Phần 8 — tải lười khi mở phần.
import type { CamNangPartData } from "@/data/camNang";
const data: CamNangPartData = {
 "starRows": [
  [
   "★ Điểm kiến thức",
   "Mức ưu tiên ôn"
  ],
  [
   "Quyền riêng tư, thông tin cá nhân",
   "Hay ra nhất phần này — xem dòng bổ sung trong bảng"
  ],
  [
   "Tin giả, kiểm chứng thông tin",
   "Ra đều"
  ],
  [
   "Luật An ninh mạng, pháp luật",
   "Nắm hành vi bị nghiêm cấm"
  ],
  [
   "Ưu điểm/hạn chế giao tiếp qua mạng",
   "Bẫy trộn ưu điểm vào hạn chế"
  ],
  [
   "Lừa đảo, phishing, OTP",
   "Không cung cấp OTP cho bất kì ai"
  ],
  [
   "Mật khẩu, xác minh 2 bước",
   "Ra đều"
  ],
  [
   "Bản quyền số",
   "Ra đều"
  ],
  [
   "Mã độc, virus, tường lửa",
   "Học nhận biết"
  ],
  [
   "Văn hoá ứng xử, quy tắc ứng xử",
   "Ít ra"
  ],
  [
   "Cơ quan quản lí (Bộ Công an)",
   "Chưa thấy ra thi — học nhận biết"
  ]
 ],
 "blocks": [
  {
   "type": "text",
   "text": "Phần này thuộc Chủ đề 3. Trục ghi nhớ: bảo vệ thông tin của mình — tôn trọng thông tin và quyền của người khác — kiểm chứng trước khi chia sẻ — chịu trách nhiệm về hành vi trên mạng. Mọi tình huống trong phần đều xét theo bốn trục đó."
  },
  {
   "type": "text",
   "text": "1. Quyền riêng tư và thông tin cá nhân"
  },
  {
   "type": "table",
   "rows": [
    [
     "Loại thông tin / Khái niệm",
     "Nội dung cốt lõi",
     "Ví dụ tình huống"
    ],
    [
     "Thông tin cá nhân",
     "Thông tin gắn với một người cụ thể, giúp nhận diện người đó: họ tên, ngày sinh, số căn cước, số điện thoại, địa chỉ, hình ảnh, vị trí.",
     "Ảnh chụp thẻ học sinh đăng lên mạng xã hội lộ họ tên, lớp và mã số của em."
    ],
    [
     "Thông tin cá nhân nhạy cảm",
     "Thông tin riêng tư sâu hơn, lộ ra dễ gây thiệt hại lớn: sức khoẻ, tài chính, mật khẩu, mã OTP, dữ liệu sinh trắc học.",
     "Chụp màn hình số dư tài khoản gửi vào nhóm lớp là lộ thông tin tài chính."
    ],
    [
     "Quyền riêng tư",
     "Quyền của mỗi người được kiểm soát thông tin về bản thân, được biết ai thu thập và dùng vào việc gì.",
     "Ứng dụng hỏi quyền truy cập danh bạ: em có quyền từ chối nếu không cần thiết."
    ],
    [
     "Nguyên tắc đồng ý",
     "Chỉ thu thập, sử dụng, chia sẻ thông tin cá nhân của người khác khi được người đó đồng ý, trừ trường hợp pháp luật quy định khác.",
     "Muốn đăng ảnh chụp chung có mặt bạn lên trang lớp: hỏi ý bạn trước."
    ],
    [
     "Nguyên tắc tối thiểu",
     "Chỉ cung cấp lượng thông tin vừa đủ cho mục đích cụ thể, không cho thừa.",
     "Đăng kí câu lạc bộ chỉ cần họ tên và lớp, không cần số căn cước."
    ],
    [
     "Đăng giấy tờ tuỳ thân",
     "Không đăng ảnh căn cước, hộ chiếu, thẻ ngân hàng lên mạng; kẻ xấu có thể dùng để mạo danh.",
     "Ảnh căn cước che vài số vẫn có thể bị ghép với thông tin khác để lừa đảo."
    ],
    [
     "Chia sẻ vị trí",
     "Tắt chia sẻ vị trí mặc định; chỉ bật khi cần và chỉ chia sẻ với người tin cậy trong thời gian ngắn.",
     "Đăng ảnh kèm vị trí nhà theo thời gian thực cho biết nhà đang vắng người."
    ],
    [
     "Quyền riêng tư trên mạng xã hội",
     "Kiểm tra cài đặt: ai xem được bài viết, ai xem danh sách bạn bè, ai gắn thẻ được.",
     "Để chế độ công khai, người lạ xem được trường, lớp, lịch sinh hoạt của em."
    ],
    [
     "Quyền của ứng dụng",
     "Chỉ cấp quyền camera, micro, vị trí, danh bạ khi tính năng thật sự cần; rà soát và thu hồi quyền thừa.",
     "Ứng dụng đèn pin đòi quyền danh bạ là dấu hiệu bất thường, nên từ chối."
    ],
    [
     "Thông tin của người khác",
     "Không thu thập, mua bán, phát tán thông tin cá nhân của người khác khi chưa được phép.",
     "Chuyển tiếp danh sách số điện thoại của cả lớp cho người ngoài là vi phạm."
    ],
    [
     "Dấu vết số",
     "Hoạt động trên mạng để lại dấu vết: bài đăng, bình luận, lịch sử tìm kiếm; xoá bài không chắc xoá hết bản sao.",
     "Ảnh đã xoá vẫn có thể còn trong máy người đã chụp màn hình."
    ],
    [
     "Khi bị lộ thông tin",
     "Đổi mật khẩu, bật xác thực hai lớp, báo người lớn/nhà trường, lưu bằng chứng, yêu cầu gỡ nội dung.",
     "Số điện thoại bị đăng công khai kèm lời quấy rối: chụp màn hình, báo cáo nền tảng."
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: “Thông tin đã đăng công khai thì ai dùng cũng được” là sai. Thông tin cá nhân của người khác dù nhìn thấy được vẫn không được thu thập, mua bán, phát tán tuỳ tiện; và “chỉ chia sẻ trong nhóm kín” vẫn là chia sẻ, nội dung có thể bị chụp màn hình lan ra ngoài."
  },
  {
   "type": "text",
   "text": "2. Bảo vệ dữ liệu cá nhân, mật khẩu và xác thực hai lớp"
  },
  {
   "type": "table",
   "rows": [
    [
     "Biện pháp / Khái niệm",
     "Cách làm đúng",
     "Ví dụ tình huống"
    ],
    [
     "Mật khẩu mạnh",
     "Dài, khó đoán, gồm chữ hoa, chữ thường, số, kí tự đặc biệt; không dùng ngày sinh, tên, số điện thoại.",
     "Mật khẩu kiểu một cụm câu dài tự nghĩ khó đoán hơn dãy 12345678."
    ],
    [
     "Mật khẩu riêng từng tài khoản",
     "Mỗi tài khoản một mật khẩu khác nhau để lộ một nơi không mất tất cả.",
     "Dùng chung mật khẩu cho email và mạng xã hội: lộ một, mất cả hai."
    ],
    [
     "Không chia sẻ mật khẩu",
     "Không cho bất kì ai mượn mật khẩu, kể cả bạn thân; người quản trị thật không hỏi mật khẩu của em.",
     "Bạn mượn tài khoản để “vào xem điểm hộ” rồi đổi thông tin của em."
    ],
    [
     "Mã OTP",
     "Mã dùng một lần gửi qua tin nhắn/email/ứng dụng; tuyệt đối không đọc hay chuyển mã cho người khác.",
     "Người gọi điện tự xưng ngân hàng xin mã OTP để “huỷ giao dịch” là lừa đảo."
    ],
    [
     "Xác thực hai lớp (2FA)",
     "Thêm lớp thứ hai ngoài mật khẩu: mã OTP, ứng dụng xác thực, khoá bảo mật; bật cho email, mạng xã hội, ngân hàng.",
     "Kẻ xấu biết mật khẩu nhưng không có điện thoại của em vẫn không vào được."
    ],
    [
     "Giới hạn của 2FA",
     "2FA giảm rủi ro nhưng không thay cảnh giác: tự nhập mã vào trang giả mạo vẫn bị chiếm tài khoản.",
     "Trang đăng nhập giả yêu cầu mã 2FA, em nhập vào là trao mã cho kẻ xấu."
    ],
    [
     "Đăng nhập trên máy lạ",
     "Không lưu mật khẩu trên máy dùng chung; đăng xuất sau khi dùng; tránh đăng nhập tài khoản quan trọng trên máy lạ.",
     "Quên đăng xuất ở phòng máy trường, bạn sau mở được email của em."
    ],
    [
     "Wi-Fi công cộng",
     "Hạn chế giao dịch quan trọng trên Wi-Fi lạ; kiểm tra tên mạng, tránh mạng giả mạo tên gần giống.",
     "Mạng Wi-Fi miễn phí tên giống quán cà phê nhưng do kẻ xấu dựng lên."
    ],
    [
     "Cập nhật phần mềm",
     "Cập nhật hệ điều hành, trình duyệt, ứng dụng để vá lỗ hổng bảo mật.",
     "Điện thoại lâu không cập nhật dễ bị khai thác lỗ hổng đã biết."
    ],
    [
     "Phần mềm diệt virus, tường lửa",
     "Diệt virus phát hiện, ngăn chặn chương trình độc hại; tường lửa kiểm soát kết nối ra/vào máy.",
     "Tải tệp đính kèm lạ, phần mềm diệt virus cảnh báo chứa mã độc."
    ],
    [
     "Sao lưu dữ liệu",
     "Sao lưu ảnh, tài liệu quan trọng ở nơi khác để phòng mất máy, hỏng máy, mã độc tống tiền.",
     "Máy hỏng ổ cứng nhưng bài tập còn bản sao trên Drive của em."
    ],
    [
     "Kiểm tra hoạt động tài khoản",
     "Xem lịch sử đăng nhập, thiết bị đang đăng nhập; thấy lạ thì đổi mật khẩu và đăng xuất mọi nơi.",
     "Tài khoản báo đăng nhập từ tỉnh khác lúc nửa đêm: xử lí ngay."
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: Câu hỏi hay gài “bật xác thực hai lớp thì không cần mật khẩu mạnh nữa” hoặc “mật khẩu dài nhưng dùng chung mọi tài khoản vẫn an toàn”. Cả hai đều sai: các lớp bảo vệ bổ sung cho nhau, không thay thế nhau."
  },
  {
   "type": "text",
   "text": "3. Lừa đảo trực tuyến, phishing, tin giả và mã độc"
  },
  {
   "type": "table",
   "rows": [
    [
     "Hình thức / Dấu hiệu",
     "Nhận biết và xử lí",
     "Ví dụ tình huống"
    ],
    [
     "Phishing (lừa đảo giả mạo)",
     "Giả mạo trang web, email, tin nhắn của tổ chức uy tín để lấy mật khẩu, OTP, tiền. Kiểm tra địa chỉ trang trước khi đăng nhập.",
     "Tin nhắn “tài khoản sắp bị khoá, bấm vào đây xác minh” dẫn tới trang giả."
    ],
    [
     "Địa chỉ web lạ",
     "Tên miền sai chính tả, thêm kí tự, đuôi lạ so với trang chính thức là dấu hiệu giả mạo.",
     "Trang ngân hàng giả có tên miền thừa một chữ cái so với trang thật."
    ],
    [
     "Thúc giục, đe doạ",
     "Tạo cảm giác gấp: sắp khoá tài khoản, trúng thưởng hết hạn, bị phạt nếu không làm ngay.",
     "“Chuyển tiền trong 10 phút nếu không sẽ bị bắt” là chiêu gây hoảng loạn."
    ],
    [
     "Giả danh người thân, cơ quan",
     "Mạo danh công an, ngân hàng, nhà trường, người thân nhờ chuyển tiền hoặc cung cấp mã.",
     "Tài khoản mạng xã hội giống hệt bạn, nhắn vay tiền gấp qua chuyển khoản."
    ],
    [
     "Quà tặng, việc nhẹ lương cao",
     "Hứa thưởng lớn, thu nhập cao bất thường, yêu cầu đóng phí trước hoặc cung cấp thông tin.",
     "“Nhận quà miễn phí, chỉ cần nhập số căn cước và mã OTP” là lừa đảo."
    ],
    [
     "Kiểm chứng trước khi tin",
     "Đối chiếu nguồn chính thức, hỏi trực tiếp qua kênh đã biết, không bấm liên kết trong tin nhắn lạ.",
     "Nhận tin trường nghỉ học: kiểm tra trang chính thức của trường trước khi lan truyền."
    ],
    [
     "Tin giả, thông tin sai sự thật",
     "Thông tin bịa đặt hoặc cắt ghép gây hoang mang, thiệt hại; không chia sẻ khi chưa kiểm chứng.",
     "Ảnh cũ của nơi khác bị gán chú thích thiên tai ở địa phương em."
    ],
    [
     "Cách kiểm chứng thông tin",
     "Xem nguồn đăng, ngày đăng, đối chiếu nhiều nguồn uy tín, tìm ảnh gốc, đọc kĩ nội dung thay vì chỉ tiêu đề.",
     "Tiêu đề giật gân nhưng nội dung không có bằng chứng, nguồn không rõ."
    ],
    [
     "Mã độc (malware)",
     "Phần mềm gây hại: virus, sâu, trojan, mã độc tống tiền; lây qua tệp đính kèm, liên kết, phần mềm lậu.",
     "Mở tệp “hoá đơn” đính kèm email lạ, máy bị mã hoá dữ liệu đòi tiền chuộc."
    ],
    [
     "Phần mềm lậu, bẻ khoá",
     "Bản bẻ khoá thường kèm mã độc và vi phạm bản quyền; chỉ tải từ nguồn chính thức.",
     "Tải trò chơi bẻ khoá miễn phí, máy bị cài thêm chương trình đào tiền ảo."
    ],
    [
     "Khi nghi bị lừa",
     "Dừng giao dịch, không bấm thêm, đổi mật khẩu từ thiết bị sạch, báo ngân hàng/người lớn, lưu bằng chứng.",
     "Đã nhập mật khẩu vào trang giả: đổi mật khẩu ngay và bật xác thực hai lớp."
    ],
    [
     "Báo cáo lừa đảo",
     "Báo cáo tài khoản, trang, tin nhắn lừa đảo cho nền tảng và cơ quan chức năng để ngăn người khác bị hại.",
     "Thấy trang giả mạo trường bán đồng phục, em báo cáo và cảnh báo lớp."
    ]
   ]
  },
  {
   "type": "text",
   "text": "4. Bản quyền phần mềm, nội dung số và giấy phép"
  },
  {
   "type": "table",
   "rows": [
    [
     "Khái niệm / Hành vi",
     "Nguyên tắc đúng",
     "Ví dụ tình huống"
    ],
    [
     "Bản quyền",
     "Quyền của tác giả, chủ sở hữu đối với tác phẩm, phần mềm, nội dung số; người khác muốn dùng phải được phép theo quy định.",
     "Bài hát, bộ phim, cuốn sách điện tử đều là đối tượng có bản quyền."
    ],
    [
     "Sao chép, phát tán trái phép",
     "Không sao chép, chia sẻ, đăng lại phần mềm, nhạc, phim, tài liệu có bản quyền khi chưa được phép.",
     "Đăng nguyên cuốn sách giáo khoa dạng PDF lên mạng cho tải miễn phí là vi phạm."
    ],
    [
     "“Miễn phí trên mạng”",
     "Tải được miễn phí không đồng nghĩa hợp pháp; phải xem nguồn có quyền phát hành hay không.",
     "Trang lạ cho tải phim mới miễn phí thường là nguồn vi phạm bản quyền."
    ],
    [
     "Trích dẫn, ghi nguồn",
     "Khi sử dụng hợp lệ một phần nội dung của người khác cần trích dẫn, ghi rõ nguồn, tác giả.",
     "Bài thuyết trình dùng ảnh của người khác: ghi nguồn ảnh dưới hình."
    ],
    [
     "Đạo văn",
     "Lấy bài viết, ý tưởng, sản phẩm của người khác làm của mình mà không ghi nguồn là thiếu trung thực học thuật.",
     "Chép nguyên bài văn mẫu trên mạng nộp như bài của mình."
    ],
    [
     "Giấy phép phần mềm",
     "Điều kiện sử dụng phần mềm: được dùng ở đâu, bao nhiêu máy, có được sao chép, sửa đổi, bán lại hay không.",
     "Phần mềm có giấy phép cho một máy, cài cho cả phòng máy là vượt giấy phép."
    ],
    [
     "Phần mềm thương mại",
     "Trả phí để được cấp quyền sử dụng theo giấy phép; dùng bản bẻ khoá là vi phạm.",
     "Dùng bản Office bẻ khoá thay vì bản quyền của nhà trường."
    ],
    [
     "Phần mềm miễn phí (freeware)",
     "Được dùng miễn phí nhưng vẫn theo giấy phép của nhà phát hành, thường không được sửa mã nguồn, bán lại.",
     "Tải phần mềm miễn phí từ trang chính thức và dùng đúng điều khoản."
    ],
    [
     "Phần mềm nguồn mở",
     "Mã nguồn công khai, được dùng, sửa đổi, phân phối lại theo giấy phép nguồn mở đi kèm.",
     "Dùng phần mềm nguồn mở cho bài tập và ghi rõ giấy phép của nó."
    ],
    [
     "Nội dung tự tạo",
     "Ảnh, video, bài viết do em tạo ra cũng là sản phẩm của em; người khác dùng lại cần tôn trọng quyền của em.",
     "Bạn lấy video của em đăng lại không ghi nguồn: em có quyền yêu cầu gỡ/ghi nguồn."
    ],
    [
     "Chia sẻ trong lớp học",
     "Chia sẻ tài liệu học tập cần tôn trọng bản quyền: ưu tiên nguồn mở, nguồn được phép, ghi nguồn rõ ràng.",
     "Gửi tài liệu ôn tập do thầy cô soạn cho lớp khác khi chưa được phép là chưa đúng."
    ],
    [
     "Dùng AI tạo nội dung (ngoài SGK, học để nhận biết)",
     "Nội dung do AI hỗ trợ vẫn cần kiểm chứng, ghi nhận việc sử dụng theo quy định của nhà trường, không mạo nhận hoàn toàn là của mình.",
     "Dùng AI gợi ý dàn ý rồi tự viết và kiểm chứng khác với nộp nguyên văn AI tạo."
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: Ba nhầm lẫn hay gặp — “phần mềm miễn phí là phần mềm nguồn mở” (sai, miễn phí chỉ nói về giá), “ghi nguồn là được sao chép toàn bộ tác phẩm” (sai, ghi nguồn không thay thế xin phép), “dùng cho học tập thì không cần quan tâm bản quyền” (sai, vẫn phải tôn trọng quyền của tác giả)."
  },
  {
   "type": "text",
   "text": "5. Văn hoá ứng xử số và giao tiếp qua mạng"
  },
  {
   "type": "table",
   "rows": [
    [
     "Nội dung",
     "Kiến thức cốt lõi",
     "Ví dụ tình huống"
    ],
    [
     "“Thế giới ảo, cuộc sống thực”",
     "Hành vi trên mạng gây hậu quả thật: lời nói, hình ảnh đăng lên ảnh hưởng người thật và chính mình.",
     "Bình luận xúc phạm bạn trên mạng khiến bạn tổn thương thật ngoài đời."
    ],
    [
     "Bộ quy tắc ứng xử trên mạng xã hội",
     "Nguyên tắc chung: tôn trọng, trách nhiệm, an toàn, lành mạnh khi tham gia mạng xã hội.",
     "Trước khi đăng, tự hỏi: nội dung này có tôn trọng và an toàn cho mọi người không?"
    ],
    [
     "Tôn trọng người khác",
     "Không xúc phạm, miệt thị, kỳ thị; tranh luận vào ý kiến, không tấn công cá nhân.",
     "Không đồng ý với bạn nhưng góp ý lịch sự thay vì chê bai ngoại hình."
    ],
    [
     "Trách nhiệm với lời nói",
     "Chịu trách nhiệm về nội dung mình đăng, chia sẻ; không núp sau tài khoản ẩn danh để gây hại.",
     "Dùng tài khoản phụ để tung tin xấu về bạn vẫn là hành vi phải chịu trách nhiệm."
    ],
    [
     "Bắt nạt trên mạng",
     "Nhắn tin quấy rối, tung tin xấu, cô lập, chế ảnh bôi nhọ bạn qua mạng là hành vi gây hại cần ngăn chặn, báo cáo.",
     "Lập nhóm chế giễu một bạn và rủ mọi người tẩy chay bạn đó."
    ],
    [
     "Ứng xử nhân văn",
     "Đồng cảm, lan toả việc tốt, phê phán hành vi xấu văn minh, không “ném đá” tập thể.",
     "Thấy bạn bị bắt nạt: an ủi bạn, báo thầy cô thay vì hùa theo đám đông."
    ],
    [
     "Kiểm chứng trước khi chia sẻ",
     "Chia sẻ thông tin chưa kiểm chứng dù ý tốt vẫn có thể gây hại, gây hoang mang.",
     "Chia sẻ tin “mất tích” cũ từ nhiều năm trước khiến gia đình người ta bị quấy rầy."
    ],
    [
     "Ưu điểm giao tiếp qua mạng",
     "Mọi lúc mọi nơi, mở rộng kết nối, tiết kiệm chi phí, lưu trữ và tra cứu lại được, hỗ trợ học tập từ xa.",
     "Nhóm học tập trao đổi bài buổi tối mà không cần gặp trực tiếp."
    ],
    [
     "Hạn chế giao tiếp qua mạng",
     "Thiếu ngôn ngữ hình thể, dễ hiểu nhầm, nguy cơ rò rỉ dữ liệu, bắt nạt trên mạng, phụ thuộc công nghệ, nghiện Internet.",
     "Tin nhắn ngắn không dấu bị hiểu là thái độ khó chịu dù người gửi không có ý đó."
    ],
    [
     "Quản lí thời gian sử dụng",
     "Đặt giới hạn thời gian, ưu tiên học tập, vận động, giao tiếp trực tiếp; nhận biết dấu hiệu lệ thuộc.",
     "Chơi game xuyên đêm, sáng mệt mỏi không học được là dấu hiệu cần điều chỉnh."
    ],
    [
     "Bảo vệ bản thân khi giao tiếp",
     "Không hẹn gặp người lạ quen qua mạng một mình, không gửi ảnh riêng tư, chặn và báo cáo khi bị quấy rối.",
     "Người lạ xin ảnh riêng tư và đe doạ: chặn, lưu bằng chứng, báo người lớn."
    ],
    [
     "Giữ gìn hình ảnh số",
     "Nội dung đăng lên thể hiện con người mình trước nhà trường, nhà tuyển dụng tương lai; đăng có chọn lọc.",
     "Ảnh, bình luận thiếu văn hoá có thể ảnh hưởng cơ hội học tập, việc làm sau này."
    ]
   ]
  },
  {
   "type": "text",
   "text": "⚠ Bẫy: Câu Đúng/Sai hay trộn ưu điểm vào danh sách hạn chế và ngược lại. Mẹo: ưu điểm trả lời “mạng giúp được gì”, hạn chế trả lời “mạng gây rủi ro, thiếu sót gì”. “Lưu trữ, tra cứu lại được” là ưu điểm; “thiếu ngôn ngữ hình thể” là hạn chế."
  },
  {
   "type": "text",
   "text": "6. Pháp luật trong môi trường số — nguyên tắc chung"
  },
  {
   "type": "text",
   "text": "Mục này chỉ nêu nguyên tắc chung theo tinh thần sách giáo khoa, không nêu điều khoản hay mức xử phạt cụ thể. Khi cần áp dụng vào vụ việc thật phải tra văn bản pháp luật hiện hành và hỏi cơ quan có thẩm quyền."
  },
  {
   "type": "table",
   "rows": [
    [
     "Văn bản / Hành vi",
     "Nguyên tắc chung cần nhớ",
     "Ví dụ tình huống"
    ],
    [
     "Luật An ninh mạng",
     "Quy định về bảo vệ an ninh quốc gia, trật tự an toàn xã hội trên không gian mạng; nghiêm cấm các hành vi xâm phạm an ninh mạng.",
     "Đăng thông tin sai sự thật gây hoang mang dư luận là hành vi bị nghiêm cấm."
    ],
    [
     "Luật Công nghệ thông tin",
     "Quy định hoạt động ứng dụng và phát triển công nghệ thông tin, quyền và trách nhiệm của tổ chức, cá nhân trong môi trường số.",
     "Cung cấp dịch vụ trên mạng phải tuân thủ quy định về thông tin và giao dịch điện tử."
    ],
    [
     "Bảo vệ dữ liệu cá nhân",
     "Dữ liệu cá nhân phải được bảo vệ; thu thập, sử dụng, chia sẻ cần đúng mục đích và có sự đồng ý theo quy định.",
     "Trang web thu thập số điện thoại rồi bán cho bên quảng cáo là sai nguyên tắc."
    ],
    [
     "Hành vi bị nghiêm cấm: tin sai sự thật",
     "Không đăng tải, lan truyền thông tin sai sự thật, xuyên tạc, gây hoang mang, thiệt hại cho người khác, xã hội.",
     "Bịa tin trường cho nghỉ học tung lên mạng khiến phụ huynh hoang mang."
    ],
    [
     "Hành vi bị nghiêm cấm: xúc phạm danh dự",
     "Không xúc phạm danh dự, nhân phẩm, uy tín của tổ chức, cá nhân trên không gian mạng.",
     "Đăng bài bôi nhọ thầy cô, bạn học bằng thông tin bịa đặt."
    ],
    [
     "Hành vi bị nghiêm cấm: xâm phạm riêng tư",
     "Không xâm phạm bí mật đời tư, thông tin cá nhân của người khác; không mua bán, phát tán trái phép.",
     "Đăng số điện thoại, địa chỉ nhà của bạn lên mạng để người khác quấy rối."
    ],
    [
     "Hành vi bị nghiêm cấm: mã độc, tấn công mạng",
     "Không tạo, phát tán mã độc; không xâm nhập trái phép hệ thống, tài khoản của người khác.",
     "Đoán mật khẩu vào tài khoản bạn xem trộm tin nhắn là xâm nhập trái phép."
    ],
    [
     "Hành vi bị nghiêm cấm: lừa đảo",
     "Không lợi dụng mạng để lừa đảo chiếm đoạt tài sản, thông tin của người khác.",
     "Giả mạo trang bán hàng nhận tiền rồi biến mất là lừa đảo."
    ],
    [
     "Bản quyền và sở hữu trí tuệ",
     "Tôn trọng quyền tác giả, quyền sở hữu trí tuệ đối với phần mềm và nội dung số theo pháp luật.",
     "Bán lại bản sao phần mềm, phim có bản quyền là vi phạm."
    ],
    [
     "Cơ quan quản lí nhà nước",
     "Cơ quan quản lí nhà nước về an ninh mạng là Bộ Công an; các cơ quan chức năng phối hợp quản lí thông tin trên mạng theo thẩm quyền.",
     "Phát hiện trang lừa đảo lớn, người dân báo cơ quan công an để xử lí."
    ],
    [
     "Trách nhiệm của học sinh",
     "Tuân thủ pháp luật và nội quy nhà trường khi dùng mạng; báo cáo hành vi vi phạm; không tiếp tay lan truyền nội dung xấu.",
     "Thấy bạn tung tin giả, em không chia sẻ tiếp và báo thầy cô."
    ],
    [
     "Xử lí vi phạm — nguyên tắc",
     "Hành vi vi phạm tuỳ tính chất, mức độ có thể bị xử lí theo quy định của pháp luật và nhà trường; không tự ý kết luận mức phạt khi chưa tra văn bản.",
     "Cùng một hành vi đăng tin sai, hậu quả khác nhau thì cách xử lí khác nhau."
    ]
   ]
  },
  {
   "type": "text",
   "text": "Câu mẫu 1 (trắc nghiệm): Một học sinh nhận được tin nhắn từ tài khoản lạ tự xưng là nhân viên ngân hàng, thông báo tài khoản sắp bị khoá và yêu cầu cung cấp mã OTP vừa gửi về điện thoại để “xác minh và huỷ giao dịch lạ”. Cách xử lí đúng nhất là gì?\nA. Cung cấp mã OTP ngay để tránh bị khoá tài khoản.\nB. Không cung cấp mã, không bấm liên kết trong tin nhắn; tự liên hệ ngân hàng qua số điện thoại chính thức để kiểm tra.\nC. Chuyển mã OTP cho bạn thân nhờ kiểm tra hộ.\nD. Bấm vào liên kết trong tin nhắn và đăng nhập để xem thông báo.\nĐáp án: B.\nPhân tích từng ý:\n– A sai: mã OTP là chìa khoá xác thực giao dịch; cung cấp cho người lạ là trao quyền cho kẻ lừa đảo, ngân hàng thật không yêu cầu khách hàng đọc mã OTP.\n– B đúng: dừng lại, không dùng kênh liên lạc do tin nhắn lạ cung cấp, tự kiểm chứng qua kênh chính thức đã biết.\n– C sai: mã OTP không chia sẻ cho bất kì ai, kể cả người thân quen; chuyển mã là làm mất tính bảo mật của mã.\n– D sai: liên kết trong tin nhắn lạ có thể dẫn tới trang giả mạo để đánh cắp mật khẩu và mã xác thực."
  },
  {
   "type": "text",
   "text": "Câu mẫu 2 (đúng/sai): Một lớp lập nhóm mạng xã hội để trao đổi học tập. Xét các ý sau:\na) Đăng danh sách số điện thoại của cả lớp lên nhóm công khai để tiện liên lạc là việc nên làm.\nb) Khi dùng ảnh minh hoạ lấy từ Internet trong bài thuyết trình, cần ghi rõ nguồn ảnh.\nc) Bật xác thực hai lớp giúp giảm rủi ro bị chiếm tài khoản nhưng vẫn phải cảnh giác với trang đăng nhập giả mạo.\nd) Chia sẻ một tin chưa kiểm chứng vì thấy ý nghĩa tốt thì không gây hại gì.\nĐáp án: a) Sai. b) Đúng. c) Đúng. d) Sai.\nPhân tích từng ý:\n– a) Sai: số điện thoại là thông tin cá nhân của từng bạn; đăng công khai khi chưa được đồng ý xâm phạm quyền riêng tư và tạo nguy cơ quấy rối, lừa đảo.\n– b) Đúng: ghi nguồn thể hiện tôn trọng bản quyền và trung thực học thuật, dù ghi nguồn không thay thế việc xin phép khi dùng toàn bộ tác phẩm.\n– c) Đúng: xác thực hai lớp thêm một lớp bảo vệ ngoài mật khẩu, nhưng nếu tự nhập mã vào trang giả mạo thì vẫn bị chiếm tài khoản.\n– d) Sai: tin chưa kiểm chứng có thể là tin giả; chia sẻ dù ý tốt vẫn lan truyền thông tin sai, gây hoang mang hoặc thiệt hại."
  },
  {
   "type": "text",
   "text": "Checklist tự kiểm — Phần 8\n☐ Phân biệt được thông tin cá nhân và thông tin cá nhân nhạy cảm, cho được ví dụ.\n☐ Nêu được nguyên tắc đồng ý và nguyên tắc tối thiểu khi chia sẻ thông tin.\n☐ Biết đặt mật khẩu mạnh, riêng từng tài khoản và bật xác thực hai lớp.\n☐ Khẳng định được: không cung cấp mã OTP cho bất kì ai, kể cả người tự xưng cơ quan, ngân hàng.\n☐ Nhận diện được dấu hiệu phishing: địa chỉ lạ, thúc giục, yêu cầu OTP/mật khẩu.\n☐ Biết cách kiểm chứng tin trước khi chia sẻ và xử lí khi nghi bị lừa.\n☐ Phân biệt phần mềm thương mại, miễn phí, nguồn mở và vai trò của giấy phép.\n☐ Phân biệt ưu điểm và hạn chế của giao tiếp qua mạng, không bị trộn lẫn.\n☐ Nêu được các nhóm hành vi bị nghiêm cấm trên không gian mạng theo nguyên tắc chung.\n☐ Biết ứng xử văn minh, không bắt nạt trên mạng và biết báo cáo khi bị quấy rối."
  }
 ]
};
export default data;
