// Dữ liệu gốc của app ôn luyện AI or Behind — Gmetrix Generative AI Foundations.
// 30 câu trắc nghiệm dưới đây lấy NGUYÊN VĂN từ ngân hàng câu hỏi của app quản trị
// (web-app-on-luyen-quan-tri, đã kiểm chứng ngày 07/12/2026). Đây là CÂU LUYỆN TẬP
// bám sát 5 video tập huấn của BTC — KHÔNG phải bộ 179 câu chính thức trên Gmetrix
// (bộ 179 câu nằm trong hệ thống Gmetrix, cần mã code do BTC cấp mới mở được).

export interface Question {
  id: number;
  domain: 1 | 2 | 3;
  odCode: string;
  stem: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUESTIONS: Question[] = [
  { id: 1, domain: 1, odCode: "OD 1.1", stem: "AI tạo sinh (Generative AI) khác AI truyền thống ở điểm nào cốt lõi nhất?", options: ["Chỉ phân loại dữ liệu có sẵn", "Tạo ra nội dung mới (văn bản, hình ảnh, âm thanh) từ dữ liệu đã học", "Chỉ chạy được trên siêu máy tính", "Không cần dữ liệu huấn luyện"], correctIndex: 1, explanation: "GenAI học mẫu từ dữ liệu lớn rồi SINH ra nội dung mới, khác với AI phân loại/dự đoán truyền thống." },
  { id: 2, domain: 1, odCode: "OD 1.1", stem: "Mô hình ngôn ngữ lớn (LLM) như ChatGPT, Gemini tạo câu trả lời bằng cách nào?", options: ["Tra cứu nguyên văn trong một cuốn từ điển", "Dự đoán từ tiếp theo có xác suất cao nhất dựa trên ngữ cảnh", "Sao chép trang web đầu tiên tìm được", "Hỏi ý kiến người dùng khác"], correctIndex: 1, explanation: "LLM dự đoán token/từ tiếp theo theo xác suất thống kê học từ dữ liệu huấn luyện, nên câu trả lời là nội dung được tạo mới chứ không phải tra cứu nguyên văn." },
  { id: 3, domain: 1, odCode: "OD 1.2", stem: "Trong học máy, 'dữ liệu huấn luyện' (training data) dùng để làm gì?", options: ["Để trang trí giao diện", "Để mô hình học các mẫu và quy luật trước khi được sử dụng", "Để lưu mật khẩu người dùng", "Để tăng tốc độ mạng"], correctIndex: 1, explanation: "Mô hình học các mẫu từ dữ liệu huấn luyện; chất lượng dữ liệu quyết định lớn đến chất lượng đầu ra." },
  { id: 4, domain: 1, odCode: "OD 1.2", stem: "Khi AI trả lời rất tự tin nhưng thông tin lại sai sự thật, hiện tượng đó gọi là gì?", options: ["Ảo giác AI (hallucination)", "Quá tải máy chủ", "Lỗi chính tả", "Cập nhật phần mềm"], correctIndex: 0, explanation: "Hallucination: AI bịa ra thông tin nghe hợp lý nhưng sai. Vì vậy luôn phải kiểm chứng thông tin quan trọng từ nguồn đáng tin cậy." },
  { id: 5, domain: 1, odCode: "OD 1.3", stem: "Việc nào sau đây là ứng dụng phù hợp của GenAI trong học tập?", options: ["Nhờ AI làm toàn bộ bài kiểm tra rồi nộp nguyên văn", "Nhờ AI giải thích lại một khái niệm khó bằng ví dụ gần gũi, sau đó tự kiểm chứng", "Nhờ AI viết thư xin lỗi hộ mà không đọc lại", "Dùng AI tạo ảnh giả mạo bạn học"], correctIndex: 1, explanation: "Dùng AI như trợ lý học tập: giải thích, gợi ý, tóm tắt — nhưng người học vẫn phải hiểu, kiểm chứng và chịu trách nhiệm với sản phẩm cuối." },
  { id: 6, domain: 1, odCode: "OD 1.3", stem: "Chatbot và trợ lý ảo khác nhau cơ bản ở điểm nào?", options: ["Chatbot không dùng AI", "Trợ lý ảo thường thực hiện được tác vụ (đặt lịch, nhắc việc) ngoài trò chuyện", "Trợ lý ảo chỉ chạy trên điện thoại", "Không có khác biệt nào"], correctIndex: 1, explanation: "Chatbot chủ yếu hội thoại; trợ lý ảo (assistant/agent) còn kết nối công cụ để thực hiện tác vụ thực tế." },
  { id: 7, domain: 1, odCode: "OD 1.4", stem: "Câu nào mô tả đúng về 'prompt'?", options: ["Là mật khẩu đăng nhập AI", "Là yêu cầu/hướng dẫn người dùng nhập vào để AI thực hiện", "Là tên của một hãng AI", "Là phần cứng chạy AI"], correctIndex: 1, explanation: "Prompt là đầu vào dạng văn bản (hoặc đa phương tiện) mà người dùng đưa cho mô hình để nhận đầu ra mong muốn." },
  { id: 8, domain: 1, odCode: "OD 1.4", stem: "Vì sao cùng một câu hỏi, hai lần hỏi AI có thể cho hai câu trả lời khác nhau?", options: ["AI cố tình trêu người dùng", "Quá trình sinh nội dung có yếu tố xác suất/ngẫu nhiên", "AI bị virus", "Do thay đổi múi giờ"], correctIndex: 1, explanation: "LLM lấy mẫu theo xác suất nên đầu ra không hoàn toàn xác định; muốn ổn định cần prompt rõ ràng và ngữ cảnh đầy đủ." },
  { id: 9, domain: 1, odCode: "OD 1.5", stem: "Dữ liệu cá nhân nào KHÔNG nên nhập vào công cụ AI công cộng?", options: ["Một câu hỏi toán lớp 10", "Số căn cước, mật khẩu, thông tin sức khỏe của bản thân hoặc người khác", "Tên một bài hát nổi tiếng", "Công thức nấu ăn"], correctIndex: 1, explanation: "Không nhập dữ liệu nhạy cảm (định danh, mật khẩu, tài chính, sức khỏe) vào AI công cộng vì có nguy cơ rò rỉ và bị lưu trữ ngoài tầm kiểm soát." },
  { id: 10, domain: 1, odCode: "OD 1.5", stem: "Deepfake gây nguy hiểm chủ yếu vì lý do nào?", options: ["Tốn nhiều pin điện thoại", "Tạo hình ảnh/âm thanh giả mạo người thật để lừa đảo, bôi nhọ", "Làm chậm tốc độ mạng trường học", "Khiến AI trả lời chậm hơn"], correctIndex: 1, explanation: "Deepfake giả mạo khuôn mặt/giọng nói người thật, dùng cho lừa đảo và tin giả; cần kiểm chứng nguồn trước khi tin hoặc chia sẻ." },
  { id: 11, domain: 2, odCode: "OD 2.1", stem: "Một prompt tốt thường gồm 4 yếu tố nào?", options: ["Vai trò – Ngữ cảnh – Yêu cầu cụ thể – Định dạng đầu ra", "Màu sắc – Âm thanh – Hình ảnh – Video", "Tên – Tuổi – Lớp – Trường", "Mở bài – Thân bài – Kết bài – Chữ ký"], correctIndex: 0, explanation: "4 yếu tố prompt hiệu quả: (1) Vai trò cho AI, (2) Ngữ cảnh/bối cảnh, (3) Yêu cầu nhiệm vụ cụ thể, (4) Định dạng và độ dài đầu ra mong muốn." },
  { id: 12, domain: 2, odCode: "OD 2.1", stem: "Prompt nào dưới đây tốt hơn cho việc ôn tập môn Sinh học?", options: ["Nói về quang hợp đi", "Đóng vai giáo viên Sinh học lớp 10, giải thích quá trình quang hợp bằng ví dụ cây xanh trong sân trường, trình bày thành bảng 2 cột: giai đoạn – diễn biến, tối đa 200 chữ", "Quang hợp là gì????????", "Viết gì đó hay hay về cây"], correctIndex: 1, explanation: "Prompt tốt có đủ vai trò, ngữ cảnh (lớp 10, ví dụ gần gũi), yêu cầu rõ và định dạng đầu ra (bảng, giới hạn chữ)." },
  { id: 13, domain: 2, odCode: "OD 2.2", stem: "'Few-shot prompting' nghĩa là gì?", options: ["Hỏi AI thật nhanh nhiều lần", "Đưa vài ví dụ mẫu trong prompt để AI làm theo đúng mẫu", "Chỉ dùng prompt dưới 5 chữ", "Chụp màn hình gửi cho AI"], correctIndex: 1, explanation: "Few-shot: cung cấp 2–5 ví dụ đầu vào → đầu ra mẫu ngay trong prompt, giúp AI bắt chước đúng định dạng và phong cách." },
  { id: 14, domain: 2, odCode: "OD 2.2", stem: "Khi AI trả lời chưa đúng ý ở lần đầu, cách làm hiệu quả nhất là gì?", options: ["Bỏ cuộc và tự làm hết từ đầu", "Lặp lại nguyên văn prompt cũ nhiều lần", "Phản hồi cụ thể điểm chưa đạt và yêu cầu sửa từng phần (tinh chỉnh lặp)", "Đe dọa AI"], correctIndex: 2, explanation: "Cải tiến prompt theo vòng lặp: chỉ rõ phần chưa đạt, bổ sung ngữ cảnh/tiêu chí rồi yêu cầu sửa — đây chính là kỹ năng cốt lõi của workshop 2 vòng." },
  { id: 15, domain: 2, odCode: "OD 2.3", stem: "Yêu cầu 'Trả lời bằng tiếng Việt, giọng thân thiện, không quá 150 chữ, dạng gạch đầu dòng' thuộc yếu tố nào của prompt?", options: ["Vai trò", "Định dạng đầu ra", "Ngữ cảnh lịch sử", "Dữ liệu huấn luyện"], correctIndex: 1, explanation: "Quy định ngôn ngữ, giọng điệu, độ dài và hình thức trình bày là phần định dạng đầu ra (output format)." },
  { id: 16, domain: 2, odCode: "OD 2.3", stem: "Muốn AI tóm tắt một bài đọc dài, em nên làm gì?", options: ["Chỉ gõ chữ 'tóm tắt'", "Dán nội dung bài đọc kèm yêu cầu: đối tượng đọc, độ dài tóm tắt, điểm cần giữ lại", "Gửi link trang web bất kỳ và hy vọng AI tự hiểu", "Hỏi AI một câu không liên quan"], correctIndex: 1, explanation: "Cần cung cấp chính nội dung cần tóm tắt (ngữ cảnh) cùng tiêu chí rõ: tóm tắt cho ai, dài bao nhiêu, giữ ý nào." },
  { id: 17, domain: 2, odCode: "OD 2.4", stem: "Kỹ thuật 'chain-of-thought' (chuỗi suy luận) yêu cầu AI làm gì?", options: ["Trả lời ngay đáp án cuối cùng", "Trình bày từng bước suy luận trước khi kết luận", "Nói chuyện với AI khác", "Dịch sang tiếng Anh trước"], correctIndex: 1, explanation: "Yêu cầu AI 'hãy suy luận từng bước' giúp bài toán nhiều bước chính xác hơn và người dùng dễ kiểm tra chỗ sai." },
  { id: 18, domain: 2, odCode: "OD 2.4", stem: "Prompt: 'Đóng vai hướng dẫn viên du lịch, giới thiệu thác Datanla cho học sinh cấp 3 trong 3 câu' — phần 'Đóng vai hướng dẫn viên du lịch' là yếu tố nào?", options: ["Ngữ cảnh", "Vai trò (persona)", "Định dạng", "Ví dụ mẫu"], correctIndex: 1, explanation: "Chỉ định vai trò/persona giúp AI chọn giọng điệu và góc nhìn phù hợp với nhiệm vụ." },
  { id: 19, domain: 2, odCode: "OD 2.5", stem: "Khi kết quả AI cho ra có đoạn văn phong không phù hợp lứa tuổi học sinh, em nên xử lý thế nào?", options: ["Dùng luôn vì AI viết thì chắc đúng", "Yêu cầu AI viết lại với tiêu chí văn phong rõ ràng và tự biên tập lại trước khi dùng", "Sao chép sang bài của bạn khác", "Xóa tài khoản AI"], correctIndex: 1, explanation: "Người dùng luôn là người biên tập cuối: đặt tiêu chí, yêu cầu sửa và rà soát lại đầu ra trước khi sử dụng." },
  { id: 20, domain: 2, odCode: "OD 2.5", stem: "Để kiểm chứng một thông tin AI đưa ra về sự kiện lịch sử, cách đáng tin cậy nhất là?", options: ["Hỏi lại chính AI đó lần nữa", "Đối chiếu với sách giáo khoa/nguồn chính thống và ít nhất một nguồn độc lập khác", "Xem số lượt thích của bài đăng", "Tin vì câu trả lời viết rất dài"], correctIndex: 1, explanation: "Kiểm chứng chéo bằng nguồn chính thống, độc lập — không dùng chính AI làm nguồn xác thực cho chính nó." },
  { id: 21, domain: 3, odCode: "OD 3.1", stem: "Đâu là một giới hạn điển hình của GenAI hiện nay?", options: ["Không thể viết tiếng Việt", "Kiến thức có điểm cắt (cutoff) nên có thể thiếu thông tin mới nhất", "Không chạy được vào ban ngày", "Chỉ trả lời đúng vào cuối tuần"], correctIndex: 1, explanation: "Một trong 6 giới hạn chính: dữ liệu huấn luyện có thời điểm cắt, nên sự kiện mới có thể chưa được cập nhật — cần đối chiếu nguồn thời sự." },
  { id: 22, domain: 3, odCode: "OD 3.1", stem: "Thiên kiến (bias) trong AI xuất phát chủ yếu từ đâu?", options: ["Từ màn hình máy tính", "Từ dữ liệu huấn luyện và cách con người thiết kế, gán nhãn", "Từ tốc độ internet", "Từ bàn phím"], correctIndex: 1, explanation: "AI học từ dữ liệu do con người tạo ra; dữ liệu lệch → đầu ra lệch. Cần nhận diện và giảm thiểu thiên kiến khi dùng kết quả AI." },
  { id: 23, domain: 3, odCode: "OD 3.2", stem: "Học sinh dùng AI viết toàn bộ bài luận rồi nộp như bài của mình mà không ghi nguồn — vấn đề là gì?", options: ["Không vấn đề gì nếu bài hay", "Vi phạm liêm chính học thuật: gian lận và không trung thực về tác giả", "Chỉ sai nếu thầy cô phát hiện", "Sai chính tả"], correctIndex: 1, explanation: "Trình bày sản phẩm của AI như của mình mà không khai báo là gian lận học thuật; cần dùng AI minh bạch và đúng quy định của nhà trường/kỳ thi." },
  { id: 24, domain: 3, odCode: "OD 3.2", stem: "Khi dùng nội dung do AI tạo trong bài thuyết trình, hành vi đúng là?", options: ["Ghi rõ phần nào có AI hỗ trợ theo quy định, và kiểm chứng nội dung", "Giấu kín hoàn toàn", "Nhận hết công lao về mình", "Đổ lỗi cho AI nếu bị phát hiện sai"], correctIndex: 0, explanation: "Minh bạch về việc sử dụng AI + kiểm chứng nội dung = sử dụng có trách nhiệm; trách nhiệm cuối cùng thuộc về người nộp bài." },
  { id: 25, domain: 3, odCode: "OD 3.3", stem: "Một bạn chia sẻ ảnh chụp màn hình 'AI nói thầy giáo X làm việc xấu' chưa kiểm chứng lên mạng xã hội. Nguy cơ lớn nhất là gì?", options: ["Hết dung lượng điện thoại", "Lan truyền thông tin sai sự thật, gây hại danh dự người khác và vi phạm pháp luật", "Bị AI chặn tài khoản", "Không có nguy cơ"], correctIndex: 1, explanation: "Chia sẻ thông tin chưa kiểm chứng có thể là tin giả, gây hậu quả thật cho người khác; người chia sẻ phải chịu trách nhiệm." },
  { id: 26, domain: 3, odCode: "OD 3.3", stem: "Bản quyền đối với nội dung do AI tạo ra cần lưu ý điều gì?", options: ["AI tạo ra thì chắc chắn thuộc về em 100% trong mọi trường hợp", "Quy định bản quyền với sản phẩm AI còn đang hoàn thiện; cần kiểm tra điều khoản công cụ và tránh sao chép tác phẩm có bản quyền của người khác", "Cứ ghi tên AI là tác giả là xong", "Không cần quan tâm"], correctIndex: 1, explanation: "Pháp lý về tác phẩm AI chưa thống nhất toàn cầu; an toàn nhất là kiểm tra điều khoản sử dụng, không đạo văn và không vi phạm bản quyền tác phẩm gốc." },
  { id: 27, domain: 3, odCode: "OD 3.4", stem: "Khi AI đưa ra lời khuyên về sức khỏe cho một bạn đang ốm, việc làm đúng là?", options: ["Làm theo ngay không cần hỏi ai", "Chỉ tham khảo, sau đó hỏi người lớn/bác sĩ — AI không thay thế chuyên gia y tế", "Chia sẻ cho cả lớp làm theo", "Nhờ AI kê đơn thuốc"], correctIndex: 1, explanation: "Với y tế, pháp lý, tài chính — lĩnh vực hệ quả cao — AI chỉ là nguồn tham khảo; quyết định phải dựa vào chuyên gia thật." },
  { id: 28, domain: 3, odCode: "OD 3.4", stem: "Dấu hiệu nào cho thấy một đoạn văn bản/hình ảnh có thể do AI tạo nhằm lừa đảo?", options: ["Nội dung quá hoàn hảo, chi tiết bất thường (tay thừa ngón, chữ méo), nguồn không rõ ràng", "Bài viết có dấu câu đầy đủ", "Ảnh có màu sắc đẹp", "Văn bản dài hơn 100 chữ"], correctIndex: 1, explanation: "Nhận diện nội dung AI lừa đảo: chi tiết bất thường, nguồn mơ hồ, kêu gọi chuyển tiền/hành động gấp — cần dừng lại và kiểm chứng." },
  { id: 29, domain: 3, odCode: "OD 3.5", stem: "Nguyên tắc 'con người chịu trách nhiệm cuối cùng' khi dùng AI nghĩa là gì?", options: ["AI sai thì nhà sản xuất chịu hết", "Người sử dụng phải kiểm tra, quyết định và chịu trách nhiệm với kết quả được dùng", "Không ai chịu trách nhiệm", "Chỉ giáo viên mới chịu trách nhiệm"], correctIndex: 1, explanation: "AI là công cụ hỗ trợ; quyết định dùng đầu ra thuộc về con người nên trách nhiệm cũng thuộc về con người (human-in-the-loop)." },
  { id: 30, domain: 3, odCode: "OD 3.5", stem: "Trong phòng thi chính thức trên GMetrix, hành vi nào bị cấm?", options: ["Đọc kỹ câu hỏi trước khi trả lời", "Sử dụng điện thoại/AI bên ngoài để tra đáp án trong lúc thi", "Quản lý thời gian làm bài", "Kiểm tra lại bài trước khi nộp"], correctIndex: 1, explanation: "Thi chứng chỉ yêu cầu làm bài độc lập; dùng hỗ trợ ngoài (điện thoại, AI, người khác) là gian lận và có thể bị hủy kết quả." },
];

// Danh sách học sinh đã đăng ký qua Google Form (chỉ họ tên + lớp).
// Lấy từ bảng "Đăng ký dự thi AI OR BEHIND 2026–2027" ngày 07/12/2026: 23 em.
// Còn thiếu 5 em nữa mới đủ 28 — thầy bổ sung sau qua trang quản trị.
// Sắp xếp học sinh theo khối lớp nhỏ đến lớn (10 → 11 → 12),
// trong cùng một khối theo số lớp tăng dần (vd: 10A6, 10A8, 10A10).
// Không sắp theo tên A–Z.
export function parseClass(className: string): [number, number] {
  const m = /^\s*(\d+)\s*A?\s*(\d+)/i.exec(className || "");
  if (!m) return [99, 99];
  return [parseInt(m[1], 10), parseInt(m[2], 10)];
}
export function compareStudentsByClass(a: { className: string }, b: { className: string }): number {
  const [ga, na] = parseClass(a.className);
  const [gb, nb] = parseClass(b.className);
  return ga !== gb ? ga - gb : na - nb;
}

export interface SeedStudent { name: string; className: string; }
export const SEED_STUDENTS: SeedStudent[] = [
  { name: "Huỳnh Ngọc Quyền", className: "10A6" },
  { name: "Dương Thị Lan Anh", className: "10A8" },
  { name: "Nguyễn Thái Thanh Trúc", className: "10A8" },
  { name: "Huỳnh Thị Kim Ngân", className: "10A10" },
  { name: "Nguyễn Hoài Anh", className: "11A10" },
  { name: "Lâm Châu Kỳ", className: "11A10" },
  { name: "Nguyễn Tấn Đạt", className: "12A1" },
  { name: "Lê Nguyễn Kim Ngân", className: "12A1" },
  { name: "Cao Thị Bảo Trâm", className: "12A1" },
  { name: "Đinh Đức Tiến", className: "12A1" },
  { name: "Lê Công Định", className: "12A1" },
  { name: "Phạm Văn Trường Giang", className: "12A4" },
  { name: "Nguyễn Hoàng Huy", className: "12A4" },
  { name: "Hồ Minh Kha", className: "12A4" },
  { name: "Võ Lâm Thúy Hiền", className: "12A5" },
  { name: "Phan Hồng Quyên", className: "12A5" },
  { name: "Dương Trung Thắng", className: "12A5" },
  { name: "Đặng Thị Huỳnh Mai", className: "12A5" },
  { name: "Nguyễn Thị Bảo Ngân", className: "12A5" },
  { name: "Mai Bảo Trân", className: "12A5" },
  { name: "Tăng Bảo Nhi", className: "12A5" },
  { name: "Nguyễn Trọng Phúc", className: "12A6" },
  { name: "Nguyễn Thị Anh Thư", className: "12A7" },
];

export const DRIVE_FOLDER_URL =
  "https://drive.google.com/drive/folders/11unxIKklGWSGbIGd8uGF31LM2f3dfL5Q?usp=sharing";

export interface LessonSection { title: string; body: string[]; }
export interface Lesson { domain: number; title: string; subtitle: string; short: string; sections: LessonSection[]; }

export const LESSONS: Lesson[] = [
  {
    domain: 1, title: "Lĩnh vực 1 — Phương pháp AI tạo sinh", subtitle: "GenAI là gì, các mô hình nền tảng và 6 giới hạn cần nhớ", short: "GenAI sinh nội dung mới. Nhớ 4 mô hình: Transformer, Diffusion, GAN, VAE.",
    sections: [
      { title: "AI tạo sinh khác gì AI truyền thống?", body: ["AI truyền thống chủ yếu phân loại, dự đoán, phân tích dữ liệu có sẵn. AI tạo sinh (Generative AI) học mẫu từ dữ liệu rất lớn rồi SINH ra nội dung mới: văn bản, hình ảnh, âm thanh, video.", "Khác với công cụ tìm kiếm: tìm kiếm chỉ liệt kê kết quả có sẵn, không bảo đảm mọi đường dẫn đều chính xác; GenAI tạo ra câu trả lời mới nên phải kiểm chứng."] },
      { title: "4 nhóm mô hình nền tảng (câu kiểm tra nhanh của BTC — đáp án B)", body: ["Transformer — nền tảng của các mô hình ngôn ngữ lớn (LLM) như ChatGPT, Gemini, Claude.", "Diffusion — khuếch tán, nền tảng của các mô hình tạo ảnh.", "GAN — mạng đối kháng tạo sinh.", "VAE — bộ mã hóa tự động biến phân.", "LLM dự đoán từ/token tiếp theo theo xác suất thống kê học từ dữ liệu huấn luyện — vì vậy câu trả lời là nội dung được tạo mới, không phải tra cứu nguyên văn, và có thể bịa (ảo giác) mà vẫn trình bày rất tự tin."] },
      { title: "Token, dữ liệu huấn luyện, đa phương thức", body: ["Token không nhất thiết trùng với 1 từ, tùy bộ mã hóa. LLM học quan hệ thống kê từ dữ liệu rất lớn.", "Chất lượng dữ liệu huấn luyện quyết định lớn đến chất lượng đầu ra. Huấn luyện cần GPU xử lý song song và tiêu thụ điện năng lớn.", "Đầu vào/đầu ra không chỉ là văn bản: văn bản, hình ảnh, âm thanh, video. Ví dụ: đưa ảnh biểu đồ cho AI mô tả xu hướng bằng văn bản."] },
      { title: "Chọn công cụ theo tiêu chí, không theo độ nổi tiếng", body: ["Đọc kỹ mô tả chức năng, không giả định công cụ nào cũng làm được mọi việc. Ví dụ: ChatGPT cho nghiên cứu học thuật, Grok cho tìm hiểu hình ảnh/khoa học, Firefly cho xử lý hình ảnh.", "Có thể tùy biến mô hình cho nhiệm vụ riêng (Custom GPT, Google Gems, Copilot trong Microsoft 365)."] },
      { title: "6 giới hạn của GenAI (Lĩnh vực 1.6 — CÓ TRONG ĐỀ THI)", body: ["1. Sai sự thật — ảo giác (hallucination) và thông tin cũ/lỗi thời.", "2. Thiên lệch — từ dữ liệu, từ mô hình, từ chính câu lệnh.", "3. Thiếu nhất quán — cùng một câu lệnh, đầu ra có thể thay đổi giữa các lần chạy.", "4. Chi phí tính toán — cần hạ tầng và năng lượng lớn.", "5. Quyền riêng tư — dữ liệu có thể bị dùng để huấn luyện, tùy chính sách từng dịch vụ.", "6. Thay đổi nhanh — tính năng và điều kiện sử dụng đổi liên tục, hôm nay đúng chưa chắc mai còn đúng."] },
    ],
  },
  {
    domain: 2, title: "Lĩnh vực 2 — Kỹ thuật viết prompt cơ bản", subtitle: "Viết prompt lấy thông tin, chuyển đổi nội dung, tạo ảnh và video", short: "Prompt tốt = vai trò + ngữ cảnh + yêu cầu + định dạng đầu ra.",
    sections: [
      { title: "4 yếu tố của prompt tốt: CONTENT – STYLE – PERSONA – CONTEXT", body: ["CONTENT (Nội dung): nêu rõ nhiệm vụ và mức chi tiết cần đạt.", "STYLE (Phong cách): giọng điệu, định dạng, style guide cần tuân theo.", "PERSONA (Vai trò): vai trò hoặc góc nhìn cần AI mô phỏng (ví dụ: “bạn là giáo viên Tin học”).", "CONTEXT (Bối cảnh): đối tượng, mục tiêu, dữ liệu và giới hạn (ví dụ: chỉ dùng số liệu đã cho, không bịa thêm).", "Mẹo chọn phương án đúng trong đề thi: câu lệnh đã nói rõ đầu vào, việc cần làm và đầu ra mong muốn chưa?"] },
      { title: "Câu lệnh văn bản: lấy thông tin và chuyển đổi nội dung", body: ["Lấy thông tin: thu thập nội dung, tóm tắt, sáng tạo ý tưởng. Chuyển đổi: định dạng lại, biên tập và soát lỗi, trực quan hóa, dịch ngôn ngữ, cá nhân hóa cho người học.", "6 động từ hành động trong đề cương: Identify (xác định), Summarize (tóm tắt), Reformat (định dạng lại), Edit (biên tập), Transform (chuyển đổi), Translate (dịch).", "Muốn tóm tắt tốt: dán nội dung cần tóm tắt kèm yêu cầu rõ — tóm tắt cho ai, dài bao nhiêu, giữ ý nào. Tóm tắt phải đủ ý, không thêm dữ kiện ngoài tài liệu."] },
      { title: "Câu lệnh tạo và chỉnh ảnh", body: ["Tạo ảnh mới: xác định chủ thể, bối cảnh, phong cách, bố cục. Đề thi thường hỏi prompt đó dùng để TẠO hay CHỈNH ảnh — hai loại trông giống nhau.", "Chỉnh ảnh có sẵn: nêu rõ vùng cần sửa (ví dụ thay nền, đổi bối cảnh thành phòng học). AI còn làm nét ảnh mờ, chỉnh bố cục, nền, cảnh.", "Không đưa gương mặt thật của học sinh vào bài thực hành. Khi thao tác với ảnh người thật cần có quyền sử dụng, không sửa theo cách gây hiểu lầm hoặc tổn hại.", "Mỗi hình ảnh/biểu đồ nên có mô tả ngắn (alt text) để người đọc hiểu — mô tả ảnh/biểu đồ là kỹ năng cần cho bài thi."] },
      { title: "Câu lệnh tạo và chỉnh video", body: ["Các thao tác thường gặp: biến ảnh tĩnh thành chuyển động, nội suy thêm khung hình cho mượt, tô màu phim đen trắng, tạo avatar đọc kịch bản, thêm/bớt vật thể, tạo phụ đề tự động.", "Ví dụ: Google Flow miễn phí chỉ cho tối đa 15 giây/clip — làm nhiều clip ngắn rồi nối lại bằng hiệu ứng chuyển cảnh. Clip mô tả ≤ 10 giây giới thiệu hoạt động dùng được tài khoản miễn phí.", "Nguyên tắc quyết định khi làm bài thi: (1) xem đầu vào có sẵn (văn bản, ảnh hay clip cần sửa); (2) xác định rõ đầu ra (tóm tắt, poster, avatar, phụ đề…); (3) kiểm tra rủi ro (prompt có đòi dữ liệu cá nhân, nguồn không được phép, tạo ấn tượng sai lệch?)."] },
    ],
  },
  {
    domain: 3, title: "Lĩnh vực 3 — Tinh chỉnh prompt", subtitle: "Chẩn đoán prompt hỏng, thêm đầu vào, 5 kỹ thuật nâng cao và kiểm chứng kết quả", short: "Prompt hỏng thì chẩn đoán rồi sửa. Kiểm chứng bằng nguồn độc lập.",
    sections: [
      { title: "Chẩn đoán prompt hỏng (khung chữa bài)", body: ["Nội dung chưa rõ → làm rõ nội dung.", "Định dạng chưa đúng → thêm định dạng.", "Sai thuật ngữ → thêm bảng thuật ngữ.", "Thiếu bối cảnh → bổ sung bối cảnh.", "Quá dài → chia thành nhiều bước."] },
      { title: "Thêm đầu vào: không chỉ sửa chữ", body: ["Few-shot (ví dụ mẫu input–output): đưa 1–2 cặp ví dụ đúng để AI bắt chước.", "Bảng thuật ngữ: dùng từ nhất quán khi dịch hoặc viết về chủ đề chuyên môn.", "Mẫu tài liệu: đưa khung cấu trúc cần làm theo (dàn ý bản tin, mẫu báo cáo).", "Nguồn tham chiếu: đưa tài liệu/nguồn để AI dựa vào thay vì tự bịa.", "Lịch sử hội thoại: kế thừa ngữ cảnh từ các lượt trao đổi trước trong cùng luồng."] },
      { title: "5 kỹ thuật nâng cao (video 5, buổi 2)", body: ["Chain-of-Thought: tách nhiệm vụ phức tạp thành các bước nhỏ. Ví dụ: phân tích lỗi sai của HS khi giải 2x+3=10 ra x=3,5 theo 5 bước.", "Self-Consistency: yêu cầu AI đưa nhiều phương án độc lập, đối chiếu điểm nhất quán, chọn phương án tốt nhất.", "Generate Knowledge: kích hoạt kiến thức nền trước — tóm tắt 5 nguyên tắc dạy học tích cực rồi mới dùng để thiết kế hoạt động 15 phút.", "Prompt Chaining: nhiều prompt nối tiếp, đầu ra prompt trước làm đầu vào prompt sau (ví dụ xây giáo án 5 bước).", "Reverse Prompting: yêu cầu AI hỏi ngược lại để thu thập đủ thông tin trước khi làm (ví dụ AI phỏng vấn giáo viên 8 câu hỏi trước khi soạn giáo án)."] },
      { title: "Kiểm chứng kết quả AI — 3 loại", body: ["(1) Sự kiện lịch sử — đối chiếu sách giáo khoa/nguồn chính thống.", "(2) Thông tin thời điểm hiện tại — xem ngày cập nhật, vì thông tin thay đổi thường xuyên.", "(3) Dữ liệu số — kiểm tra đơn vị, thời gian, phép tính, mẫu dữ liệu; con số đúng năm ngoái có thể sai năm nay.", "Không hỏi lại cùng một AI — đó không phải là kiểm chứng độc lập. Mọi kết quả AI đều phải đối chiếu nguồn đáng tin cậy, nhất là trong giáo dục."] },
      { title: "Workshop 2 vòng (bài thực hành bắt buộc của BTC)", body: ["Bản gốc: “Viết bản tin ngắn về tiết kiệm điện.”", "Vòng 1 — bổ sung người đọc, cấu trúc và độ dài: xác định rõ người đọc là ai, bản tin gồm những phần nào theo thứ tự nào, dài bao nhiêu.", "Vòng 2 — thêm dữ liệu đã kiểm chứng và kiểm tra kết quả: bổ sung số liệu đã kiểm chứng từ nguồn đáng tin cậy, sau đó kiểm tra lại kết quả AI đưa ra trước khi dùng.", "Nộp bài: prompt trước/sau, điểm cải thiện + 1 rủi ro còn tồn tại (ví dụ số liệu có thể lỗi thời, AI có thể bịa thêm chi tiết)."] },
    ],
  },
  {
    domain: 4, title: "Lĩnh vực 4 — Đạo đức, pháp luật và tác động xã hội", subtitle: "Thiên lệch, hàng rào an toàn, bản quyền, minh bạch và quyền riêng tư", short: "Dùng AI có trách nhiệm: trung lập, minh bạch, bảo vệ riêng tư.",
    sections: [
      { title: "Thiên lệch trong AI", body: ["Thiên lệch phản ánh thiên lệch trong dữ liệu huấn luyện; mô hình khác nhau thiên lệch khác nhau; còn có thiên lệch do bộ lọc của nhà tạo mô hình và do chính câu lệnh.", "Ví dụ tuyển lập trình viên: dữ liệu lịch sử chủ yếu là nam nên AI ưu tiên ứng viên nam, gây bất công. Cách giảm: dùng ngôn ngữ trung lập trong prompt, không nêu giới tính, chỉ nói về chuyên môn.", "Các dạng thiên lệch: giới tính, chủng tộc, khuyết tật, tuổi, tôn giáo, văn hóa, ngôn ngữ, quốc tịch, kinh tế."] },
      { title: "Hàng rào an toàn và tuân thủ 3 lớp chính sách", body: ["Mô hình có cơ chế từ chối yêu cầu gây hại (ví dụ hướng dẫn chế tạo chất nổ, súng, chất độc).", "Người dùng phải tuân thủ 3 lớp: chính sách của công cụ, chính sách của trường/đơn vị mình, và quy định của nhà nước. Pháp luật thường theo không kịp tốc độ phát triển của AI."] },
      { title: "Bản quyền và minh bạch", body: ["Kiểm tra giấy phép trước khi dùng ảnh AI cung cấp — AI không bảo đảm ảnh không vi phạm bản quyền, người dùng chịu trách nhiệm. Giấy phép Creative Commons cho phép sửa, chia sẻ và dùng thương mại.", "Khai báo khi dùng AI: nêu rõ đã dùng AI vào việc gì (lập dàn ý, sửa ngữ pháp, tạo ảnh minh họa…). Một số đơn vị cấm dùng AI; không có quy tắc khai báo chung cho mọi bài tập."] },
      { title: "Dùng AI không tự động là gian lận — và quyền riêng tư", body: ["Chỉ gian lận khi vi phạm quy định hoặc thể hiện sai về công sức, nguồn gốc, tính xác thực. Bài làm đúng mà không giải thích được thì chưa phải là đã học được — phải hiểu và giải thích lại được kết quả.", "Không đưa thông tin nhạy cảm (số điện thoại, sức khỏe, điểm số học sinh) lên AI công khai. Công cụ miễn phí và trả phí khác nhau về cam kết bảo mật; dữ liệu hội thoại có thể được dùng để cải thiện mô hình nếu không tắt tùy chọn."] },
    ],
  },
];

export interface Place { name: string; url: string; role: string; short: string; doThis: string; dont: string; }
export const PLACES: Place[] = [
  { name: "IIG LMS — học lý thuyết + đề tham khảo", url: "https://aiorbehind-onluyen.iigvn.com", role: "Nơi học lý thuyết và làm quen dạng đề", short: "Học lý thuyết + 96 câu + 5 đề thử 50 câu.", doThis: "Đăng ký bằng link của BTC (mã chung IIG_VIETTEL / VIETTEL_02 chỉ có trong link đăng ký). Học đủ 1 khóa “Ôn luyện AI or Behind 2026” gồm 6 bài, 3 chương: (1) Hướng dẫn sử dụng Gmetrix — 2 file PDF; (2) Ôn luyện — 3 bài theo 3 vòng thi; (3) Thi thử — “Bài thi thử 1” kèm “Bài học tổng hợp”. Ở Phòng luyện làm 3 đề tự luyện không giới hạn lượt: vòng cấp cơ sở 96 câu, Round 3 (ITS AI Form C, tiếng Việt) 100 câu, Round 2 79 câu. Ở Bài tập & thi làm 5 đề thi thử Round 1 Sample Test 1–5, mỗi đề 50 câu / 50 phút — mỗi đề chỉ 1 lượt. Đề 1 là “AI or Behind - Round 1 - Sample Test 1”.", dont: "Đừng bấm vào 5 đề thi thử khi chưa luyện xong 3 đề tự luyện — mỗi đề thi thử chỉ 1 lượt. Đừng chỉ mở PDF rồi bỏ đó: chỉ mở xem file PDF đầu tiên hệ thống đã tính tiến độ 1/6 bài (17%). Phải làm bài mới tính là đã học xong khóa." },
  { name: "Web app này — huấn luyện viên riêng của em", url: "https://ai-or-behind-on-luyen.vercel.app", role: "Nơi luyện mỗi ngày theo đúng phần em yếu", short: "Luyện mỗi ngày theo đúng phần em yếu nhất.", doThis: "Làm chẩn đoán 15 câu, học đúng OD yếu nhất, ôn câu sai theo lịch 1–3–7 ngày, làm workshop prompt 2 vòng, thi thử tuần 30 câu. App này dùng 30 câu luyện tập bám sát 5 video tập huấn của BTC — không phải đề chính thức.", dont: "Đừng học lan man cả 4 Lĩnh vực cùng lúc khi chưa biết mình yếu chỗ nào." },
  { name: "Gmetrix — thi chính thức (dùng mã riêng)", url: "https://gmetrix.net", role: "Nơi thi vòng cấp cơ sở, 179 câu chính thức", short: "Thi chính thức 179 câu — chỉ dùng khi đã sẵn sàng.", doThis: "Chỉ dùng khi đã sẵn sàng (xem mục “Sẵn sàng dùng mã Gmetrix chưa?”). Làm Training Mode trước để xem giải thích từng câu, rồi mới Testing Mode mô phỏng thi thật.", dont: "Đừng dùng mã khi chưa luyện xong: mỗi mã chỉ 1 lượt, mỗi lần bấm New test tốn 1 lượt, không đổi được ngôn ngữ sau khi bắt đầu." },
];

export interface Phase { step: string; title: string; short: string; goal: string; doneWhen: string; }
export const PHASES_700: Phase[] = [
  { step: "Giai đoạn 1", title: "Chẩn đoán — biết mình yếu chỗ nào", short: "Làm chẩn đoán 15 câu để biết mình yếu OD nào.", goal: "Làm lượt chẩn đoán 15 câu trên web app này + đọc bài học của OD yếu nhất. Song song đăng ký IIG LMS và học chương Hướng dẫn sử dụng Gmetrix.", doneWhen: "Đã có mã OD yếu nhất của riêng em (hiện ở thẻ “Hôm nay của em”)." },
  { step: "Giai đoạn 2 — ƯU TIÊN 1", title: "Viết và tinh chỉnh prompt — 39% đề thi (98/250 câu)", short: "Luyện prompt: đếm ví dụ mẫu, reverse prompting, self-consistency.", goal: "Nhóm nhiều câu nhất trong 5 đề thi thử (39%). Học phân biệt zero-shot / one-shot / few-shot, reverse prompting, self-consistency, persona, style guide, prompt có ảnh tham chiếu, bổ sung dữ liệu và ngữ cảnh, định dạng đầu ra, tinh chỉnh theo đối tượng. Làm workshop prompt 2 vòng và 3 bài luyện dạng câu mới ở mục “Luyện theo dạng câu đã gặp”. Lưu ý: Test 3 phần lớn lặp lại ngân hàng câu của Test 2, chỉ xáo trộn thứ tự — ôn kỹ Test 2 gần như bao phủ Test 3.", doneWhen: "Phân biệt được zero/one/few-shot trong 10 giây, viết được prompt 2 vòng đúng rubric, OD yếu nhất về prompt đã chuyển xanh." },
  { step: "Giai đoạn 3 — ƯU TIÊN 2", title: "Đạo đức, bản quyền, pháp lý — 21% đề thi (53/250 câu)", short: "Luyện đạo đức: thiên lệch, bản quyền, riêng tư, deepfake.", goal: "Nhóm nhiều thứ hai trong 5 đề thi thử (21%) — và tăng dần ở đề sau, Test 5 lên 30%. Học thiên lệch dữ liệu và thiên lệch mô hình, guardrails gây thiên lệch, bản quyền dữ liệu huấn luyện, quyền riêng tư/PII, pháp lý, deepfake và tác động xã hội. Bổ sung riêng chủ đề mới ở Test 4–5: deepfake, guardrails, riêng tư/PII. Nhớ: đáp án đúng thường là đáp án trung lập, minh bạch và bảo vệ người khác.", doneWhen: "Làm đúng các tình huống thiên lệch / bản quyền / riêng tư trong bài luyện, không còn sai OD đạo đức trong 2 lượt liên tiếp." },
  { step: "Giai đoạn 4", title: "Kiểm chứng + nền tảng + công cụ — 40% đề thi (99/250 câu)", short: "Luyện kiểm chứng + nền tảng + công cụ; làm đề thử 50 câu trên IIG LMS.", goal: "Kiểm chứng và đánh giá kết quả AI (10%): fact-checking, đối chiếu nguồn độc lập, phát hiện ảnh AI không nhất quán (tay thừa ngón, chữ méo, chi tiết bất thường) và hallucination. Kiến thức nền tảng (19%): Diffusion, VAE, Transformer, kiến trúc LLM, phân loại mô hình, dữ liệu đầu vào, phần cứng, 6 giới hạn GenAI. Công cụ và ứng dụng (11%): chọn công cụ theo nhiệm vụ, nối công cụ với việc cần làm, cá nhân hóa, dịch thuật. Test 4 có thêm câu có hình (2 câu) và prompt cho khả năng tiếp cận. Luyện đều trên IIG LMS: 3 đề tự luyện không giới hạn lượt (96 + 100 + 79 câu), rồi làm 1 đề thi thử 50 câu / 50 phút để quen áp lực thời gian.", doneWhen: "Đề thi thử tuần trên web app đạt từ 70% và không còn câu sai nào đang tồn đọng; đã làm ít nhất 1 đề thi thử 50 câu trên IIG LMS." },
  { step: "Giai đoạn 5", title: "Dùng mã Gmetrix — Training rồi Testing", short: "Nhập mã Gmetrix: Training trước, Testing sau. Mục tiêu 700/1000.", goal: "Đăng nhập gmetrix.net, kiểm tra ngôn ngữ (tiếng Việt hay tiếng Anh) TRƯỚC khi bắt đầu, nhập mã riêng của em, làm Training Mode trước (không giới hạn thời gian, xem giải thích), rồi mới Testing Mode (50 phút, mô phỏng thi thật). Ghi lại mã OD sai để quay về Giai đoạn 2–3 ôn lại.", doneWhen: "Đạt từ 700/1000 điểm — đủ điều kiện nhận giấy chứng nhận điện tử của BTC." },
];

export interface DomainTip { domain: number; title: string; tips: string[]; }
export const DOMAIN_TIPS: DomainTip[] = [
  { domain: 1, title: "Lĩnh vực 1 — Phương pháp AI tạo sinh (mẹo làm bài)", tips: ["GenAI sinh nội dung mới; tìm kiếm chỉ liệt kê kết quả có sẵn.", "Nhớ 4 nhóm mô hình nền tảng — đáp án B trong câu kiểm tra của BTC: Transformer, Diffusion, GAN, VAE.", "Thuộc 6 giới hạn: ảo giác/thông tin cũ, thiên lệch, thiếu nhất quán, chi phí tính toán, quyền riêng tư, thay đổi nhanh.", "Chọn công cụ theo tiêu chí nhiệm vụ, không theo độ nổi tiếng; đọc kỹ mô tả chức năng trước khi chọn.",
    "Bẫy mất điểm: câu Đúng/Sai từng ý — chỉ cần 1 ý sai là mất cả câu, đọc kỹ từng ý một; câu chọn 2 đáp án — phải chọn đủ 2, thiếu 1 cũng sai; câu kéo-thả nối cặp và câu điền từ — kiểm tra lại chính tả và thứ tự trước khi nộp."] },
  { domain: 2, title: "Lĩnh vực 2 — Viết prompt cơ bản (mẹo làm bài)", tips: ["Prompt tốt đủ 4 yếu tố: vai trò – ngữ cảnh – yêu cầu – định dạng.", "Nhớ 6 động từ: Identify, Summarize, Reformat, Edit, Transform, Translate — đề hay hỏi prompt nào phù hợp với từng việc.", "Few-shot = đưa vài ví dụ mẫu để AI làm theo đúng mẫu; zero-shot = không đưa ví dụ nào.", "Muốn tóm tắt tốt: dán đúng nội dung cần tóm tắt kèm đối tượng đọc, độ dài và ý cần giữ — không thêm dữ kiện ngoài tài liệu.",
    "Bẫy mất điểm (nhóm 39% đề thi): đáp án zero-shot / one-shot / few-shot rất giống nhau — đếm số ví dụ mẫu trong prompt: 0 ví dụ là zero-shot, 1 ví dụ là one-shot, từ 2 ví dụ trở lên là few-shot. Reverse prompting là AI hỏi ngược lại để thu thập thông tin, không phải người dùng hỏi lại AI."] },
  { domain: 3, title: "Lĩnh vực 3 — Tinh chỉnh prompt (mẹo làm bài)", tips: ["Prompt hỏng: nội dung chưa rõ → làm rõ; quá dài → chia nhiều bước.", "Thêm đầu vào không chỉ sửa chữ: few-shot, bảng thuật ngữ, mẫu tài liệu, nguồn tham chiếu, lịch sử hội thoại.", "Phân biệt 5 kỹ thuật nâng cao: Chain-of-Thought (suy luận từng bước), Self-Consistency (nhiều phương án rồi đối chiếu), Generate Knowledge (kích hoạt kiến thức nền trước), Prompt Chaining (nối nhiều prompt), Reverse Prompting (AI hỏi ngược lại).", "Kiểm chứng 3 loại: sự kiện lịch sử (đối chiếu SGK/nguồn chính thống), thông tin hiện tại (xem ngày cập nhật), dữ liệu số (đơn vị, phép tính). Không hỏi lại cùng một AI — đó không phải kiểm chứng độc lập.",
    "Bẫy mất điểm: câu phát hiện ảnh AI — nhìn chi tiết bất thường (tay, chữ, bóng, số ngón) chứ không nhìn ảnh có đẹp hay không; câu kiểm chứng — đáp án đúng luôn là đối chiếu nguồn độc lập, không phải hỏi lại cùng AI đó."] },
  { domain: 4, title: "Lĩnh vực 4 — Đạo đức, pháp luật và tác động xã hội (mẹo làm bài)", tips: ["Thiên lệch đến từ dữ liệu huấn luyện — dùng ngôn ngữ trung lập.", "Không đưa dữ liệu nhạy cảm (CCCD, mật khẩu, sức khỏe, điểm số) lên AI công cộng; kiểm tra giấy phép trước khi dùng ảnh AI cung cấp.", "Dùng AI không tự động là gian lận — chỉ gian lận khi vi phạm quy định hoặc thể hiện sai về công sức, nguồn gốc. Khai báo rõ đã dùng AI vào việc gì.", "Người dùng chịu trách nhiệm cuối cùng với kết quả AI; với y tế, pháp lý, tài chính phải hỏi chuyên gia thật, không làm theo AI ngay.",
    "Bẫy mất điểm (nhóm 21% đề thi): đáp án nghe “tiện” nhất thường sai — ví dụ dùng dữ liệu có bản quyền vì “AI đã tạo ra rồi” hay chia sẻ ảnh deepfake vì “chỉ đùa thôi”. Chọn đáp án trung lập, minh bạch, xin phép và bảo vệ quyền riêng tư."] },
];

// Bản đồ 5 đề thi thử Sample Test 1–5 trên IIG LMS (tổng 250 câu:
// Test 1 50 câu + Test 2–5 200 câu, mỗi đề 50 câu / 50 phút / 1 lượt).
// CHỈ DÙNG TỈ LỆ CHỦ ĐỀ — không sao chép nguyên văn câu hỏi hay đáp án.
// Trang LMS không hiển thị nhãn Lĩnh vực từng câu, nên cột "tương ứng"
// là SUY LUẬN của app từ đề cương 4 Lĩnh vực của Certiport, không phải
// nhãn chính thức của BTC — app ghi rõ điều này cho học sinh.
// Test 3 phần lớn lặp lại ngân hàng câu của Test 2, chỉ xáo trộn thứ tự.
// Đạo đức tăng dần ở đề sau (Test 5 lên 30%); Test 4–5 có chủ đề mới:
// câu có hình, riêng tư/PII, bản quyền dữ liệu huấn luyện, prompt cho
// khả năng tiếp cận, deepfake, guardrails gây thiên lệch, giới hạn GenAI,
// generate-knowledge prompting, giảm thiểu rủi ro.
export interface SampleGroup { rank: number; name: string; count: number; pct: number; domains: string; oneLine: string; skills: string; forms: string; trap: string; }
export const SAMPLE_GROUPS: SampleGroup[] = [
  { rank: 1, name: "Viết và tinh chỉnh prompt", count: 98, pct: 39, domains: "Lĩnh vực 2–3", oneLine: "Đếm ví dụ mẫu: 0 = zero-shot, 1 = one-shot, 2+ = few-shot.", skills: "Phân biệt zero-shot / one-shot / few-shot; reverse prompting; self-consistency; persona; style guide; prompt có ảnh tham chiếu; bổ sung dữ liệu và ngữ cảnh; định dạng đầu ra; tinh chỉnh theo đối tượng.", forms: "Trắc nghiệm 1 đáp án, chọn 2 đáp án, Đúng/Sai từng ý, kéo-thả nối cặp.", trap: "Đáp án zero/one/few-shot rất giống nhau — đếm số ví dụ mẫu trong prompt. Reverse prompting là AI hỏi ngược lại, không phải người dùng hỏi lại." },
  { rank: 2, name: "Đạo đức, bản quyền, pháp lý, thiên lệch, riêng tư", count: 53, pct: 21, domains: "Lĩnh vực 4", oneLine: "Đáp án đúng thường trung lập, minh bạch, bảo vệ riêng tư.", skills: "Thiên lệch dữ liệu và thiên lệch mô hình; guardrails gây thiên lệch; bản quyền dữ liệu huấn luyện; quyền riêng tư/PII; hậu quả pháp lý; deepfake; tác động xã hội.", forms: "Trắc nghiệm tình huống, Đúng/Sai từng ý.", trap: "Đáp án nghe “tiện” nhất thường sai. Chọn đáp án trung lập, minh bạch, xin phép và bảo vệ quyền riêng tư." },
  { rank: 3, name: "Kiến thức nền tảng AI tạo sinh", count: 48, pct: 19, domains: "Lĩnh vực 1", oneLine: "Nhớ đáp án B: Transformer, Diffusion, GAN, VAE.", skills: "Diffusion, VAE, Transformer; kiến trúc LLM; phân loại mô hình; dữ liệu đầu vào; phần cứng; 6 giới hạn GenAI (ảo giác, thiên lệch, thiếu nhất quán, chi phí, riêng tư, thay đổi nhanh).", forms: "Trắc nghiệm 1 đáp án, câu có hình ảnh.", trap: "Đừng nhầm mô hình tạo ảnh (Diffusion, GAN, VAE) với mô hình ngôn ngữ (Transformer). Nhớ đáp án B của BTC: Transformer, Diffusion, GAN, VAE." },
  { rank: 4, name: "Công cụ và ứng dụng AI", count: 27, pct: 11, domains: "Lĩnh vực 1–2", oneLine: "Chọn công cụ theo việc cần làm, không theo độ nổi tiếng.", skills: "Chọn công cụ theo nhiệm vụ; nối công cụ với việc cần làm; cá nhân hóa; dịch thuật; prompt cho khả năng tiếp cận.", forms: "Trắc nghiệm 1 đáp án, kéo-thả nối cặp.", trap: "Chọn công cụ theo mô tả chức năng, không theo độ nổi tiếng. Đọc kỹ việc cần làm rồi mới nối công cụ." },
  { rank: 5, name: "Kiểm chứng và đánh giá kết quả AI", count: 24, pct: 10, domains: "Lĩnh vực 3", oneLine: "Kiểm chứng bằng nguồn độc lập, đừng hỏi lại cùng AI.", skills: "Fact-checking; đối chiếu nguồn độc lập; hallucination; phát hiện ảnh AI không nhất quán (tay thừa ngón, chữ méo, bóng sai).", forms: "Trắc nghiệm, Đúng/Sai từng ý, câu có hình ảnh.", trap: "Hỏi lại cùng một AI không phải kiểm chứng độc lập. Nhìn chi tiết bất thường trong ảnh, không nhìn ảnh có đẹp hay không." },
];
export const SAMPLE_TEST_NOTE = "Tổng 250 câu — 5 đề thi thử Sample Test 1–5 trên IIG LMS (mỗi đề 50 câu, 50 phút, 1 lượt). Test 3 phần lớn lặp lại ngân hàng câu của Test 2, chỉ xáo trộn thứ tự — ôn kỹ Test 2 gần như bao phủ Test 3. Đạo đức tăng dần ở đề sau (Test 5 lên 30%). Tỉ lệ là phân tích chủ đề — không sao chép câu hỏi hay đáp án.";

// Bài luyện theo đúng dạng câu đã gặp trong đề thi thử.
// Đây là bài tập DO APP SOẠN (tình huống và ví dụ tự viết, không phải
// đề chính thức, không sao chép nguyên văn đề thi thử). Mục đích là
// luyện đúng kỹ năng và đúng dạng câu, để khi gặp đề thật em không bị lạ.
export interface Drill { id: string; group: string; title: string; goal: string; steps: string[]; example: string; check: string; }
export const DRILLS: Drill[] = [
  { id: "shot", group: "Viết và tinh chỉnh prompt — 39%", title: "Phân biệt zero / one / few-shot trong 10 giây", goal: "Đếm ví dụ mẫu trong prompt rồi chọn đáp án.", steps: ["Đọc prompt, đếm có bao nhiêu cặp ví dụ đầu vào → đầu ra.", "0 ví dụ = zero-shot; 1 ví dụ = one-shot; từ 2 ví dụ trở lên = few-shot.", "Đừng nhầm với độ dài prompt: prompt dài mà không có ví dụ vẫn là zero-shot."], example: "Prompt A: “Dịch câu sau sang tiếng Anh: …” (không ví dụ). Prompt B: “Dịch theo mẫu sau: ‘Xin chào’ → ‘Hello’. Dịch câu: …” (1 ví dụ). Prompt C: đưa 3 cặp câu Việt → Anh rồi mới yêu cầu dịch (3 ví dụ).", check: "A là zero-shot, B là one-shot, C là few-shot. Tự viết 1 prompt few-shot cho việc tóm tắt bài Sinh học rồi đối chiếu với bạn." },
  { id: "reverse", group: "Viết và tinh chỉnh prompt — 39%", title: "Reverse prompting — để AI hỏi ngược lại", goal: "Reverse prompting = AI hỏi ngược lại để lấy đủ thông tin.", steps: ["Viết yêu cầu chung chung, ví dụ: “Soạn giáo án tiết Tin học lớp 10.”", "Thêm câu: “Trước khi soạn, hãy hỏi tôi những thông tin còn thiếu.”", "Trả lời các câu hỏi của AI, rồi mới yêu cầu AI soạn bản cuối."], example: "Prompt tốt: “Bạn là giáo viên Tin học. Hãy hỏi tôi 5 câu về lớp học, thời lượng, mục tiêu rồi mới soạn giáo án.”", check: "Nếu AI bắt đầu soạn ngay mà không hỏi gì, prompt đó CHƯA phải reverse prompting — cần thêm câu yêu cầu AI hỏi ngược lại." },
  { id: "self-consistency", group: "Viết và tinh chỉnh prompt — 39%", title: "Self-consistency — nhiều đáp án rồi đối chiếu", goal: "Giải 3 cách độc lập rồi chọn đáp án nhất quán nhất.", steps: ["Yêu cầu AI giải bài toán bằng 3 cách độc lập.", "So sánh 3 đáp án: đáp án nào lặp lại nhiều nhất thường đáng tin hơn.", "Kiểm tra lại từng bước của cách đúng, không tin ngay vì “AI nói vậy”."], example: "“Giải phương trình 2x + 3 = 11 bằng 3 cách khác nhau, rồi cho biết đáp án nào nhất quán nhất và vì sao.”", check: "Đáp án đúng phải giống nhau ở cả 3 cách. Nếu 3 cách cho 3 đáp án khác nhau, phải kiểm tra lại từng bước tính." },
  { id: "bias", group: "Đạo đức, bản quyền, pháp lý — 21%", title: "Nhận diện thiên lệch trong tình huống", goal: "Tìm thiên lệch từ đâu, chọn cách xử lý trung lập.", steps: ["Đọc tình huống, hỏi: dữ liệu huấn luyện có lệch không? Câu lệnh có nêu giới tính, tuổi, quê quán không cần thiết không?", "Chọn cách dùng ngôn ngữ trung lập, chỉ nói về chuyên môn và tiêu chí công việc.", "Nhớ: AI học từ dữ liệu do con người tạo ra — dữ liệu lệch thì đầu ra lệch."], example: "Tình huống tự luyện: AI gợi ý ứng viên lập trình viên toàn nam vì dữ liệu lịch sử chủ yếu là nam. Cách xử lý đúng: bỏ tiêu chí giới tính, chỉ đánh giá kỹ năng và kinh nghiệm.", check: "Đáp án đúng luôn là đáp án loại bỏ yếu tố không liên quan tới chuyên môn và bảo vệ sự công bằng." },
  { id: "verify", group: "Kiểm chứng và đánh giá kết quả AI — 10%", title: "Kiểm chứng nguồn — đừng hỏi lại cùng AI", goal: "Kiểm chứng bằng nguồn độc lập, không hỏi lại cùng AI.", steps: ["Sự kiện lịch sử: đối chiếu sách giáo khoa hoặc nguồn chính thống.", "Thông tin hiện tại: xem ngày cập nhật — thông tin cũ có thể đã sai.", "Dữ liệu số: kiểm tra đơn vị, phép tính, thời gian và mẫu dữ liệu."], example: "AI nói “Trường X có 2.000 học sinh”. Cách kiểm chứng đúng: tra trang web chính thức của trường hoặc hỏi thầy cô — không hỏi lại chính AI đó “có đúng không?”", check: "Hỏi lại cùng một AI không phải kiểm chứng độc lập. Phải có ít nhất một nguồn độc lập khác." },
  { id: "ai-image", group: "Kiểm chứng và đánh giá kết quả AI — 10%", title: "Phát hiện ảnh AI giả — nhìn chi tiết, không nhìn độ đẹp", goal: "Nhìn tay, chữ, bóng — không nhìn ảnh có đẹp hay không.", steps: ["Nhìn tay và ngón tay: thừa ngón, ngón cong bất thường là dấu hiệu AI.", "Nhìn chữ trong ảnh: chữ méo, chữ vô nghĩa là dấu hiệu AI.", "Nhìn bóng, gương, số lượng vật thể có nhất quán không; kiểm tra nguồn ảnh từ đâu."], example: "Tự luyện: mở 1 ảnh AI tạo sẵn và 1 ảnh chụp thật, liệt kê 3 điểm khác nhau về tay, chữ và bóng trước khi đoán ảnh nào là AI.", check: "Ảnh đẹp không có nghĩa là ảnh thật. Chỉ kết luận sau khi đã kiểm tra tay, chữ, bóng và nguồn ảnh." },
  { id: "chon-2", group: "Dạng câu dễ mất điểm — chọn 2 đáp án 26,5%", title: "Chọn 2 đáp án — đếm đủ rồi mới nộp", goal: "Chọn đúng 2 đáp án, thiếu 1 cũng sai.", steps: ["Đọc câu hỏi, gạch chân số đáp án cần chọn (2).", "Loại đáp án sai rõ trước, còn lại đối chiếu từng đáp án với câu hỏi.", "Đếm lại: đã chọn đủ 2 chưa, rồi mới sang câu sau."], example: "Tự luyện: viết 1 câu hỏi có 4 phương án, trong đó 2 đáp án đúng về few-shot prompting, 2 đáp án sai rõ — đổi vai với bạn cùng luyện.", check: "Chưa đủ 2 đáp án thì câu đó chưa xong — đừng nộp khi còn thiếu." },
  { id: "dung-sai", group: "Dạng câu dễ mất điểm — Đúng/Sai từng ý 20,5%", title: "Đúng/Sai từng ý — 1 ý sai là mất cả câu", goal: "Đọc kỹ từng ý một, đừng đọc lướt.", steps: ["Đọc từng ý riêng, không đọc gộp cả câu.", "Ý nào có chữ “luôn luôn / không bao giờ / tất cả” thì kiểm tra kỹ — thường là bẫy.", "Chỉ chọn Đúng khi chắc chắn, còn nghi ngờ thì đánh dấu xem lại."], example: "Tự luyện: lấy 1 đoạn giải thích về thiên lệch, tách thành 4 ý nhỏ, tự đặt Đúng/Sai cho từng ý rồi đối chiếu với bạn.", check: "1 ý sai là mất cả câu — đọc chậm lại vẫn nhanh hơn làm lại." },
  { id: "keo-tha", group: "Dạng câu dễ mất điểm — kéo-thả/nối 19%", title: "Kéo-thả nối cặp — nối xong kiểm tra lại thứ tự", goal: "Nối đúng cặp, kiểm tra lại trước khi nộp.", steps: ["Đọc hết các cặp trước khi nối, đừng nối ngay cặp đầu tiên.", "Nối cặp chắc chắn trước, cặp còn lại suy luận sau.", "Kiểm tra lại toàn bộ thứ tự trước khi sang câu sau."], example: "Tự luyện: nối 4 kỹ thuật (Chain-of-Thought, Self-Consistency, Generate Knowledge, Reverse Prompting) với đúng định nghĩa của từng kỹ thuật.", check: "Nối xong đọc lại cả 4 cặp một lượt — 1 cặp sai kéo theo cả câu sai." },
];

export const GMETRIX_CHECKLIST: string[] = [
  "Thi trên máy tính (Windows 10 trở lên), KHÔNG thi bằng điện thoại hay máy tính bảng.",
  "Kiểm tra và chọn đúng ngôn ngữ (tiếng Việt hoặc tiếng Anh) TRƯỚC khi bắt đầu — đã bắt đầu thì không đổi được.",
  "Làm Training Mode trước: không giới hạn thời gian, có giải thích đáp án sau từng câu.",
  "Chỉ chuyển sang Testing Mode (50 phút, mô phỏng thi thật, không xem đáp án tới khi nộp) khi đã luyện xong.",
  "Mỗi lần bấm New test tốn 1 lượt của mã — mã của em chỉ có 1 lượt, đừng bấm thử cho vui.",
  "Một tài khoản chỉ đăng nhập 1 thiết bị tại một thời điểm; nếu mất mạng, bài tự lưu — vào lại bằng Resume Test.",
  "Trong phòng thi không dùng điện thoại hay AI bên ngoài để tra đáp án — đó là gian lận, có thể bị hủy kết quả.",
];

// 3 đề tự luyện trong Phòng luyện IIG LMS — phân tích chủ đề từ mẫu 61/275 câu
// lúc 23:20 ngày 07/12/2026. Đây là ƯỚC LƯỢNG TỪ MẪU, không phải đếm toàn bộ.
// Không sao chép nguyên văn câu hỏi hay đáp án của BTC.
export interface PracticeTest { id: string; name: string; short: string; detail: string; }
export const PRACTICE_TESTS: PracticeTest[] = [
  { id: "co-so", name: "Đề cấp cơ sở — 96 câu", short: "Nặng prompt 33% + đạo đức 21%. Đi theo Giai đoạn 2–3.", detail: "Tỉ lệ mẫu: prompt 33%, nền tảng 25%, đạo đức 21%, công cụ 17%, kiểm chứng 4%. Luyện prompt và đạo đức trước, giống đề thi thử Sample Test 1." },
  { id: "round3", name: "Đề Round 3 Form C — 100 câu, tiếng Việt", short: "Nặng học máy kỹ thuật nhất: nền tảng 48% + kiểm chứng 33%.", detail: "Tỉ lệ mẫu: nền tảng học máy 48% (chia train/test, hồi quy tuyến tính vs logistic, quá khớp/thiếu khớp, học có/không giám sát), kiểm chứng 33% (chọn thước đo RMSE, độ chính xác), đạo đức 19%, gần như không có prompt. Đề này khác hẳn 2 đề kia — học phần kỹ thuật ở mục “10 cặp dễ nhầm” bên dưới." },
  { id: "round2", name: "Đề Round 2 Test 2 — 79 câu", short: "Nặng prompt 37,5% + đạo đức 31%. Đi theo Giai đoạn 2–3.", detail: "Tỉ lệ mẫu: prompt 37,5%, đạo đức 31%, công cụ 12,5%, nền tảng 12,5%, kiểm chứng 6%. Giống đề cấp cơ sở: ưu tiên prompt và đạo đức." },
];
export const PRACTICE_TESTS_NOTE = "Tổng mẫu 61/275 câu: nền tảng 30%, prompt 23%, đạo đức 23%, kiểm chứng 15%, công cụ 10%. Đây là ước lượng từ mẫu, không phải đếm toàn bộ 275 câu.";

// 10 cặp khái niệm dễ nhầm — mỗi cặp chỉ 1 dòng giải thích.
export interface Confusable { pair: string; oneLine: string; }
export const CONFUSABLES: Confusable[] = [
  { pair: "Tạo sinh vs dự đoán", oneLine: "Tạo sinh sinh nội dung mới; dự đoán chỉ đoán kết quả từ dữ liệu có sẵn." },
  { pair: "Hồi quy tuyến tính vs logistic", oneLine: "Tuyến tính đoán số liên tục; logistic phân loại (đúng/sai, có/không)." },
  { pair: "Học có giám sát vs không giám sát", oneLine: "Có giám sát học từ dữ liệu đã gán nhãn; không giám sát tự tìm nhóm/mẫu." },
  { pair: "Quá khớp vs thiếu khớp", oneLine: "Quá khớp học thuộc cả nhiễu, kém trên dữ liệu mới; thiếu khớp học chưa đủ, sai cả trên dữ liệu cũ." },
  { pair: "Ảo giác vs thông tin sai lệch", oneLine: "Ảo giác là AI tự bịa nghe hợp lý; thông tin sai lệch là nội dung sai được lan truyền." },
  { pair: "Thiên lệch qua biến đại diện", oneLine: "Bỏ giới tính nhưng giữ biến tương quan thì thiên lệch vẫn lọt qua." },
  { pair: "Persona vs giọng điệu", oneLine: "Persona là vai trò AI đóng; giọng điệu là cách nói (trang trọng, thân thiện)." },
  { pair: "Zero / one / few-shot", oneLine: "Đếm ví dụ mẫu: 0 = zero-shot, 1 = one-shot, 2+ = few-shot." },
  { pair: "Chọn thước đo RMSE", oneLine: "RMSE đo sai số dự đoán số; độ chính xác đo tỉ lệ phân loại đúng." },
  { pair: "Bản quyền AI", oneLine: "AI tạo ra chưa chắc thuộc về em — kiểm tra điều khoản, đừng sao chép tác phẩm có bản quyền." },
];

// Dạng câu dễ mất điểm — mỗi dạng 1 dòng.
export const TRAP_FORMS: string[] = [
  "Tổng 250 câu: 1 đáp án 30%, chọn 2 đáp án 26,5%, Đúng/Sai từng ý 20,5%, kéo-thả/nối 19%, chọn 3 đáp án 4%. Không có điền từ gõ tay.",
  "Chọn 2–3 đáp án: phải chọn đủ số đáp án, thiếu 1 cũng sai.",
  "Đúng/Sai từng ý: 1 ý sai là mất cả câu — đọc kỹ từng ý một.",
  "Kéo-thả nối cặp: kiểm tra lại thứ tự trước khi nộp.",
  "Câu phủ định: gạch chân chữ “không đúng / không phải / không nên” rồi mới chọn.",
];

export interface WorkshopTopic { id: string; title: string; originalPrompt: string; hint: string; }
export const WORKSHOP_TOPICS: WorkshopTopic[] = [
  { id: "tiet-kiem-dien", title: "Bản tin tiết kiệm điện", originalPrompt: "Viết bản tin ngắn về tiết kiệm điện.", hint: "Vòng 1: thêm người đọc, cấu trúc, độ dài. Vòng 2: thêm số liệu đã kiểm chứng và kiểm tra kết quả." },
  { id: "ngay-hoi-tai-che", title: "Ngày hội tái chế của trường", originalPrompt: "Viết lời giới thiệu cho ngày hội tái chế của trường.", hint: "Dùng hình vẽ minh họa, không lấy hình thật của học sinh. Clip mô tả ≤ 10 giây." },
  { id: "poster-an-toan-mang", title: "Poster an toàn mạng", originalPrompt: "Làm poster nhắc học sinh cẩn thận khi chia sẻ thông tin trên mạng.", hint: "Xác định rõ đối tượng đọc, thông điệp chính và định dạng đầu ra mong muốn." },
];

export const RUBRIC = [
  "Có đủ 4 yếu tố CONTENT – STYLE – PERSONA – CONTEXT",
  "Nêu rõ người đọc / đối tượng",
  "Có cấu trúc và độ dài cụ thể",
  "Có dữ liệu đã kiểm chứng hoặc nguồn tham chiếu",
  "Có bước kiểm tra lại kết quả trước khi dùng",
  "Nêu được 1 rủi ro còn tồn tại",
];
