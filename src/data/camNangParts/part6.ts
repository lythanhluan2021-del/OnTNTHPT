// Cẩm nang chi tiết Phần 6 — tải lười khi mở phần.
import type { CamNangPartData } from "@/data/camNang";
const data: CamNangPartData = {
 "starRows": [
  [
   "★ Điểm kiến thức",
   "Mức ưu tiên ôn"
  ],
  [
   "Khái niệm và đặc trưng AI",
   "Nền tảng của cả phần"
  ],
  [
   "Xử lí ngôn ngữ tự nhiên, chatbot, trợ lí ảo",
   "Hay ra nhất trong các nhánh AI"
  ],
  [
   "Học máy (machine learning)",
   "Nhớ: học máy là nhánh của AI"
  ],
  [
   "Thị giác máy tính, nhận dạng",
   "Ra đều"
  ],
  [
   "Robot, hệ chuyên gia, cảm biến",
   "Nhớ ASIMO của Honda, MYCIN"
  ],
  [
   "Ứng dụng AI (y tế, giáo dục, giao thông...)",
   "Ra đều"
  ],
  [
   "AI hẹp/yếu – AI rộng/mạnh",
   "Học nhận biết"
  ],
  [
   "AI tạo sinh",
   "Xu hướng tăng — nắm khái niệm"
  ],
  [
   "Cảnh báo đạo đức, an ninh AI",
   "Ít ra"
  ],
  [
   "John McCarthy, Dartmouth, Turing",
   "Rất ít ra — không cần học thuộc năm tháng"
  ]
 ],
 "blocks": [
  {
   "text": "1. Khái niệm, đặc trưng và phân loại trí tuệ nhân tạo\nTrí tuệ nhân tạo (AI – Artificial Intelligence) là lĩnh vực nghiên cứu chế tạo máy móc, phần mềm có khả năng thực hiện những công việc đòi hỏi trí tuệ của con người như học, suy luận, nhận thức, hiểu ngôn ngữ và giải quyết vấn đề. Khi gặp một tình huống trong đề, đừng chỉ nhìn vào việc máy chạy nhanh hay tự động: hãy tìm dấu hiệu máy học từ dữ liệu, nhận biết mẫu, suy luận hoặc thích ứng với tình huống mới.",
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
     "Khái niệm AI",
     "Ngành khoa học nghiên cứu chế tạo máy móc có khả năng thực hiện các công việc trí tuệ của con người: suy luận, khái quát hoá, ra quyết định.",
     "Hệ thống nhận dạng khuôn mặt để mở khoá điện thoại."
    ],
    [
     "Thuật ngữ AI",
     "Thuật ngữ trí tuệ nhân tạo do John McCarthy đề xuất năm 1955; hội nghị Dartmouth năm 1956 được coi là mốc khai sinh lĩnh vực này.",
     "Đề nhắc McCarthy hoặc Dartmouth là đang hỏi về lịch sử AI."
    ],
    [
     "Khả năng học",
     "Máy cải thiện kết quả nhờ dữ liệu, kinh nghiệm hoặc phản hồi, thay vì chỉ làm đúng một chương trình cố định.",
     "Ứng dụng gợi ý video càng dùng càng đúng sở thích của từng người."
    ],
    [
     "Khả năng suy luận",
     "Từ dữ kiện và tri thức đã biết, máy rút ra kết luận mới.",
     "Hệ chuyên gia MYCIN suy luận để hỗ trợ chẩn đoán bệnh nhiễm khuẩn."
    ],
    [
     "Khả năng nhận thức",
     "Máy thu nhận thông tin từ môi trường qua cảm biến, camera, micro rồi hiểu thông tin đó.",
     "Xe tự hành dùng camera và cảm biến để nhận biết người đi bộ."
    ],
    [
     "Hiểu ngôn ngữ",
     "Máy hiểu và tạo ra ngôn ngữ tự nhiên của con người ở dạng chữ hoặc tiếng nói.",
     "Trợ lí ảo hiểu câu lệnh “nhắc tôi học bài lúc 19 giờ”."
    ],
    [
     "Giải quyết vấn đề",
     "Máy tìm cách đạt mục tiêu trong điều kiện có nhiều lựa chọn hoặc ràng buộc.",
     "Ứng dụng bản đồ tìm tuyến đường tránh đoạn đang ùn tắc."
    ],
    [
     "AI hẹp / AI yếu (ANI)",
     "Chỉ làm tốt một nhiệm vụ hoặc một nhóm nhiệm vụ cụ thể trong phạm vi đã huấn luyện.",
     "Chương trình chơi cờ, nhận dạng biển số, lọc thư rác."
    ],
    [
     "AI rộng / AI mạnh (AGI)",
     "Trí tuệ ngang con người ở nhiều lĩnh vực, học và chuyển giao kiến thức linh hoạt như người; hiện chưa đạt được.",
     "Một máy tự học mọi môn, tự hiểu mọi tình huống như học sinh giỏi toàn diện vẫn là mục tiêu tương lai."
    ],
    [
     "Bài kiểm tra Turing",
     "Máy được coi là thể hiện trí tuệ nếu người hỏi, qua trao đổi, không phân biệt được mình đang nói với máy hay với người.",
     "Người chấm trò chuyện qua màn hình và không nhận ra đầu bên kia là máy."
    ],
    [
     "AI khác tự động hoá thường",
     "Tự động hoá thường lặp lại quy tắc cố định; AI có thêm học, nhận biết mẫu hoặc suy luận để xử lí tình huống thay đổi.",
     "Đèn giao thông đổi màu theo chu kì cố định là tự động hoá; đèn tự điều chỉnh theo lưu lượng xe nhờ cảm biến và học dữ liệu mới gần với AI."
    ],
    [
     "Dữ liệu là nền tảng của nhiều hệ AI",
     "Nhiều hệ AI hiện nay học từ lượng lớn dữ liệu; dữ liệu càng đầy đủ, đúng và đa dạng thì kết quả càng đáng tin.",
     "Muốn nhận dạng chữ viết tay tốt, hệ thống cần nhiều mẫu chữ của nhiều người."
    ],
    [
     "AI không đồng nghĩa với robot",
     "AI là phần trí tuệ/phần mềm; robot là máy có cơ cấu cơ khí để cảm nhận và hành động trong thế giới thật. Robot có thể dùng AI hoặc chỉ chạy theo chương trình cố định.",
     "Chatbot trên điện thoại là AI nhưng không phải robot; cánh tay máy lặp một động tác cố định là robot nhưng chưa chắc có AI."
    ]
   ],
   "type": "table"
  },
  {
   "text": "⚠ Bẫy: Thấy máy làm việc tự động, nhanh hoặc chính xác chưa đủ kết luận đó là AI. Máy tính bỏ túi cộng rất nhanh, máy in in đúng tài liệu, đèn giao thông đổi màu theo giờ cài sẵn đều là chương trình/quy tắc cố định. Dấu hiệu mạnh của AI là học từ dữ liệu, nhận dạng mẫu, hiểu ngôn ngữ, suy luận hoặc thích ứng khi dữ liệu đầu vào thay đổi.",
   "type": "text"
  },
  {
   "text": "2. Các nhánh chính của AI và quan hệ giữa chúng\nAI là lĩnh vực rộng. Học máy là một nhánh của AI; học sâu là một nhánh của học máy. Xử lí ngôn ngữ tự nhiên và thị giác máy tính là các hướng ứng dụng/kĩ thuật quan trọng, thường dùng học máy và học sâu bên trong. Hệ chuyên gia và robot là những hướng cổ điển nhưng vẫn hay được hỏi qua ví dụ MYCIN, ASIMO.",
   "type": "text"
  },
  {
   "rows": [
    [
     "Nhánh / hướng",
     "Làm gì",
     "Ví dụ / dấu hiệu nhận biết"
    ],
    [
     "Học máy (Machine Learning)",
     "Máy học quy luật/mẫu từ dữ liệu để dự đoán hoặc ra quyết định với dữ liệu mới, thay vì lập trình sẵn mọi quy tắc.",
     "Học từ nhiều thư đã gắn nhãn để phân loại thư mới là thư rác hay thư thường."
    ],
    [
     "Học sâu (Deep Learning)",
     "Nhánh của học máy dùng mạng nơ-ron nhiều lớp, học đặc trưng phức tạp từ dữ liệu lớn như ảnh, tiếng nói, văn bản.",
     "Nhận dạng khuôn mặt trong ảnh đông người; dịch giọng nói thành văn bản."
    ],
    [
     "Mạng nơ-ron nhân tạo",
     "Mô hình gồm nhiều nút xử lí liên kết với nhau, lấy cảm hứng từ cách nơ-ron thần kinh liên kết; là nền tảng của học sâu.",
     "Nhiều lớp nút biến các điểm ảnh thành đặc trưng như cạnh, mắt, khuôn mặt."
    ],
    [
     "Xử lí ngôn ngữ tự nhiên (NLP)",
     "Giúp máy hiểu, phân tích, tạo ra ngôn ngữ của con người ở dạng văn bản hoặc tiếng nói.",
     "Dịch tự động, tóm tắt văn bản, chatbot trả lời câu hỏi."
    ],
    [
     "Thị giác máy tính (Computer Vision)",
     "Giúp máy thu nhận, phân tích và hiểu hình ảnh, video.",
     "Camera đếm số xe qua cổng trường; điện thoại nhận dạng khuôn mặt."
    ],
    [
     "Nhận dạng tiếng nói",
     "Chuyển tiếng nói thành văn bản hoặc lệnh để máy xử lí; thường kết hợp với NLP.",
     "Đọc chính tả, điện thoại ghi lại thành chữ."
    ],
    [
     "Tổng hợp tiếng nói",
     "Chuyển văn bản thành giọng đọc.",
     "Chức năng đọc đề bài, đọc sách điện tử thành tiếng."
    ],
    [
     "Hệ chuyên gia",
     "Hệ thống dùng cơ sở tri thức và luật suy luận của chuyên gia để tư vấn, chẩn đoán trong một lĩnh vực hẹp.",
     "MYCIN hỗ trợ chẩn đoán bệnh nhiễm khuẩn và gợi ý kháng sinh."
    ],
    [
     "Robot thông minh",
     "Robot kết hợp cảm biến, cơ cấu chấp hành và chương trình/AI để cảm nhận môi trường rồi hành động.",
     "ASIMO của Honda đi lại, nhận biết và tương tác với con người."
    ],
    [
     "AI tạo sinh (Generative AI)",
     "Tạo nội dung mới như văn bản, hình ảnh, âm thanh, mã lệnh dựa trên mẫu học được từ dữ liệu.",
     "Nhập mô tả, hệ thống tạo một bức tranh hoặc đoạn văn mới."
    ],
    [
     "Hệ gợi ý",
     "Phân tích hành vi, sở thích để đề xuất nội dung/sản phẩm phù hợp từng người; thường dùng học máy.",
     "Sàn thương mại điện tử gợi ý sách dựa trên sách đã xem."
    ],
    [
     "Ra quyết định / tối ưu",
     "Tìm phương án tốt trong nhiều lựa chọn có ràng buộc.",
     "Sắp xếp lịch giao hàng sao cho quãng đường ngắn và đúng giờ."
    ]
   ],
   "type": "table"
  },
  {
   "rows": [
    [
     "Phân biệt",
     "Ý chính",
     "Ví dụ"
    ],
    [
     "AI và học máy",
     "AI là lĩnh vực rộng; học máy chỉ là một nhánh của AI. Không phải mọi AI đều là học máy.",
     "Hệ chuyên gia dùng luật suy luận là AI nhưng không nhất thiết học từ dữ liệu như học máy."
    ],
    [
     "Học máy và học sâu",
     "Học sâu là tập con của học máy, dùng mạng nơ-ron nhiều lớp và thường cần dữ liệu lớn, máy tính mạnh.",
     "Phân loại thư rác bằng đặc trưng đơn giản là học máy; nhận dạng ảnh phức tạp bằng mạng nhiều lớp là học sâu."
    ],
    [
     "Học có giám sát (ngoài SGK, học để nhận biết)",
     "Học từ dữ liệu đã có nhãn/đáp án đúng để dự đoán cho dữ liệu mới.",
     "Học từ ảnh đã gắn nhãn “mèo/chó” rồi phân loại ảnh mới."
    ],
    [
     "Học không giám sát (ngoài SGK, học để nhận biết)",
     "Tìm nhóm hoặc mẫu ẩn trong dữ liệu chưa gắn nhãn.",
     "Gom khách hàng thành các nhóm có thói quen mua sắm giống nhau."
    ],
    [
     "Học tăng cường (ngoài SGK, học để nhận biết)",
     "Học bằng thử – sai và phần thưởng/phạt để chọn hành động tốt hơn.",
     "Chương trình chơi cờ tự đấu nhiều ván, thắng được thưởng nên dần chơi giỏi hơn."
    ],
    [
     "Huấn luyện và suy luận/dự đoán (ngoài SGK, học để nhận biết)",
     "Huấn luyện là giai đoạn học từ dữ liệu; khi dùng thật, mô hình áp dụng điều đã học để cho kết quả.",
     "Trước khi mở khoá bằng khuôn mặt, hệ thống đã học đặc điểm khuôn mặt chủ máy."
    ],
    [
     "Dữ liệu huấn luyện lệch",
     "Nếu dữ liệu học thiếu đa dạng hoặc sai, mô hình dễ cho kết quả thiên lệch, sai với nhóm ít xuất hiện trong dữ liệu.",
     "Hệ nhận dạng giọng nói học chủ yếu một giọng vùng miền nên nghe kém giọng vùng khác."
    ],
    [
     "Mô hình ngôn ngữ lớn – LLM (ngoài SGK, học để nhận biết)",
     "Mô hình học sâu huấn luyện trên lượng văn bản rất lớn để hiểu và tạo ngôn ngữ; là nền tảng của nhiều chatbot hiện nay.",
     "Chatbot trả lời, viết đoạn văn, giải thích bài học bằng ngôn ngữ tự nhiên."
    ],
    [
     "Prompt – câu lệnh cho AI tạo sinh (ngoài SGK, học để nhận biết)",
     "Yêu cầu người dùng nhập vào để định hướng nội dung AI tạo ra; prompt rõ, có bối cảnh và tiêu chí thì kết quả thường tốt hơn.",
     "“Viết đoạn văn 120 chữ về bảo vệ môi trường cho học sinh lớp 12, giọng trang trọng.”"
    ]
   ],
   "type": "table"
  },
  {
   "text": "⚠ Bẫy: Ba cặp hay bị đảo ngược trong đề là AI – học máy – học sâu (AI rộng nhất, học sâu hẹp nhất), AI – robot (phần mềm trí tuệ khác máy cơ khí), và nhận dạng tiếng nói – tổng hợp tiếng nói (nghe thành chữ khác đọc chữ thành tiếng). Gặp phương án nói “học máy bao gồm AI” hoặc “mọi robot đều là AI” thì thường sai.",
   "type": "text"
  },
  {
   "text": "3. Xử lí ngôn ngữ tự nhiên, chatbot và trợ lí ảo\nĐây là hướng gắn trực tiếp với đời sống học sinh: dịch, tóm tắt, hỏi đáp, ra lệnh bằng giọng nói. Cần phân biệt máy hiểu ngôn ngữ với việc máy chỉ phát lại câu trả lời cài sẵn theo từ khoá.",
   "type": "text"
  },
  {
   "rows": [
    [
     "Ứng dụng NLP",
     "Máy làm gì",
     "Ví dụ"
    ],
    [
     "Chatbot",
     "Trò chuyện, trả lời câu hỏi, hỗ trợ người dùng bằng văn bản hoặc tiếng nói.",
     "Chatbot của thư viện trả lời giờ mở cửa, hướng dẫn mượn sách."
    ],
    [
     "Trợ lí ảo",
     "Nhận lệnh, hiểu ý định rồi thực hiện việc như đặt nhắc, tra cứu, điều khiển thiết bị.",
     "“Nhắc tôi nộp bài lúc 20 giờ” và điện thoại tạo lời nhắc."
    ],
    [
     "Dịch máy",
     "Chuyển văn bản/tiếng nói từ ngôn ngữ này sang ngôn ngữ khác.",
     "Dịch đoạn tiếng Anh trong sách sang tiếng Việt."
    ],
    [
     "Tóm tắt văn bản",
     "Rút ý chính của văn bản dài thành bản ngắn hơn.",
     "Tóm tắt bài báo dài thành 5 ý chính để ôn tập."
    ],
    [
     "Phân tích cảm xúc (ngoài SGK, học để nhận biết)",
     "Nhận biết thái độ tích cực, tiêu cực, trung lập trong bình luận, đánh giá.",
     "Cửa hàng thống kê bình luận khen/chê về sản phẩm."
    ],
    [
     "Trích xuất thông tin (ngoài SGK, học để nhận biết)",
     "Tìm tên người, ngày, địa điểm, số liệu quan trọng trong văn bản.",
     "Từ thông báo họp, máy trích ra ngày, giờ, địa điểm."
    ],
    [
     "Hỏi đáp / tìm kiếm ngữ nghĩa",
     "Hiểu ý câu hỏi để tìm câu trả lời phù hợp, không chỉ khớp từ khoá.",
     "Hỏi “làm sao đổi mật khẩu” vẫn tìm đúng hướng dẫn dù tài liệu viết “thay đổi mật khẩu”."
    ],
    [
     "Kiểm tra chính tả, gợi ý viết",
     "Phát hiện lỗi, gợi ý từ/câu diễn đạt tốt hơn theo ngữ cảnh.",
     "Gõ thiếu dấu, phần mềm gợi ý từ đúng."
    ],
    [
     "Nhận dạng tiếng nói",
     "Nghe và chuyển lời nói thành văn bản/lệnh.",
     "Học sinh đọc câu trả lời, máy ghi thành chữ."
    ],
    [
     "Tổng hợp tiếng nói",
     "Đọc văn bản thành giọng nói.",
     "Đọc đề bài cho học sinh khiếm thị."
    ],
    [
     "Chatbot theo luật cố định",
     "Chỉ trả lời theo kịch bản/từ khoá cài sẵn, gặp câu ngoài kịch bản dễ trả lời sai hoặc không hiểu.",
     "Bấm số 1 để nghe giờ mở cửa, bấm số 2 để gặp nhân viên."
    ],
    [
     "Chatbot dùng AI",
     "Hiểu ý định, ngữ cảnh hội thoại và tạo câu trả lời linh hoạt hơn.",
     "Hỏi nối tiếp “còn ngày mai thì sao?” chatbot vẫn hiểu đang hỏi giờ mở cửa."
    ]
   ],
   "type": "table"
  },
  {
   "text": "4. Thị giác máy tính, hệ chuyên gia, robot và cảm biến\nThị giác máy tính xử lí ảnh/video; hệ chuyên gia suy luận từ tri thức chuyên gia; robot cảm nhận bằng cảm biến và hành động bằng cơ cấu chấp hành. Ba hướng này thường xuất hiện qua tình huống thực tế chứ không chỉ hỏi định nghĩa.",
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
     "Nhận dạng khuôn mặt",
     "Xác định hoặc xác thực danh tính từ đặc điểm khuôn mặt trong ảnh/video.",
     "Mở khoá điện thoại, điểm danh bằng khuôn mặt."
    ],
    [
     "Nhận dạng vật thể",
     "Tìm và gọi tên vật thể trong ảnh, thường kèm vị trí của vật.",
     "Camera giao thông nhận biết ô tô, xe máy, người đi bộ."
    ],
    [
     "Phân loại ảnh",
     "Gán cả bức ảnh vào một nhóm.",
     "Ảnh chụp lá cây được xếp vào nhóm lá bị bệnh hay lá khoẻ."
    ],
    [
     "Nhận dạng chữ viết / OCR",
     "Chuyển chữ trong ảnh, tài liệu quét thành văn bản sửa được.",
     "Chụp trang sách, máy chuyển thành đoạn văn bản."
    ],
    [
     "Nhận dạng biển số, mã vạch, mã QR",
     "Đọc kí tự/mã trong ảnh để tra cứu, kiểm soát ra vào.",
     "Cổng bãi xe tự đọc biển số khi xe vào."
    ],
    [
     "Giám sát an ninh bằng camera AI",
     "Phát hiện chuyển động bất thường, người lạ, vật bỏ quên rồi cảnh báo.",
     "Camera báo khi có người vào khu vực cấm sau giờ học."
    ],
    [
     "Hệ chuyên gia – cơ sở tri thức",
     "Chứa tri thức, luật của chuyên gia trong một lĩnh vực hẹp.",
     "Luật dạng “nếu sốt cao và ho khan thì cân nhắc khả năng …”."
    ],
    [
     "Hệ chuyên gia – máy suy luận",
     "Áp dụng luật lên dữ kiện người dùng cung cấp để rút kết luận, tư vấn.",
     "Nhập triệu chứng, hệ gợi ý bệnh có thể mắc và hướng xử lí."
    ],
    [
     "MYCIN",
     "Hệ chuyên gia kinh điển hỗ trợ chẩn đoán bệnh nhiễm khuẩn.",
     "Đề nhắc MYCIN là đang nói về hệ chuyên gia trong y tế."
    ],
    [
     "Cảm biến",
     "Thu nhận thông tin môi trường: ánh sáng, nhiệt độ, khoảng cách, chuyển động, âm thanh.",
     "Robot tránh vật cản nhờ cảm biến khoảng cách."
    ],
    [
     "Cơ cấu chấp hành",
     "Bộ phận thực hiện hành động: động cơ, cánh tay máy, bánh xe, loa.",
     "Cánh tay robot gắp sản phẩm đặt vào hộp."
    ],
    [
     "ASIMO",
     "Robot hình người của Honda, biết đi lại và tương tác với con người.",
     "Đề hỏi ASIMO của hãng nào: Honda."
    ],
    [
     "Robot trong sản xuất",
     "Lắp ráp, hàn, sơn, kiểm tra sản phẩm với độ chính xác và tốc độ cao, làm việc ở nơi nguy hiểm.",
     "Cánh tay robot hàn thân xe trong nhà máy ô tô."
    ],
    [
     "Robot không phải lúc nào cũng có AI",
     "Robot chỉ lặp chương trình cố định thì là tự động hoá; robot học, nhận biết và thích ứng mới thể hiện AI rõ.",
     "Máy gắp đặt lặp đúng một vị trí khác robot tự tìm vật rơi ở vị trí bất kì."
    ]
   ],
   "type": "table"
  },
  {
   "text": "5. Ứng dụng AI trong các lĩnh vực\nKhi đề cho một tình huống, hãy xác định AI đang giúp việc gì: nhận biết, dự đoán, gợi ý, tạo nội dung hay điều khiển. Cùng một lĩnh vực có thể dùng nhiều nhánh AI khác nhau.",
   "type": "text"
  },
  {
   "rows": [
    [
     "Lĩnh vực",
     "AI hỗ trợ việc gì",
     "Ví dụ cụ thể"
    ],
    [
     "Giáo dục",
     "Cá nhân hoá học tập, chấm bài, gợi ý bài luyện theo điểm yếu, trợ lí học tập.",
     "Học sinh yếu phần mạng được gợi ý thêm bài về router, switch."
    ],
    [
     "Y tế",
     "Hỗ trợ chẩn đoán hình ảnh, phân tích hồ sơ, gợi ý phác đồ, theo dõi bệnh nhân.",
     "AI khoanh vùng bất thường trên ảnh X-quang để bác sĩ kiểm tra lại."
    ],
    [
     "Giao thông",
     "Xe tự hành, điều tiết đèn tín hiệu, dự báo ùn tắc, nhận dạng biển số.",
     "Bản đồ cảnh báo đoạn đường sắp kẹt xe."
    ],
    [
     "Sản xuất",
     "Kiểm tra lỗi sản phẩm bằng camera, dự báo hỏng máy, robot lắp ráp.",
     "Camera phát hiện chai nước đóng nắp lệch trên dây chuyền."
    ],
    [
     "Nông nghiệp",
     "Nhận biết sâu bệnh qua ảnh lá, dự báo thời tiết, tưới tiêu thông minh.",
     "Chụp lá lúa, ứng dụng gợi ý bệnh và cách xử lí."
    ],
    [
     "Tài chính – ngân hàng",
     "Phát hiện giao dịch gian lận, chấm điểm tín dụng, chatbot chăm sóc khách hàng.",
     "Thẻ bị dùng ở nơi lạ bất thường, ngân hàng cảnh báo ngay."
    ],
    [
     "Thương mại – dịch vụ",
     "Gợi ý sản phẩm, dự báo nhu cầu, chăm sóc khách hàng tự động.",
     "Trang bán sách gợi ý cuốn cùng chủ đề với sách đã mua."
    ],
    [
     "An ninh",
     "Nhận dạng khuôn mặt, phát hiện hành vi bất thường, lọc nội dung độc hại.",
     "Hệ thống báo khi tài khoản đăng nhập từ thiết bị lạ."
    ],
    [
     "Đời sống – nhà thông minh",
     "Trợ lí ảo, điều khiển đèn, điều hoà, thiết bị theo thói quen.",
     "Nói “tắt đèn phòng khách”, hệ thống thực hiện."
    ],
    [
     "Giải trí – truyền thông",
     "Gợi ý phim/nhạc, tạo phụ đề, dịch, tạo hình ảnh và âm thanh.",
     "Video tự có phụ đề tiếng Việt nhờ nhận dạng tiếng nói rồi dịch."
    ],
    [
     "Môi trường",
     "Dự báo thiên tai, theo dõi cháy rừng, phân tích ảnh vệ tinh.",
     "Ảnh vệ tinh giúp phát hiện khu vực rừng bị chặt phá."
    ],
    [
     "Hỗ trợ người khuyết tật",
     "Đọc màn hình, chuyển tiếng nói thành chữ, nhận dạng vật cản.",
     "Người khiếm thị nghe điện thoại đọc nội dung trang web."
    ]
   ],
   "type": "table"
  },
  {
   "text": "6. AI tạo sinh, giới hạn và cảnh báo khi sử dụng AI\nAI tạo sinh tạo nội dung mới nhưng không tự bảo đảm nội dung đúng. AI nói chung mạnh ở nhận biết mẫu và xử lí dữ liệu lớn, nhưng yếu ở hiểu biết thực sự, trách nhiệm và phán đoán đạo đức như con người.",
   "type": "text"
  },
  {
   "rows": [
    [
     "Nội dung",
     "Kiến thức cốt lõi",
     "Ví dụ / cách xử lí đúng"
    ],
    [
     "AI tạo sinh tạo gì",
     "Tạo văn bản, hình ảnh, âm thanh, video, mã lệnh mới dựa trên mẫu học từ dữ liệu.",
     "Nhập mô tả cảnh trường học, AI vẽ một bức tranh mới."
    ],
    [
     "AI tạo sinh không sao chép nguyên xi",
     "Nội dung tạo ra là tổ hợp mới theo mẫu đã học, nhưng vẫn có thể giống tác phẩm có bản quyền.",
     "Dùng ảnh AI tạo vẫn cần kiểm tra quyền sử dụng trước khi đăng."
    ],
    [
     "Ảo giác của AI (ngoài SGK, học để nhận biết)",
     "AI có thể bịa thông tin, nguồn, số liệu nhưng trình bày rất tự tin, mạch lạc.",
     "Chatbot nêu tên một cuốn sách không tồn tại; phải tra cứu lại nguồn gốc."
    ],
    [
     "Phụ thuộc dữ liệu huấn luyện",
     "Dữ liệu sai, cũ hoặc lệch làm kết quả sai, thiên lệch.",
     "Dữ liệu tuyển dụng trong quá khứ thiên vị một nhóm người khiến AI gợi ý thiên vị."
    ],
    [
     "Thiếu hiểu biết và ý thức thật",
     "AI xử lí mẫu thống kê, không hiểu thế giới và không có ý thức, cảm xúc như con người.",
     "Chatbot nói “tôi buồn” chỉ là tạo câu chữ theo mẫu, không phải cảm xúc thật."
    ],
    [
     "Quyền riêng tư dữ liệu",
     "Dữ liệu cá nhân đưa vào hệ AI có thể bị lưu, lộ hoặc dùng sai mục đích.",
     "Không dán mật khẩu, số căn cước, hồ sơ bệnh án vào chatbot lạ."
    ],
    [
     "An ninh và lừa đảo",
     "AI có thể giả giọng, giả mặt (deepfake), tạo tin giả, thư lừa đảo tinh vi.",
     "Cuộc gọi giả giọng người thân xin chuyển tiền: phải gọi lại số quen để kiểm chứng."
    ],
    [
     "Đạo đức và công bằng",
     "Quyết định của AI có thể gây thiệt hại, phân biệt đối xử nếu dữ liệu và tiêu chí không công bằng.",
     "AI chấm hồ sơ loại bỏ ứng viên vì tiêu chí ẩn không liên quan năng lực."
    ],
    [
     "Trách nhiệm con người",
     "Con người vẫn chịu trách nhiệm kiểm chứng và quyết định cuối cùng, nhất là y tế, pháp luật, thi cử.",
     "Bác sĩ kiểm tra lại gợi ý của AI trước khi kết luận bệnh."
    ],
    [
     "Ảnh hưởng việc làm",
     "AI tự động hoá một số việc lặp lại, đồng thời tạo nhu cầu kĩ năng mới; người lao động cần học thêm.",
     "Nhân viên nhập liệu chuyển sang kiểm tra dữ liệu và vận hành hệ thống."
    ],
    [
     "Bản quyền và liêm chính học thuật",
     "Dùng AI hỗ trợ học khác với nộp bài AI làm thay mà không ghi nhận, không hiểu bài.",
     "Nhờ AI gợi ý dàn ý rồi tự viết và kiểm chứng là cách dùng đúng."
    ],
    [
     "Nguyên tắc dùng AI an toàn",
     "Kiểm chứng nguồn, bảo vệ dữ liệu cá nhân, ghi nhận phần AI hỗ trợ, không dùng để gian lận, lừa đảo.",
     "Đối chiếu đáp án AI với sách giáo khoa và tài liệu của giáo viên."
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
     "AI hẹp và AI rộng",
     "AI hẹp làm tốt việc cụ thể và đã có thật; AI rộng ngang người ở mọi lĩnh vực và chưa đạt được.",
     "Chatbot hiện nay dù đa năng vẫn là AI hẹp."
    ],
    [
     "Học máy và lập trình truyền thống",
     "Lập trình truyền thống: người viết luật rõ ràng. Học máy: máy tự rút luật/mẫu từ dữ liệu.",
     "Viết luật “thư chứa từ X là thư rác” khác học từ hàng nghìn thư mẫu."
    ],
    [
     "Nhận dạng và tạo sinh",
     "Nhận dạng phân loại đầu vào có sẵn; tạo sinh tạo đầu ra mới.",
     "Nhận dạng ảnh mèo khác vẽ một con mèo mới."
    ],
    [
     "Chatbot và trợ lí ảo",
     "Chatbot thiên về trò chuyện/trả lời; trợ lí ảo còn thực hiện hành động, điều khiển thiết bị, đặt nhắc.",
     "Hỏi giờ mở cửa là chatbot; ra lệnh tắt đèn, đặt báo thức là trợ lí ảo."
    ],
    [
     "Hệ chuyên gia và học máy",
     "Hệ chuyên gia suy luận từ luật tri thức do chuyên gia cung cấp; học máy học mẫu từ dữ liệu.",
     "MYCIN dùng luật y khoa; hệ lọc thư rác học từ thư mẫu."
    ],
    [
     "Cảm biến và AI",
     "Cảm biến chỉ thu dữ liệu; AI phân tích dữ liệu để nhận biết, quyết định.",
     "Cảm biến đo nhiệt độ; AI dự đoán máy sắp quá nhiệt."
    ],
    [
     "Dữ liệu và tri thức",
     "Dữ liệu là số liệu, ảnh, văn bản thô; tri thức là quy luật, hiểu biết rút ra để suy luận.",
     "Ảnh lá bệnh là dữ liệu; luật nhận biết bệnh là tri thức."
    ],
    [
     "Đúng về ngôn ngữ và đúng về sự thật",
     "Câu AI viết trôi chảy chưa chắc đúng sự thật.",
     "Đoạn văn mạch lạc nhưng nêu sai năm sự kiện lịch sử."
    ]
   ],
   "type": "table"
  },
  {
   "text": "Câu mẫu 1 (trắc nghiệm): Một ứng dụng học tập phân tích bài làm của từng học sinh, phát hiện phần kiến thức còn yếu rồi tự gợi ý bài luyện phù hợp, kết quả gợi ý càng chính xác khi học sinh làm thêm nhiều bài. Đặc điểm nào của AI được thể hiện rõ nhất trong tình huống trên?\nA. Khả năng học từ dữ liệu và thích ứng với từng người dùng.\nB. Khả năng in tài liệu với tốc độ cao.\nC. Khả năng thực hiện phép cộng hai số nguyên.\nD. Khả năng chạy theo chương trình cố định không thay đổi.\nĐáp án: A\n– A đúng: hệ thống phân tích dữ liệu bài làm, rút ra điểm yếu và cải thiện gợi ý theo thời gian, đúng dấu hiệu khả năng học và cá nhân hoá.\n– B sai: in nhanh là chức năng của máy in, không thể hiện học hay suy luận.\n– C sai: cộng hai số là tính toán theo thuật toán cố định, máy tính bỏ túi cũng làm được.\n– D sai: chương trình cố định không thay đổi là tự động hoá thường, trái với việc gợi ý thay đổi theo dữ liệu từng học sinh.",
   "type": "text"
  },
  {
   "text": "Câu mẫu 2 (đúng/sai): Một trường dùng camera AI ở cổng để nhận dạng khuôn mặt học sinh, đồng thời dùng chatbot để trả lời câu hỏi về lịch học. Xét các nhận định sau:\na) Camera nhận dạng khuôn mặt thuộc hướng thị giác máy tính.\nb) Chatbot trả lời câu hỏi về lịch học thuộc hướng xử lí ngôn ngữ tự nhiên.\nc) Vì làm được hai việc khác nhau nên hệ thống của trường đã là AI rộng ngang trí tuệ con người.\nd) Dữ liệu khuôn mặt học sinh cần được bảo vệ vì liên quan đến quyền riêng tư.\nĐáp án: a Đúng, b Đúng, c Sai, d Đúng\n– a Đúng: máy phân tích hình ảnh khuôn mặt từ camera, đó là thị giác máy tính.\n– b Đúng: máy hiểu câu hỏi và tạo câu trả lời bằng ngôn ngữ tự nhiên, đó là NLP.\n– c Sai: hai hệ thống vẫn chỉ làm nhiệm vụ cụ thể trong phạm vi hẹp, chưa phải AI rộng ngang con người ở mọi lĩnh vực.\n– d Đúng: khuôn mặt là dữ liệu cá nhân nhạy cảm, thu thập và lưu trữ phải có mục đích rõ ràng và bảo vệ an toàn.",
   "type": "text"
  },
  {
   "text": "Checklist tự kiểm — Phần 6\n☐ Tôi nêu được khái niệm AI và phân biệt AI với tự động hoá theo chương trình cố định.\n☐ Tôi kể được các đặc trưng: học, suy luận, nhận thức, hiểu ngôn ngữ, giải quyết vấn đề, kèm ví dụ.\n☐ Tôi phân biệt được AI hẹp và AI rộng, và biết chatbot hiện nay vẫn là AI hẹp.\n☐ Tôi sắp xếp đúng quan hệ AI – học máy – học sâu và giải thích bằng ví dụ.\n☐ Tôi nhận biết được ứng dụng NLP: chatbot, trợ lí ảo, dịch máy, nhận dạng và tổng hợp tiếng nói.\n☐ Tôi nhận biết được thị giác máy tính qua nhận dạng khuôn mặt, vật thể, chữ viết, biển số.\n☐ Tôi nhớ MYCIN là hệ chuyên gia y tế và ASIMO là robot của Honda.\n☐ Tôi phân biệt được robot, cảm biến, cơ cấu chấp hành và AI.\n☐ Tôi nêu được ứng dụng AI trong giáo dục, y tế, giao thông, sản xuất, nông nghiệp, tài chính.\n☐ Tôi giải thích được AI tạo sinh và vì sao nội dung AI tạo vẫn phải kiểm chứng.\n☐ Tôi nêu được cảnh báo: dữ liệu lệch, quyền riêng tư, giả giọng/giả mặt, bản quyền, trách nhiệm con người.",
   "type": "text"
  }
 ]
};
export default data;
