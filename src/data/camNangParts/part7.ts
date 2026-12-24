// Cẩm nang chi tiết Phần 7 — tải lười khi mở phần.
import type { CamNangPartData } from "@/data/camNang";
const data: CamNangPartData = {
 "starRows": [
  [
   "★ Điểm kiến thức",
   "Mức ưu tiên ôn"
  ],
  [
   "LAN / WLAN / WAN",
   "Hay ra nhất phần Mạng"
  ],
  [
   "Router, định tuyến",
   "Phân biệt với switch, modem, AP"
  ],
  [
   "Switch",
   "Chuyển dữ liệu theo địa chỉ MAC trong LAN"
  ],
  [
   "Địa chỉ IP / IPv4",
   "Nhớ 32 bit, mỗi số 0–255"
  ],
  [
   "Access Point",
   "Điểm truy cập Wi-Fi vào LAN"
  ],
  [
   "Modem",
   "Điều chế/giải điều chế"
  ],
  [
   "Wi-Fi, Bluetooth, 4G/5G",
   "Ra đều"
  ],
  [
   "Giao thức mạng (khái niệm)",
   "Nền tảng"
  ],
  [
   "Gói tin, băng thông, tốc độ truyền",
   "Hay ra — xem mục bổ sung ở bảng 3 phần này"
  ],
  [
   "Chia sẻ thư mục/máy in, quyền truy cập",
   "Nhớ Read < Change < Full Control"
  ],
  [
   "TCP/IP",
   "Bộ giao thức nền tảng Internet"
  ],
  [
   "HTTP / HTTPS",
   "HTTPS có mã hoá"
  ],
  [
   "Card mạng, địa chỉ MAC",
   "Cặp bẫy MAC (vật lí) – IP (logic)"
  ],
  [
   "SMTP / POP3 / IMAP",
   "SMTP gửi, POP3/IMAP nhận"
  ],
  [
   "Máy chủ – máy khách",
   "Ra đều"
  ],
  [
   "Cáp xoắn đôi, UTP, RJ-45",
   "Học nhận biết"
  ],
  [
   "DNS, tên miền",
   "Tên miền → địa chỉ IP"
  ],
  [
   "Cáp quang",
   "Truyền bằng ánh sáng"
  ],
  [
   "DHCP, IP tĩnh/động",
   "Học nhận biết"
  ],
  [
   "FTP, mô hình topology",
   "Ít ra"
  ],
  [
   "IPv6",
   "Ít ra hơn IPv4 rất nhiều — nhớ 128 bit là đủ"
  ],
  [
   "URL (trong chuyên đề mạng)",
   "Ít ra ở phần Mạng"
  ],
  [
   "Gói tin (packet)",
   "Đề hay hỏi vì sao chia gói: truyền hiệu quả, gói lỗi chỉ gửi lại gói đó."
  ],
  [
   "Băng thông và tốc độ truyền",
   "Phân biệt bit (b) và byte (B): 8 bit = 1 byte, đường truyền 80 Mbps tải tối đa khoảng 10 MB/s."
  ]
 ],
 "blocks": [
  {
   "text": "1. Khái niệm, phân loại mạng và kiến trúc mạng\nMạng máy tính là tập hợp các máy tính và thiết bị được kết nối để chia sẻ tài nguyên (dữ liệu, máy in, đường truyền Internet) và trao đổi thông tin. Phân loại mạng chủ yếu dựa vào phạm vi địa lí và cách kết nối. Wi-Fi là công nghệ kết nối không dây trong mạng cục bộ, không phải tên gọi khác của Internet.",
   "type": "text"
  },
  {
   "rows": [
    [
     "Nội dung",
     "Kiến thức cốt lõi",
     "Ví dụ / dấu hiệu nhận biết"
    ],
    [
     "Mạng máy tính",
     "Các máy tính, thiết bị kết nối với nhau để chia sẻ tài nguyên và trao đổi thông tin.",
     "Hai máy trong phòng nối nhau để dùng chung một máy in đã là một mạng."
    ],
    [
     "LAN – mạng cục bộ",
     "Phạm vi nhỏ như phòng học, toà nhà, khuôn viên trường; tốc độ cao, do một tổ chức quản lí.",
     "Mạng máy tính của phòng Tin học nối qua switch."
    ],
    [
     "WLAN – mạng cục bộ không dây",
     "LAN dùng sóng điện từ (Wi-Fi) thay cho cáp để kết nối thiết bị.",
     "Điện thoại, laptop bắt Wi-Fi của trường vào mạng nội bộ."
    ],
    [
     "WAN – mạng diện rộng",
     "Nối các LAN ở cách xa nhau, phạm vi thành phố, quốc gia, toàn cầu; thường dùng hạ tầng của nhà mạng.",
     "Nối mạng trường ở An Giang với mạng Sở ở nơi khác."
    ],
    [
     "Internet",
     "Mạng WAN lớn nhất, toàn cầu, nối hàng tỉ thiết bị, dùng bộ giao thức TCP/IP; không thuộc sở hữu của một tổ chức duy nhất.",
     "Học sinh ở Việt Nam truy cập máy chủ đặt ở nước ngoài."
    ],
    [
     "Mạng nội bộ riêng – Intranet (ngoài SGK, học để nhận biết)",
     "Mạng riêng dùng công nghệ như Internet nhưng chỉ người trong tổ chức được truy cập.",
     "Trang thông báo nội bộ chỉ giáo viên trường đăng nhập mới xem được."
    ],
    [
     "Kiến trúc khách – chủ (client – server)",
     "Máy chủ (server) cung cấp dịch vụ, tài nguyên; máy khách (client) gửi yêu cầu và sử dụng dịch vụ.",
     "Trình duyệt là client gửi yêu cầu, máy chủ web trả trang web."
    ],
    [
     "Kiến trúc ngang hàng (peer-to-peer)",
     "Các máy ngang quyền, vừa dùng tài nguyên của máy khác vừa chia sẻ tài nguyên của mình; phù hợp mạng nhỏ.",
     "Hai laptop chia sẻ thư mục trực tiếp cho nhau không cần máy chủ riêng."
    ],
    [
     "Máy chủ chuyên dụng",
     "Máy cấu hình mạnh, chạy liên tục để phục vụ nhiều máy khách: web, thư điện tử, tệp, in ấn.",
     "Máy chủ chứa website của trường hoạt động cả ngày."
    ],
    [
     "Một máy có thể vừa là client vừa là server",
     "Vai trò phụ thuộc dịch vụ đang xét, không cố định theo tên máy.",
     "Máy giáo viên vừa xem web (client) vừa chia sẻ thư mục cho học sinh (server)."
    ],
    [
     "Mô hình sao (star) (ngoài SGK, học để nhận biết)",
     "Mọi máy nối về thiết bị trung tâm như switch; một máy hỏng cáp không làm hỏng cả mạng, trung tâm hỏng thì mạng ngừng.",
     "Phòng máy: mỗi máy một dây cáp về switch ở tủ mạng."
    ],
    [
     "Mô hình vòng / tuyến tính (ngoài SGK, học để nhận biết)",
     "Mô hình cũ: máy nối thành vòng hoặc trên một trục cáp chung; một điểm đứt dễ ảnh hưởng nhiều máy.",
     "Mạng trục cáp đồng trục ngày xưa, nay ít dùng trong trường học."
    ]
   ],
   "type": "table"
  },
  {
   "text": "⚠ Bẫy: Có sóng Wi-Fi chưa chắc đã có Internet. Điện thoại bắt được Wi-Fi của router trong nhà nhưng đường truyền của nhà mạng bị đứt thì vẫn vào được mạng LAN nội bộ mà không ra được Internet. Ngược lại, điện thoại dùng 4G/5G vẫn có Internet dù không hề bắt Wi-Fi nào.",
   "type": "text"
  },
  {
   "text": "2. Thiết bị mạng thông dụng và cách phân biệt\nĐây là phần dễ nhầm nhất: modem lo đường truyền của nhà mạng, router nối các mạng khác nhau và định tuyến theo địa chỉ IP, switch nối các máy trong cùng LAN theo địa chỉ MAC, access point đưa thiết bị Wi-Fi vào LAN. Thiết bị gia đình thường gộp nhiều chức năng trong một hộp nên phải đọc kĩ đề hỏi chức năng nào.",
   "type": "text"
  },
  {
   "rows": [
    [
     "Thiết bị",
     "Chức năng cốt lõi",
     "Ví dụ / bẫy phân biệt"
    ],
    [
     "Card mạng (NIC)",
     "Phần cứng giúp máy tính kết nối mạng có dây hoặc không dây; mỗi card có địa chỉ MAC duy nhất.",
     "Laptop có card Wi-Fi và cổng mạng dây; MAC gắn với card mạng."
    ],
    [
     "Modem",
     "Điều chế và giải điều chế: chuyển tín hiệu số của máy tính thành tín hiệu truyền trên đường dây của nhà mạng và ngược lại.",
     "Modem cáp quang nối đường truyền nhà mạng vào nhà; modem không tự định tuyến giữa các mạng như router."
    ],
    [
     "Router (bộ định tuyến)",
     "Nối các mạng khác nhau, ví dụ LAN nhà/trường với Internet; chọn đường đi cho gói tin dựa trên địa chỉ IP.",
     "Router quyết định gói tin đi ra Internet hay ở lại mạng nội bộ."
    ],
    [
     "Switch (bộ chuyển mạch)",
     "Nối các thiết bị trong cùng mạng LAN bằng cáp; chuyển dữ liệu tới đúng cổng của máy đích dựa trên địa chỉ MAC.",
     "Switch phòng máy nối 30 máy học sinh với máy giáo viên."
    ],
    [
     "Hub (ngoài SGK, học để nhận biết)",
     "Thiết bị cũ nối các máy trong LAN nhưng phát dữ liệu tới mọi cổng, kém hiệu quả và kém an toàn hơn switch.",
     "Hub gửi một tệp cho một máy nhưng mọi máy cùng nhận được tín hiệu."
    ],
    [
     "Access Point (AP – điểm truy cập)",
     "Nối thiết bị không dây Wi-Fi vào mạng LAN có dây; mở rộng vùng phủ sóng Wi-Fi.",
     "AP treo ở hành lang giúp lớp học bắt Wi-Fi vào mạng trường; AP thường không định tuyến như router."
    ],
    [
     "Router Wi-Fi gia đình",
     "Thiết bị gộp: router + switch vài cổng + access point Wi-Fi + cấp IP tự động (DHCP), nhiều loại còn gộp cả modem.",
     "Hộp Wi-Fi ở nhà vừa phát sóng, vừa cắm dây cho máy bàn, vừa cấp địa chỉ IP."
    ],
    [
     "Máy chủ (server)",
     "Cung cấp dịch vụ, lưu trữ và chia sẻ tài nguyên cho các máy khách.",
     "Máy chủ tệp chứa giáo án dùng chung của tổ Tin học."
    ],
    [
     "Máy in mạng",
     "Máy in có card mạng, nối trực tiếp vào LAN để nhiều máy cùng in.",
     "Cả tổ in về một máy in đặt ở phòng tổ, không cần máy tính trung gian luôn bật."
    ],
    [
     "Tường lửa – firewall (ngoài SGK, học để nhận biết)",
     "Kiểm soát lưu lượng vào/ra theo quy tắc để bảo vệ mạng khỏi truy cập trái phép.",
     "Tường lửa chặn kết nối lạ từ Internet vào máy chủ nội bộ."
    ],
    [
     "Bộ lặp / mở rộng sóng (repeater, extender) (ngoài SGK, học để nhận biết)",
     "Thu sóng Wi-Fi yếu rồi phát lại để mở rộng vùng phủ, nhưng có thể làm giảm tốc độ.",
     "Đặt bộ mở rộng sóng ở cầu thang để phòng xa bắt được Wi-Fi."
    ],
    [
     "Cáp xoắn đôi UTP",
     "Cáp đồng gồm các cặp dây xoắn vào nhau, không có lớp chống nhiễu riêng; rẻ, phổ biến trong LAN.",
     "Dây mạng cắm từ switch tới máy học sinh thường là UTP."
    ],
    [
     "Cáp xoắn đôi STP",
     "Cáp xoắn đôi có thêm lớp chống nhiễu, dùng nơi nhiều nhiễu điện từ; đắt và cứng hơn UTP.",
     "Cáp chạy gần đường điện lớn trong nhà xưởng."
    ],
    [
     "Đầu nối RJ-45",
     "Đầu nối chuẩn của cáp xoắn đôi dùng trong mạng LAN.",
     "Đầu nhựa trong suốt 8 chân ở cuối dây mạng."
    ],
    [
     "Chuẩn CAT 5e / CAT 6",
     "Cấp chất lượng cáp xoắn đôi; CAT 6 hỗ trợ tốc độ và chống nhiễu tốt hơn CAT 5e.",
     "Nâng cấp phòng máy thường chọn cáp CAT 6."
    ],
    [
     "Cáp quang",
     "Truyền dữ liệu bằng ánh sáng qua lõi sợi thuỷ tinh; tốc độ cao, khoảng cách xa, không bị nhiễu điện từ.",
     "Đường truyền Internet về nhà, tuyến cáp quang biển nối các quốc gia."
    ],
    [
     "Cáp đồng trục (ngoài SGK, học để nhận biết)",
     "Cáp đồng có lớp bọc chống nhiễu, từng dùng cho mạng cũ và truyền hình cáp.",
     "Dây truyền hình cáp vào nhà là cáp đồng trục."
    ]
   ],
   "type": "table"
  },
  {
   "rows": [
    [
     "Phương tiện / kết nối",
     "Đặc điểm",
     "Ví dụ"
    ],
    [
     "Wi-Fi",
     "Kết nối không dây trong phạm vi LAN/WLAN, tiện lợi, tốc độ phụ thuộc chuẩn Wi-Fi, khoảng cách và vật cản.",
     "Laptop bắt Wi-Fi lớp học để vào mạng trường."
    ],
    [
     "Bluetooth",
     "Kết nối không dây tầm ngắn, tiêu thụ ít điện, nối thiết bị ngoại vi cá nhân.",
     "Kết nối tai nghe, chuột, loa với điện thoại; không dùng để thay mạng LAN của trường."
    ],
    [
     "Mạng di động 4G/5G",
     "Kết nối Internet qua trạm phát sóng của nhà mạng di động, phạm vi rộng, cần SIM và gói dữ liệu.",
     "Điện thoại ra đường vẫn vào Internet nhờ 5G."
    ],
    [
     "Hồng ngoại (ngoài SGK, học để nhận biết)",
     "Truyền không dây tầm rất ngắn, cần hướng thẳng hai thiết bị; nay ít dùng cho mạng máy tính.",
     "Điều khiển từ xa của ti vi dùng hồng ngoại."
    ],
    [
     "Chia sẻ Internet từ điện thoại (hotspot)",
     "Điện thoại phát Wi-Fi chia sẻ kết nối 4G/5G cho laptop, máy tính bảng.",
     "Mất Wi-Fi trường, giáo viên phát hotspot cho laptop trình chiếu."
    ],
    [
     "Kết nối thiết bị số qua Bluetooth",
     "Ghép đôi (pairing) hai thiết bị, xác nhận mã nếu có, rồi truyền tệp, phát âm thanh, chia sẻ màn hình tuỳ thiết bị.",
     "Ghép điện thoại với loa Bluetooth của lớp."
    ],
    [
     "Kết nối qua cáp USB / HDMI",
     "USB truyền dữ liệu, sạc, chia sẻ mạng; HDMI truyền hình ảnh và âm thanh lên màn hình, máy chiếu.",
     "Cắm laptop vào máy chiếu bằng cáp HDMI."
    ],
    [
     "Chia sẻ màn hình không dây",
     "Đưa hình ảnh điện thoại, laptop lên ti vi/màn hình qua Wi-Fi hoặc Bluetooth tuỳ công nghệ.",
     "Học sinh trình chiếu bài làm từ điện thoại lên ti vi lớp."
    ]
   ],
   "type": "table"
  },
  {
   "text": "⚠ Bẫy: Bốn thiết bị hay bị hoán đổi đáp án là modem – router – switch – access point. Nhớ theo câu hỏi: ra đường dây nhà mạng là modem; nối hai mạng khác nhau, chọn đường theo IP là router; nối máy trong cùng LAN theo MAC là switch; cho thiết bị Wi-Fi vào LAN là access point. Hộp Wi-Fi ở nhà làm được nhiều việc vì nó gộp nhiều thiết bị, không phải vì bốn khái niệm này giống nhau.",
   "type": "text"
  },
  {
   "text": "3. Giao thức mạng\nGiao thức mạng là tập hợp quy tắc quy định cách các thiết bị trao đổi dữ liệu: định dạng dữ liệu, địa chỉ, thứ tự gửi nhận, kiểm tra lỗi. Không có giao thức chung thì thiết bị không hiểu nhau, giống như hai người không có ngôn ngữ chung.",
   "type": "text"
  },
  {
   "rows": [
    [
     "Giao thức",
     "Dùng để làm gì",
     "Ví dụ / bẫy"
    ],
    [
     "TCP/IP",
     "Bộ giao thức nền tảng của Internet và hầu hết mạng hiện nay; không phải một giao thức đơn lẻ.",
     "Mọi thiết bị vào Internet đều dùng TCP/IP."
    ],
    [
     "IP",
     "Đánh địa chỉ và định tuyến gói tin từ máy gửi tới máy nhận qua nhiều mạng.",
     "Gói tin mang địa chỉ IP đích để router chọn đường đi."
    ],
    [
     "TCP",
     "Chia dữ liệu thành gói, bảo đảm truyền tin cậy, đúng thứ tự, gửi lại gói bị mất.",
     "Tải tệp, xem trang web cần dữ liệu đầy đủ, đúng thứ tự nên dùng TCP."
    ],
    [
     "UDP (ngoài SGK, học để nhận biết)",
     "Truyền nhanh, không bảo đảm gửi lại gói mất; hợp với dữ liệu thời gian thực chấp nhận mất một ít.",
     "Gọi video, phát trực tiếp: mất một khung hình vẫn tiếp tục, không chờ gửi lại."
    ],
    [
     "HTTP",
     "Truyền siêu văn bản: trình duyệt yêu cầu và nhận trang web từ máy chủ.",
     "Địa chỉ bắt đầu http:// là trang web truyền thường."
    ],
    [
     "HTTPS",
     "HTTP có mã hoá bảo mật nội dung truyền giữa trình duyệt và máy chủ.",
     "Đăng nhập, thanh toán phải dùng https://; HTTPS không bảo đảm trang web là thật, trang lừa đảo cũng có thể dùng HTTPS."
    ],
    [
     "FTP",
     "Truyền tệp giữa máy khách và máy chủ.",
     "Tải bộ cài, đưa tệp lên máy chủ lưu trữ bằng FTP."
    ],
    [
     "SMTP",
     "Gửi thư điện tử từ máy người dùng tới máy chủ thư và giữa các máy chủ thư.",
     "Bấm nút Gửi trong hộp thư là dùng SMTP."
    ],
    [
     "POP3",
     "Nhận thư điện tử, thường tải thư về máy rồi có thể xoá trên máy chủ.",
     "Tải thư về một máy tính để đọc ngoại tuyến."
    ],
    [
     "IMAP",
     "Nhận và đồng bộ thư điện tử trên máy chủ, xem cùng một hộp thư trên nhiều thiết bị.",
     "Đọc thư trên điện thoại, về nhà mở laptop vẫn thấy thư đã đọc."
    ],
    [
     "DNS",
     "Chuyển tên miền dễ nhớ thành địa chỉ IP để máy tính kết nối.",
     "Gõ tên miền trang trường, DNS tra ra địa chỉ IP của máy chủ."
    ],
    [
     "DHCP",
     "Cấp phát địa chỉ IP và thông tin mạng tự động cho thiết bị khi vào mạng.",
     "Điện thoại bắt Wi-Fi là tự có địa chỉ IP, không cần nhập tay."
    ]
   ],
   "type": "table"
  },
  {
   "text": "4. Địa chỉ IP, địa chỉ MAC, tên miền và URL\nMáy tính định vị nhau bằng địa chỉ. Địa chỉ MAC gắn với phần cứng card mạng, địa chỉ IP gắn với vị trí của thiết bị trong mạng, tên miền là tên dễ nhớ cho con người, DNS là hệ thống dịch tên miền thành địa chỉ IP.",
   "type": "text"
  },
  {
   "rows": [
    [
     "Nội dung",
     "Kiến thức cốt lõi",
     "Ví dụ / bẫy"
    ],
    [
     "Địa chỉ MAC",
     "Địa chỉ vật lí của card mạng, duy nhất cho mỗi card, thường viết dạng thập lục phân; switch dùng MAC để chuyển dữ liệu trong LAN.",
     "Hai laptop khác nhau có MAC khác nhau dù cùng bắt một Wi-Fi."
    ],
    [
     "Địa chỉ IP",
     "Địa chỉ logic của thiết bị trong mạng, dùng để định tuyến gói tin giữa các mạng; có thể thay đổi khi đổi mạng.",
     "Cùng một laptop ở nhà và ở trường nhận hai địa chỉ IP khác nhau."
    ],
    [
     "IPv4",
     "Địa chỉ 32 bit, viết thành 4 số thập phân từ 0 đến 255 cách nhau dấu chấm; tổng số khoảng 4,3 tỉ địa chỉ.",
     "192.168.1.10 là IPv4 hợp lệ; 192.168.1.300 sai vì 300 lớn hơn 255."
    ],
    [
     "IPv6",
     "Địa chỉ 128 bit, viết dạng thập lục phân ngăn bằng dấu hai chấm; số địa chỉ rất lớn, ra đời vì IPv4 cạn kiệt.",
     "Ví dụ dạng 2001:0db8:0000:0000:0000:0000:0000:0001; IPv6 dài hơn IPv4, không có nghĩa bản chất là nhanh hơn."
    ],
    [
     "IP riêng trong LAN",
     "Dải địa chỉ dùng nội bộ, không dùng trực tiếp trên Internet, ví dụ các dải bắt đầu 192.168 hoặc 10.",
     "Máy học sinh thường có IP dạng 192.168.1.x trong mạng trường."
    ],
    [
     "IP tĩnh",
     "Địa chỉ IP cố định do người quản trị gán, thường dùng cho máy chủ, máy in mạng.",
     "Máy in mạng giữ một IP cố định để các máy luôn tìm thấy."
    ],
    [
     "IP động",
     "Địa chỉ IP được DHCP cấp tự động, có thể thay đổi sau mỗi lần kết nối.",
     "Điện thoại hôm nay nhận 192.168.1.15, mai có thể nhận số khác."
    ],
    [
     "Cổng mặc định – gateway (ngoài SGK, học để nhận biết)",
     "Địa chỉ của router trong LAN, là lối ra để gói tin đi tới mạng khác và Internet.",
     "Máy tính gửi gói ra Internet qua gateway thường là 192.168.1.1."
    ],
    [
     "Tên miền",
     "Tên dễ nhớ thay cho địa chỉ IP của máy chủ, gồm các phần cách nhau dấu chấm.",
     "Tên miền của trang web trường dễ nhớ hơn dãy số IP."
    ],
    [
     "DNS",
     "Hệ thống tên miền: tra cứu, chuyển tên miền thành địa chỉ IP; DNS không lưu trữ trang web.",
     "DNS giống danh bạ: tra tên ra số, không chứa nội dung cuộc gọi."
    ],
    [
     "URL",
     "Địa chỉ đầy đủ của tài nguyên trên web gồm giao thức, tên miền và đường dẫn tới tài nguyên.",
     "https://truonghoc.edu.vn/tin-tuc/bai-1 gồm giao thức https, tên miền và đường dẫn."
    ],
    [
     "Trùng địa chỉ IP (ngoài SGK, học để nhận biết)",
     "Hai thiết bị cùng LAN dùng một IP sẽ xung đột, kết nối chập chờn hoặc mất mạng.",
     "Gán tay IP trùng với máy khác khiến cả hai máy lúc vào được mạng lúc không."
    ]
   ],
   "type": "table"
  },
  {
   "text": "5. Gói tin, băng thông và tốc độ truyền\nDữ liệu trên mạng không đi thành một khối nguyên vẹn mà được chia thành các gói tin. Băng thông cho biết khả năng truyền tối đa, còn tốc độ thực tế người dùng nhận được còn phụ thuộc nhiều yếu tố.",
   "type": "text"
  },
  {
   "rows": [
    [
     "Nội dung",
     "Kiến thức cốt lõi",
     "Ví dụ"
    ],
    [
     "Gói tin (packet)",
     "Đơn vị dữ liệu truyền trên mạng, gồm một phần dữ liệu kèm địa chỉ nơi gửi, nơi nhận và thông tin kiểm soát.",
     "Một bức ảnh được chia thành nhiều gói tin gửi qua mạng."
    ],
    [
     "Vì sao chia gói",
     "Truyền hiệu quả, nhiều người dùng chung đường truyền, gói nào lỗi chỉ gửi lại gói đó, các gói có thể đi đường khác nhau.",
     "Mất một gói của tệp tải xuống, máy chỉ yêu cầu gửi lại gói thiếu."
    ],
    [
     "Lắp ráp lại ở máy đích",
     "Máy nhận dựa vào thông tin kiểm soát để xếp các gói đúng thứ tự, khôi phục dữ liệu gốc.",
     "Video xem mượt dù các gói đến không đúng thứ tự gửi."
    ],
    [
     "Định tuyến gói tin",
     "Router đọc địa chỉ IP đích trên gói tin để chọn đường đi tiếp theo qua các mạng.",
     "Gói tin từ trường đi qua nhiều router mới tới máy chủ ở xa."
    ],
    [
     "Băng thông",
     "Lượng dữ liệu tối đa truyền được trong một đơn vị thời gian, đo bằng bit trên giây: Mbps, Gbps.",
     "Đường truyền 100 Mbps có băng thông tối đa 100 megabit mỗi giây."
    ],
    [
     "Bit và byte",
     "1 byte bằng 8 bit; băng thông thường tính bằng bit (b), dung lượng tệp tính bằng byte (B).",
     "Đường truyền 80 Mbps tải tối đa khoảng 10 MB mỗi giây vì 80 chia 8 bằng 10."
    ],
    [
     "Tốc độ thực tế",
     "Thường thấp hơn băng thông danh định do khoảng cách, vật cản, nhiễu, thiết bị yếu, nhiều người dùng chung.",
     "Giờ ra chơi cả lớp cùng vào Wi-Fi nên tải bài chậm hơn lúc ít người."
    ],
    [
     "Độ trễ – ping (ngoài SGK, học để nhận biết)",
     "Thời gian dữ liệu đi và về giữa hai máy, đo bằng mili giây; độ trễ cao gây giật khi gọi video, chơi trò chơi trực tuyến.",
     "Băng thông lớn nhưng ping cao vẫn làm cuộc gọi bị trễ tiếng."
    ],
    [
     "Tải xuống và tải lên",
     "Tải xuống là nhận dữ liệu về máy, tải lên là gửi dữ liệu từ máy đi; hai tốc độ có thể khác nhau.",
     "Xem video là tải xuống; nộp video bài tập lên mạng là tải lên."
    ],
    [
     "Chia sẻ băng thông",
     "Nhiều thiết bị dùng chung một đường truyền thì mỗi thiết bị chỉ nhận một phần băng thông.",
     "Một đường truyền dùng cho cả phòng máy 30 học sinh sẽ chậm khi mọi người cùng tải tệp."
    ]
   ],
   "type": "table"
  },
  {
   "text": "⚠ Bẫy: Đơn vị là bẫy tính toán quen thuộc. Băng thông ghi Mbps là megabit trên giây, dung lượng tệp ghi MB là megabyte. Muốn ước lượng thời gian tải, đổi về cùng đơn vị: nhân dung lượng MB với 8 ra megabit rồi chia cho tốc độ Mbps. Ví dụ tệp 80 MB trên đường truyền 80 Mbps cần ít nhất khoảng 8 giây trong điều kiện lí tưởng, không phải 1 giây.",
   "type": "text"
  },
  {
   "text": "6. Chia sẻ tài nguyên, kết nối thiết bị và xử lí sự cố cơ bản\nMạng chỉ thật sự hữu ích khi chia sẻ được tệp, máy in và đường truyền một cách có kiểm soát: cấp đúng quyền cho đúng người, đặt mật khẩu Wi-Fi, và biết kiểm tra từng bước khi mất kết nối.",
   "type": "text"
  },
  {
   "rows": [
    [
     "Việc",
     "Điểm cốt lõi",
     "Ví dụ / bẫy"
    ],
    [
     "Chia sẻ thư mục",
     "Chọn thư mục, mở Properties, mục Sharing, cấp quyền cho người dùng hoặc nhóm trong cùng mạng.",
     "Giáo viên chia sẻ thư mục bài tập cho máy học sinh trong phòng máy."
    ],
    [
     "Quyền Read",
     "Chỉ xem và sao chép nội dung, không sửa, không xoá được.",
     "Học sinh mở đề bài trong thư mục chia sẻ nhưng không sửa được đề."
    ],
    [
     "Quyền Change",
     "Đọc, thêm, sửa và xoá tệp trong thư mục chia sẻ.",
     "Nhóm học sinh cùng nộp và sửa bài trong thư mục của nhóm."
    ],
    [
     "Quyền Full Control",
     "Toàn quyền: đọc, sửa, xoá và thay đổi cả quyền truy cập của người khác.",
     "Chỉ cấp cho giáo viên quản lí, không cấp cho mọi học sinh."
    ],
    [
     "Thứ tự mức quyền",
     "Read thấp hơn Change, Change thấp hơn Full Control; cấp quyền vừa đủ cho công việc.",
     "Chỉ cần xem tài liệu thì cấp Read, không cấp Full Control."
    ],
    [
     "Chia sẻ máy in qua máy tính",
     "Máy in nối với một máy tính, các máy khác in qua máy đó; máy chủ in tắt thì không in được.",
     "Máy giáo viên tắt, học sinh gửi lệnh in sẽ không ra giấy."
    ],
    [
     "Chia sẻ máy in mạng độc lập",
     "Máy in nối thẳng vào LAN bằng cáp hoặc Wi-Fi, mọi máy in trực tiếp, không phụ thuộc một máy tính.",
     "Máy in ở phòng tổ luôn sẵn sàng cho cả tổ in."
    ],
    [
     "Mật khẩu và tên Wi-Fi (SSID)",
     "SSID là tên mạng Wi-Fi; mật khẩu mạnh giúp ngăn người lạ dùng mạng và truy cập thiết bị nội bộ.",
     "Đổi mật khẩu mặc định của router, không dùng ngày sinh dễ đoán."
    ],
    [
     "Kết nối máy tính bằng cáp",
     "Cắm cáp UTP đầu RJ-45 từ máy tới switch hoặc router; kiểm tra đèn báo cổng mạng.",
     "Máy bàn phòng máy cắm dây vào switch dưới bàn."
    ],
    [
     "Kết nối máy tính bằng Wi-Fi",
     "Chọn đúng SSID, nhập mật khẩu, kiểm tra cường độ sóng và vị trí đặt access point.",
     "Laptop ở góc lớp sóng yếu do xa AP và nhiều tường chắn."
    ],
    [
     "Kiểm tra khi mất Internet",
     "Kiểm tra theo thứ tự: cáp/sóng Wi-Fi, địa chỉ IP, router/modem, đường truyền nhà mạng, rồi mới tới máy chủ đích.",
     "Cả lớp mất mạng: kiểm tra modem và đường truyền trước khi cài lại từng máy."
    ],
    [
     "Khởi động lại modem/router",
     "Tắt nguồn, chờ ít phút, bật modem trước cho ổn định rồi bật router sau.",
     "Mạng chập chờn sau mưa bão thường ổn định lại sau khi khởi động đúng thứ tự."
    ]
   ],
   "type": "table"
  },
  {
   "rows": [
    [
     "Cặp hay nhầm",
     "Phân biệt nhanh",
     "Ví dụ"
    ],
    [
     "Router và switch",
     "Router nối các mạng khác nhau, định tuyến theo IP; switch nối máy trong cùng LAN theo MAC.",
     "Ra Internet qua router; máy học sinh trao đổi tệp trong phòng qua switch."
    ],
    [
     "Router và access point",
     "Router định tuyến giữa các mạng; AP đưa thiết bị Wi-Fi vào LAN, thường không định tuyến.",
     "Thêm AP ở tầng hai để phủ sóng, vẫn dùng một router chính ra Internet."
    ],
    [
     "Modem và router",
     "Modem chuyển đổi tín hiệu trên đường dây nhà mạng; router quản lí mạng nội bộ và chọn đường đi.",
     "Đứt cáp quang là việc của modem/đường truyền, không phải switch."
    ],
    [
     "LAN và WAN",
     "LAN phạm vi nhỏ, một tổ chức quản lí; WAN phạm vi rộng, nối nhiều LAN ở xa.",
     "Mạng trong trường là LAN; nối trường với Sở qua Internet là WAN."
    ],
    [
     "Wi-Fi và Internet",
     "Wi-Fi là cách kết nối không dây vào LAN; Internet là mạng toàn cầu bên ngoài.",
     "Bắt được Wi-Fi nhưng mất đường truyền vẫn không vào được Internet."
    ],
    [
     "Địa chỉ MAC và địa chỉ IP",
     "MAC là địa chỉ vật lí gắn với card mạng; IP là địa chỉ logic, thay đổi theo mạng đang nối.",
     "Đổi sang Wi-Fi khác, IP đổi nhưng MAC của laptop không đổi."
    ],
    [
     "DNS và máy chủ web",
     "DNS chỉ dịch tên miền thành IP; máy chủ web mới chứa và gửi nội dung trang web.",
     "DNS hỏng thì gõ tên miền không vào được dù máy chủ web vẫn chạy."
    ],
    [
     "SMTP và POP3/IMAP",
     "SMTP để gửi thư; POP3/IMAP để nhận thư.",
     "Gửi bài qua thư điện tử dùng SMTP, mở hộp thư đọc thư dùng IMAP."
    ],
    [
     "HTTP và HTTPS",
     "HTTPS là HTTP có mã hoá; HTTP truyền thường, dễ bị đọc trộm nội dung.",
     "Trang đăng nhập dùng HTTPS để bảo vệ mật khẩu trên đường truyền."
    ]
   ],
   "type": "table"
  },
  {
   "text": "Câu mẫu 1 (trắc nghiệm): Trong phòng máy, 30 máy tính học sinh nối cáp tới một thiết bị trung tâm. Khi máy số 5 gửi tệp cho máy số 20, thiết bị trung tâm chỉ chuyển dữ liệu tới đúng cổng của máy số 20 dựa trên địa chỉ MAC. Thiết bị trung tâm đó là gì?\nA. Modem.\nB. Switch.\nC. Access Point.\nD. Router.\nĐáp án: B\n– A sai: modem chuyển đổi tín hiệu trên đường dây của nhà mạng để ra Internet, không chuyển dữ liệu giữa các máy trong phòng theo MAC.\n– B đúng: switch nối các máy trong cùng LAN và chuyển dữ liệu tới đúng cổng dựa trên địa chỉ MAC của máy đích.\n– C sai: access point phục vụ kết nối không dây Wi-Fi, trong khi các máy ở đây nối bằng cáp.\n– D sai: router nối các mạng khác nhau và định tuyến dựa trên địa chỉ IP, không phải thiết bị chuyển dữ liệu trong cùng LAN theo MAC.",
   "type": "text"
  },
  {
   "text": "Câu mẫu 2 (đúng/sai): Nhà một học sinh có đường cáp quang của nhà mạng, một hộp thiết bị gộp modem và router Wi-Fi. Điện thoại bắt Wi-Fi của hộp này, laptop cắm cáp vào hộp. Xét các nhận định sau:\na) Điện thoại và laptop đang cùng thuộc mạng LAN của gia đình.\nb) Khi học sinh gõ tên miền của trang học tập, DNS giúp chuyển tên miền thành địa chỉ IP của máy chủ.\nc) Địa chỉ IP của điện thoại trong mạng nhà là địa chỉ vật lí gắn cố định với card mạng, không bao giờ thay đổi.\nd) Nếu đường cáp quang bị đứt, điện thoại vẫn có thể bắt Wi-Fi nhưng không vào được Internet.\nĐáp án: a Đúng, b Đúng, c Sai, d Đúng\n– a Đúng: cả hai thiết bị kết nối vào cùng thiết bị trung tâm trong nhà, tạo thành mạng cục bộ LAN, một máy qua Wi-Fi và một máy qua cáp.\n– b Đúng: DNS là hệ thống tên miền, dịch tên dễ nhớ thành địa chỉ IP để máy kết nối tới máy chủ.\n– c Sai: địa chỉ IP là địa chỉ logic, do DHCP cấp và có thể thay đổi; địa chỉ vật lí gắn với card mạng là địa chỉ MAC.\n– d Đúng: Wi-Fi chỉ là kết nối vào LAN; mất đường truyền của nhà mạng thì LAN vẫn còn nhưng không ra được Internet.",
   "type": "text"
  },
  {
   "text": "Checklist tự kiểm — Phần 7\n☐ Tôi phân biệt được LAN, WLAN, WAN và Internet, kèm ví dụ trong trường học.\n☐ Tôi phân biệt được kiến trúc khách – chủ và ngang hàng.\n☐ Tôi phân biệt chắc modem, router, switch, access point theo chức năng và theo IP/MAC.\n☐ Tôi biết card mạng, địa chỉ MAC, cáp UTP/STP, đầu RJ-45, CAT 5e/CAT 6 và cáp quang truyền bằng ánh sáng.\n☐ Tôi phân biệt được Wi-Fi, Bluetooth, 4G/5G và biết có Wi-Fi chưa chắc có Internet.\n☐ Tôi nêu được vai trò của TCP/IP, HTTP/HTTPS, FTP, SMTP, POP3, IMAP, DNS, DHCP.\n☐ Tôi nhớ IPv4 gồm 32 bit, 4 số 0–255; IPv6 gồm 128 bit viết dạng thập lục phân.\n☐ Tôi phân biệt được địa chỉ MAC, địa chỉ IP, tên miền, DNS và URL.\n☐ Tôi giải thích được gói tin, vì sao chia gói và cách lắp ráp lại ở máy đích.\n☐ Tôi đổi được bit và byte khi tính thời gian tải, và phân biệt băng thông với tốc độ thực tế.\n☐ Tôi biết chia sẻ thư mục, máy in và thứ tự quyền Read, Change, Full Control.\n☐ Tôi biết các bước kiểm tra cơ bản khi mất kết nối mạng.",
   "type": "text"
  }
 ]
};
export default data;
