import { Question } from "../types";

export const ENGLISH_12_QUESTIONS: Question[] = [
  // ==========================================
  // CÁC CÂU HỎI TỔNG QUAN / ĐỀ MINH HỌA 2025
  // ==========================================
  // ==========================================
  // CHUYÊN ĐỀ 1: NGỮ ÂM (PHÁT ÂM & TRỌNG ÂM)
  // ==========================================
  {
    id: "Q-ENG-PHONETICS-01",
    subjectId: "tieng-anh-12",
    topicId: "anh-phonetics",
    topicName: "Ngữ âm: Phát âm & Trọng âm",
    chapterName: "Chuyên đề 1: Phonetics & Stress",
    difficulty: "NhanBiet",
    type: "multiple_choice",
    content: "Mark the letter A, B, C, or D to indicate the word whose underlined part differs from the other three in pronunciation:\n\n**A.** play**ed**    **B.** intend**ed**    **C.** liv**ed**    **D.** smil**ed**",
    options: [
      { id: "A", content: "played" },
      { id: "B", content: "intended" },
      { id: "C", content: "lived" },
      { id: "D", content: "smiled" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "Quy tắc phát âm đuôi '-ed': có 3 cách đọc là /id/, /t/, hoặc /d/.",
      level2_formula: "Đuôi '-ed' đọc là /id/ khi động từ kết thúc bằng âm /t/ hoặc /d/ (như intend, need, want).",
      level3_steps: "'intended' kết thúc bằng âm /d/ nên đọc là /ɪnˈten.dɪd/ (/id/), còn lại các từ kết thúc bằng phụ âm hữu thanh nên đọc là /d/.",
    },
    explanation: "Quy tắc phát âm đuôi -ed:\n- intended: /ɪnˈten.dɪd/ (phát âm là /ɪd/ vì từ gốc tận cùng là âm /d/)\n- played: /pleɪd/ (phát âm là /d/)\n- lived: /lɪvd/ (phát âm là /d/)\n- smiled: /smaɪld/ (phát âm là /d/)\n=> Đáp án đúng là B.",
    sourceDocTitle: "Đề minh họa Tốt nghiệp THPT 2025 - Môn Tiếng Anh",
  },
  {
    id: "Q-ENG-PHONETICS-02",
    subjectId: "tieng-anh-12",
    topicId: "anh-phonetics",
    topicName: "Ngữ âm: Phát âm & Trọng âm",
    chapterName: "Chuyên đề 1: Phonetics & Stress",
    difficulty: "NhanBiet",
    type: "multiple_choice",
    content: "Mark the letter A, B, C, or D to indicate the word that differs from the other three in the position of primary stress:\n\n**A.** protect    **B.** provide    **C.** damage    **D.** pollute",
    options: [
      { id: "A", content: "protect" },
      { id: "B", content: "provide" },
      { id: "C", content: "damage" },
      { id: "D", content: "pollute" },
    ],
    correctAnswer: "C",
    hints: {
      level1_concept: "Quy tắc trọng âm đối với động từ và danh từ 2 âm tiết.",
      level2_formula: "Đa số động từ 2 âm tiết có trọng âm rơi vào âm tiết thứ 2; danh từ/động từ đặc biệt như 'damage' trọng âm rơi vào âm 1.",
      level3_steps: "protect /prəˈtekt/ (âm 2), provide /prəˈvaɪd/ (âm 2), pollute /pəˈluːt/ (âm 2). Riêng damage /ˈdæm.ɪdʒ/ trọng âm ở âm tiết thứ 1.",
    },
    explanation: "Xét vị trí trọng âm:\n- damage /ˈdæm.ɪdʒ/: trọng âm rơi vào âm tiết thứ nhất.\n- protect /prəˈtekt/, provide /prəˈvaɪd/, pollute /pəˈluːt/: trọng âm đều rơi vào âm tiết thứ hai.\n=> Đáp án đúng là C.",
    sourceDocTitle: "Ngân hàng câu hỏi Tiếng Anh 12 - Chuẩn BGD",
  },
  {
    id: "Q-ENG-PHONETICS-03",
    subjectId: "tieng-anh-12",
    topicId: "anh-phonetics",
    topicName: "Ngữ âm: Phát âm & Trọng âm",
    chapterName: "Chuyên đề 1: Phonetics & Stress",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Mark the letter A, B, C, or D to indicate the word whose underlined part differs from the other three in pronunciation:\n\n**A.** cl**ea**r    **B.** d**ea**r    **C.** h**ea**r    **D.** b**ea**r",
    options: [
      { id: "A", content: "clear" },
      { id: "B", content: "dear" },
      { id: "C", content: "hear" },
      { id: "D", content: "bear" },
    ],
    correctAnswer: "D",
    hints: {
      level1_concept: "Phát âm của nhóm nguyên âm 'ea' trong tiếng Anh.",
      level2_formula: "'ea' có thể phát âm là /ɪə/ (clear, dear, hear) hoặc /eə/ (bear, pear).",
      level3_steps: "'bear' phát âm là /beə/ (hoặc /ber/), trong khi các từ còn lại phát âm là /ɪə/.",
    },
    explanation: "Phát âm nguyên âm 'ea':\n- bear: /beə(r)/ (/eə/)\n- clear: /klɪə(r)/ (/ɪə/)\n- dear: /dɪə(r)/ (/ɪə/)\n- hear: /hɪə(r)/ (/ɪə/)\n=> Đáp án đúng là D.",
    sourceDocTitle: "Đề minh họa Tốt nghiệp THPT 2025 - Môn Tiếng Anh",
  },
  {
    id: "Q-ENG-PHONETICS-04",
    subjectId: "tieng-anh-12",
    topicId: "anh-phonetics",
    topicName: "Ngữ âm: Phát âm & Trọng âm",
    chapterName: "Chuyên đề 1: Phonetics & Stress",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Mark the letter A, B, C, or D to indicate the word that differs from the other three in the position of primary stress:\n\n**A.** generation    **B.** communication    **C.** environmental    **D.** economic",
    options: [
      { id: "A", content: "generation" },
      { id: "B", content: "communication" },
      { id: "C", content: "environmental" },
      { id: "D", content: "economic" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "Quy tắc trọng âm với từ có hậu tố '-tion', '-ic', '-al'.",
      level2_formula: "Hậu tố '-tion' và '-ic' làm trọng âm rơi vào âm tiết ngay liền trước nó.",
      level3_steps: "generation (âm 3), environmental (âm 4 từ gốc environment), economic (âm 3). Riêng communication có 5 âm tiết, trọng âm rơi vào âm 4.",
    },
    explanation: "Xét vị trí trọng âm từ nhiều âm tiết:\n- communication /kəˌmjuː.nɪˈkeɪ.ʃən/: trọng âm rơi vào âm tiết thứ 4.\n- generation /ˌdʒen.əˈreɪ.ʃən/: trọng âm rơi vào âm tiết thứ 3.\n- environmental /ɪnˌvaɪ.rənˈmen.təl/: trọng âm rơi vào âm tiết thứ 3 (/men/).\n- economic /ˌiː.kəˈnɒm.ɪk/: trọng âm rơi vào âm tiết thứ 3.\n=> Đáp án đúng là B.",
    sourceDocTitle: "Ngân hàng câu hỏi Tiếng Anh 12 - Chuẩn BGD",
  },

  // ==========================================
  // CHUYÊN ĐỀ 2: NGỮ PHÁP & TỪ VỰNG TRỌNG TÂM
  // ==========================================
  {
    id: "Q-ENG-GRAMMAR-01",
    subjectId: "tieng-anh-12",
    topicId: "anh-grammar-vocab",
    topicName: "Ngữ pháp & Từ vựng trọng tâm",
    chapterName: "Chuyên đề 2: Grammar & Vocabulary",
    difficulty: "NhanBiet",
    type: "multiple_choice",
    content: "If she _______ harder, she would pass the national high school examination with flying colours.",
    options: [
      { id: "A", content: "studied" },
      { id: "B", content: "studies" },
      { id: "C", content: "had studied" },
      { id: "D", content: "would study" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "Cấu trúc câu điều kiện loại 2 (Conditional Sentence Type 2).",
      level2_formula: "Mệnh đề If: S + V-ed / V2 (quá khứ đơn) | Mệnh đề chính: S + would / could + V-inf.",
      level3_steps: "Vế chính có 'would pass' => Đây là câu điều kiện loại 2, vế If chia ở thì quá khứ đơn (studied).",
    },
    explanation: "Cấu trúc câu điều kiện loại 2 diễn tả giả định trái ngược với thực tế ở hiện tại:\nIf + S + V(quá khứ đơn), S + would/could + V(nguyên mẫu).\nVì mệnh đề chính là 'she would pass' nên mệnh đề If phải dùng 'studied'.\n=> Đáp án đúng là A.",
    sourceDocTitle: "Ngữ pháp Tiếng Anh 12 - THPT",
  },
  {
    id: "Q-ENG-GRAMMAR-02",
    subjectId: "tieng-anh-12",
    topicId: "anh-grammar-vocab",
    topicName: "Ngữ pháp & Từ vựng trọng tâm",
    chapterName: "Chuyên đề 2: Grammar & Vocabulary",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "The green campaign was _______ successful that thousands of local residents volunteered to clean up the riverbank.",
    options: [
      { id: "A", content: "too" },
      { id: "B", content: "such" },
      { id: "C", content: "so" },
      { id: "D", content: "very" },
    ],
    correctAnswer: "C",
    hints: {
      level1_concept: "Cấu trúc chỉ kết quả: 'so... that' và 'such... that'.",
      level2_formula: "'so + adj/adv + that' vs 'such + (a/an) + adj + noun + that'.",
      level3_steps: "Sau chỗ trống là tính từ 'successful' và liên từ 'that' => dùng 'so'.",
    },
    explanation: "Cấu trúc kết quả:\nS + be + SO + adj + THAT + clause (quá... đến nỗi mà).\nVì 'successful' là tính từ độc lập (không đi kèm danh từ), ta dùng 'so'. Nếu có cụm danh từ (ví dụ: such a successful campaign that...) thì mới dùng 'such'.\n=> Đáp án đúng là C.",
    sourceDocTitle: "Chuyên đề Ngữ pháp 12 - Liên từ chỉ kết quả",
  },
  {
    id: "Q-ENG-GRAMMAR-03",
    subjectId: "tieng-anh-12",
    topicId: "anh-grammar-vocab",
    topicName: "Ngữ pháp & Từ vựng trọng tâm",
    chapterName: "Chuyên đề 2: Grammar & Vocabulary",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "The government is trying to encourage citizens to _______ their carbon footprint by using public transport and renewable energy.",
    options: [
      { id: "A", content: "reduce" },
      { id: "B", content: "increase" },
      { id: "C", content: "expand" },
      { id: "D", content: "prolong" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "Cụm từ cố định (Collocation) về chủ đề môi trường (Environment - Tiếng Anh 12 Unit 2/3).",
      level2_formula: "Cụm 'reduce one's carbon footprint' = cắt giảm dấu chân carbon / lượng khí thải carbon.",
      level3_steps: "Hành động đi xe buýt công cộng và dùng năng lượng tái tạo nhằm mục đích 'giảm' (reduce) khí thải ô nhiễm.",
    },
    explanation: "Collocation trong chủ đề Môi trường:\n- 'reduce one's carbon footprint': giảm lượng phát thải khí nhà kính/dấu chân carbon.\n- A. reduce (giảm) - Phù hợp ngữ nghĩa và ngữ cảnh.\n- B. increase (tăng)\n- C. expand (mở rộng)\n- D. prolong (kéo dài)\n=> Đáp án đúng là A.",
    sourceDocTitle: "Từ vựng Tiếng Anh 12 - Global Success",
  },
  {
    id: "Q-ENG-GRAMMAR-04",
    subjectId: "tieng-anh-12",
    topicId: "anh-grammar-vocab",
    topicName: "Ngữ pháp & Từ vựng trọng tâm",
    chapterName: "Chuyên đề 2: Grammar & Vocabulary",
    difficulty: "VanDungCao",
    type: "multiple_choice",
    content: "_______ all the requirements for graduation, Lan began applying for internships at international technology firms.",
    options: [
      { id: "A", content: "Having fulfilled" },
      { id: "B", content: "Fulfilled" },
      { id: "C", content: "To fulfill" },
      { id: "D", content: "Being fulfilled" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "Rút gọn mệnh đề trạng ngữ đồng chủ ngữ bằng phân từ hoàn thành (Perfect Participle).",
      level2_formula: "Having + V3/V-ed dùng khi hành động ở mệnh đề phụ xảy ra và hoàn tất TRƯỚC hành động ở mệnh đề chính.",
      level3_steps: "Hành động 'hoàn thành các điều kiện' xảy ra trước hành động 'bắt đầu nộp đơn ứng tuyển' => dùng 'Having fulfilled'.",
    },
    explanation: "Khi hai mệnh đề có cùng chủ ngữ (Lan) và hành động ở mệnh đề rút gọn xảy ra trước hành động trong quá khứ ở mệnh đề chính (began applying), ta dùng Phân từ hoàn thành (Perfect Participle): 'Having + V3/V-ed'.\nCâu đầy đủ: 'After Lan had fulfilled all the requirements for graduation, she began applying...'\n=> Rút gọn thành: 'Having fulfilled all the requirements...'\n=> Đáp án đúng là A.",
    sourceDocTitle: "Ngữ pháp nâng cao Tiếng Anh 12 - Phân từ hoàn thành",
  },

  // ==========================================
  // CHUYÊN ĐỀ 3: CHỨC NĂNG GIAO TIẾP (COMMUNICATION)
  // ==========================================
  {
    id: "Q-ENG-COMM-01",
    subjectId: "tieng-anh-12",
    topicId: "anh-communication",
    topicName: "Chức năng giao tiếp (Speaking & Response)",
    chapterName: "Chuyên đề 3: Communication",
    difficulty: "NhanBiet",
    type: "multiple_choice",
    content: "Peter and Mary are talking after school.\n- Peter: 'Thank you very much for helping me prepare for the presentation.'\n- Mary: '_______'",
    options: [
      { id: "A", content: "You're welcome. It was my pleasure." },
      { id: "B", content: "Never mind, I don't care." },
      { id: "C", content: "Congratulations on your exam!" },
      { id: "D", content: "Yes, I'd love to." },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "Phản hồi lịch sự trước lời cảm ơn trong tiếng Anh giao tiếp.",
      level2_formula: "Khi ai đó nói 'Thank you', các phản hồi phù hợp gồm: 'You're welcome', 'My pleasure', 'Don't mention it', 'No problem'.",
      level3_steps: "Khi ai đó nói lời cảm ơn, người nghe thường đáp lại bằng một câu chấp nhận lời cảm ơn một cách lịch sự và vui vẻ, chứ không phải bằng một lời chúc mừng, một lời đồng ý lời mời hay một câu tỏ vẻ thờ ơ. Nhìn vào hoàn cảnh Peter cảm ơn Mary vì đã giúp chuẩn bị bài thuyết trình, em nghĩ câu đáp nào trong 4 phương án vừa phù hợp với lời cảm ơn vừa thể hiện sự sẵn lòng giúp đỡ?",
    },
    explanation: "Đáp lại lời cảm ơn 'Thank you very much...':\n- 'You're welcome. It was my pleasure.' (Không có chi. Rất hân hạnh được giúp bạn) là câu trả lời chuẩn mực và tự nhiên nhất.\n=> Đáp án đúng là A.",
    sourceDocTitle: "Đề minh họa Tốt nghiệp THPT 2025 - Chức năng giao tiếp",
  },
  {
    id: "Q-ENG-COMM-02",
    subjectId: "tieng-anh-12",
    topicId: "anh-communication",
    topicName: "Chức năng giao tiếp (Speaking & Response)",
    chapterName: "Chuyên đề 3: Communication",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Tom and Linda are discussing the benefits of online learning.\n- Tom: 'I think studying online offers students great flexibility in scheduling.'\n- Linda: '_______. We can learn at our own pace from anywhere.'",
    options: [
      { id: "A", content: "I couldn't agree more" },
      { id: "B", content: "I'm afraid I have to disagree" },
      { id: "C", content: "That's not a good idea" },
      { id: "D", content: "I don't think so" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "Bày tỏ sự đồng tình hoàn toàn (Expressing total agreement).",
      level2_formula: "'I couldn't agree more' mang nghĩa 'Tôi hoàn toàn đồng ý với bạn'.",
      level3_steps: "Vế sau Linda giải thích thêm lợi ích 'We can learn at our own pace' chứng tỏ cô ấy hoàn toàn đồng tình với ý kiến của Tom.",
    },
    explanation: "Linda hoàn toàn đồng tình với quan điểm của Tom vì câu kế tiếp cô bổ sung thêm luận điểm tích cực ('chúng ta có thể học theo nhịp độ riêng').\n- 'I couldn't agree more': Tôi hoàn toàn đồng ý (đồng tình 100%).\n=> Đáp án đúng là A.",
    sourceDocTitle: "Giao tiếp Tiếng Anh 12 - Thảo luận và bày tỏ quan điểm",
  },

  // ==========================================
  // CHUYÊN ĐỀ 4: SẮP XẾP TRẬT TỰ CÂU (ĐỊNH DẠNG MỚI 2025)
  // ==========================================
  {
    id: "Q-ENG-ORDER-01",
    subjectId: "tieng-anh-12",
    topicId: "anh-sentence-order",
    topicName: "Sắp xếp trật tự câu & đoạn văn (Định dạng 2025)",
    chapterName: "Chuyên đề 4: Text Arrangement (Đề minh họa 2025)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Mark the letter A, B, C, or D to indicate the correct arrangement of the sentences to make a meaningful letter:\n\na. First, it gives us a wonderful chance to practise spoken English with foreign tourists.\nb. Dear Nam, I am writing to encourage you to join our school English Speaking Club this semester.\nc. Please let me know your decision soon so we can register together.\nd. Besides, the weekly interactive games will boost our confidence tremendously.\n\nChoose the best order:",
    options: [
      { id: "A", content: "b - a - d - c" },
      { id: "B", content: "b - d - a - c" },
      { id: "C", content: "a - d - b - c" },
      { id: "D", content: "c - b - a - d" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "Dạng bài mới trong đề thi tốt nghiệp 2025: Sắp xếp các câu thành bức thư hoặc đoạn văn hoàn chỉnh.",
      level2_formula: "Cấu trúc thư: Mở đầu nêu mục đích (Dear..., I am writing to...) -> Ý thứ nhất (First,...) -> Ý bổ sung (Besides,...) -> Lời kết (Please let me know...).",
      level3_steps: "Câu mở đầu là b -> Ý đầu tiên là a ('First') -> Ý tiếp theo là d ('Besides') -> Kết thư là c.",
    },
    explanation: "Trật tự mạch lạc của bức thư:\n1. (b) Lời mở đầu và nêu mục đích viết thư: 'Dear Nam, I am writing to encourage you...'\n2. (a) Luận điểm thứ nhất với từ nối: 'First, it gives us a wonderful chance...'\n3. (d) Luận điểm bổ sung liên kết với câu trước: 'Besides, the weekly interactive games...'\n4. (c) Lời kêu gọi hành động kết thư: 'Please let me know your decision soon...'\n=> Trật tự đúng: b - a - d - c (Đáp án A).",
    sourceDocTitle: "Định dạng đề thi Tốt nghiệp THPT 2025 - Bộ GD&ĐT",
  },
  {
    id: "Q-ENG-ORDER-02",
    subjectId: "tieng-anh-12",
    topicId: "anh-sentence-order",
    topicName: "Sắp xếp trật tự câu & đoạn văn (Định dạng 2025)",
    chapterName: "Chuyên đề 4: Text Arrangement (Đề minh họa 2025)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "Mark the letter A, B, C, or D to indicate the correct arrangement of the sentences to make a coherent paragraph:\n\na. Consequently, teenagers may experience serious eye strain and sleep disorders.\nb. Nowadays, excessive screen time has become a major concern among high school students.\nc. To prevent these negative effects, parents and schools should encourage outdoor sports activities.\nd. Spending hours on electronic devices each day leads to a sedentary lifestyle.",
    options: [
      { id: "A", content: "b - d - a - c" },
      { id: "B", content: "b - a - d - c" },
      { id: "C", content: "d - a - b - c" },
      { id: "D", content: "c - b - d - a" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "Cấu trúc đoạn văn nguyên nhân - kết quả - giải pháp (Problem - Cause - Effect - Solution).",
      level2_formula: "Câu chủ đề (Topic sentence) nêu vấn đề -> Nguyên nhân/Hành vi cụ thể -> Hậu quả (Consequently) -> Giải pháp (To prevent...).",
      level3_steps: "(b) Giới thiệu vấn đề screen time -> (d) Dành nhiều giờ gây lối sống thụ động -> (a) Hậu quả (Consequently) đau mắt, mất ngủ -> (c) Giải pháp phòng ngừa.",
    },
    explanation: "Trình tự triển khai đoạn văn nghị luận xã hội:\n- (b) Topic sentence: Nêu vấn đề thời gian dùng màn hình quá mức ở học sinh.\n- (d) Chi tiết hóa: Việc ngồi nhiều giờ trước màn hình dẫn tới lối sống thụ động.\n- (a) Hệ quả kéo theo ('Consequently'): Gây mỏi mắt và rối loạn giấc ngủ.\n- (c) Giải pháp ('To prevent these negative effects'): Khuyến khích thể thao ngoài trời.\n=> Trật tự logic chuẩn: b - d - a - c (Đáp án A).",
    sourceDocTitle: "Đề minh họa THPT 2025 - Kỹ năng sắp xếp văn bản",
  },

  // ==========================================
  // CHUYÊN ĐỀ 5: ĐỌC HIỂU VĂN BẢN (READING COMPREHENSION)
  // ==========================================
  {
    id: "Q-ENG-READ-01",
    subjectId: "tieng-anh-12",
    topicId: "anh-reading-comprehension",
    topicName: "Đọc hiểu văn bản (Reading Comprehension)",
    chapterName: "Chuyên đề 5: Reading Comprehension",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Read the following passage and answer the question:\n\n*\"Artificial Intelligence (AI) is transforming the way students acquire knowledge in modern classrooms. Intelligent tutoring systems can now diagnose individual strengths and weaknesses, tailoring practice exercises to each learner's unique pace. Furthermore, AI chatbots provide round-the-clock assistance, answering academic queries outside regular school hours. However, experts emphasize that AI should complement rather than replace inspirational human teachers.\"*\n\nAccording to the passage, what can intelligent tutoring systems do?",
    options: [
      { id: "A", content: "Replace all human teachers in modern schools." },
      { id: "B", content: "Diagnose individual strengths and customize practice exercises." },
      { id: "C", content: "Grade students' moral conduct and discipline." },
      { id: "D", content: "Limit students' study time to school hours only." },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "Kỹ năng quét thông tin (Scanning) để tìm câu trả lời trực tiếp trong bài đọc.",
      level2_formula: "Tìm cụm từ khóa 'intelligent tutoring systems' trong bài đọc và đối chiếu câu liền kề.",
      level3_steps: "Bài đọc nêu rõ: 'Intelligent tutoring systems can now diagnose individual strengths and weaknesses, tailoring practice exercises...'.",
    },
    explanation: "Căn cứ vào câu thứ hai trong đoạn trích:\n'Intelligent tutoring systems can now diagnose individual strengths and weaknesses, tailoring practice exercises to each learner's unique pace.' (Các hệ thống gia sư thông minh hiện có thể chẩn đoán điểm mạnh, điểm yếu của từng cá nhân và điều chỉnh bài tập thực hành theo tốc độ học tập riêng).\n=> Khớp hoàn toàn với phương án B.",
    sourceDocTitle: "Bài đọc hiểu Tiếng Anh 12 - Chủ đề Trí tuệ nhân tạo",
  },
  {
    id: "Q-ENG-READ-02",
    subjectId: "tieng-anh-12",
    topicId: "anh-reading-comprehension",
    topicName: "Đọc hiểu văn bản (Reading Comprehension)",
    chapterName: "Chuyên đề 5: Reading Comprehension",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "In the passage above, what does the word **\"complement\"** most closely mean?\n\n*Context: 'experts emphasize that AI should complement rather than replace inspirational human teachers.'*",
    options: [
      { id: "A", content: "praise someone politely" },
      { id: "B", content: "add to in a way that enhances or improves" },
      { id: "C", content: "completely eliminate" },
      { id: "D", content: "compete aggressively with" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "Đoán nghĩa từ vựng trong ngữ cảnh (Vocabulary in context).",
      level2_formula: "Phân biệt 'complement' (bổ sung, hỗ trợ để hoàn thiện hơn) với 'compliment' (khen ngợi).",
      level3_steps: "Ngữ cảnh 'complement rather than replace' (bổ sung chứ không thay thế hoàn toàn) => mang nghĩa bổ trợ, hoàn thiện thêm.",
    },
    explanation: "Từ 'complement' trong văn cảnh mang nghĩa là 'bổ sung, hỗ trợ làm cho tốt hơn' (add to in a way that enhances or improves).\nLưu ý tránh nhầm lẫn với 'compliment' (lời khen / khen ngợi).\n=> Đáp án đúng là B.",
    sourceDocTitle: "Bài đọc hiểu Tiếng Anh 12 - Từ vựng theo ngữ cảnh",
  },
  {
    id: "Q-ENG-READ-03",
    subjectId: "tieng-anh-12",
    topicId: "anh-reading-comprehension",
    topicName: "Đọc hiểu văn bản (Reading Comprehension)",
    chapterName: "Chuyên đề 5: Reading Comprehension",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Which of the following is NOT true according to the passage above?",
    options: [
      { id: "A", content: "AI chatbots can offer academic support outside school hours." },
      { id: "B", content: "AI is reshaping how modern students learn." },
      { id: "C", content: "Experts recommend completely replacing teachers with AI software." },
      { id: "D", content: "Learning exercises can be adjusted to fit each student's pace." },
    ],
    correctAnswer: "C",
    hints: {
      level1_concept: "Câu hỏi tìm thông tin KHÔNG đúng (Negative Fact Question).",
      level2_formula: "Kiểm tra từng phương án đối chiếu với câu cuối cùng của bài đọc.",
      level3_steps: "Câu cuối nói 'AI should complement rather than replace inspirational human teachers', nghĩa là KHÔNG được thay thế giáo viên.",
    },
    explanation: "Đoạn văn kết luận: 'experts emphasize that AI should complement rather than replace inspirational human teachers' (các chuyên gia nhấn mạnh AI nên bổ trợ chứ không phải thay thế giáo viên).\nDo đó nhận định ở phương án C ('chuyên gia khuyến nghị thay thế hoàn toàn giáo viên') là SAI so với bài đọc.\n=> Đáp án đúng là C.",
    sourceDocTitle: "Bài đọc hiểu Tiếng Anh 12 - Chủ đề Giáo dục 4.0",
  },
  {
    id: "Q-ENG-READ-04",
    subjectId: "tieng-anh-12",
    topicId: "anh-reading-comprehension",
    topicName: "Đọc hiểu văn bản (Reading Comprehension)",
    chapterName: "Chuyên đề 5: Reading Comprehension",
    difficulty: "VanDungCao",
    type: "multiple_choice",
    content: "What is the best title for the passage?",
    options: [
      { id: "A", content: "The Complete Replacement of Schools by Chatbots" },
      { id: "B", content: "Artificial Intelligence in Education: A Supportive Partner" },
      { id: "C", content: "How to Build an Intelligent Tutoring Algorithm" },
      { id: "D", content: "The Disadvantages of Technology in Modern Classrooms" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "Xác định tiêu đề / ý chính của toàn đoạn văn (Main Idea / Best Title).",
      level2_formula: "Tiêu đề phải bao quát cả bài: AI hỗ trợ giáo dục (tutoring, chatbot) nhưng đóng vai trò bạn đồng hành, bổ trợ cho giáo viên.",
      level3_steps: "Một tiêu đề hay phải bao quát toàn bộ bài: bài này nói về AI hỗ trợ học tập qua gia sư thông minh và chatbot, đồng thời nhấn mạnh AI chỉ bổ trợ chứ không thay thế giáo viên. Vậy trong 4 tiêu đề, em nghĩ tiêu đề nào vừa nhắc đến AI trong giáo dục vừa thể hiện đúng vai trò hỗ trợ, đồng hành của nó, thay vì chỉ nói về một chi tiết hay một mặt tiêu cực?",
    },
    explanation: "Bài đọc nêu lên các ứng dụng hữu ích của AI trong học tập (gia sư thông minh, chatbot trợ giúp 24/7) và kết luận AI đóng vai trò bổ trợ (complement) chứ không thay thế con người.\n=> Tiêu đề chuẩn xác và toàn diện nhất là: 'Artificial Intelligence in Education: A Supportive Partner' (Phương án B).",
    sourceDocTitle: "Kỹ năng làm bài đọc hiểu Tiếng Anh 12",
  },

  // ==========================================
  // TUẦN 1: TỪ LOẠI (WORD FORM) - TIẾT 1, 2 (39 CÂU)
  // Trích từ Tiết 1,2.docx - THPT Nguyễn Sinh Sắc
  // ==========================================
  {
    id: "Q-ENG-T01-01",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "The issue of climate change has received a lot of ______ recently.",
    options: [
      { id: "A", content: "attentive" },
      { id: "B", content: "attention" },
      { id: "C", content: "attend" },
      { id: "D", content: "attentively" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "Sau l\u01b0\u1ee3ng t\u1eeb 'a lot of' c\u1ea7n m\u1ed9t danh t\u1eeb: 'a lot of attention' (nhi\u1ec1u s\u1ef1 ch\u00fa \u00fd).",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "Sau c\u1ee5m t\u1eeb ch\u1ec9 s\u1ed1 l\u01b0\u1ee3ng 'a lot of' c\u1ea7n m\u1ed9t danh t\u1eeb kh\u00f4ng \u0111\u1ebfm \u0111\u01b0\u1ee3c ho\u1eb7c s\u1ed1 nhi\u1ec1u. 'Attention' (s\u1ef1 ch\u00fa \u00fd) l\u00e0 danh t\u1eeb. 'Attentive' (adj), 'attend' (v), 'attentively' (adv).",
    },
    explanation: "Sau c\u1ee5m t\u1eeb ch\u1ec9 s\u1ed1 l\u01b0\u1ee3ng 'a lot of' c\u1ea7n m\u1ed9t danh t\u1eeb kh\u00f4ng \u0111\u1ebfm \u0111\u01b0\u1ee3c ho\u1eb7c s\u1ed1 nhi\u1ec1u. 'Attention' (s\u1ef1 ch\u00fa \u00fd) l\u00e0 danh t\u1eeb. 'Attentive' (adj), 'attend' (v), 'attentively' (adv).",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-02",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Swimming produces both ______ and physical benefits.",
    options: [
      { id: "A", content: "psychology" },
      { id: "B", content: "psychological" },
      { id: "C", content: "psychologist" },
      { id: "D", content: "psychologically" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac song h\u00e0nh v\u1edbi li\u00ean t\u1eeb 'both ... and ...': both [Adj] and [Adj] + N.",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "'physical' l\u00e0 t\u00ednh t\u1eeb b\u1ed5 ngh\u0129a cho 'benefits'. Do \u0111\u00f3 t\u1eeb \u0111\u1ee9ng sau 'both' c\u0169ng ph\u1ea3i l\u00e0 m\u1ed9t t\u00ednh t\u1eeb song h\u00e0nh: 'psychological' (thu\u1ed9c v\u1ec1 t\u00e2m l\u00fd).",
    },
    explanation: "'physical' l\u00e0 t\u00ednh t\u1eeb b\u1ed5 ngh\u0129a cho 'benefits'. Do \u0111\u00f3 t\u1eeb \u0111\u1ee9ng sau 'both' c\u0169ng ph\u1ea3i l\u00e0 m\u1ed9t t\u00ednh t\u1eeb song h\u00e0nh: 'psychological' (thu\u1ed9c v\u1ec1 t\u00e2m l\u00fd).",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-03",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "My friend is a good story writer; he has a rich ______.",
    options: [
      { id: "A", content: "imaginable" },
      { id: "B", content: "imagination" },
      { id: "C", content: "imagine" },
      { id: "D", content: "imaginative" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "Sau t\u00ednh t\u1eeb 'rich' c\u1ea7n m\u1ed9t danh t\u1eeb: 'a rich imagination' (tr\u00ed t\u01b0\u1edfng t\u01b0\u1ee3ng phong ph\u00fa).",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "\u0110\u1ee9ng sau m\u1ea1o t\u1eeb 'a' v\u00e0 t\u00ednh t\u1eeb 'rich' c\u1ea7n m\u1ed9t danh t\u1eeb: 'imagination' (tr\u00ed t\u01b0\u1edfng t\u01b0\u1ee3ng). 'Imaginable'/'imaginative' l\u00e0 t\u00ednh t\u1eeb, 'imagine' l\u00e0 \u0111\u1ed9ng t\u1eeb.",
    },
    explanation: "\u0110\u1ee9ng sau m\u1ea1o t\u1eeb 'a' v\u00e0 t\u00ednh t\u1eeb 'rich' c\u1ea7n m\u1ed9t danh t\u1eeb: 'imagination' (tr\u00ed t\u01b0\u1edfng t\u01b0\u1ee3ng). 'Imaginable'/'imaginative' l\u00e0 t\u00ednh t\u1eeb, 'imagine' l\u00e0 \u0111\u1ed9ng t\u1eeb.",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-04",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "The ______ of electronic books has changed the way many people read.",
    options: [
      { id: "A", content: "Invent" },
      { id: "B", content: "invention" },
      { id: "C", content: "inventively" },
      { id: "D", content: "inventive" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac 'The + Noun + of': c\u1ea7n danh t\u1eeb l\u00e0m ch\u1ee7 ng\u1eef cho c\u00e2u.",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "'The invention of electronic books' (S\u1ef1 ph\u00e1t minh ra s\u00e1ch \u0111i\u1ec7n t\u1eed). C\u1ea7n danh t\u1eeb 'invention' \u0111\u1ee9ng sau 'The' v\u00e0 tr\u01b0\u1edbc gi\u1edbi t\u1eeb 'of'.",
    },
    explanation: "'The invention of electronic books' (S\u1ef1 ph\u00e1t minh ra s\u00e1ch \u0111i\u1ec7n t\u1eed). C\u1ea7n danh t\u1eeb 'invention' \u0111\u1ee9ng sau 'The' v\u00e0 tr\u01b0\u1edbc gi\u1edbi t\u1eeb 'of'.",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-05",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "When James was in Vietnam, he tried a ______ of Vietnamese dishes.",
    options: [
      { id: "A", content: "variety" },
      { id: "B", content: "variously" },
      { id: "C", content: "various" },
      { id: "D", content: "vary" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "C\u1ee5m danh t\u1eeb c\u1ed1 \u0111\u1ecbnh: 'a variety of + N' (nhi\u1ec1u, s\u1ef1 \u0111a d\u1ea1ng c\u00e1c lo\u1ea1i...).",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "C\u1ee5m 'a variety of dishes' ngh\u0129a l\u00e0 nhi\u1ec1u m\u00f3n \u0103n kh\u00e1c nhau. 'Variety' l\u00e0 danh t\u1eeb.",
    },
    explanation: "C\u1ee5m 'a variety of dishes' ngh\u0129a l\u00e0 nhi\u1ec1u m\u00f3n \u0103n kh\u00e1c nhau. 'Variety' l\u00e0 danh t\u1eeb.",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-06",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "According to the present law, the authorities can give poachers a severe ______.",
    options: [
      { id: "A", content: "punishing" },
      { id: "B", content: "punish" },
      { id: "C", content: "punishable" },
      { id: "D", content: "punishment" },
    ],
    correctAnswer: "D",
    hints: {
      level1_concept: "Sau m\u1ea1o t\u1eeb 'a' v\u00e0 t\u00ednh t\u1eeb 'severe' c\u1ea7n m\u1ed9t danh t\u1eeb: 'severe punishment' (h\u00ecnh ph\u1ea1t nghi\u00eam kh\u1eafc).",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "'severe' l\u00e0 t\u00ednh t\u1eeb, do \u0111\u00f3 v\u1ecb tr\u00ed tr\u1ed1ng c\u1ea7n danh t\u1eeb: 'punishment' (h\u00ecnh ph\u1ea1t).",
    },
    explanation: "'severe' l\u00e0 t\u00ednh t\u1eeb, do \u0111\u00f3 v\u1ecb tr\u00ed tr\u1ed1ng c\u1ea7n danh t\u1eeb: 'punishment' (h\u00ecnh ph\u1ea1t).",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-07",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "The new song has ______ been selected for Euro 2016.",
    options: [
      { id: "A", content: "officially" },
      { id: "B", content: "official" },
      { id: "C", content: "office" },
      { id: "D", content: "officer" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "Tr\u1ea1ng t\u1eeb \u0111\u1ee9ng gi\u1eefa tr\u1ee3 \u0111\u1ed9ng t\u1eeb 'has' v\u00e0 ph\u00e2n t\u1eeb qu\u00e1 kh\u1ee9 'been selected' \u0111\u1ec3 b\u1ed5 ngh\u0129a cho \u0111\u1ed9ng t\u1eeb.",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "V\u1ecb tr\u00ed gi\u1eefa 'has' v\u00e0 'been selected' c\u1ea7n tr\u1ea1ng t\u1eeb 'officially' (ch\u00ednh th\u1ee9c).",
    },
    explanation: "V\u1ecb tr\u00ed gi\u1eefa 'has' v\u00e0 'been selected' c\u1ea7n tr\u1ea1ng t\u1eeb 'officially' (ch\u00ednh th\u1ee9c).",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-08",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Many species of plants and animals are in ______ of extinction.",
    options: [
      { id: "A", content: "dangerous" },
      { id: "B", content: "endangered" },
      { id: "C", content: "danger" },
      { id: "D", content: "dangerously" },
    ],
    correctAnswer: "C",
    hints: {
      level1_concept: "C\u1ee5m th\u00e0nh ng\u1eef c\u1ed1 \u0111\u1ecbnh: 'in danger of extinction' (c\u00f3 nguy c\u01a1 tuy\u1ec7t ch\u1ee7ng).",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "Sau gi\u1edbi t\u1eeb 'in' c\u1ea7n danh t\u1eeb t\u1ea1o th\u00e0nh c\u1ee5m gi\u1edbi t\u1eeb: 'in danger of' (g\u1eb7p nguy hi\u1ec3m, c\u00f3 nguy c\u01a1).",
    },
    explanation: "Sau gi\u1edbi t\u1eeb 'in' c\u1ea7n danh t\u1eeb t\u1ea1o th\u00e0nh c\u1ee5m gi\u1edbi t\u1eeb: 'in danger of' (g\u1eb7p nguy hi\u1ec3m, c\u00f3 nguy c\u01a1).",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-09",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "The wedding day was ______ chosen by the parents of the groom.",
    options: [
      { id: "A", content: "careless" },
      { id: "B", content: "careful" },
      { id: "C", content: "carefully" },
      { id: "D", content: "care" },
    ],
    correctAnswer: "C",
    hints: {
      level1_concept: "Tr\u1ea1ng t\u1eeb \u0111\u1ee9ng gi\u1eefa to be 'was' v\u00e0 \u0111\u1ed9ng t\u1eeb qu\u00e1 kh\u1ee9 ph\u00e2n t\u1eeb 'chosen' \u0111\u1ec3 b\u1ed5 ngh\u0129a.",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "C\u1ea7n tr\u1ea1ng t\u1eeb 'carefully' (m\u1ed9t c\u00e1ch c\u1ea9n th\u1eadn) b\u1ed5 ngh\u0129a cho h\u00e0nh \u0111\u1ed9ng 'chosen'.",
    },
    explanation: "C\u1ea7n tr\u1ea1ng t\u1eeb 'carefully' (m\u1ed9t c\u00e1ch c\u1ea9n th\u1eadn) b\u1ed5 ngh\u0129a cho h\u00e0nh \u0111\u1ed9ng 'chosen'.",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-10",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "To Americans, it is impolite to ask someone about age, ______ and salary.",
    options: [
      { id: "A", content: "marry" },
      { id: "B", content: "married" },
      { id: "C", content: "marrying" },
      { id: "D", content: "marriage" },
    ],
    correctAnswer: "D",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac li\u1ec7t k\u00ea song h\u00e0nh gi\u1eefa c\u00e1c danh t\u1eeb: age (N), marriage (N) and salary (N).",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "'age' v\u00e0 'salary' l\u00e0 danh t\u1eeb, do \u0111\u00f3 v\u1ecb tr\u00ed li\u1ec7t k\u00ea song h\u00e0nh ph\u1ea3i l\u00e0 danh t\u1eeb: 'marriage' (t\u00ecnh tr\u1ea1ng h\u00f4n nh\u00e2n).",
    },
    explanation: "'age' v\u00e0 'salary' l\u00e0 danh t\u1eeb, do \u0111\u00f3 v\u1ecb tr\u00ed li\u1ec7t k\u00ea song h\u00e0nh ph\u1ea3i l\u00e0 danh t\u1eeb: 'marriage' (t\u00ecnh tr\u1ea1ng h\u00f4n nh\u00e2n).",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-11",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Despite the plan\u2019s emphasis on agricultural ______, the industrial sector received a larger share of state investment.",
    options: [
      { id: "A", content: "developing" },
      { id: "B", content: "develop" },
      { id: "C", content: "development" },
      { id: "D", content: "developed" },
    ],
    correctAnswer: "C",
    hints: {
      level1_concept: "Sau t\u00ednh t\u1eeb 'agricultural' c\u1ea7n danh t\u1eeb: 'agricultural development' (s\u1ef1 ph\u00e1t tri\u1ec3n n\u00f4ng nghi\u1ec7p).",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "'agricultural' l\u00e0 t\u00ednh t\u1eeb ch\u1ec9 l\u0129nh v\u1ef1c n\u00f4ng nghi\u1ec7p, c\u1ea7n danh t\u1eeb 'development' \u0111\u1ec3 ho\u00e0n thi\u1ec7n c\u1ee5m danh t\u1eeb.",
    },
    explanation: "'agricultural' l\u00e0 t\u00ednh t\u1eeb ch\u1ec9 l\u0129nh v\u1ef1c n\u00f4ng nghi\u1ec7p, c\u1ea7n danh t\u1eeb 'development' \u0111\u1ec3 ho\u00e0n thi\u1ec7n c\u1ee5m danh t\u1eeb.",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-12",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "______ have announced that a major breakthrough in medicine has been made.",
    options: [
      { id: "A", content: "Research" },
      { id: "B", content: "Researchers" },
      { id: "C", content: "Researches" },
      { id: "D", content: "Researching" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "Ch\u1ee7 ng\u1eef ch\u1ec9 ng\u01b0\u1eddi s\u1ed1 nhi\u1ec1u th\u1ef1c hi\u1ec7n h\u00e0nh \u0111\u1ed9ng 'have announced' (\u0111\u00e3 c\u00f4ng b\u1ed1).",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "\u0110\u1ed9ng t\u1eeb chia s\u1ed1 nhi\u1ec1u 'have announced' c\u1ea7n ch\u1ee7 ng\u1eef ch\u1ec9 ng\u01b0\u1eddi s\u1ed1 nhi\u1ec1u: 'Researchers' (C\u00e1c nh\u00e0 nghi\u00ean c\u1ee9u).",
    },
    explanation: "\u0110\u1ed9ng t\u1eeb chia s\u1ed1 nhi\u1ec1u 'have announced' c\u1ea7n ch\u1ee7 ng\u1eef ch\u1ec9 ng\u01b0\u1eddi s\u1ed1 nhi\u1ec1u: 'Researchers' (C\u00e1c nh\u00e0 nghi\u00ean c\u1ee9u).",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-13",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "This restaurant is ______ with those who like Vietnamese food.",
    options: [
      { id: "A", content: "popular" },
      { id: "B", content: "popularly" },
      { id: "C", content: "popularize" },
      { id: "D", content: "popularity" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac: 'be popular with somebody' (ph\u1ed5 bi\u1ebfn, \u0111\u01b0\u1ee3c y\u00eau th\u00edch b\u1edfi ai).",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "Sau to be 'is' c\u1ea7n t\u00ednh t\u1eeb \u0111i v\u1edbi gi\u1edbi t\u1eeb 'with': 'popular with' (\u0111\u01b0\u1ee3c \u01b0a chu\u1ed9ng \u0111\u1ed1i v\u1edbi).",
    },
    explanation: "Sau to be 'is' c\u1ea7n t\u00ednh t\u1eeb \u0111i v\u1edbi gi\u1edbi t\u1eeb 'with': 'popular with' (\u0111\u01b0\u1ee3c \u01b0a chu\u1ed9ng \u0111\u1ed1i v\u1edbi).",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-14",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "The jobs give you lots of chances to travel abroad; it\u2019s certainly a very ______ offer.",
    options: [
      { id: "A", content: "attractive" },
      { id: "B", content: "attract" },
      { id: "C", content: "attractively" },
      { id: "D", content: "attraction" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "Sau tr\u1ea1ng t\u1eeb ch\u1ec9 m\u1ee9c \u0111\u1ed9 'very' v\u00e0 tr\u01b0\u1edbc danh t\u1eeb 'offer' c\u1ea7n m\u1ed9t t\u00ednh t\u1eeb: 'attractive offer'.",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "'attractive offer' (l\u1eddi \u0111\u1ec1 ngh\u1ecb c\u00f4ng vi\u1ec7c h\u1ea5p d\u1eabn). C\u1ea7n t\u00ednh t\u1eeb 'attractive' \u0111\u1ee9ng tr\u01b0\u1edbc danh t\u1eeb 'offer'.",
    },
    explanation: "'attractive offer' (l\u1eddi \u0111\u1ec1 ngh\u1ecb c\u00f4ng vi\u1ec7c h\u1ea5p d\u1eabn). C\u1ea7n t\u00ednh t\u1eeb 'attractive' \u0111\u1ee9ng tr\u01b0\u1edbc danh t\u1eeb 'offer'.",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-15",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "It\u2019s necessary to listen to opinions that are ______ from ours.",
    options: [
      { id: "A", content: "difference" },
      { id: "B", content: "differently" },
      { id: "C", content: "differ" },
      { id: "D", content: "different" },
    ],
    correctAnswer: "D",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac: 'be different from' (kh\u00e1c bi\u1ec7t so v\u1edbi...).",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "Sau to be 'are' c\u1ea7n t\u00ednh t\u1eeb 'different' \u0111i v\u1edbi gi\u1edbi t\u1eeb 'from'.",
    },
    explanation: "Sau to be 'are' c\u1ea7n t\u00ednh t\u1eeb 'different' \u0111i v\u1edbi gi\u1edbi t\u1eeb 'from'.",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-16",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "One ______ method for keeping our mind active is doing crossword puzzles.",
    options: [
      { id: "A", content: "popularity" },
      { id: "B", content: "popular" },
      { id: "C", content: "popularize" },
      { id: "D", content: "popularly" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "Tr\u01b0\u1edbc danh t\u1eeb 'method' c\u1ea7n t\u00ednh t\u1eeb \u0111\u1ec3 b\u1ed5 ngh\u0129a: 'popular method' (ph\u01b0\u01a1ng ph\u00e1p ph\u1ed5 bi\u1ebfn).",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "'popular' l\u00e0 t\u00ednh t\u1eeb b\u1ed5 ngh\u0129a cho danh t\u1eeb 'method' (ph\u01b0\u01a1ng ph\u00e1p).",
    },
    explanation: "'popular' l\u00e0 t\u00ednh t\u1eeb b\u1ed5 ngh\u0129a cho danh t\u1eeb 'method' (ph\u01b0\u01a1ng ph\u00e1p).",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-17",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Sometimes it can be really ______ to go hiking alone in the forest.",
    options: [
      { id: "A", content: "endanger" },
      { id: "B", content: "danger" },
      { id: "C", content: "dangerous" },
      { id: "D", content: "dangerously" },
    ],
    correctAnswer: "C",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac: 'it can be + (really) + Adj + to-V': 'really dangerous' (th\u1ef1c s\u1ef1 nguy hi\u1ec3m).",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "Sau 'can be' v\u00e0 tr\u1ea1ng t\u1eeb 'really' c\u1ea7n t\u00ednh t\u1eeb: 'dangerous' (nguy hi\u1ec3m).",
    },
    explanation: "Sau 'can be' v\u00e0 tr\u1ea1ng t\u1eeb 'really' c\u1ea7n t\u00ednh t\u1eeb: 'dangerous' (nguy hi\u1ec3m).",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-18",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "In the past people believed that women\u2019s ______ roles were as mothers and wives.",
    options: [
      { id: "A", content: "nature" },
      { id: "B", content: "natural" },
      { id: "C", content: "naturally" },
      { id: "D", content: "naturalize" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "Tr\u01b0\u1edbc danh t\u1eeb 'roles' c\u1ea7n t\u00ednh t\u1eeb: 'natural roles' (vai tr\u00f2 t\u1ef1 nhi\u00ean/thi\u00ean b\u1ea9m).",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "'natural' l\u00e0 t\u00ednh t\u1eeb b\u1ed5 ngh\u0129a cho danh t\u1eeb 'roles'.",
    },
    explanation: "'natural' l\u00e0 t\u00ednh t\u1eeb b\u1ed5 ngh\u0129a cho danh t\u1eeb 'roles'.",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-19",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Although David was ______ after a day\u2019s work in the office, he tried to help his wife with the household chores.",
    options: [
      { id: "A", content: "exhaustion" },
      { id: "B", content: "exhausted" },
      { id: "C", content: "exhaust" },
      { id: "D", content: "exhaustively" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "Sau to be 'was', ch\u1ec9 c\u1ea3m x\u00fac ki\u1ec7t s\u1ee9c m\u1ec7t m\u1ecfi c\u1ee7a con ng\u01b0\u1eddi (David) d\u00f9ng t\u00ednh t\u1eeb \u0111u\u00f4i -ed: 'exhausted'.",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "'David was exhausted' (David \u0111\u00e3 ki\u1ec7t s\u1ee9c). C\u1ea7n t\u00ednh t\u1eeb ch\u1ec9 tr\u1ea1ng th\u00e1i c\u1ee7a ng\u01b0\u1eddi.",
    },
    explanation: "'David was exhausted' (David \u0111\u00e3 ki\u1ec7t s\u1ee9c). C\u1ea7n t\u00ednh t\u1eeb ch\u1ec9 tr\u1ea1ng th\u00e1i c\u1ee7a ng\u01b0\u1eddi.",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-20",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "A ______ party was prepared to welcome the honored guests.",
    options: [
      { id: "A", content: "special" },
      { id: "B", content: "specialize" },
      { id: "C", content: "specially" },
      { id: "D", content: "specialist" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "Tr\u01b0\u1edbc danh t\u1eeb 'party' c\u1ea7n t\u00ednh t\u1eeb: 'special party' (b\u1eefa ti\u1ec7c \u0111\u1eb7c bi\u1ec7t).",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "'special' l\u00e0 t\u00ednh t\u1eeb b\u1ed5 ngh\u0129a cho danh t\u1eeb 'party'.",
    },
    explanation: "'special' l\u00e0 t\u00ednh t\u1eeb b\u1ed5 ngh\u0129a cho danh t\u1eeb 'party'.",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-21",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "How many means of ______ do you use on a regular basis?",
    options: [
      { id: "A", content: "communication" },
      { id: "B", content: "communicating" },
      { id: "C", content: "communicate" },
      { id: "D", content: "communicative" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "C\u1ee5m danh t\u1eeb c\u1ed1 \u0111\u1ecbnh: 'means of communication' (ph\u01b0\u01a1ng ti\u1ec7n li\u00ean l\u1ea1c/truy\u1ec1n th\u00f4ng).",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "Sau gi\u1edbi t\u1eeb 'of' trong c\u1ee5m 'means of...' c\u1ea7n danh t\u1eeb: 'communication'.",
    },
    explanation: "Sau gi\u1edbi t\u1eeb 'of' trong c\u1ee5m 'means of...' c\u1ea7n danh t\u1eeb: 'communication'.",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-22",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Janice made some useful ______ for the class extra-curricular activities.",
    options: [
      { id: "A", content: "suggest" },
      { id: "B", content: "suggested" },
      { id: "C", content: "suggestions" },
      { id: "D", content: "suggesting" },
    ],
    correctAnswer: "C",
    hints: {
      level1_concept: "Sau t\u00ednh t\u1eeb 'useful' c\u1ea7n danh t\u1eeb s\u1ed1 nhi\u1ec1u: 'useful suggestions' (nh\u1eefng g\u1ee3i \u00fd h\u1eefu \u00edch).",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "'make suggestions' l\u00e0 c\u1ee5m k\u1ebft h\u1ee3p t\u1eeb (collocation) quen thu\u1ed9c mang ngh\u0129a \u0111\u01b0a ra \u0111\u1ec1 xu\u1ea5t, g\u1ee3i \u00fd.",
    },
    explanation: "'make suggestions' l\u00e0 c\u1ee5m k\u1ebft h\u1ee3p t\u1eeb (collocation) quen thu\u1ed9c mang ngh\u0129a \u0111\u01b0a ra \u0111\u1ec1 xu\u1ea5t, g\u1ee3i \u00fd.",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-23",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Jack put on his best suit to make a good ______ on his future in-laws.",
    options: [
      { id: "A", content: "impression" },
      { id: "B", content: "impressive" },
      { id: "C", content: "impressively" },
      { id: "D", content: "impress" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "C\u1ee5m k\u1ebft h\u1ee3p t\u1eeb c\u1ed1 \u0111\u1ecbnh: 'make a good impression on somebody' (t\u1ea1o \u1ea5n t\u01b0\u1ee3ng t\u1ed1t v\u1edbi ai).",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "Sau m\u1ea1o t\u1eeb 'a' v\u00e0 t\u00ednh t\u1eeb 'good' c\u1ea7n danh t\u1eeb: 'impression'.",
    },
    explanation: "Sau m\u1ea1o t\u1eeb 'a' v\u00e0 t\u00ednh t\u1eeb 'good' c\u1ea7n danh t\u1eeb: 'impression'.",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-24",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "The more ______ you look, the better impression you will make on your interviewer.",
    options: [
      { id: "A", content: "confine" },
      { id: "B", content: "confident" },
      { id: "C", content: "confidently" },
      { id: "D", content: "confidence" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac so s\u00e1nh k\u00e9p 'The more + Adj + S + look': sau \u0111\u1ed9ng t\u1eeb n\u1ed1i 'look' c\u1ea7n t\u00ednh t\u1eeb.",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "'look confident' (tr\u00f4ng t\u1ef1 tin). Trong c\u1ea5u tr\u00fac so s\u00e1nh k\u00e9p: 'The more confident you look, the better impression...'. C\u1ea7n t\u00ednh t\u1eeb 'confident'.",
    },
    explanation: "'look confident' (tr\u00f4ng t\u1ef1 tin). Trong c\u1ea5u tr\u00fac so s\u00e1nh k\u00e9p: 'The more confident you look, the better impression...'. C\u1ea7n t\u00ednh t\u1eeb 'confident'.",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-25",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Many soldiers sacrificed their lives for the country during the ______ war.",
    options: [
      { id: "A", content: "destroy" },
      { id: "B", content: "destructive" },
      { id: "C", content: "destruction" },
      { id: "D", content: "destructively" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "Tr\u01b0\u1edbc danh t\u1eeb 'war' c\u1ea7n t\u00ednh t\u1eeb mang ngh\u0129a t\u00e0n ph\u00e1: 'destructive war'.",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "'destructive war' (cu\u1ed9c chi\u1ebfn mang t\u00ednh t\u00e0n ph\u00e1). C\u1ea7n t\u00ednh t\u1eeb 'destructive'.",
    },
    explanation: "'destructive war' (cu\u1ed9c chi\u1ebfn mang t\u00ednh t\u00e0n ph\u00e1). C\u1ea7n t\u00ednh t\u1eeb 'destructive'.",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-26",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "Steve ______ himself to helping the needy in his neighbourhood.",
    options: [
      { id: "A", content: "devotion" },
      { id: "B", content: "devoted" },
      { id: "C", content: "devotedly" },
      { id: "D", content: "devoting" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "V\u1ecb tr\u00ed v\u1ecb ng\u1eef c\u1ee7a c\u00e2u c\u1ea7n \u0111\u1ed9ng t\u1eeb chia th\u00ec qu\u00e1 kh\u1ee9 \u0111\u01a1n: 'devoted himself to V-ing' (h\u1ebft l\u00f2ng c\u1ed1ng hi\u1ebfn).",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "C\u1ea5u tr\u00fac: 'devote oneself to something/V-ing' (c\u1ed1ng hi\u1ebfn h\u1ebft m\u00ecnh cho...). C\u1ea7n \u0111\u1ed9ng t\u1eeb 'devoted'.",
    },
    explanation: "C\u1ea5u tr\u00fac: 'devote oneself to something/V-ing' (c\u1ed1ng hi\u1ebfn h\u1ebft m\u00ecnh cho...). C\u1ea7n \u0111\u1ed9ng t\u1eeb 'devoted'.",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-27",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "Her interesting ______ of her trip to Thailand last year fascinated all of us.",
    options: [
      { id: "A", content: "describe" },
      { id: "B", content: "description" },
      { id: "C", content: "descriptive" },
      { id: "D", content: "descriptively" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "Sau t\u00ednh t\u1eeb 'interesting' v\u00e0 tr\u01b0\u1edbc gi\u1edbi t\u1eeb 'of' c\u1ea7n m\u1ed9t danh t\u1eeb: 'interesting description'.",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "'description' (s\u1ef1 mi\u00eau t\u1ea3, b\u00e0i mi\u00eau t\u1ea3) l\u00e0 danh t\u1eeb l\u00e0m ch\u1ee7 ng\u1eef trong c\u00e2u.",
    },
    explanation: "'description' (s\u1ef1 mi\u00eau t\u1ea3, b\u00e0i mi\u00eau t\u1ea3) l\u00e0 danh t\u1eeb l\u00e0m ch\u1ee7 ng\u1eef trong c\u00e2u.",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-28",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "She has been brought up by her grandparents since her ______ parents passed away.",
    options: [
      { id: "A", content: "biology" },
      { id: "B", content: "biological" },
      { id: "C", content: "biologist" },
      { id: "D", content: "biologically" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "Tr\u01b0\u1edbc danh t\u1eeb 'parents' c\u1ea7n t\u00ednh t\u1eeb: 'biological parents' (cha m\u1eb9 ru\u1ed9t/sinh h\u1ecdc).",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "'biological parents' l\u00e0 c\u1ee5m danh t\u1eeb chu\u1ea9n x\u00e1c \u0111\u1ec3 ch\u1ec9 cha m\u1eb9 \u0111\u1ebb.",
    },
    explanation: "'biological parents' l\u00e0 c\u1ee5m danh t\u1eeb chu\u1ea9n x\u00e1c \u0111\u1ec3 ch\u1ec9 cha m\u1eb9 \u0111\u1ebb.",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-29",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "Even though Susan was ______ with breast cancer, she remained positive.",
    options: [
      { id: "A", content: "diagnose" },
      { id: "B", content: "diagnosed" },
      { id: "C", content: "diagnosis" },
      { id: "D", content: "diagnostic" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac c\u00e2u b\u1ecb \u0111\u1ed9ng 'was + V3/ed': 'was diagnosed with' (\u0111\u01b0\u1ee3c ch\u1ea9n \u0111o\u00e1n m\u1eafc b\u1ec7nh).",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "D\u1ea1ng b\u1ecb \u0111\u1ed9ng trong qu\u00e1 kh\u1ee9: 'was diagnosed with' (\u0111\u00e3 b\u1ecb ch\u1ea9n \u0111o\u00e1n).",
    },
    explanation: "D\u1ea1ng b\u1ecb \u0111\u1ed9ng trong qu\u00e1 kh\u1ee9: 'was diagnosed with' (\u0111\u00e3 b\u1ecb ch\u1ea9n \u0111o\u00e1n).",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-30",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "Maintaining a healthy lifestyle is not only (6) _______ but also rewarding.",
    options: [
      { id: "A", content: "excite" },
      { id: "B", content: "excited" },
      { id: "C", content: "exciting" },
      { id: "D", content: "excitement" },
    ],
    correctAnswer: "C",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac song h\u00e0nh v\u1edbi t\u00ednh t\u1eeb 'rewarding': 'not only exciting but also rewarding'.",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "Ch\u1ee7 ng\u1eef 'Maintaining a healthy lifestyle' l\u00e0 vi\u1ec7c duy tr\u00ec l\u1ed1i s\u1ed1ng (s\u1ef1 vi\u1ec7c) n\u00ean d\u00f9ng t\u00ednh t\u1eeb \u0111u\u00f4i -ing: 'exciting'.",
    },
    explanation: "Ch\u1ee7 ng\u1eef 'Maintaining a healthy lifestyle' l\u00e0 vi\u1ec7c duy tr\u00ec l\u1ed1i s\u1ed1ng (s\u1ef1 vi\u1ec7c) n\u00ean d\u00f9ng t\u00ednh t\u1eeb \u0111u\u00f4i -ing: 'exciting'.",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-31",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "Enjoy nutritious meals rich in vitamins and minerals to keep your body (7) _______.",
    options: [
      { id: "A", content: "strong" },
      { id: "B", content: "strength" },
      { id: "C", content: "strengthen" },
      { id: "D", content: "strongly" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac: 'keep + Object + Adjective': 'keep your body strong' (gi\u1eef c\u01a1 th\u1ec3 kh\u1ecfe m\u1ea1nh).",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "Sau t\u00e2n ng\u1eef 'your body' c\u1ea7n t\u00ednh t\u1eeb 'strong' \u0111\u1ec3 ho\u00e0n thi\u1ec7n c\u1ea5u tr\u00fac keep + O + adj.",
    },
    explanation: "Sau t\u00e2n ng\u1eef 'your body' c\u1ea7n t\u00ednh t\u1eeb 'strong' \u0111\u1ec3 ho\u00e0n thi\u1ec7n c\u1ea5u tr\u00fac keep + O + adj.",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-32",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "Engage in energizing exercises like yoga, running, or dancing to feel refreshed and (8) _______.",
    options: [
      { id: "A", content: "motivate" },
      { id: "B", content: "motivation" },
      { id: "C", content: "motivating" },
      { id: "D", content: "motivated" },
    ],
    correctAnswer: "D",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac song h\u00e0nh v\u1edbi t\u00ednh t\u1eeb ch\u1ec9 c\u1ea3m x\u00fac 'refreshed': feel refreshed and motivated.",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "Sau \u0111\u1ed9ng t\u1eeb n\u1ed1i 'feel' c\u1ea7n t\u00ednh t\u1eeb ch\u1ec9 c\u1ea3m x\u00fac con ng\u01b0\u1eddi: 'motivated' (c\u1ea3m th\u1ea5y c\u00f3 \u0111\u1ed9ng l\u1ef1c).",
    },
    explanation: "Sau \u0111\u1ed9ng t\u1eeb n\u1ed1i 'feel' c\u1ea7n t\u00ednh t\u1eeb ch\u1ec9 c\u1ea3m x\u00fac con ng\u01b0\u1eddi: 'motivated' (c\u1ea3m th\u1ea5y c\u00f3 \u0111\u1ed9ng l\u1ef1c).",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-33",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "A well-rested mind is a focused and (9) _______ mind!",
    options: [
      { id: "A", content: "production" },
      { id: "B", content: "productive" },
      { id: "C", content: "productively" },
      { id: "D", content: "produce" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "T\u00ednh t\u1eeb song h\u00e0nh b\u1ed5 ngh\u0129a cho danh t\u1eeb 'mind': 'focused and productive mind'.",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "'productive' (n\u0103ng su\u1ea5t, hi\u1ec7u qu\u1ea3) l\u00e0 t\u00ednh t\u1eeb b\u1ed5 ngh\u0129a cho danh t\u1eeb 'mind'.",
    },
    explanation: "'productive' (n\u0103ng su\u1ea5t, hi\u1ec7u qu\u1ea3) l\u00e0 t\u00ednh t\u1eeb b\u1ed5 ngh\u0129a cho danh t\u1eeb 'mind'.",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-34",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "Try (10) _______ activities like meditation or listening to music to feel calm and relieved.",
    options: [
      { id: "A", content: "relax" },
      { id: "B", content: "relaxation" },
      { id: "C", content: "relaxing" },
      { id: "D", content: "relaxed" },
    ],
    correctAnswer: "C",
    hints: {
      level1_concept: "Tr\u01b0\u1edbc danh t\u1eeb 'activities' c\u1ea7n t\u00ednh t\u1eeb \u0111u\u00f4i -ing: 'relaxing activities' (ho\u1ea1t \u0111\u1ed9ng th\u01b0 gi\u00e3n).",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "C\u00e1c ho\u1ea1t \u0111\u1ed9ng (s\u1ef1 vi\u1ec7c) mang t\u00ednh th\u01b0 gi\u00e3n n\u00ean d\u00f9ng t\u00ednh t\u1eeb \u0111u\u00f4i -ing: 'relaxing activities'.",
    },
    explanation: "C\u00e1c ho\u1ea1t \u0111\u1ed9ng (s\u1ef1 vi\u1ec7c) mang t\u00ednh th\u01b0 gi\u00e3n n\u00ean d\u00f9ng t\u00ednh t\u1eeb \u0111u\u00f4i -ing: 'relaxing activities'.",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-35",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "Start your healthy journey today and enjoy a life that is both fulfilling and (11) _______!",
    options: [
      { id: "A", content: "inspiring" },
      { id: "B", content: "inspire" },
      { id: "C", content: "inspired" },
      { id: "D", content: "inspiration" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "T\u00ednh t\u1eeb song h\u00e0nh v\u1edbi 'fulfilling': 'both fulfilling and inspiring'.",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "Cu\u1ed9c s\u1ed1ng (a life) mang l\u1ea1i c\u1ea3m h\u1ee9ng n\u00ean d\u00f9ng t\u00ednh t\u1eeb \u0111u\u00f4i -ing: 'inspiring'.",
    },
    explanation: "Cu\u1ed9c s\u1ed1ng (a life) mang l\u1ea1i c\u1ea3m h\u1ee9ng n\u00ean d\u00f9ng t\u00ednh t\u1eeb \u0111u\u00f4i -ing: 'inspiring'.",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-36",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "Due to the recent flood, we urge all residents to stay calm and follow (12) ______ protocols.",
    options: [
      { id: "A", content: "safety" },
      { id: "B", content: "safe" },
      { id: "C", content: "safely" },
      { id: "D", content: "unsafe" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "Danh t\u1eeb gh\u00e9p: 'safety protocols' (c\u00e1c quy t\u1eafc an to\u00e0n).",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "'safety' \u0111\u00f3ng vai tr\u00f2 danh t\u1eeb b\u1ed5 ngh\u0129a t\u1ea1o th\u00e0nh c\u1ee5m danh t\u1eeb gh\u00e9p 'safety protocols'.",
    },
    explanation: "'safety' \u0111\u00f3ng vai tr\u00f2 danh t\u1eeb b\u1ed5 ngh\u0129a t\u1ea1o th\u00e0nh c\u1ee5m danh t\u1eeb gh\u00e9p 'safety protocols'.",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-37",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "NhanBiet",
    type: "multiple_choice",
    content: "Emergency shelters have been set up at designated locations, and food, water, and medical (13) ______ are available.",
    options: [
      { id: "A", content: "assist" },
      { id: "B", content: "assisted" },
      { id: "C", content: "assistance" },
      { id: "D", content: "assistant" },
    ],
    correctAnswer: "C",
    hints: {
      level1_concept: "Sau t\u00ednh t\u1eeb 'medical' c\u1ea7n danh t\u1eeb: 'medical assistance' (s\u1ef1 h\u1ed7 tr\u1ee3 y t\u1ebf).",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "'assistance' l\u00e0 danh t\u1eeb kh\u00f4ng \u0111\u1ebfm \u0111\u01b0\u1ee3c ch\u1ec9 s\u1ef1 tr\u1ee3 gi\u00fap, gi\u00fap \u0111\u1ee1.",
    },
    explanation: "'assistance' l\u00e0 danh t\u1eeb kh\u00f4ng \u0111\u1ebfm \u0111\u01b0\u1ee3c ch\u1ec9 s\u1ef1 tr\u1ee3 gi\u00fap, gi\u00fap \u0111\u1ee1.",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-38",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "NhanBiet",
    type: "multiple_choice",
    content: "(14) ______ are also needed for rescue and relief efforts. Let\u2019s stand together.",
    options: [
      { id: "A", content: "Volunteers" },
      { id: "B", content: "Volunteer" },
      { id: "C", content: "Voluntary" },
      { id: "D", content: "Voluntarily" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "Ch\u1ee7 ng\u1eef s\u1ed1 nhi\u1ec1u \u0111i v\u1edbi \u0111\u1ed9ng t\u1eeb 'are needed': 'Volunteers are also needed'.",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "C\u1ea7n danh t\u1eeb ch\u1ec9 ng\u01b0\u1eddi s\u1ed1 nhi\u1ec1u l\u00e0m ch\u1ee7 ng\u1eef: 'Volunteers' (Nh\u1eefng t\u00ecnh nguy\u1ec7n vi\u00ean).",
    },
    explanation: "C\u1ea7n danh t\u1eeb ch\u1ec9 ng\u01b0\u1eddi s\u1ed1 nhi\u1ec1u l\u00e0m ch\u1ee7 ng\u1eef: 'Volunteers' (Nh\u1eefng t\u00ecnh nguy\u1ec7n vi\u00ean).",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T01-39",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-01-tu-loai",
    topicName: "Tu\u1ea7n 1: D\u1ea1ng c\u00e2u h\u1ecfi v\u1ec1 T\u1eeb lo\u1ea1i (Word Form)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "NhanBiet",
    type: "multiple_choice",
    content: "Stay (15) ______, stay safe, and look out for one another. Further updates will be provided.",
    options: [
      { id: "A", content: "inform" },
      { id: "B", content: "informed" },
      { id: "C", content: "information" },
      { id: "D", content: "informative" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "C\u1ee5m th\u00e0nh ng\u1eef c\u1ed1 \u0111\u1ecbnh: 'stay informed' (h\u00e3y lu\u00f4n c\u1eadp nh\u1eadt, n\u1eafm b\u1eaft th\u00f4ng tin).",
      level2_formula: "\u00c1p d\u1ee5ng 13 quy t\u1eafc v\u1ecb tr\u00ed t\u1eeb lo\u1ea1i (Danh t\u1eeb, T\u00ednh t\u1eeb, \u0110\u1ed9ng t\u1eeb, Tr\u1ea1ng t\u1eeb).",
      level3_steps: "Sau li\u00ean \u0111\u1ed9ng t\u1eeb 'stay' c\u1ea7n t\u00ednh t\u1eeb ph\u00e2n t\u1eeb: 'stay informed' (gi\u1eef li\u00ean l\u1ea1c, n\u1eafm r\u00f5 tin t\u1ee9c).",
    },
    explanation: "Sau li\u00ean \u0111\u1ed9ng t\u1eeb 'stay' c\u1ea7n t\u00ednh t\u1eeb ph\u00e2n t\u1eeb: 'stay informed' (gi\u1eef li\u00ean l\u1ea1c, n\u1eafm r\u00f5 tin t\u1ee9c).",
    sourceDocTitle: "Ti\u1ebft 1,2.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },

  // ==========================================
  // TUẦN 2: TRẬT TỰ TỪ VÀ CỤM TÍNH TỪ - TIẾT 3, 4 (43 CÂU)
  // Trích từ TIẾT 3,4.docx đã upload trên Google Drive
  // ==========================================
  {
    id: "Q-ENG-T02-01",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Saving sea turtles is an (1) _________ activity that brings people together.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (1):",
    options: [
      { id: "A", content: "amaze" },
      { id: "B", content: "amazing" },
      { id: "C", content: "amazement" },
      { id: "D", content: "amazed" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "T\u00ednh t\u1eeb \u0111\u1ee9ng tr\u01b0\u1edbc danh t\u1eeb \u0111\u1ec3 b\u1ed5 ngh\u0129a; t\u00ednh t\u1eeb \u0111u\u00f4i -ing mi\u00eau t\u1ea3 b\u1ea3n ch\u1ea5t c\u1ee7a s\u1ef1 v\u1eadt, ho\u1ea1t \u0111\u1ed9ng.",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "Tr\u01b0\u1edbc danh t\u1eeb 'activity' c\u1ea7n m\u1ed9t t\u00ednh t\u1eeb b\u1ed5 ngh\u0129a mang \u00fd ngh\u0129a b\u1ea3n ch\u1ea5t s\u1ef1 vi\u1ec7c ('ho\u1ea1t \u0111\u1ed9ng k\u1ef3 di\u1ec7u/tuy\u1ec7t v\u1eddi'). T\u00ednh t\u1eeb 'amazing' (-ing) di\u1ec5n t\u1ea3 t\u00ednh ch\u1ea5t c\u1ee7a ho\u1ea1t \u0111\u1ed9ng, trong khi 'amazed' (-ed) di\u1ec5n t\u1ea3 c\u1ea3m x\u00fac c\u1ee7a con ng\u01b0\u1eddi. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 B.",
    },
    explanation: "Tr\u01b0\u1edbc danh t\u1eeb 'activity' c\u1ea7n m\u1ed9t t\u00ednh t\u1eeb b\u1ed5 ngh\u0129a mang \u00fd ngh\u0129a b\u1ea3n ch\u1ea5t s\u1ef1 vi\u1ec7c ('ho\u1ea1t \u0111\u1ed9ng k\u1ef3 di\u1ec7u/tuy\u1ec7t v\u1eddi'). T\u00ednh t\u1eeb 'amazing' (-ing) di\u1ec5n t\u1ea3 t\u00ednh ch\u1ea5t c\u1ee7a ho\u1ea1t \u0111\u1ed9ng, trong khi 'amazed' (-ed) di\u1ec5n t\u1ea3 c\u1ea3m x\u00fac c\u1ee7a con ng\u01b0\u1eddi. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 B.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
{
  "id": "Q-ENG-T01-40",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-01-tu-loai",
  "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "NhanBiet",
  "type": "multiple_choice",
  "content": "The municipal council decided to renovate the historic city museum _______ so as to preserve its architectural beauty.\n\nMark the letter A, B, C, or D to indicate the correct word form:",
  "options": [
    {
      "id": "A",
      "content": "beautiful"
    },
    {
      "id": "B",
      "content": "beautifully"
    },
    {
      "id": "C",
      "content": "beauty"
    },
    {
      "id": "D",
      "content": "beautify"
    }
  ],
  "correctAnswer": "B",
  "hints": {
    "level1_concept": "Vị trí của trạng từ chỉ thể cách (Adverb of manner): đứng sau tân ngữ để bổ nghĩa cho động từ hành động trước đó.",
    "level2_formula": "Cấu trúc: S + V + O + Adv. Động từ 'renovate' đi kèm tân ngữ 'the historic city museum', theo sau cần một trạng từ.",
    "level3_steps": "Xét từ loại của 4 phương án: beautiful (tính từ), beautifully (trạng từ), beauty (danh từ), beautify (động từ). Vị trí trống đứng sau động từ 'renovate' và bổ nghĩa cho hành động tân trang bảo tàng — em nghĩ vị trí này cần từ loại nào trong 4 từ trên?"
  },
  "explanation": "Quy tắc vị trí từ loại:\n- 'renovate' là ngoại động từ đã có tân ngữ là 'the historic city museum'.\n- Để bổ nghĩa cho hành động 'renovate' (trùng tu một cách đẹp đẽ), ta cần một trạng từ chỉ thể cách (Adv) kết thúc bằng đuôi '-ly'.\n=> Đáp án đúng là B (beautifully).",
  "sourceDocTitle": "Tiết 1,2.docx (Tổ Tiếng Anh - THPT Nguyễn Sinh Sắc)"
},
{
  "id": "Q-ENG-T01-41",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-01-tu-loai",
  "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "ThongHieu",
  "type": "multiple_choice",
  "content": "Thanks to thorough preparation, the candidate answered all the interview questions without any _______.\n\nMark the letter A, B, C, or D to indicate the correct word form:",
  "options": [
    {
      "id": "A",
      "content": "difficulty"
    },
    {
      "id": "B",
      "content": "difficult"
    },
    {
      "id": "C",
      "content": "difficultly"
    },
    {
      "id": "D",
      "content": "difficulte"
    }
  ],
  "correctAnswer": "A",
  "hints": {
    "level1_concept": "Từ loại đứng sau giới từ (without) và lượng từ (any).",
    "level2_formula": "Giới từ + (lượng từ) + Danh từ (Noun): 'without any + Noun'.",
    "level3_steps": "Xét từ loại của 4 phương án: difficulty (danh từ), difficult (tính từ), difficultly (trạng từ), difficulte (không phải từ tiếng Anh đúng chính tả). Sau giới từ 'without' và lượng từ 'any' cần một từ loại nào, và trong 4 từ trên từ nào thuộc từ loại đó?"
  },
  "explanation": "Quy tắc từ loại sau giới từ:\n- Sau giới từ 'without' và từ hạn định 'any', ta cần một danh từ (Noun).\n- 'difficulty' (Noun: sự khó khăn) có đuôi danh từ '-ty'.\n- Cụm từ: without any difficulty = một cách dễ dàng, không gặp khó khăn nào.\n=> Đáp án đúng là A (difficulty).",
  "sourceDocTitle": "Tiết 1,2.docx (Tổ Tiếng Anh - THPT Nguyễn Sinh Sắc)"
},
{
  "id": "Q-ENG-T01-42",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-01-tu-loai",
  "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "NhanBiet",
  "type": "multiple_choice",
  "content": "This freshly brewed lotus tea tastes _______ and helps relax the mind after hours of hard study.\n\nMark the letter A, B, C, or D to indicate the correct word form:",
  "options": [
    {
      "id": "A",
      "content": "wonder"
    },
    {
      "id": "B",
      "content": "wonderfully"
    },
    {
      "id": "C",
      "content": "wonderful"
    },
    {
      "id": "D",
      "content": "wondered"
    }
  ],
  "correctAnswer": "C",
  "hints": {
    "level1_concept": "Từ loại đứng sau động từ nối chỉ tri giác (Linking verbs: taste, smell, look, feel, sound, seem).",
    "level2_formula": "Cấu trúc: S + Linking Verb (taste/smell/look) + Adjective (không dùng trạng từ).",
    "level3_steps": "Động từ 'taste' là động từ nối chỉ tri giác, sau nó không dùng trạng từ mà dùng tính từ để miêu tả chủ ngữ. Xét 4 phương án: wonder (danh từ/động từ), wonderfully (trạng từ), wonderful (tính từ), wondered (quá khứ phân từ) — em nghĩ vị trí sau 'tastes' cần từ loại nào để miêu tả vị của trà sen?"
  },
  "explanation": "Quy tắc từ loại sau động từ nối (Linking Verbs):\n- 'taste' (có vị) là động từ nối, theo sau bắt buộc là một Tính từ (Adjective) để mô tả tính chất của chủ ngữ 'lotus tea'.\n- 'wonderful' (tuyệt vời) là tính từ có hậu tố '-ful'.\n=> Đáp án đúng là C (wonderful).",
  "sourceDocTitle": "Tiết 1,2.docx (Tổ Tiếng Anh - THPT Nguyễn Sinh Sắc)"
},
{
  "id": "Q-ENG-T01-43",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-01-tu-loai",
  "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "ThongHieu",
  "type": "multiple_choice",
  "content": "It is strictly _______ to hunt rare wild animals inside protected national conservation parks.\n\nMark the letter A, B, C, or D to indicate the correct word form:",
  "options": [
    {
      "id": "A",
      "content": "legal"
    },
    {
      "id": "B",
      "content": "illegal"
    },
    {
      "id": "C",
      "content": "legally"
    },
    {
      "id": "D",
      "content": "illegally"
    }
  ],
  "correctAnswer": "B",
  "hints": {
    "level1_concept": "Cấu trúc giả định: It + to be + (Adv) + Adj + to Vo. Lưu ý tiền tố phủ định 'il-'.",
    "level2_formula": "It is strictly + Adjective + to Vo. Săn bắn thú quý hiếm trong rừng cấm là hành vi 'bất hợp pháp'.",
    "level3_steps": "Cấu trúc 'It is strictly ___ to hunt...' cần một tính từ đứng sau 'is', và tiền tố phủ định 'il-' biến nghĩa 'hợp pháp' thành nghĩa ngược lại. Xét 4 phương án: legal (hợp pháp), illegal (bất hợp pháp), legally và illegally (trạng từ) — săn bắn thú quý hiếm trong khu bảo tồn là hành vi như thế nào, và từ loại nào mới đứng được sau 'is'?"
  },
  "explanation": "Quy tắc kết hợp từ loại và tiền tố trái nghĩa:\n- Cấu trúc: 'It is + Adv + Adj + to do sth' -> cần một tính từ.\n- Xét ngữ cảnh: săn bắt động vật quý hiếm trong khu bảo tồn là hành vi phạm pháp, do đó dùng tính từ có tiền tố 'il-' phủ định là 'illegal' (bất hợp pháp).\n=> Đáp án đúng là B (illegal).",
  "sourceDocTitle": "Tiết 1,2.docx (Tổ Tiếng Anh - THPT Nguyễn Sinh Sắc)"
},
{
  "id": "Q-ENG-T01-44",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-01-tu-loai",
  "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "ThongHieu",
  "type": "multiple_choice",
  "content": "Wind and solar power are considered clean and _______ energy sources for our planet's future.\n\nMark the letter A, B, C, or D to indicate the correct word form:",
  "options": [
    {
      "id": "A",
      "content": "rely"
    },
    {
      "id": "B",
      "content": "reliable"
    },
    {
      "id": "C",
      "content": "reliance"
    },
    {
      "id": "D",
      "content": "reliably"
    }
  ],
  "correctAnswer": "B",
  "hints": {
    "level1_concept": "Cấu trúc song hành với liên từ 'and': Tính từ + and + Tính từ + Danh từ.",
    "level2_formula": "Từ đứng trước là tính từ 'clean' -> từ nối sau 'and' bổ nghĩa cho 'energy sources' cũng phải là Tính từ (Adj).",
    "level3_steps": "Trước chỗ trống là tính từ 'clean' nối bằng 'and', nên từ cần điền cũng phải là tính từ bổ nghĩa cho 'energy sources' và cùng mang nghĩa tích cực. Xét 4 phương án: rely (động từ), reliable (tính từ đuôi -able), reliance (danh từ), reliably (trạng từ) — em nghĩ từ nào vừa là tính từ vừa hợp nghĩa với nguồn năng lượng gió và mặt trời?"
  },
  "explanation": "Cấu trúc song hành và vị trí tính từ:\n- Trước danh từ 'energy sources', ta có liên từ 'and' nối tính từ 'clean' với chỗ trống -> từ cần điền phải là một tính từ (Adjective).\n- 'reliable' (đáng tin cậy) là tính từ có hậu tố '-able'.\n=> Đáp án đúng là B (reliable).",
  "sourceDocTitle": "Tiết 1,2.docx (Tổ Tiếng Anh - THPT Nguyễn Sinh Sắc)"
},
{
  "id": "Q-ENG-T01-45",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-01-tu-loai",
  "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "ThongHieu",
  "type": "multiple_choice",
  "content": "The famous floating market in Mekong Delta attracts thousands of foreign _______ every single week.\n\nMark the letter A, B, C, or D to indicate the correct word form:",
  "options": [
    {
      "id": "A",
      "content": "visit"
    },
    {
      "id": "B",
      "content": "visitors"
    },
    {
      "id": "C",
      "content": "visitations"
    },
    {
      "id": "D",
      "content": "visiting"
    }
  ],
  "correctAnswer": "B",
  "hints": {
    "level1_concept": "Phân biệt danh từ chỉ người và danh từ chỉ sự vật/hành động.",
    "level2_formula": "attract + thousands of + [Tính từ] + [Danh từ số nhiều chỉ người]: visitors (du khách).",
    "level3_steps": "Sau 'thousands of foreign' cần một danh từ số nhiều chỉ người, vì chợ nổi thu hút hàng nghìn du khách. Xét 4 phương án: visit (động từ), visitors (danh từ số nhiều chỉ người), visitations (danh từ chỉ sự thăm viếng), visiting (danh động từ) — em nghĩ từ nào chỉ những người đến tham quan?"
  },
  "explanation": "Quy tắc từ loại danh từ chỉ người:\n- Cụm 'thousands of foreign...' cần một danh từ đếm được số nhiều đóng vai trò tân ngữ cho 'attracts'.\n- Đuôi '-or' là hậu tố danh từ chỉ người (visitor: du khách). Dạng số nhiều là 'visitors'.\n=> Đáp án đúng là B (visitors).",
  "sourceDocTitle": "Tiết 1,2.docx (Tổ Tiếng Anh - THPT Nguyễn Sinh Sắc)"
},
{
  "id": "Q-ENG-T01-46",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-01-tu-loai",
  "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "NhanBiet",
  "type": "multiple_choice",
  "content": "The school digital e-library is _______ convenient for learners who reside far away from the town center.\n\nMark the letter A, B, C, or D to indicate the correct word form:",
  "options": [
    {
      "id": "A",
      "content": "extreme"
    },
    {
      "id": "B",
      "content": "extremely"
    },
    {
      "id": "C",
      "content": "extremity"
    },
    {
      "id": "D",
      "content": "extremeness"
    }
  ],
  "correctAnswer": "B",
  "hints": {
    "level1_concept": "Vị trí của trạng từ chỉ mức độ (Adverb of degree): đứng trước tính từ để bổ nghĩa cho tính từ đó.",
    "level2_formula": "Cấu trúc: to be + Adv + Adj. Chỗ trống đứng trước tính từ 'convenient'.",
    "level3_steps": "Chỗ trống đứng ngay trước tính từ 'convenient' để bổ nghĩa cho nó, nên cần một trạng từ chỉ mức độ. Xét 4 phương án: extreme (tính từ), extremely (trạng từ đuôi -ly), extremity và extremeness (danh từ) — em nghĩ từ loại nào đứng trước tính từ để tăng mức độ cho nó?"
  },
  "explanation": "Quy tắc trạng từ bổ nghĩa cho tính từ:\n- 'convenient' là tính từ. Để chỉ mức độ 'vô cùng tiện lợi', ta dùng trạng từ chỉ mức độ đứng ngay trước tính từ.\n- 'extremely' (cực kỳ, vô cùng) là trạng từ có đuôi '-ly'.\n=> Đáp án đúng là B (extremely).",
  "sourceDocTitle": "Tiết 1,2.docx (Tổ Tiếng Anh - THPT Nguyễn Sinh Sắc)"
},
{
  "id": "Q-ENG-T01-47",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-01-tu-loai",
  "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "ThongHieu",
  "type": "multiple_choice",
  "content": "Many technical colleges provide high school graduates with practical _______ training courses in information technology.\n\nMark the letter A, B, C, or D to indicate the correct word form:",
  "options": [
    {
      "id": "A",
      "content": "vocation"
    },
    {
      "id": "B",
      "content": "vocational"
    },
    {
      "id": "C",
      "content": "vocationally"
    },
    {
      "id": "D",
      "content": "vocations"
    }
  ],
  "correctAnswer": "B",
  "hints": {
    "level1_concept": "Vị trí tính từ đứng trước cụm danh từ để bổ nghĩa: Adj + Noun phrase.",
    "level2_formula": "Cụm danh từ: practical + [Tính từ đuôi -al] + training courses (các khóa đào tạo nghề nghiệp thực tiễn).",
    "level3_steps": "Chỗ trống nằm giữa tính từ 'practical' và cụm 'training courses', nên cần một tính từ nữa để cùng bổ nghĩa cho 'training courses'. Xét 4 phương án: vocation (danh từ), vocational (tính từ đuôi -al), vocationally (trạng từ), vocations (danh từ số nhiều) — em nghĩ từ nào là tính từ chỉ thuộc về nghề nghiệp?"
  },
  "explanation": "Quy tắc cấu tạo tính từ từ danh từ:\n- 'vocation' (nghề nghiệp) -> thêm hậu tố '-al' tạo thành tính từ 'vocational' (thuộc về nghề nghiệp).\n- Cụm 'vocational training courses' = các khóa học đào tạo nghề.\n=> Đáp án đúng là B (vocational).",
  "sourceDocTitle": "Tiết 1,2.docx (Tổ Tiếng Anh - THPT Nguyễn Sinh Sắc)"
},
{
  "id": "Q-ENG-T01-48",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-01-tu-loai",
  "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "ThongHieu",
  "type": "multiple_choice",
  "content": "Cultivating the habit of daily reading helps _______ your English vocabulary and general worldview.\n\nMark the letter A, B, C, or D to indicate the correct word form:",
  "options": [
    {
      "id": "A",
      "content": "broad"
    },
    {
      "id": "B",
      "content": "broaden"
    },
    {
      "id": "C",
      "content": "broadly"
    },
    {
      "id": "D",
      "content": "breadth"
    }
  ],
  "correctAnswer": "B",
  "hints": {
    "level1_concept": "Vị trí động từ sau cấu trúc 'help (to) Vo'. Hậu tố tạo động từ '-en'.",
    "level2_formula": "Cấu trúc: help + Vo (hoặc help to Vo). Từ cần điền là Động từ nguyên mẫu.",
    "level3_steps": "Sau cấu trúc 'help' cần một động từ nguyên mẫu, vì thói quen đọc sách giúp làm một hành động nào đó với vốn từ vựng. Xét 4 phương án: broad (tính từ), broaden (động từ đuôi -en), broadly (trạng từ), breadth (danh từ) — em nghĩ từ nào là động từ nguyên mẫu mang nghĩa 'mở rộng'?"
  },
  "explanation": "Quy tắc cấu tạo động từ với hậu tố '-en':\n- Sau 'helps' ta cần một động từ nguyên mẫu không to (Vo).\n- Tính từ 'broad' (rộng lớn) khi kết hợp hậu tố '-en' trở thành động từ 'broaden' (mở rộng, nâng cao).\n=> Đáp án đúng là B (broaden).",
  "sourceDocTitle": "Tiết 1,2.docx (Tổ Tiếng Anh - THPT Nguyễn Sinh Sắc)"
},
{
  "id": "Q-ENG-T01-49",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-01-tu-loai",
  "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "ThongHieu",
  "type": "multiple_choice",
  "content": "Read the school environmental campaign announcement:\n\n*JOIN OUR GREEN CAMPUS PROJECT*\nOur school environment committee invites all students to join hands in sorting plastic trash and creating a clean and (1) _______ educational environment for future generations.\n\nMark the letter A, B, C or D to choose the correct answer for blank (1):",
  "options": [
    {
      "id": "A",
      "content": "sustainability"
    },
    {
      "id": "B",
      "content": "sustainable"
    },
    {
      "id": "C",
      "content": "sustainably"
    },
    {
      "id": "D",
      "content": "sustain"
    }
  ],
  "correctAnswer": "B",
  "hints": {
    "level1_concept": "Cấu trúc bài đục lỗ quảng cáo: xác định từ loại đi kèm liên từ 'and' trước danh từ.",
    "level2_formula": "a clean (Adj) and [Tính từ đuôi -able] educational environment (Noun phrase).",
    "level3_steps": "Trước chỗ trống là tính từ 'clean' nối bằng 'and', nên từ cần điền cũng là tính từ bổ nghĩa cho 'educational environment'. Xét 4 phương án: sustainability (danh từ), sustainable (tính từ đuôi -able), sustainably (trạng từ), sustain (động từ) — em nghĩ từ nào là tính từ hợp với ý nghĩa môi trường bền vững cho thế hệ tương lai?"
  },
  "explanation": "Dạng bài đục lỗ quảng cáo (Word Form):\n- Trước chỗ trống có tính từ 'clean' và liên từ đẳng lập 'and' -> chỗ trống bắt buộc là một Tính từ (Adjective) cùng bổ nghĩa cho cụm danh từ 'educational environment'.\n- 'sustainable' (bền vững, thân thiện môi trường) là tính từ mang hậu tố '-able'.\n=> Phương án B là đáp án chính xác.",
  "sourceDocTitle": "Tiết 1,2.docx (Tổ Tiếng Anh - THPT Nguyễn Sinh Sắc)"
},
{
  "id": "Q-ENG-T01-50",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-01-tu-loai",
  "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "ThongHieu",
  "type": "multiple_choice",
  "content": "Read the flyer about Future Career Workshop 2026:\n\nYoung job seekers with excellent communication skills and high English (1) _______ are guaranteed to stand out during corporate interview sessions.\n\nMark the letter A, B, C or D to choose the correct word form for blank (1):",
  "options": [
    {
      "id": "A",
      "content": "proficient"
    },
    {
      "id": "B",
      "content": "proficiency"
    },
    {
      "id": "C",
      "content": "proficiently"
    },
    {
      "id": "D",
      "content": "proficience"
    }
  ],
  "correctAnswer": "B",
  "hints": {
    "level1_concept": "Dạng bài đục lỗ tờ rơi: Cụm danh từ ghép 'high English + Noun'.",
    "level2_formula": "high (Adj) + English (Noun/Adj) + [Danh từ chỉ năng lực/trình độ].",
    "level3_steps": "Sau tính từ 'high' và danh từ 'English' cần một danh từ chỉ trình độ, năng lực để hoàn thiện cụm danh từ. Xét 4 phương án: proficient (tính từ), proficiency (danh từ đuôi -cy), proficiently (trạng từ), proficience (không phải từ đúng chính tả) — em nghĩ từ nào là danh từ chỉ mức độ thành thạo tiếng Anh?"
  },
  "explanation": "Dạng bài đục lỗ tờ rơi (Word Form):\n- Chỗ trống đứng sau tính từ 'high' và từ bổ nghĩa 'English', đóng vai trò là danh từ chính của cụm danh từ làm tân ngữ sau giới từ 'with'.\n- 'proficiency' (sự thông thạo, trình độ giỏi) là danh từ có đuôi '-cy'. Cụm 'English proficiency' là collocations chuẩn chỉ năng lực tiếng Anh.\n=> Đáp án đúng là B (proficiency).",
  "sourceDocTitle": "Tiết 1,2.docx (Tổ Tiếng Anh - THPT Nguyễn Sinh Sắc)"
},
  {
    "id": "Q-ENG-T01-51",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-01-tu-loai",
    "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (1):\n\nAre you ready to take your learning to the next level? Education is the key to (1) _______, and we are here to help you unlock your full potential! Our (2) _______ programs offer interactive lessons, expert guidance, and a supportive learning (3) _______. Whether you're looking to improve your skills, prepare for exams, or (4) _______ new knowledge, we have the perfect courses for you. Join thousands of students who have (5) _______ their futures with us. Enroll today and start your journey towards success!",
    "options": [
      {
        "id": "A",
        "content": "success"
      },
      {
        "id": "B",
        "content": "successful"
      },
      {
        "id": "C",
        "content": "successfully"
      },
      {
        "id": "D",
        "content": "succeed"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Sau giới từ 'to' cần một danh từ làm tân ngữ.",
      "level2_formula": "Cấu trúc: the key to + danh từ (chìa khóa dẫn đến...).",
      "level3_steps": "Sau 'the key to' cần một danh từ. Trong các từ 'success', 'successful', 'successfully', 'succeed': 'successful' là tính từ, 'successfully' là trạng từ, 'succeed' là động từ — từ nào là danh từ chỉ 'sự thành công'?"
    },
    "explanation": "Đáp án A ('success'): sau giới từ 'to' cần danh từ, 'success' là danh từ chỉ sự thành công. 'Successful' là tính từ, 'successfully' là trạng từ, 'succeed' là động từ.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 1 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T01-52",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-01-tu-loai",
    "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (2):\n\nAre you ready to take your learning to the next level? Education is the key to (1) _______, and we are here to help you unlock your full potential! Our (2) _______ programs offer interactive lessons, expert guidance, and a supportive learning (3) _______. Whether you're looking to improve your skills, prepare for exams, or (4) _______ new knowledge, we have the perfect courses for you. Join thousands of students who have (5) _______ their futures with us. Enroll today and start your journey towards success!",
    "options": [
      {
        "id": "A",
        "content": "innovate"
      },
      {
        "id": "B",
        "content": "innovation"
      },
      {
        "id": "C",
        "content": "innovator"
      },
      {
        "id": "D",
        "content": "innovative"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Trước danh từ 'programs' cần một tính từ để bổ nghĩa.",
      "level2_formula": "Cấu trúc: tính từ + danh từ (chương trình đổi mới).",
      "level3_steps": "Chỗ trống đứng trước danh từ 'programs' nên cần một tính từ. Trong các từ 'innovate', 'innovation', 'innovator', 'innovative': 'innovate' là động từ, 'innovation' là danh từ, 'innovator' là danh từ chỉ người — từ nào là tính từ có nghĩa 'đổi mới, sáng tạo'?"
    },
    "explanation": "Đáp án D ('innovative'): tính từ bổ nghĩa cho danh từ 'programs'. 'Innovate' là động từ, 'innovation' là danh từ, 'innovator' là danh từ chỉ người.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 1 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T01-53",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-01-tu-loai",
    "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (3):\n\nAre you ready to take your learning to the next level? Education is the key to (1) _______, and we are here to help you unlock your full potential! Our (2) _______ programs offer interactive lessons, expert guidance, and a supportive learning (3) _______. Whether you're looking to improve your skills, prepare for exams, or (4) _______ new knowledge, we have the perfect courses for you. Join thousands of students who have (5) _______ their futures with us. Enroll today and start your journey towards success!",
    "options": [
      {
        "id": "A",
        "content": "environmental"
      },
      {
        "id": "B",
        "content": "environment"
      },
      {
        "id": "C",
        "content": "environmentally"
      },
      {
        "id": "D",
        "content": "environmentalist"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Sau tính từ 'learning' (học tập) cần một danh từ để tạo thành cụm danh từ.",
      "level2_formula": "Cấu trúc: tính từ + danh từ; 'learning environment' là cụm danh từ quen thuộc (môi trường học tập).",
      "level3_steps": "Chỗ trống đứng sau tính từ 'learning' và cuối cụm nên cần một danh từ. Trong các từ 'environmental', 'environment', 'environmentally', 'environmentalist': 'environmental' là tính từ, 'environmentally' là trạng từ, 'environmentalist' là danh từ chỉ người — từ nào là danh từ chỉ 'môi trường'?"
    },
    "explanation": "Đáp án B ('environment'): 'learning environment' là cụm danh từ chỉ môi trường học tập. 'Environmental' là tính từ, 'environmentally' là trạng từ, 'environmentalist' là danh từ chỉ người bảo vệ môi trường.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 1 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T01-54",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-01-tu-loai",
    "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (4):\n\nAre you ready to take your learning to the next level? Education is the key to (1) _______, and we are here to help you unlock your full potential! Our (2) _______ programs offer interactive lessons, expert guidance, and a supportive learning (3) _______. Whether you're looking to improve your skills, prepare for exams, or (4) _______ new knowledge, we have the perfect courses for you. Join thousands of students who have (5) _______ their futures with us. Enroll today and start your journey towards success!",
    "options": [
      {
        "id": "A",
        "content": "explorer"
      },
      {
        "id": "B",
        "content": "exploration"
      },
      {
        "id": "C",
        "content": "explore"
      },
      {
        "id": "D",
        "content": "exploratory"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Sau 'or' nối với động từ 'improve' cần một động từ nguyên mẫu để song song.",
      "level2_formula": "Cấu trúc song song: to improve... or (to) explore... — các động từ cùng dạng nguyên mẫu.",
      "level3_steps": "Chỗ trống nối với động từ 'improve' bằng 'or' nên cần một động từ nguyên mẫu đứng trước danh từ 'new knowledge'. Trong các từ 'explorer', 'exploration', 'explore', 'exploratory': 'explorer' là danh từ chỉ người, 'exploration' là danh từ, 'exploratory' là tính từ — từ nào là động từ nguyên mẫu có nghĩa 'khám phá'?"
    },
    "explanation": "Đáp án C ('explore'): động từ nguyên mẫu song song với 'improve'. 'Explorer' là danh từ chỉ người, 'exploration' là danh từ, 'exploratory' là tính từ.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 1 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T01-55",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-01-tu-loai",
    "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (5):\n\nAre you ready to take your learning to the next level? Education is the key to (1) _______, and we are here to help you unlock your full potential! Our (2) _______ programs offer interactive lessons, expert guidance, and a supportive learning (3) _______. Whether you're looking to improve your skills, prepare for exams, or (4) _______ new knowledge, we have the perfect courses for you. Join thousands of students who have (5) _______ their futures with us. Enroll today and start your journey towards success!",
    "options": [
      {
        "id": "A",
        "content": "transformed"
      },
      {
        "id": "B",
        "content": "transformation"
      },
      {
        "id": "C",
        "content": "transformative"
      },
      {
        "id": "D",
        "content": "transform"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Sau trợ động từ 'have' trong thì hiện tại hoàn thành cần một quá khứ phân từ (V-ed/V3).",
      "level2_formula": "Cấu trúc: have/has + V-ed/V3 (thì hiện tại hoàn thành).",
      "level3_steps": "Chỗ trống đứng sau 'have' nên cần dạng quá khứ phân từ của động từ. Trong các từ 'transformed', 'transformation', 'transformative', 'transform': 'transformation' là danh từ, 'transformative' là tính từ, 'transform' là động từ nguyên mẫu — từ nào là dạng quá khứ phân từ của 'transform'?"
    },
    "explanation": "Đáp án A ('transformed'): quá khứ phân từ đi sau 'have' trong thì hiện tại hoàn thành. 'Transformation' là danh từ, 'transformative' là tính từ, 'transform' là động từ nguyên mẫu.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 1 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T01-56",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-01-tu-loai",
    "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (6):\n\nAre you feeling tired and stressed from your daily routine? It's time to make a change! Maintaining a healthy lifestyle is not only (6) _______ but also rewarding.",
    "options": [
      {
        "id": "A",
        "content": "excite"
      },
      {
        "id": "B",
        "content": "excited"
      },
      {
        "id": "C",
        "content": "exciting"
      },
      {
        "id": "D",
        "content": "excitement"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Tính từ đuôi -ing miêu tả tính chất gây ra cảm xúc của sự vật, còn đuôi -ed miêu tả cảm xúc của người.",
      "level2_formula": "Cấu trúc: be + tính từ; 'exciting' (thú vị, gây hứng thú) dùng cho sự vật như 'lifestyle'.",
      "level3_steps": "Chỗ trống sau 'is not only' cần một tính từ miêu tả 'lifestyle' (lối sống). Trong các từ 'excite', 'excited', 'exciting', 'excitement': 'excite' là động từ, 'excitement' là danh từ — hai tính từ 'excited' và 'exciting' khác nhau thế nào khi miêu tả một lối sống gây hứng thú?"
    },
    "explanation": "Đáp án C ('exciting'): tính từ đuôi -ing miêu tả lối sống gây hứng thú. 'Excited' miêu tả cảm xúc của người, 'excite' là động từ, 'excitement' là danh từ.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 1 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T01-57",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-01-tu-loai",
    "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (7):\n\n🥗 Eat a Balanced Diet – Enjoy nutritious meals rich in vitamins and minerals to keep your body (7) _______.",
    "options": [
      {
        "id": "A",
        "content": "strong"
      },
      {
        "id": "B",
        "content": "strength"
      },
      {
        "id": "C",
        "content": "strengthen"
      },
      {
        "id": "D",
        "content": "strongly"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Sau động từ 'keep' + tân ngữ cần một tính từ làm bổ ngữ cho tân ngữ.",
      "level2_formula": "Cấu trúc: keep + tân ngữ + tính từ (giữ cho cái gì ở trạng thái nào).",
      "level3_steps": "Chỗ trống đứng sau tân ngữ 'your body' nên cần một tính từ. Trong các từ 'strong', 'strength', 'strengthen', 'strongly': 'strength' là danh từ, 'strengthen' là động từ, 'strongly' là trạng từ — từ nào là tính từ có nghĩa 'khỏe mạnh'?"
    },
    "explanation": "Đáp án A ('strong'): tính từ làm bổ ngữ cho 'your body' sau 'keep'. 'Strength' là danh từ, 'strengthen' là động từ, 'strongly' là trạng từ.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 1 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T01-58",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-01-tu-loai",
    "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (8):\n\n🥗 Stay Active – Engage in energizing exercises like yoga, running, or dancing to feel refreshed and (8) _______.",
    "options": [
      {
        "id": "A",
        "content": "motivate"
      },
      {
        "id": "B",
        "content": "motivation"
      },
      {
        "id": "C",
        "content": "motivating"
      },
      {
        "id": "D",
        "content": "motivated"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Sau động từ nối 'feel' cần một tính từ; tính từ đuôi -ed miêu tả cảm xúc của con người.",
      "level2_formula": "Cấu trúc: feel + tính từ; 'refreshed and motivated' là hai tính từ đuôi -ed song song miêu tả cảm giác của người tập.",
      "level3_steps": "Chỗ trống song song với tính từ 'refreshed' sau 'feel' nên cần một tính từ đuôi -ed miêu tả cảm xúc của người. Trong các từ 'motivate', 'motivation', 'motivating', 'motivated': 'motivate' là động từ, 'motivation' là danh từ, 'motivating' là tính từ đuôi -ing — từ nào là tính từ đuôi -ed chỉ cảm giác 'có động lực' của người?"
    },
    "explanation": "Đáp án D ('motivated'): tính từ đuôi -ed miêu tả cảm xúc của người, song song với 'refreshed'. 'Motivate' là động từ, 'motivation' là danh từ, 'motivating' là tính từ đuôi -ing dùng cho sự vật gây cảm hứng.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 1 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T01-59",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-01-tu-loai",
    "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (9):\n\n🥗 Get Enough Sleep – A well-rested mind is a focused and (9) _______ mind!",
    "options": [
      {
        "id": "A",
        "content": "production"
      },
      {
        "id": "B",
        "content": "productive"
      },
      {
        "id": "C",
        "content": "productively"
      },
      {
        "id": "D",
        "content": "produce"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Trước danh từ 'mind' cần một tính từ để bổ nghĩa.",
      "level2_formula": "Cấu trúc: tính từ + danh từ; 'a focused and productive mind' (một tâm trí tập trung và hiệu quả).",
      "level3_steps": "Chỗ trống song song với tính từ 'focused' và đứng trước danh từ 'mind' nên cần một tính từ. Trong các từ 'production', 'productive', 'productively', 'produce': 'production' là danh từ, 'productively' là trạng từ, 'produce' là động từ — từ nào là tính từ có nghĩa 'năng suất, hiệu quả'?"
    },
    "explanation": "Đáp án B ('productive'): tính từ bổ nghĩa cho danh từ 'mind', song song với 'focused'. 'Production' là danh từ, 'productively' là trạng từ, 'produce' là động từ.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 1 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T01-60",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-01-tu-loai",
    "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (10):\n\n🥗 Reduce Stress – Try (10) _______ activities like meditation or listening to music to feel calm and relieved.",
    "options": [
      {
        "id": "A",
        "content": "relax"
      },
      {
        "id": "B",
        "content": "relaxation"
      },
      {
        "id": "C",
        "content": "relaxing"
      },
      {
        "id": "D",
        "content": "relaxed"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Trước danh từ 'activities' cần một tính từ; tính từ đuôi -ing miêu tả tính chất gây ra cảm giác của sự vật.",
      "level2_formula": "Cấu trúc: tính từ + danh từ; 'relaxing activities' là các hoạt động mang tính thư giãn.",
      "level3_steps": "Chỗ trống đứng trước danh từ 'activities' nên cần một tính từ miêu tả tính chất của hoạt động. Trong các từ 'relax', 'relaxation', 'relaxing', 'relaxed': 'relax' là động từ, 'relaxation' là danh từ, 'relaxed' là tính từ đuôi -ed miêu tả cảm giác của người — từ nào là tính từ đuôi -ing miêu tả hoạt động gây thư giãn?"
    },
    "explanation": "Đáp án C ('relaxing'): tính từ đuôi -ing miêu tả hoạt động gây thư giãn. 'Relax' là động từ, 'relaxation' là danh từ, 'relaxed' là tính từ đuôi -ed miêu tả cảm giác của người.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 1 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T01-61",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-01-tu-loai",
    "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (11):\n\nStart your healthy journey today and enjoy a life that is both fulfilling and (11) _______!\n🌟 Your health is your greatest wealth!",
    "options": [
      {
        "id": "A",
        "content": "inspiring"
      },
      {
        "id": "B",
        "content": "inspire"
      },
      {
        "id": "C",
        "content": "inspired"
      },
      {
        "id": "D",
        "content": "inspiration"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Sau động từ nối 'is' cần một tính từ; tính từ đuôi -ing miêu tả tính chất gây cảm hứng của sự vật.",
      "level2_formula": "Cấu trúc: be + tính từ; 'fulfilling and inspiring' là hai tính từ đuôi -ing song song miêu tả cuộc sống.",
      "level3_steps": "Chỗ trống song song với tính từ 'fulfilling' sau 'is' nên cần một tính từ đuôi -ing miêu tả tính chất của cuộc sống. Trong các từ 'inspiring', 'inspire', 'inspired', 'inspiration': 'inspire' là động từ, 'inspiration' là danh từ, 'inspired' là tính từ đuôi -ed miêu tả cảm giác của người — từ nào là tính từ đuôi -ing có nghĩa 'truyền cảm hứng'?"
    },
    "explanation": "Đáp án A ('inspiring'): tính từ đuôi -ing miêu tả cuộc sống truyền cảm hứng, song song với 'fulfilling'. 'Inspire' là động từ, 'inspired' là tính từ đuôi -ed miêu tả cảm giác của người, 'inspiration' là danh từ.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 1 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T01-62",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-01-tu-loai",
    "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "● Be taught by experienced chefs who will guide you through the intricacies of Korean (8)________.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "culinary"
      },
      {
        "id": "B",
        "content": "culinarily"
      },
      {
        "id": "C",
        "content": "culinarian"
      },
      {
        "id": "D",
        "content": "cuisine"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Từ loại: sau tính từ 'Korean' cần một danh từ để làm tân ngữ của giới từ 'of'.",
      "level2_formula": "Cấu trúc: tính từ + danh từ (Korean + danh từ chỉ ẩm thực). 'Cuisine' là danh từ chỉ ẩm thực, món ăn của một nước/vùng.",
      "level3_steps": "Sau tính từ 'Korean' cần một từ loại nào để hoàn thành cụm 'the intricacies of Korean ...'? Trong các từ 'culinary', 'culinarily', 'culinarian', 'cuisine': 'culinary' là tính từ, 'culinarily' là trạng từ, 'culinarian' là danh từ chỉ người làm nghề ẩm thực — từ nào là danh từ chỉ món ăn/ẩm thực nói chung?"
    },
    "explanation": "Đáp án D ('cuisine'): 'cuisine' là danh từ chỉ ẩm thực, hợp nghĩa 'những nét tinh tế của ẩm thực Hàn Quốc'. 'Culinary' là tính từ nên không đứng sau tính từ 'Korean'; 'culinarily' là trạng từ; 'culinarian' là danh từ chỉ người (đầu bếp chuyên nghiệp), không hợp nghĩa.",
    "sourceDocTitle": "Nguồn: tiet-7-8.docx (PRACTICE — Tiết 7, 8)"
  },
  {
    "id": "Q-ENG-T01-63",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-01-tu-loai",
    "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Start a (25) ______ journey without leaving your city!\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "globalize"
      },
      {
        "id": "B",
        "content": "globally"
      },
      {
        "id": "C",
        "content": "global"
      },
      {
        "id": "D",
        "content": "globe"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Từ loại: trước danh từ 'journey' cần một tính từ để bổ nghĩa cho nó.",
      "level2_formula": "Cấu trúc: tính từ + danh từ (a + tính từ + journey). 'Global' là tính từ, nghĩa là toàn cầu.",
      "level3_steps": "Trước danh từ 'journey' cần một từ loại nào? Trong các từ 'globalize', 'globally', 'global', 'globe': 'globalize' là động từ, 'globally' là trạng từ, 'globe' là danh từ chỉ quả địa cầu — từ nào là tính từ có nghĩa 'toàn cầu' để bổ nghĩa cho 'journey'?"
    },
    "explanation": "Đáp án C ('global'): 'global' là tính từ, tạo thành cụm 'a global journey' (một hành trình toàn cầu). 'Globalize' là động từ, 'globally' là trạng từ, 'globe' là danh từ — đều không đứng trước danh từ để bổ nghĩa cho nó.",
    "sourceDocTitle": "Nguồn: tiet-7-8.docx (PRACTICE — Tiết 7, 8)"
  },
  {
    "id": "Q-ENG-T01-64",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-01-tu-loai",
    "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Do you have a passion for (30) ____?\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "storyteller"
      },
      {
        "id": "B",
        "content": "telling story"
      },
      {
        "id": "C",
        "content": "storytelling"
      },
      {
        "id": "D",
        "content": "teller of a story"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Từ loại: sau giới từ 'for' cần một danh từ hoặc danh động từ (V-ing) làm tân ngữ.",
      "level2_formula": "Cấu trúc: giới từ + V-ing (passion for + V-ing). 'Storytelling' là danh động từ, nghĩa là nghệ thuật kể chuyện.",
      "level3_steps": "Sau giới từ 'for' cần một danh từ hoặc danh động từ làm tân ngữ. Trong các từ 'storyteller', 'telling story', 'storytelling', 'teller of a story': 'storyteller' và 'teller of a story' đều chỉ người kể chuyện, 'telling story' không phải một danh từ hoàn chỉnh — từ nào là danh động từ chỉ hoạt động kể chuyện?"
    },
    "explanation": "Đáp án C ('storytelling'): 'storytelling' là danh động từ chỉ hoạt động kể chuyện, hợp nghĩa 'bạn có đam mê kể chuyện không?'. 'Storyteller' và 'teller of a story' chỉ người kể chuyện; 'telling story' không phải dạng danh từ đúng.",
    "sourceDocTitle": "Nguồn: tiet-7-8.docx (PRACTICE — Tiết 7, 8)"
  },
  {
    "id": "Q-ENG-T01-65",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-01-tu-loai",
    "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "• Meet and learn from (33) ____ authors.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "renownedly"
      },
      {
        "id": "B",
        "content": "renown"
      },
      {
        "id": "C",
        "content": "renowned"
      },
      {
        "id": "D",
        "content": "renowning"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Từ loại: trước danh từ 'authors' cần một tính từ để bổ nghĩa cho nó.",
      "level2_formula": "Cấu trúc: tính từ + danh từ (renowned + authors). 'Renowned' là tính từ, nghĩa là nổi tiếng, có danh tiếng.",
      "level3_steps": "Trước danh từ 'authors' cần một từ loại nào? Trong các từ 'renownedly', 'renown', 'renowned', 'renowning': 'renownedly' là trạng từ, 'renown' là danh từ chỉ danh tiếng, 'renowning' không phải dạng từ đúng — từ nào là tính từ có nghĩa 'nổi tiếng' để bổ nghĩa cho 'authors'?"
    },
    "explanation": "Đáp án C ('renowned'): 'renowned' là tính từ, tạo thành cụm 'renowned authors' (các tác giả nổi tiếng). 'Renownedly' là trạng từ, 'renown' là danh từ, 'renowning' không phải dạng từ đúng.",
    "sourceDocTitle": "Nguồn: tiet-7-8.docx (PRACTICE — Tiết 7, 8)"
  },
  {
    "id": "Q-ENG-T01-66",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-01-tu-loai",
    "topicName": "Tuần 1: Dạng câu hỏi về Từ loại (Word Form)",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Our courses are perfect for learners of all levels, whether you’re a beginner or more (42) _______.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "advanced"
      },
      {
        "id": "B",
        "content": "advancement"
      },
      {
        "id": "C",
        "content": "advancing"
      },
      {
        "id": "D",
        "content": "advance"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Từ loại: sau 'more' trong cấu trúc so sánh hơn cần một tính từ.",
      "level2_formula": "Cấu trúc: more + tính từ (more advanced — trình độ cao hơn). 'Advanced' là tính từ, nghĩa là nâng cao, trình độ cao.",
      "level3_steps": "Câu đối chiếu 'a beginner' (người mới bắt đầu) với người ở trình độ cao hơn, nên sau 'more' cần một từ loại nào? Trong các từ 'advanced', 'advancement', 'advancing', 'advance': 'advancement' là danh từ chỉ sự tiến bộ, 'advancing' là dạng V-ing, 'advance' là động từ/danh từ — từ nào là tính từ có nghĩa 'nâng cao'?"
    },
    "explanation": "Đáp án A ('advanced'): 'advanced' là tính từ, tạo thành cụm 'more advanced' (trình độ cao hơn), đối lập với 'a beginner'. 'Advancement' là danh từ, 'advancing' là dạng V-ing, 'advance' là động từ/danh từ — đều không đứng sau 'more' trong cấu trúc so sánh này.",
    "sourceDocTitle": "Nguồn: tiet-7-8.docx (PRACTICE — Tiết 7, 8)"
  },

  {
    id: "Q-ENG-T02-02",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Many volunteers work hard, even when they feel (2) _________, to protect these beautiful creatures.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (2):",
    options: [
      { id: "A", content: "tiring" },
      { id: "B", content: "tiredness" },
      { id: "C", content: "tired" },
      { id: "D", content: "tiringly" },
    ],
    correctAnswer: "C",
    hints: {
      level1_concept: "Sau \u0111\u1ed9ng t\u1eeb li\u00ean k\u1ebft (linking verb) 'feel' c\u1ea7n m\u1ed9t t\u00ednh t\u1eeb mi\u00eau t\u1ea3 c\u1ea3m x\u00fac con ng\u01b0\u1eddi.",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "\u0110\u1ed9ng t\u1eeb n\u1ed1i 'feel' \u0111i v\u1edbi t\u00ednh t\u1eeb ch\u1ec9 c\u1ea3m x\u00fac c\u1ee7a ng\u01b0\u1eddi: 'feel tired' (c\u1ea3m th\u1ea5y m\u1ec7t m\u1ecfi). T\u00ednh t\u1eeb 'tiring' d\u00f9ng cho s\u1ef1 vi\u1ec7c g\u00e2y m\u1ec7t nh\u1ecdc. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 C.",
    },
    explanation: "\u0110\u1ed9ng t\u1eeb n\u1ed1i 'feel' \u0111i v\u1edbi t\u00ednh t\u1eeb ch\u1ec9 c\u1ea3m x\u00fac c\u1ee7a ng\u01b0\u1eddi: 'feel tired' (c\u1ea3m th\u1ea5y m\u1ec7t m\u1ecfi). T\u00ednh t\u1eeb 'tiring' d\u00f9ng cho s\u1ef1 vi\u1ec7c g\u00e2y m\u1ec7t nh\u1ecdc. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 C.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-03",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "A (3) __________ patrols the beaches and helps move turtle eggs to safe areas.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (3):",
    options: [
      { id: "A", content: "team small rescue" },
      { id: "B", content: "rescue small team" },
      { id: "C", content: "small rescue team" },
      { id: "D", content: "small team rescue" },
    ],
    correctAnswer: "C",
    hints: {
      level1_concept: "Tr\u1eadt t\u1ef1 c\u1ee5m danh t\u1eeb: T\u00ednh t\u1eeb mi\u00eau t\u1ea3 (Size: small) + Danh t\u1eeb b\u1ed5 ngh\u0129a (rescue) + Danh t\u1eeb ch\u00ednh (team).",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "C\u1ee5m danh t\u1eeb ho\u00e0n ch\u1ec9nh g\u1ed3m t\u00ednh t\u1eeb k\u00edch th\u01b0\u1edbc 'small' \u0111\u1ee9ng tr\u01b0\u1edbc danh t\u1eeb gh\u00e9p 'rescue team' (\u0111\u1ed9i c\u1ee9u h\u1ed9) t\u1ea1o th\u00e0nh 'small rescue team' (\u0111\u1ed9i c\u1ee9u h\u1ed9 nh\u1ecf). Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 C.",
    },
    explanation: "C\u1ee5m danh t\u1eeb ho\u00e0n ch\u1ec9nh g\u1ed3m t\u00ednh t\u1eeb k\u00edch th\u01b0\u1edbc 'small' \u0111\u1ee9ng tr\u01b0\u1edbc danh t\u1eeb gh\u00e9p 'rescue team' (\u0111\u1ed9i c\u1ee9u h\u1ed9) t\u1ea1o th\u00e0nh 'small rescue team' (\u0111\u1ed9i c\u1ee9u h\u1ed9 nh\u1ecf). Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 C.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-04",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Yesterday, we watched a(n) (4) __________.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (4):",
    options: [
      { id: "A", content: "football exciting match" },
      { id: "B", content: "exciting football match" },
      { id: "C", content: "exciting match football" },
      { id: "D", content: "match exciting football" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "Tr\u1eadt t\u1ef1 c\u1ee5m danh t\u1eeb: T\u00ednh t\u1eeb quan \u0111i\u1ec3m/c\u1ea3m x\u00fac (Opinion: exciting) + Danh t\u1eeb ph\u00e2n lo\u1ea1i (football) + Danh t\u1eeb ch\u00ednh (match).",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "T\u00ednh t\u1eeb ch\u1ec9 quan \u0111i\u1ec3m 'exciting' \u0111\u1ee9ng tr\u01b0\u1edbc danh t\u1eeb gh\u00e9p 'football match' (tr\u1eadn b\u00f3ng \u0111\u00e1) t\u1ea1o th\u00e0nh 'exciting football match'. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 B.",
    },
    explanation: "T\u00ednh t\u1eeb ch\u1ec9 quan \u0111i\u1ec3m 'exciting' \u0111\u1ee9ng tr\u01b0\u1edbc danh t\u1eeb gh\u00e9p 'football match' (tr\u1eadn b\u00f3ng \u0111\u00e1) t\u1ea1o th\u00e0nh 'exciting football match'. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 B.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-05",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "The game was intense, and fans were (5) ________ when their team scored first.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (5):",
    options: [
      { id: "A", content: "satisfaction" },
      { id: "B", content: "satisfied" },
      { id: "C", content: "satisfy" },
      { id: "D", content: "satisfying" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "Sau 'to be' (were) c\u1ea7n t\u00ednh t\u1eeb \u0111u\u00f4i -ed \u0111\u1ec3 ch\u1ec9 tr\u1ea1ng th\u00e1i c\u1ea3m x\u00fac, s\u1ef1 h\u00e0i l\u00f2ng th\u1ecfa m\u00e3n c\u1ee7a con ng\u01b0\u1eddi (fans).",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "Ch\u1ee7 ng\u1eef l\u00e0 ng\u01b0\u1eddi 'fans', \u0111i sau to be 'were' c\u1ea7n t\u00ednh t\u1eeb \u0111u\u00f4i -ed: 'satisfied' (h\u00e0i l\u00f2ng, m\u00e3n nguy\u1ec7n). 'Satisfying' (-ing) di\u1ec5n t\u1ea3 t\u00ednh ch\u1ea5t c\u1ee7a s\u1ef1 vi\u1ec7c. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 B.",
    },
    explanation: "Ch\u1ee7 ng\u1eef l\u00e0 ng\u01b0\u1eddi 'fans', \u0111i sau to be 'were' c\u1ea7n t\u00ednh t\u1eeb \u0111u\u00f4i -ed: 'satisfied' (h\u00e0i l\u00f2ng, m\u00e3n nguy\u1ec7n). 'Satisfying' (-ing) di\u1ec5n t\u1ea3 t\u00ednh ch\u1ea5t c\u1ee7a s\u1ef1 vi\u1ec7c. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 B.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-06",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "However, an (6) __________ moment occurred when a player missed an easy goal.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (6):",
    options: [
      { id: "A", content: "embarrassment" },
      { id: "B", content: "embarrass" },
      { id: "C", content: "embarrassed" },
      { id: "D", content: "embarrassing" },
    ],
    correctAnswer: "D",
    hints: {
      level1_concept: "Tr\u01b0\u1edbc danh t\u1eeb ch\u1ec9 s\u1ef1 vi\u1ec7c/kho\u1ea3nh kh\u1eafc 'moment' c\u1ea7n t\u00ednh t\u1eeb \u0111u\u00f4i -ing \u0111\u1ec3 mi\u00eau t\u1ea3 b\u1ea3n ch\u1ea5t g\u00e2y ng\u1ea1i ng\u00f9ng, ng\u01b0\u1ee3ng ng\u00f9ng.",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "'moment' l\u00e0 danh t\u1eeb ch\u1ec9 s\u1ef1 v\u1eadt/kho\u1ea3nh kh\u1eafc n\u00ean c\u1ea7n t\u00ednh t\u1eeb \u0111u\u00f4i -ing: 'embarrassing moment' (kho\u1ea3nh kh\u1eafc ng\u01b0\u1ee3ng ng\u00f9ng/x\u1ea5u h\u1ed5). 'Embarrassed' ch\u1ec9 d\u00f9ng cho c\u1ea3m x\u00fac c\u1ee7a ng\u01b0\u1eddi. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 D.",
    },
    explanation: "'moment' l\u00e0 danh t\u1eeb ch\u1ec9 s\u1ef1 v\u1eadt/kho\u1ea3nh kh\u1eafc n\u00ean c\u1ea7n t\u00ednh t\u1eeb \u0111u\u00f4i -ing: 'embarrassing moment' (kho\u1ea3nh kh\u1eafc ng\u01b0\u1ee3ng ng\u00f9ng/x\u1ea5u h\u1ed5). 'Embarrassed' ch\u1ec9 d\u00f9ng cho c\u1ea3m x\u00fac c\u1ee7a ng\u01b0\u1eddi. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 D.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-07",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "The traditional Tet market is a(n) (7) __________.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (7):",
    options: [
      { id: "A", content: "fun school event" },
      { id: "B", content: "fun event school" },
      { id: "C", content: "school fun event" },
      { id: "D", content: "event fun school" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "Tr\u1eadt t\u1ef1 c\u1ee5m danh t\u1eeb: T\u00ednh t\u1eeb mi\u00eau t\u1ea3 (fun) + Danh t\u1eeb b\u1ed5 ngh\u0129a (school) + Danh t\u1eeb ch\u00ednh (event).",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "T\u00ednh t\u1eeb 'fun' (vui v\u1ebb) \u0111\u1ee9ng tr\u01b0\u1edbc danh t\u1eeb b\u1ed5 ngh\u0129a 'school' v\u00e0 danh t\u1eeb ch\u00ednh 'event' t\u1ea1o th\u00e0nh 'fun school event' (s\u1ef1 ki\u1ec7n tr\u01b0\u1eddng h\u1ecdc vui t\u01b0\u01a1i). Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 A.",
    },
    explanation: "T\u00ednh t\u1eeb 'fun' (vui v\u1ebb) \u0111\u1ee9ng tr\u01b0\u1edbc danh t\u1eeb b\u1ed5 ngh\u0129a 'school' v\u00e0 danh t\u1eeb ch\u00ednh 'event' t\u1ea1o th\u00e0nh 'fun school event' (s\u1ef1 ki\u1ec7n tr\u01b0\u1eddng h\u1ecdc vui t\u01b0\u01a1i). Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 A.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-08",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "It’s a (8) _________ experience where students learn teamwork and celebrate the holiday.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (8):",
    options: [
      { id: "A", content: "fascinate" },
      { id: "B", content: "fascination" },
      { id: "C", content: "fascinating" },
      { id: "D", content: "fascinated" },
    ],
    correctAnswer: "C",
    hints: {
      level1_concept: "Tính từ đuôi -ing miêu tả sự vật gây ra cảm xúc; tính từ đuôi -ed miêu tả cảm xúc của người.",
      level2_formula: "Danh từ 'experience' là sự vật gây ra cảm giác → dùng tính từ -ing (fascinating = đầy hấp dẫn, lôi cuốn).",
      level3_steps: "Từ cần điền bổ nghĩa cho danh từ 'experience' — một trải nghiệm gây cảm giác thích thú. Trong 4 dạng fascinate / fascination / fascinating / fascinated, dạng nào là tính từ miêu tả sự vật gây ra cảm xúc?",
    },
    explanation: "'Experience' là sự vật gây ra cảm xúc nên dùng tính từ -ing 'fascinating' (đầy hấp dẫn, lôi cuốn). 'Fascinated' chỉ dùng cho người cảm thấy bị cuốn hút. Đáp án C.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-09",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "It was such a (9) __________ day that everyone talked about it for the rest of the week.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (9):",
    options: [
      { id: "A", content: "memorise" },
      { id: "B", content: "memorable" },
      { id: "C", content: "memory" },
      { id: "D", content: "memorably" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "Tr\u01b0\u1edbc danh t\u1eeb 'day' c\u1ea7n t\u00ednh t\u1eeb \u0111u\u00f4i -able \u0111\u1ec3 b\u1ed5 ngh\u0129a: 'memorable day' (ng\u00e0y \u0111\u00e1ng nh\u1edb).",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "V\u1ecb tr\u00ed tr\u01b0\u1edbc danh t\u1eeb 'day' c\u1ea7n m\u1ed9t t\u00ednh t\u1eeb. 'Memorable' (\u0111\u00e1ng nh\u1edb) l\u00e0 t\u00ednh t\u1eeb th\u00edch h\u1ee3p nh\u1ea5t. 'Memorise' l\u00e0 \u0111\u1ed9ng t\u1eeb, 'memory' l\u00e0 danh t\u1eeb, 'memorably' l\u00e0 tr\u1ea1ng t\u1eeb. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 B.",
    },
    explanation: "V\u1ecb tr\u00ed tr\u01b0\u1edbc danh t\u1eeb 'day' c\u1ea7n m\u1ed9t t\u00ednh t\u1eeb. 'Memorable' (\u0111\u00e1ng nh\u1edb) l\u00e0 t\u00ednh t\u1eeb th\u00edch h\u1ee3p nh\u1ea5t. 'Memorise' l\u00e0 \u0111\u1ed9ng t\u1eeb, 'memory' l\u00e0 danh t\u1eeb, 'memorably' l\u00e0 tr\u1ea1ng t\u1eeb. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 B.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-10",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "The exhibition about Hanoi, then and now, was a (10) ________ event.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (10):",
    options: [
      { id: "A", content: "speciality" },
      { id: "B", content: "specially" },
      { id: "C", content: "specialise" },
      { id: "D", content: "special" },
    ],
    correctAnswer: "D",
    hints: {
      level1_concept: "Tr\u01b0\u1edbc danh t\u1eeb 'event' c\u1ea7n t\u00ednh t\u1eeb: 'special event' (s\u1ef1 ki\u1ec7n \u0111\u1eb7c bi\u1ec7t).",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "C\u1ea7n t\u00ednh t\u1eeb \u0111\u1ee9ng tr\u01b0\u1edbc danh t\u1eeb 'event'. 'Special' (\u0111\u1eb7c bi\u1ec7t) l\u00e0 t\u00ednh t\u1eeb; 'speciality' l\u00e0 danh t\u1eeb (chuy\u00ean m\u00f4n, \u0111\u1eb7c s\u1ea3n), 'specially' l\u00e0 tr\u1ea1ng t\u1eeb, 'specialise' l\u00e0 \u0111\u1ed9ng t\u1eeb. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 D.",
    },
    explanation: "C\u1ea7n t\u00ednh t\u1eeb \u0111\u1ee9ng tr\u01b0\u1edbc danh t\u1eeb 'event'. 'Special' (\u0111\u1eb7c bi\u1ec7t) l\u00e0 t\u00ednh t\u1eeb; 'speciality' l\u00e0 danh t\u1eeb (chuy\u00ean m\u00f4n, \u0111\u1eb7c s\u1ea3n), 'specially' l\u00e0 tr\u1ea1ng t\u1eeb, 'specialise' l\u00e0 \u0111\u1ed9ng t\u1eeb. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 D.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-11",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Visitors were (11) ________ by how the city has changed over the years.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (11):",
    options: [
      { id: "A", content: "surprise" },
      { id: "B", content: "surprisingly" },
      { id: "C", content: "surprised" },
      { id: "D", content: "surprising" },
    ],
    correctAnswer: "C",
    hints: {
      level1_concept: "Sau to be 'were' v\u00e0 tr\u01b0\u1edbc 'by', ch\u1ec9 c\u1ea3m x\u00fac c\u1ee7a kh\u00e1ch tham quan (Visitors) d\u00f9ng t\u00ednh t\u1eeb \u0111u\u00f4i -ed: 'surprised'.",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "Kh\u00e1ch tham quan c\u1ea3m th\u1ea5y ng\u1ea1c nhi\u00ean tr\u01b0\u1edbc s\u1ef1 \u0111\u1ed5i thay c\u1ee7a th\u00e0nh ph\u1ed1: 'Visitors were surprised by...'. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 C.",
    },
    explanation: "Kh\u00e1ch tham quan c\u1ea3m th\u1ea5y ng\u1ea1c nhi\u00ean tr\u01b0\u1edbc s\u1ef1 \u0111\u1ed5i thay c\u1ee7a th\u00e0nh ph\u1ed1: 'Visitors were surprised by...'. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 C.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-12",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "The event featured a(n) (12) ________ and a (13) ________.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (12):",
    options: [
      { id: "A", content: "collection exciting photo" },
      { id: "B", content: "exciting photo collection" },
      { id: "C", content: "exciting collection photo" },
      { id: "D", content: "photo exciting collection" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "Tr\u1eadt t\u1ef1 c\u1ee5m danh t\u1eeb: T\u00ednh t\u1eeb c\u1ea3m x\u00fac (exciting) + Danh t\u1eeb b\u1ed5 ngh\u0129a (photo) + Danh t\u1eeb ch\u00ednh (collection).",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "'exciting photo collection' (b\u1ed9 s\u01b0u t\u1eadp \u1ea3nh th\u00fa v\u1ecb/s\u00f4i \u0111\u1ed9ng) tu\u00e2n th\u1ee7 \u0111\u00fang quy t\u1eafc: T\u00ednh t\u1eeb + Danh t\u1eeb b\u1ed5 ngh\u0129a + Danh t\u1eeb ch\u00ednh. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 B.",
    },
    explanation: "'exciting photo collection' (b\u1ed9 s\u01b0u t\u1eadp \u1ea3nh th\u00fa v\u1ecb/s\u00f4i \u0111\u1ed9ng) tu\u00e2n th\u1ee7 \u0111\u00fang quy t\u1eafc: T\u00ednh t\u1eeb + Danh t\u1eeb b\u1ed5 ngh\u0129a + Danh t\u1eeb ch\u00ednh. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 B.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-13",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "The event featured a(n) (12) exciting photo collection and a (13) ________.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (13):",
    options: [
      { id: "A", content: "beautiful display art" },
      { id: "B", content: "display beautiful art" },
      { id: "C", content: "art beautiful display" },
      { id: "D", content: "beautiful art display" },
    ],
    correctAnswer: "D",
    hints: {
      level1_concept: "Tr\u1eadt t\u1ef1 c\u1ee5m danh t\u1eeb: T\u00ednh t\u1eeb mi\u00eau t\u1ea3 (beautiful) + Danh t\u1eeb b\u1ed5 ngh\u0129a (art) + Danh t\u1eeb ch\u00ednh (display).",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "'beautiful art display' (bu\u1ed5i tr\u01b0ng b\u00e0y ngh\u1ec7 thu\u1eadt tuy\u1ec7t \u0111\u1eb9p) g\u1ed3m t\u00ednh t\u1eeb 'beautiful' \u0111\u1ee9ng tr\u01b0\u1edbc danh t\u1eeb gh\u00e9p 'art display'. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 D.",
    },
    explanation: "'beautiful art display' (bu\u1ed5i tr\u01b0ng b\u00e0y ngh\u1ec7 thu\u1eadt tuy\u1ec7t \u0111\u1eb9p) g\u1ed3m t\u00ednh t\u1eeb 'beautiful' \u0111\u1ee9ng tr\u01b0\u1edbc danh t\u1eeb gh\u00e9p 'art display'. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 D.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-14",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Last week, I had a (14) _________ flight to a beautiful island.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (14):",
    options: [
      { id: "A", content: "thrilled" },
      { id: "B", content: "thrillingly" },
      { id: "C", content: "thrill" },
      { id: "D", content: "thrilling" },
    ],
    correctAnswer: "D",
    hints: {
      level1_concept: "Tr\u01b0\u1edbc danh t\u1eeb 'flight' c\u1ea7n t\u00ednh t\u1eeb \u0111u\u00f4i -ing \u0111\u1ec3 ch\u1ec9 t\u00ednh ch\u1ea5t gay c\u1ea5n, h\u00e0o h\u1ee9ng c\u1ee7a chuy\u1ebfn bay.",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "Chuy\u1ebfn bay (s\u1ef1 v\u1eadt) mang t\u00ednh ch\u1ea5t h\u1ed3i h\u1ed9p th\u00fa v\u1ecb n\u00ean d\u00f9ng t\u00ednh t\u1eeb \u0111u\u00f4i -ing: 'thrilling flight'. 'Thrilled' (-ed) ch\u1ec9 c\u1ea3m x\u00fac c\u1ee7a con ng\u01b0\u1eddi. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 D.",
    },
    explanation: "Chuy\u1ebfn bay (s\u1ef1 v\u1eadt) mang t\u00ednh ch\u1ea5t h\u1ed3i h\u1ed9p th\u00fa v\u1ecb n\u00ean d\u00f9ng t\u00ednh t\u1eeb \u0111u\u00f4i -ing: 'thrilling flight'. 'Thrilled' (-ed) ch\u1ec9 c\u1ea3m x\u00fac c\u1ee7a con ng\u01b0\u1eddi. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 D.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-15",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "It was a (15) ________ experience from start to finish.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (15):",
    options: [
      { id: "A", content: "satisfaction" },
      { id: "B", content: "satisfyingly" },
      { id: "C", content: "satisfying" },
      { id: "D", content: "satisfied" },
    ],
    correctAnswer: "C",
    hints: {
      level1_concept: "Tr\u01b0\u1edbc danh t\u1eeb 'experience' (tr\u1ea3i nghi\u1ec7m) c\u1ea7n t\u00ednh t\u1eeb \u0111u\u00f4i -ing \u0111\u1ec3 mi\u00eau t\u1ea3 \u0111\u1eb7c \u0111i\u1ec3m l\u00e0m th\u1ecfa m\u00e3n, h\u00e0i l\u00f2ng.",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "'experience' l\u00e0 danh t\u1eeb ch\u1ec9 s\u1ef1 v\u1eadt/tr\u1ea3i nghi\u1ec7m n\u00ean d\u00f9ng t\u00ednh t\u1eeb 'satisfying' (\u0111em l\u1ea1i s\u1ef1 h\u00e0i l\u00f2ng). Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 C.",
    },
    explanation: "'experience' l\u00e0 danh t\u1eeb ch\u1ec9 s\u1ef1 v\u1eadt/tr\u1ea3i nghi\u1ec7m n\u00ean d\u00f9ng t\u00ednh t\u1eeb 'satisfying' (\u0111em l\u1ea1i s\u1ef1 h\u00e0i l\u00f2ng). Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 C.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-16",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "The (16) ________ was very helpful, making sure everyone felt comfortable throughout the journey.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (16):",
    options: [
      { id: "A", content: "attendant friendly flight" },
      { id: "B", content: "friendly attendant flight" },
      { id: "C", content: "flight friendly attendant" },
      { id: "D", content: "friendly flight attendant" },
    ],
    correctAnswer: "D",
    hints: {
      level1_concept: "Tr\u1eadt t\u1ef1 c\u1ee5m danh t\u1eeb: T\u00ednh t\u1eeb t\u00ednh c\u00e1ch (friendly) + Danh t\u1eeb b\u1ed5 ngh\u0129a (flight) + Danh t\u1eeb ch\u00ednh (attendant).",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "'flight attendant' l\u00e0 ti\u1ebfp vi\u00ean h\u00e0ng kh\u00f4ng. T\u00ednh t\u1eeb 'friendly' (th\u00e2n thi\u1ec7n) \u0111\u1ee9ng tr\u01b0\u1edbc c\u1ee5m danh t\u1eeb \u0111\u1ec3 b\u1ed5 ngh\u0129a: 'friendly flight attendant'. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 D.",
    },
    explanation: "'flight attendant' l\u00e0 ti\u1ebfp vi\u00ean h\u00e0ng kh\u00f4ng. T\u00ednh t\u1eeb 'friendly' (th\u00e2n thi\u1ec7n) \u0111\u1ee9ng tr\u01b0\u1edbc c\u1ee5m danh t\u1eeb \u0111\u1ec3 b\u1ed5 ngh\u0129a: 'friendly flight attendant'. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 D.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-17",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "During the flight, we enjoyed the (17) ________, which made the trip even more relaxing.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (17):",
    options: [
      { id: "A", content: "moment smooth landing" },
      { id: "B", content: "landing smooth moment" },
      { id: "C", content: "smooth landing moment" },
      { id: "D", content: "smooth moment landing" },
    ],
    correctAnswer: "C",
    hints: {
      level1_concept: "Tr\u1eadt t\u1ef1 c\u1ee5m danh t\u1eeb: T\u00ednh t\u1eeb mi\u00eau t\u1ea3 (smooth) + Ph\u00e2n t\u1eeb/danh t\u1eeb b\u1ed5 ngh\u0129a (landing) + Danh t\u1eeb ch\u00ednh (moment).",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "'smooth landing moment' (kho\u1ea3nh kh\u1eafc h\u1ea1 c\u00e1nh \u00eam \u00e1i) g\u1ed3m t\u00ednh t\u1eeb 'smooth' b\u1ed5 ngh\u0129a cho c\u1ee5m 'landing moment'. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 C.",
    },
    explanation: "'smooth landing moment' (kho\u1ea3nh kh\u1eafc h\u1ea1 c\u00e1nh \u00eam \u00e1i) g\u1ed3m t\u00ednh t\u1eeb 'smooth' b\u1ed5 ngh\u0129a cho c\u1ee5m 'landing moment'. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 C.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-18",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Water pollution is a (18) _________ issue that threatens the environment and human health.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (18):",
    options: [
      { id: "A", content: "concerned" },
      { id: "B", content: "concerningly" },
      { id: "C", content: "concerning" },
      { id: "D", content: "concern" },
    ],
    correctAnswer: "C",
    hints: {
      level1_concept: "Tr\u01b0\u1edbc danh t\u1eeb 'issue' c\u1ea7n t\u00ednh t\u1eeb \u0111u\u00f4i -ing \u0111\u1ec3 ch\u1ec9 t\u00ednh ch\u1ea5t \u0111\u00e1ng lo ng\u1ea1i c\u1ee7a v\u1ea5n \u0111\u1ec1.",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "'concerning issue' mang ngh\u0129a v\u1ea5n \u0111\u1ec1 \u0111\u00e1ng lo ng\u1ea1i. 'Concerned' ch\u1ec9 d\u00f9ng cho ng\u01b0\u1eddi \u0111ang lo \u00e2u ('concerned citizens'). Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 C.",
    },
    explanation: "'concerning issue' mang ngh\u0129a v\u1ea5n \u0111\u1ec1 \u0111\u00e1ng lo ng\u1ea1i. 'Concerned' ch\u1ec9 d\u00f9ng cho ng\u01b0\u1eddi \u0111ang lo \u00e2u ('concerned citizens'). Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 C.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-19",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "The report revealed a(n) (19) _________ rise in water contamination levels...\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (19):",
    options: [
      { id: "A", content: "alarmingly" },
      { id: "B", content: "alarming" },
      { id: "C", content: "alarm" },
      { id: "D", content: "alarmed" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "Tr\u01b0\u1edbc danh t\u1eeb 'rise' (s\u1ef1 gia t\u0103ng) c\u1ea7n t\u00ednh t\u1eeb \u0111u\u00f4i -ing mi\u00eau t\u1ea3 t\u00ednh ch\u1ea5t \u0111\u00e1ng b\u00e1o \u0111\u1ed9ng.",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "'alarming rise' (s\u1ef1 gia t\u0103ng \u0111\u00e1ng b\u00e1o \u0111\u1ed9ng). 'Alarmed' (-ed) ch\u1ec9 c\u1ea3m x\u00fac ho\u1ea3ng h\u1ed1t c\u1ee7a con ng\u01b0\u1eddi. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 B.",
    },
    explanation: "'alarming rise' (s\u1ef1 gia t\u0103ng \u0111\u00e1ng b\u00e1o \u0111\u1ed9ng). 'Alarmed' (-ed) ch\u1ec9 c\u1ea3m x\u00fac ho\u1ea3ng h\u1ed1t c\u1ee7a con ng\u01b0\u1eddi. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 B.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-20",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "mainly due to a(n) (20) _________ from a nearby factory.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (20):",
    options: [
      { id: "A", content: "harmful leak chemical" },
      { id: "B", content: "chemical harmful leak" },
      { id: "C", content: "leak harmful chemical" },
      { id: "D", content: "harmful chemical leak" },
    ],
    correctAnswer: "D",
    hints: {
      level1_concept: "Tr\u1eadt t\u1ef1 c\u1ee5m danh t\u1eeb: T\u00ednh t\u1eeb mi\u00eau t\u1ea3 (harmful) + Danh t\u1eeb/t\u00ednh t\u1eeb ch\u1ea5t li\u1ec7u ph\u00e2n lo\u1ea1i (chemical) + Danh t\u1eeb ch\u00ednh (leak).",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "'harmful chemical leak' (v\u1ee5 r\u00f2 r\u1ec9 h\u00f3a ch\u1ea5t \u0111\u1ed9c h\u1ea1i) tu\u00e2n th\u1ee7 tr\u1eadt t\u1ef1: T\u00ednh t\u1eeb + Danh t\u1eeb b\u1ed5 ngh\u0129a + Danh t\u1eeb ch\u00ednh. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 D.",
    },
    explanation: "'harmful chemical leak' (v\u1ee5 r\u00f2 r\u1ec9 h\u00f3a ch\u1ea5t \u0111\u1ed9c h\u1ea1i) tu\u00e2n th\u1ee7 tr\u1eadt t\u1ef1: T\u00ednh t\u1eeb + Danh t\u1eeb b\u1ed5 ngh\u0129a + Danh t\u1eeb ch\u00ednh. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 D.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-21",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "Environmental groups urged the government to take immediate action to (21) _________ local rivers from further damage.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (21):",
    options: [
      { id: "A", content: "protectively" },
      { id: "B", content: "protection" },
      { id: "C", content: "protect" },
      { id: "D", content: "protective" },
    ],
    correctAnswer: "C",
    hints: {
      level1_concept: "Sau 'to' trong c\u1ea5u tr\u00fac m\u1ee5c \u0111\u00edch 'action to + V-infinitive' c\u1ea7n m\u1ed9t \u0111\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu.",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "'action to protect local rivers' (h\u00e0nh \u0111\u1ed9ng \u0111\u1ec3 b\u1ea3o v\u1ec7 c\u00e1c d\u00f2ng s\u00f4ng). Sau 'to' ch\u1ec9 m\u1ee5c \u0111\u00edch l\u00e0 \u0111\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu 'protect'. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 C.",
    },
    explanation: "'action to protect local rivers' (h\u00e0nh \u0111\u1ed9ng \u0111\u1ec3 b\u1ea3o v\u1ec7 c\u00e1c d\u00f2ng s\u00f4ng). Sau 'to' ch\u1ec9 m\u1ee5c \u0111\u00edch l\u00e0 \u0111\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu 'protect'. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 C.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-22",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "A modern transportation system and a(n) (22) __________ make the city more sustainable.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (22):",
    options: [
      { id: "A", content: "efficient energy network" },
      { id: "B", content: "network efficient energy" },
      { id: "C", content: "efficient network energy" },
      { id: "D", content: "energy efficient network" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "Tr\u1eadt t\u1ef1 c\u1ee5m danh t\u1eeb: T\u00ednh t\u1eeb mi\u00eau t\u1ea3 (efficient) + Danh t\u1eeb ph\u00e2n lo\u1ea1i (energy) + Danh t\u1eeb ch\u00ednh (network).",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "'efficient energy network' (m\u1ea1ng l\u01b0\u1edbi n\u0103ng l\u01b0\u1ee3ng hi\u1ec7u qu\u1ea3) c\u00f3 t\u00ednh t\u1eeb 'efficient' \u0111\u1ee9ng tr\u01b0\u1edbc danh t\u1eeb gh\u00e9p 'energy network'. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 A.",
    },
    explanation: "'efficient energy network' (m\u1ea1ng l\u01b0\u1edbi n\u0103ng l\u01b0\u1ee3ng hi\u1ec7u qu\u1ea3) c\u00f3 t\u00ednh t\u1eeb 'efficient' \u0111\u1ee9ng tr\u01b0\u1edbc danh t\u1eeb gh\u00e9p 'energy network'. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 A.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-23",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "Residents are (23) __________ with smart services, like cashless payments...\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (23):",
    options: [
      { id: "A", content: "satisfaction" },
      { id: "B", content: "satisfied" },
      { id: "C", content: "satisfy" },
      { id: "D", content: "satisfying" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac 'be satisfied with something' (h\u00e0i l\u00f2ng v\u1edbi c\u00e1i g\u00ec).",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "Ch\u1ee7 ng\u1eef l\u00e0 ng\u01b0\u1eddi d\u00e2n 'Residents' \u0111i v\u1edbi 'are satisfied with' (c\u1ea3m th\u1ea5y h\u00e0i l\u00f2ng v\u1edbi c\u00e1c d\u1ecbch v\u1ee5 th\u00f4ng minh). Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 B.",
    },
    explanation: "Ch\u1ee7 ng\u1eef l\u00e0 ng\u01b0\u1eddi d\u00e2n 'Residents' \u0111i v\u1edbi 'are satisfied with' (c\u1ea3m th\u1ea5y h\u00e0i l\u00f2ng v\u1edbi c\u00e1c d\u1ecbch v\u1ee5 th\u00f4ng minh). Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 B.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-24",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "However, some find the process of adapting to new technologies (24) __________.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (24):",
    options: [
      { id: "A", content: "frustrate" },
      { id: "B", content: "frustrated" },
      { id: "C", content: "frustration" },
      { id: "D", content: "frustrating" },
    ],
    correctAnswer: "D",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac 'find something + adjective (-ing)' \u0111\u1ec3 \u0111\u00e1nh gi\u00e1 b\u1ea3n ch\u1ea5t c\u1ee7a m\u1ed9t qu\u00e1 tr\u00ecnh, s\u1ef1 vi\u1ec7c.",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "'find the process of adapting... frustrating' (nh\u1eadn th\u1ea5y qu\u00e1 tr\u00ecnh th\u00edch nghi c\u00f4ng ngh\u1ec7 m\u1edbi th\u1eadt b\u1ef1c b\u1ed9i/kh\u00f3 kh\u0103n). \u0110\u1ed1i t\u01b0\u1ee3ng \u0111\u01b0\u1ee3c nh\u1eadn \u0111\u1ecbnh l\u00e0 'the process' n\u00ean d\u00f9ng t\u00ednh t\u1eeb \u0111u\u00f4i -ing. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 D.",
    },
    explanation: "'find the process of adapting... frustrating' (nh\u1eadn th\u1ea5y qu\u00e1 tr\u00ecnh th\u00edch nghi c\u00f4ng ngh\u1ec7 m\u1edbi th\u1eadt b\u1ef1c b\u1ed9i/kh\u00f3 kh\u0103n). \u0110\u1ed1i t\u01b0\u1ee3ng \u0111\u01b0\u1ee3c nh\u1eadn \u0111\u1ecbnh l\u00e0 'the process' n\u00ean d\u00f9ng t\u00ednh t\u1eeb \u0111u\u00f4i -ing. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 D.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-25",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "A (25) __________ ensures quick access to medical help, while green spaces offer a peaceful escape...\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (25):",
    options: [
      { id: "A", content: "healthcare reliable system" },
      { id: "B", content: "system reliable healthcare" },
      { id: "C", content: "reliable system healthcare" },
      { id: "D", content: "reliable healthcare system" },
    ],
    correctAnswer: "D",
    hints: {
      level1_concept: "Tr\u1eadt t\u1ef1 c\u1ee5m danh t\u1eeb: T\u00ednh t\u1eeb mi\u00eau t\u1ea3 (reliable) + Danh t\u1eeb ph\u00e2n lo\u1ea1i (healthcare) + Danh t\u1eeb ch\u00ednh (system).",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "'reliable healthcare system' (h\u1ec7 th\u1ed1ng ch\u0103m s\u00f3c y t\u1ebf \u0111\u00e1ng tin c\u1eady) c\u00f3 t\u00ednh t\u1eeb 'reliable' \u0111\u1ee9ng tr\u01b0\u1edbc danh t\u1eeb gh\u00e9p 'healthcare system'. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 D.",
    },
    explanation: "'reliable healthcare system' (h\u1ec7 th\u1ed1ng ch\u0103m s\u00f3c y t\u1ebf \u0111\u00e1ng tin c\u1eady) c\u00f3 t\u00ednh t\u1eeb 'reliable' \u0111\u1ee9ng tr\u01b0\u1edbc danh t\u1eeb gh\u00e9p 'healthcare system'. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 D.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-26",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "She has a kind heart and a warm (26) __________ that makes everyone feel comfortable.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (26):",
    options: [
      { id: "A", content: "personality" },
      { id: "B", content: "personally" },
      { id: "C", content: "personalise" },
      { id: "D", content: "personal" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "Sau t\u00ednh t\u1eeb 'warm' c\u1ea7n m\u1ed9t danh t\u1eeb \u0111\u1ec3 t\u1ea1o c\u1ee5m t\u00ednh t\u1eeb + danh t\u1eeb: 'warm personality'.",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "'warm personality' (t\u00ednh c\u00e1ch \u1ea5m \u00e1p). 'Personality' l\u00e0 danh t\u1eeb ch\u1ec9 t\u00ednh c\u00e1ch; 'personal' l\u00e0 t\u00ednh t\u1eeb, 'personally' l\u00e0 tr\u1ea1ng t\u1eeb, 'personalise' l\u00e0 \u0111\u1ed9ng t\u1eeb. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 A.",
    },
    explanation: "'warm personality' (t\u00ednh c\u00e1ch \u1ea5m \u00e1p). 'Personality' l\u00e0 danh t\u1eeb ch\u1ec9 t\u00ednh c\u00e1ch; 'personal' l\u00e0 t\u00ednh t\u1eeb, 'personally' l\u00e0 tr\u1ea1ng t\u1eeb, 'personalise' l\u00e0 \u0111\u1ed9ng t\u1eeb. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 A.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-27",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "Anna is always an (27) __________ friend who supports me when I feel sad.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (27):",
    options: [
      { id: "A", content: "encouragingly" },
      { id: "B", content: "encourage" },
      { id: "C", content: "encouraged" },
      { id: "D", content: "encouraging" },
    ],
    correctAnswer: "D",
    hints: {
      level1_concept: "Tr\u01b0\u1edbc danh t\u1eeb 'friend' c\u1ea7n t\u00ednh t\u1eeb \u0111u\u00f4i -ing \u0111\u1ec3 mi\u00eau t\u1ea3 ph\u1ea9m ch\u1ea5t lu\u00f4n kh\u00edch l\u1ec7, \u0111\u1ed9ng vi\u00ean ng\u01b0\u1eddi kh\u00e1c.",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "'an encouraging friend' (ng\u01b0\u1eddi b\u1ea1n lu\u00f4n bi\u1ebft \u0111\u1ed9ng vi\u00ean, kh\u00edch l\u1ec7). 'Encouraged' (-ed) ch\u1ec9 ng\u01b0\u1eddi nh\u1eadn \u0111\u01b0\u1ee3c s\u1ef1 kh\u00edch l\u1ec7. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 D.",
    },
    explanation: "'an encouraging friend' (ng\u01b0\u1eddi b\u1ea1n lu\u00f4n bi\u1ebft \u0111\u1ed9ng vi\u00ean, kh\u00edch l\u1ec7). 'Encouraged' (-ed) ch\u1ec9 ng\u01b0\u1eddi nh\u1eadn \u0111\u01b0\u1ee3c s\u1ef1 kh\u00edch l\u1ec7. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 D.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-28",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "She once gave me a (28) _________ - a book I had wanted for a long time...\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (28):",
    options: [
      { id: "A", content: "thoughtful gift birthday" },
      { id: "B", content: "birthday thoughtful gift" },
      { id: "C", content: "thoughtful birthday gift" },
      { id: "D", content: "gift thoughtful birthday" },
    ],
    correctAnswer: "C",
    hints: {
      level1_concept: "Tr\u1eadt t\u1ef1 c\u1ee5m danh t\u1eeb: T\u00ednh t\u1eeb nh\u1eadn x\u00e9t (thoughtful) + Danh t\u1eeb b\u1ed5 ngh\u0129a (birthday) + Danh t\u1eeb ch\u00ednh (gift).",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "'thoughtful birthday gift' (m\u00f3n qu\u00e0 sinh nh\u1eadt chu \u0111\u00e1o, \u00fd ngh\u0129a) c\u00f3 t\u00ednh t\u1eeb 'thoughtful' b\u1ed5 ngh\u0129a cho c\u1ee5m danh t\u1eeb 'birthday gift'. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 C.",
    },
    explanation: "'thoughtful birthday gift' (m\u00f3n qu\u00e0 sinh nh\u1eadt chu \u0111\u00e1o, \u00fd ngh\u0129a) c\u00f3 t\u00ednh t\u1eeb 'thoughtful' b\u1ed5 ngh\u0129a cho c\u1ee5m danh t\u1eeb 'birthday gift'. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 C.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-29",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "and I was so (29) _________ by her kindness.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (29):",
    options: [
      { id: "A", content: "surprised" },
      { id: "B", content: "surprisingly" },
      { id: "C", content: "surprise" },
      { id: "D", content: "surprising" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "Sau 'was so' v\u00e0 tr\u01b0\u1edbc 'by', ch\u1ec9 c\u1ea3m x\u00fac b\u1ea5t ng\u1edd ng\u1ea1c nhi\u00ean c\u1ee7a t\u00f4i (I) d\u00f9ng t\u00ednh t\u1eeb \u0111u\u00f4i -ed: 'surprised'.",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "'I was so surprised by her kindness' (T\u00f4i c\u1ea3m th\u1ea5y v\u00f4 c\u00f9ng b\u1ea5t ng\u1edd tr\u01b0\u1edbc l\u00f2ng t\u1ed1t c\u1ee7a b\u1ea1n \u1ea5y). Ch\u1ee7 ng\u1eef 'I' ch\u1ec9 ng\u01b0\u1eddi c\u1ea3m nh\u1eadn n\u00ean d\u00f9ng 'surprised'. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 A.",
    },
    explanation: "'I was so surprised by her kindness' (T\u00f4i c\u1ea3m th\u1ea5y v\u00f4 c\u00f9ng b\u1ea5t ng\u1edd tr\u01b0\u1edbc l\u00f2ng t\u1ed1t c\u1ee7a b\u1ea1n \u1ea5y). Ch\u1ee7 ng\u1eef 'I' ch\u1ec9 ng\u01b0\u1eddi c\u1ea3m nh\u1eadn n\u00ean d\u00f9ng 'surprised'. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 A.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-30",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "I feel so lucky to have a reliable, caring, and (30) ________ friend like Anna.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (30):",
    options: [
      { id: "A", content: "amazingly" },
      { id: "B", content: "amazing" },
      { id: "C", content: "amazement" },
      { id: "D", content: "amazed" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac t\u00ednh t\u1eeb song h\u00e0nh n\u1ed1i b\u1eb1ng li\u00ean t\u1eeb 'and': 'reliable, caring, and amazing friend'.",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "Tr\u01b0\u1edbc danh t\u1eeb 'friend' l\u00e0 chu\u1ed7i t\u00ednh t\u1eeb mi\u00eau t\u1ea3 t\u00ednh ch\u1ea5t tuy\u1ec7t v\u1eddi c\u1ee7a m\u1ed9t con ng\u01b0\u1eddi: 'reliable, caring, and amazing friend'. T\u00ednh t\u1eeb 'amazing' (-ing) di\u1ec5n t\u1ea3 b\u1ea3n ch\u1ea5t tuy\u1ec7t v\u1eddi c\u1ee7a ng\u01b0\u1eddi b\u1ea1n. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 B.",
    },
    explanation: "Tr\u01b0\u1edbc danh t\u1eeb 'friend' l\u00e0 chu\u1ed7i t\u00ednh t\u1eeb mi\u00eau t\u1ea3 t\u00ednh ch\u1ea5t tuy\u1ec7t v\u1eddi c\u1ee7a m\u1ed9t con ng\u01b0\u1eddi: 'reliable, caring, and amazing friend'. T\u00ednh t\u1eeb 'amazing' (-ing) di\u1ec5n t\u1ea3 b\u1ea3n ch\u1ea5t tuy\u1ec7t v\u1eddi c\u1ee7a ng\u01b0\u1eddi b\u1ea1n. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 B.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-31",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "GreenTech Solutions proudly announces the launch of its (31) _______.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (31):",
    options: [
      { id: "A", content: "product eco-friendly line" },
      { id: "B", content: "eco-friendly product line" },
      { id: "C", content: "line eco-friendly product" },
      { id: "D", content: "product line eco-friendly" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "Tr\u1eadt t\u1ef1 c\u1ee5m danh t\u1eeb: T\u00ednh t\u1eeb gh\u00e9p (eco-friendly) + Danh t\u1eeb b\u1ed5 ngh\u0129a (product) + Danh t\u1eeb ch\u00ednh (line).",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "'eco-friendly product line' (d\u00f2ng s\u1ea3n ph\u1ea9m th\u00e2n thi\u1ec7n v\u1edbi m\u00f4i tr\u01b0\u1eddng) g\u1ed3m t\u00ednh t\u1eeb 'eco-friendly' b\u1ed5 ngh\u0129a cho c\u1ee5m danh t\u1eeb 'product line'. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 B.",
    },
    explanation: "'eco-friendly product line' (d\u00f2ng s\u1ea3n ph\u1ea9m th\u00e2n thi\u1ec7n v\u1edbi m\u00f4i tr\u01b0\u1eddng) g\u1ed3m t\u00ednh t\u1eeb 'eco-friendly' b\u1ed5 ngh\u0129a cho c\u1ee5m danh t\u1eeb 'product line'. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 B.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-32",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "This new collection features products made from (32) _______ materials...\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (32):",
    options: [
      { id: "A", content: "sustainable" },
      { id: "B", content: "sustain" },
      { id: "C", content: "sustainability" },
      { id: "D", content: "sustainably" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "Tr\u01b0\u1edbc danh t\u1eeb 'materials' c\u1ea7n t\u00ednh t\u1eeb \u0111u\u00f4i -able \u0111\u1ec3 b\u1ed5 ngh\u0129a: 'sustainable materials'.",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "'sustainable materials' (v\u1eadt li\u1ec7u b\u1ec1n v\u1eefng). 'Sustainable' l\u00e0 t\u00ednh t\u1eeb; 'sustain' l\u00e0 \u0111\u1ed9ng t\u1eeb, 'sustainability' l\u00e0 danh t\u1eeb, 'sustainably' l\u00e0 tr\u1ea1ng t\u1eeb. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 A.",
    },
    explanation: "'sustainable materials' (v\u1eadt li\u1ec7u b\u1ec1n v\u1eefng). 'Sustainable' l\u00e0 t\u00ednh t\u1eeb; 'sustain' l\u00e0 \u0111\u1ed9ng t\u1eeb, 'sustainability' l\u00e0 danh t\u1eeb, 'sustainably' l\u00e0 tr\u1ea1ng t\u1eeb. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 A.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-33",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "The products also highlight GreenTech Solutions\u2019 commitment to green (33) _______.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (33):",
    options: [
      { id: "A", content: "innovatively" },
      { id: "B", content: "innovative" },
      { id: "C", content: "innovate" },
      { id: "D", content: "innovations" },
    ],
    correctAnswer: "D",
    hints: {
      level1_concept: "Sau t\u00ednh t\u1eeb 'green' c\u1ea7n danh t\u1eeb s\u1ed1 nhi\u1ec1u \u0111\u1ec3 ch\u1ec9 nh\u1eefng s\u00e1ng ki\u1ebfn/\u0111\u1ed5i m\u1edbi: 'green innovations'.",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "'green innovations' (nh\u1eefng \u0111\u1ed5i m\u1edbi/s\u00e1ng t\u1ea1o xanh). C\u1ea7n m\u1ed9t danh t\u1eeb \u0111\u1ee9ng sau t\u00ednh t\u1eeb 'green'. 'Innovations' l\u00e0 danh t\u1eeb ph\u00f9 h\u1ee3p nh\u1ea5t. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 D.",
    },
    explanation: "'green innovations' (nh\u1eefng \u0111\u1ed5i m\u1edbi/s\u00e1ng t\u1ea1o xanh). C\u1ea7n m\u1ed9t danh t\u1eeb \u0111\u1ee9ng sau t\u00ednh t\u1eeb 'green'. 'Innovations' l\u00e0 danh t\u1eeb ph\u00f9 h\u1ee3p nh\u1ea5t. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 D.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-34",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "Last weekend, our school held a(n) (34) _______.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (34):",
    options: [
      { id: "A", content: "day interesting sports" },
      { id: "B", content: "interesting sports day" },
      { id: "C", content: "sports interesting day" },
      { id: "D", content: "sports day interesting" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "Tr\u1eadt t\u1ef1 c\u1ee5m danh t\u1eeb: T\u00ednh t\u1eeb \u00fd ki\u1ebfn (interesting) + Danh t\u1eeb b\u1ed5 ngh\u0129a (sports) + Danh t\u1eeb ch\u00ednh (day).",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "'interesting sports day' (ng\u00e0y h\u1ed9i th\u1ec3 thao th\u00fa v\u1ecb). T\u00ednh t\u1eeb 'interesting' \u0111\u1ee9ng tr\u01b0\u1edbc danh t\u1eeb gh\u00e9p 'sports day'. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 B.",
    },
    explanation: "'interesting sports day' (ng\u00e0y h\u1ed9i th\u1ec3 thao th\u00fa v\u1ecb). T\u00ednh t\u1eeb 'interesting' \u0111\u1ee9ng tr\u01b0\u1edbc danh t\u1eeb gh\u00e9p 'sports day'. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 B.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-35",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "Students joined (35) _______ games and enjoyed friendly football matches.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (35):",
    options: [
      { id: "A", content: "different" },
      { id: "B", content: "differ" },
      { id: "C", content: "difference" },
      { id: "D", content: "differently" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "Tr\u01b0\u1edbc danh t\u1eeb 'games' c\u1ea7n t\u00ednh t\u1eeb \u0111\u1ec3 b\u1ed5 ngh\u0129a: 'different games'.",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "'different games' (c\u00e1c tr\u00f2 ch\u01a1i kh\u00e1c nhau). 'Different' l\u00e0 t\u00ednh t\u1eeb; 'differ' l\u00e0 \u0111\u1ed9ng t\u1eeb, 'difference' l\u00e0 danh t\u1eeb, 'differently' l\u00e0 tr\u1ea1ng t\u1eeb. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 A.",
    },
    explanation: "'different games' (c\u00e1c tr\u00f2 ch\u01a1i kh\u00e1c nhau). 'Different' l\u00e0 t\u00ednh t\u1eeb; 'differ' l\u00e0 \u0111\u1ed9ng t\u1eeb, 'difference' l\u00e0 danh t\u1eeb, 'differently' l\u00e0 tr\u1ea1ng t\u1eeb. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 A.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-36",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "NhanBiet",
    type: "multiple_choice",
    content: "It was a (36) _______ day that brought everyone together.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (36):",
    options: [
      { id: "A", content: "memory" },
      { id: "B", content: "memorable" },
      { id: "C", content: "memorize" },
      { id: "D", content: "memorably" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "Tr\u01b0\u1edbc danh t\u1eeb 'day' c\u1ea7n t\u00ednh t\u1eeb \u0111u\u00f4i -able \u0111\u1ec3 b\u1ed5 ngh\u0129a: 'memorable day'.",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "'memorable day' (m\u1ed9t ng\u00e0y \u0111\u00e1ng nh\u1edb). 'Memorable' l\u00e0 t\u00ednh t\u1eeb; 'memory' l\u00e0 danh t\u1eeb, 'memorize' l\u00e0 \u0111\u1ed9ng t\u1eeb, 'memorably' l\u00e0 tr\u1ea1ng t\u1eeb. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 B.",
    },
    explanation: "'memorable day' (m\u1ed9t ng\u00e0y \u0111\u00e1ng nh\u1edb). 'Memorable' l\u00e0 t\u00ednh t\u1eeb; 'memory' l\u00e0 danh t\u1eeb, 'memorize' l\u00e0 \u0111\u1ed9ng t\u1eeb, 'memorably' l\u00e0 tr\u1ea1ng t\u1eeb. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 B.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-37",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "NhanBiet",
    type: "multiple_choice",
    content: "The recent (37) _______ showcased groundbreaking innovations and emerging trends...\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (37):",
    options: [
      { id: "A", content: "tech global conference" },
      { id: "B", content: "tech conference global" },
      { id: "C", content: "conference global tech" },
      { id: "D", content: "global tech conference" },
    ],
    correctAnswer: "D",
    hints: {
      level1_concept: "Tr\u1eadt t\u1ef1 c\u1ee5m danh t\u1eeb: T\u00ednh t\u1eeb ph\u1ea1m vi (global) + Danh t\u1eeb b\u1ed5 ngh\u0129a (tech) + Danh t\u1eeb ch\u00ednh (conference).",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "'global tech conference' (h\u1ed9i ngh\u1ecb c\u00f4ng ngh\u1ec7 to\u00e0n c\u1ea7u) c\u00f3 t\u00ednh t\u1eeb 'global' \u0111\u1ee9ng tr\u01b0\u1edbc danh t\u1eeb gh\u00e9p 'tech conference'. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 D.",
    },
    explanation: "'global tech conference' (h\u1ed9i ngh\u1ecb c\u00f4ng ngh\u1ec7 to\u00e0n c\u1ea7u) c\u00f3 t\u00ednh t\u1eeb 'global' \u0111\u1ee9ng tr\u01b0\u1edbc danh t\u1eeb gh\u00e9p 'tech conference'. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 D.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-38",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "NhanBiet",
    type: "multiple_choice",
    content: "Keynote speakers presented (38) _______ in artificial intelligence systems...\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (38):",
    options: [
      { id: "A", content: "advance" },
      { id: "B", content: "advanced" },
      { id: "C", content: "advancements" },
      { id: "D", content: "advancing" },
    ],
    correctAnswer: "C",
    hints: {
      level1_concept: "Sau ngo\u1ea1i \u0111\u1ed9ng t\u1eeb 'presented' c\u1ea7n danh t\u1eeb l\u00e0m t\u00e2n ng\u1eef tr\u1ef1c ti\u1ebfp: 'presented advancements'.",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "\u0110\u1ed9ng t\u1eeb 'presented' (\u0111\u00e3 tr\u00ecnh b\u00e0y) c\u1ea7n m\u1ed9t danh t\u1eeb t\u00e2n ng\u1eef s\u1ed1 nhi\u1ec1u: 'advancements' (nh\u1eefng b\u01b0\u1edbc ti\u1ebfn/ti\u1ebfn b\u1ed9 c\u00f4ng ngh\u1ec7). Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 C.",
    },
    explanation: "\u0110\u1ed9ng t\u1eeb 'presented' (\u0111\u00e3 tr\u00ecnh b\u00e0y) c\u1ea7n m\u1ed9t danh t\u1eeb t\u00e2n ng\u1eef s\u1ed1 nhi\u1ec1u: 'advancements' (nh\u1eefng b\u01b0\u1edbc ti\u1ebfn/ti\u1ebfn b\u1ed9 c\u00f4ng ngh\u1ec7). Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 C.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-39",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tu\u1ea7n 2: Tr\u1eadt t\u1ef1 t\u1eeb v\u00e0 C\u1ee5m t\u00ednh t\u1eeb",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "NhanBiet",
    type: "multiple_choice",
    content: "emphasizing their potential to transform (39) _______.\n\nMark the letter A, B, C, or D to indicate the correct option that best fits blank (39):",
    options: [
      { id: "A", content: "industries" },
      { id: "B", content: "industrial" },
      { id: "C", content: "industrially" },
      { id: "D", content: "industrialise" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "Sau ngo\u1ea1i \u0111\u1ed9ng t\u1eeb 'transform' c\u1ea7n danh t\u1eeb l\u00e0m t\u00e2n ng\u1eef tr\u1ef1c ti\u1ebfp: 'transform industries'.",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "'transform industries' (chuy\u1ec3n \u0111\u1ed5i c\u00e1c ng\u00e0nh c\u00f4ng nghi\u1ec7p). 'Industries' l\u00e0 danh t\u1eeb s\u1ed1 nhi\u1ec1u l\u00e0m t\u00e2n ng\u1eef cho \u0111\u1ed9ng t\u1eeb 'transform'. 'Industrial' l\u00e0 t\u00ednh t\u1eeb, 'industrially' l\u00e0 tr\u1ea1ng t\u1eeb, 'industrialise' l\u00e0 \u0111\u1ed9ng t\u1eeb. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 A.",
    },
    explanation: "'transform industries' (chuy\u1ec3n \u0111\u1ed5i c\u00e1c ng\u00e0nh c\u00f4ng nghi\u1ec7p). 'Industries' l\u00e0 danh t\u1eeb s\u1ed1 nhi\u1ec1u l\u00e0m t\u00e2n ng\u1eef cho \u0111\u1ed9ng t\u1eeb 'transform'. 'Industrial' l\u00e0 t\u00ednh t\u1eeb, 'industrially' l\u00e0 tr\u1ea1ng t\u1eeb, 'industrialise' l\u00e0 \u0111\u1ed9ng t\u1eeb. Do \u0111\u00f3 \u0111\u00e1p \u00e1n \u0111\u00fang l\u00e0 A.",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-40",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tuần 2: Trật tự từ và Cụm tính từ (Tiết 3, 4)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "NhanBiet",
    type: "multiple_choice",
    content: "Mark the letter A, B, C or D to indicate the best arrangement of sentences to make a meaningful announcement for School Sports Day:\n\na. After that, there will be various activities, including football, volleyball, and relay races.\nb. Before joining, please remember to bring your sportswear and water bottles.\nc. First, the event will start at 8:00 AM on the school field.\nd. Our annual School Sports Day is scheduled for next Friday.",
    options: [
      { id: "A", content: "a - d - b - c" },
      { id: "B", content: "d - c - a - b" },
      { id: "C", content: "d - a - c - b" },
      { id: "D", content: "d - b - c - a" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "Tr\u00ecnh t\u1ef1 th\u00f4ng b\u00e1o s\u1ef1 ki\u1ec7n: Gi\u1edbi thi\u1ec7u th\u1eddi gian s\u1ef1 ki\u1ec7n (d) -> Th\u1eddi gian b\u1eaft \u0111\u1ea7u (c: First) -> C\u00e1c ho\u1ea1t \u0111\u1ed9ng ti\u1ebfp theo (a: After that) -> L\u1eddi d\u1eb7n d\u00f2 chu\u1ea9n b\u1ecb (b: Before joining).",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "Một thông báo mạch lạc gồm câu giới thiệu sự kiện, câu nêu giờ bắt đầu với từ nối 'First', câu kể hoạt động tiếp theo với 'After that', và câu dặn dò chuẩn bị trước khi tham gia. Em hãy xác định câu nào là lời dặn dò kết thúc, câu nào giới thiệu ngày tổ chức, rồi tự sắp xếp các câu còn lại theo trình tự thời gian của sự kiện?",
    },
    explanation: "Tr\u1eadt t\u1ef1 m\u1ea1ch l\u1ea1c chu\u1ea9n x\u00e1c c\u1ee7a th\u00f4ng b\u00e1o:\n1. (d) Th\u00f4ng b\u00e1o ng\u00e0y t\u1ed5 ch\u1ee9c: 'Our annual School Sports Day is scheduled for next Friday.'\n2. (c) M\u1ed1c m\u1edf \u0111\u1ea7u v\u1edbi t\u1eeb n\u1ed1i: 'First, the event will start at 8:00 AM on the school field.'\n3. (a) Ho\u1ea1t \u0111\u1ed9ng ti\u1ebfp n\u1ed1i: 'After that, there will be various activities...'\n4. (b) L\u01b0u \u00fd k\u1ebft th\u00fac: 'Before joining, please remember to bring your sportswear...'\n=> Tr\u1eadt t\u1ef1 \u0111\u00fang l\u00e0: d - c - a - b (\u0110\u00e1p \u00e1n B).",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-41",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tuần 2: Trật tự từ và Cụm tính từ (Tiết 3, 4)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "NhanBiet",
    type: "multiple_choice",
    content: "Mark the letter A, B, C or D to indicate the best arrangement of sentences to make a meaningful paragraph about studying effectively:\n\na. First, create a study schedule to manage your time wisely.\nb. Additionally, find a quiet place to concentrate without distractions.\nc. Finally, review your notes regularly to reinforce your understanding.\nd. Studying effectively requires planning and consistent effort.",
    options: [
      { id: "A", content: "d - a - c - b" },
      { id: "B", content: "d - a - b - c" },
      { id: "C", content: "b - d - a - c" },
      { id: "D", content: "d - c - b - a" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac \u0111o\u1ea1n v\u0103n tu\u1ea7n t\u1ef1: C\u00e2u m\u1edf \u0111o\u1ea1n ch\u1ee7 \u0111\u1ec1 (Topic sentence: d) -> B\u01b0\u1edbc 1 (a: First) -> B\u01b0\u1edbc b\u1ed5 sung (b: Additionally) -> B\u01b0\u1edbc k\u1ebft th\u00fac (c: Finally).",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "Một đoạn văn về cách học hiệu quả thường mở đầu bằng câu chủ đề nêu ý chính, sau đó triển khai các bước bằng các từ nối chỉ thứ tự và bổ sung. Trong 4 câu, em thấy câu nào là câu chủ đề, câu nào mang từ nối kết thúc 'Finally', và các câu còn lại nên đứng ở vị trí nào trong trình tự các bước?",
    },
    explanation: "Tr\u00ecnh t\u1ef1 tri\u1ec3n khai \u0111o\u1ea1n v\u0103n logic:\n- (d) C\u00e2u ch\u1ee7 \u0111\u1ec1: 'Studying effectively requires planning and consistent effort.'\n- (a) B\u01b0\u1edbc \u0111\u1ea7u ti\u00ean ('First'): 'First, create a study schedule...'\n- (b) B\u01b0\u1edbc b\u1ed5 sung ('Additionally'): 'Additionally, find a quiet place...'\n- (c) B\u01b0\u1edbc k\u1ebft lu\u1eadn ('Finally'): 'Finally, review your notes regularly...'\n=> Tr\u1eadt t\u1ef1 logic \u0111\u00fang l\u00e0: d - a - b - c (\u0110\u00e1p \u00e1n B).",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-42",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tuần 2: Trật tự từ và Cụm tính từ (Tiết 3, 4)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "NhanBiet",
    type: "multiple_choice",
    content: "Mark the letter A, B, C or D to indicate the best arrangement of sentences to make a meaningful personal email:\n\nHi Ben,\na. Thanks for your email!\nb. Let me know if you\u2019d like to meet up this weekend.\nc. It\u2019s great to hear from you.\nd. By the way, I\u2019ve started a new hobby - painting!\ne. I\u2019d love to show you my work sometime.\nWrite back soon,\nElla",
    options: [
      { id: "A", content: "a - c - d - e - b" },
      { id: "B", content: "a - b - c - d - e" },
      { id: "C", content: "a - d - b - e - c" },
      { id: "D", content: "c - a - d - e - b" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac th\u01b0 th\u00e2n m\u1eadt: C\u1ea3m \u01a1n th\u01b0 (a) -> B\u00e0y t\u1ecf ni\u1ec1m vui khi nh\u1eadn tin (c) -> Chia s\u1ebb tin t\u1ee9c m\u1edbi (d) -> Chi ti\u1ebft v\u1ec1 tin t\u1ee9c (e) -> \u0110\u1ec1 xu\u1ea5t g\u1eb7p g\u1ee1 k\u1ebft th\u01b0 (b).",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "Một email thân mật thường bắt đầu bằng lời cảm ơn và bày tỏ niềm vui khi nhận được thư, sau đó mới chia sẻ tin tức mới cùng chi tiết bổ sung, và kết lại bằng lời hẹn gặp. Em hãy xác định câu nào là lời hẹn gặp kết thư, câu nào là chi tiết về sở thích mới, rồi tự sắp xếp phần mở đầu và phần chia sẻ tin tức cho mạch lạc?",
    },
    explanation: "Tr\u1eadt t\u1ef1 t\u1ef1 nhi\u00ean c\u1ee7a b\u1ee9c th\u01b0:\n- (a) L\u1eddi c\u1ea3m \u01a1n: 'Thanks for your email!'\n- (c) B\u00e0y t\u1ecf c\u1ea3m x\u00fac: 'It\u2019s great to hear from you.'\n- (d) Chia s\u1ebb s\u1edf th\u00edch m\u1edbi: 'By the way, I\u2019ve started a new hobby - painting!'\n- (e) Chi ti\u1ebft b\u1ed5 tr\u1ee3: 'I\u2019d love to show you my work sometime.'\n- (b) L\u1eddi h\u1eb9n k\u1ebft th\u01b0: 'Let me know if you\u2019d like to meet up this weekend.'\n=> Tr\u1eadt t\u1ef1 \u0111\u00fang l\u00e0: a - c - d - e - b (\u0110\u00e1p \u00e1n A).",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },
  {
    id: "Q-ENG-T02-43",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-02-trat-tu-tu",
    topicName: "Tuần 2: Trật tự từ và Cụm tính từ (Tiết 3, 4)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "NhanBiet",
    type: "multiple_choice",
    content: "Mark the letter A, B, C or D to indicate the best arrangement of utterances to make a meaningful conversation:\n\na. Mary: Of course! Let me show you how to do it.\nb. John: Hi, Mary! Can you help me with this math problem?\nc. John: Thanks a lot, Mary! You're the best!",
    options: [
      { id: "A", content: "b - c - a" },
      { id: "B", content: "a - c - b" },
      { id: "C", content: "c - b - a" },
      { id: "D", content: "b - a - c" },
    ],
    correctAnswer: "D",
    hints: {
      level1_concept: "Tr\u1eadt t\u1ef1 h\u1ed9i tho\u1ea1i giao ti\u1ebfp: L\u1eddi ch\u00e0o + L\u1eddi nh\u1edd gi\u00fap \u0111\u1ee1 (b) -> L\u1eddi nh\u1eadn l\u1eddi s\u1eb5n s\u00e0ng gi\u00fap (a) -> L\u1eddi c\u1ea3m \u01a1n (c).",
      level2_formula: "X\u00e1c \u0111\u1ecbnh t\u1eeb lo\u1ea1i v\u00e0 tr\u1eadt t\u1ef1 t\u1eeb: Tr\u1eadt t\u1ef1 t\u00ednh t\u1eeb OSASCOMP (Opinion -> Size -> Colour -> Origin -> Material) + Noun.",
      level3_steps: "Trong 3 câu thoại có một lời cảm ơn, một lời chào kèm lời nhờ giúp đỡ và một câu nhận lời sẵn sàng giúp. Em nghĩ câu nào nên đứng cuối đoạn hội thoại, câu nào mở đầu cuộc trò chuyện, và câu còn lại đóng vai trò gì ở giữa?",
    },
    explanation: "Tr\u00ecnh t\u1ef1 h\u1ed9i tho\u1ea1i chu\u1ea9n m\u1ef1c:\n1. (b) John ch\u00e0o v\u00e0 nh\u1edd v\u1ea3: 'Hi, Mary! Can you help me with this math problem?'\n2. (a) Mary s\u1eb5n l\u00f2ng \u0111\u1ed3ng \u00fd: 'Of course! Let me show you how to do it.'\n3. (c) John b\u00e0y t\u1ecf l\u00f2ng bi\u1ebft \u01a1n: 'Thanks a lot, Mary! You're the best!'\n=> Tr\u1eadt t\u1ef1 \u0111\u00fang l\u00e0: b - a - c (\u0110\u00e1p \u00e1n D).",
    sourceDocTitle: "TI\u1ebeT 3,4.docx (T\u1ed5 Ti\u1ebfng Anh - THPT Nguy\u1ec5n Sinh S\u1eafc)",
  },

  // ==========================================
  // TUẦN 3: ĐẠI TỪ & RÚT GỌN MỆNH ĐỀ QUAN HỆ (30 CÂU)
  // Chuẩn hóa theo Kế hoạch ôn tập Tổ Tiếng Anh 12
  // ==========================================
  {
    id: "Q-ENG-T03-01",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-03-menh-de-quan-he",
    topicName: "Tu\u1ea7n 3: \u0110\u1ea1i t\u1eeb quan h\u1ec7 & R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Green Future Club is looking for enthusiastic young volunteers (1) _______ care deeply about preserving wildlife habitats. This volunteer program, (2) _______ takes place in Bach Ma National Park next month, offers hand-on experiences. Volunteers will assist park rangers (3) _______ monitor rare bird species and protect local flora.\n\nMark the letter A, B, C or D to indicate the best option for blank (1):",
    options: [
      { id: "A", content: "who" },
      { id: "B", content: "whom" },
      { id: "C", content: "which" },
      { id: "D", content: "whose" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "\u0110\u1ea1i t\u1eeb quan h\u1ec7 'who' thay th\u1ebf cho danh t\u1eeb ch\u1ec9 ng\u01b0\u1eddi 'volunteers' v\u00e0 l\u00e0m ch\u1ee7 ng\u1eef cho m\u1ec7nh \u0111\u1ec1 quan h\u1ec7.",
      level2_formula: "X\u00e9t danh t\u1eeb \u0111\u1ee9ng tr\u01b0\u1edbc (ng\u01b0\u1eddi hay v\u1eadt, c\u00f3 s\u1edf h\u1eefu hay n\u01a1i ch\u1ed1n) v\u00e0 x\u00e9t th\u1ec3 ch\u1ee7 \u0111\u1ed9ng (V-ing) / b\u1ecb \u0111\u1ed9ng (V3/ed) / sau the first, so s\u00e1nh nh\u1ea5t (To-V).",
      level3_steps: "Danh t\u1eeb \u0111\u1ee9ng tr\u01b0\u1edbc l\u00e0 'young volunteers' (ng\u01b0\u1eddi), v\u1ecb tr\u00ed sau ch\u1ed7 tr\u1ed1ng l\u00e0 \u0111\u1ed9ng t\u1eeb 'care deeply' (c\u1ea7n ch\u1ee7 ng\u1eef) => D\u00f9ng \u0111\u1ea1i t\u1eeb quan h\u1ec7 'who'.",
    },
    explanation: "Danh t\u1eeb \u0111\u1ee9ng tr\u01b0\u1edbc l\u00e0 'young volunteers' (ng\u01b0\u1eddi), v\u1ecb tr\u00ed sau ch\u1ed7 tr\u1ed1ng l\u00e0 \u0111\u1ed9ng t\u1eeb 'care deeply' (c\u1ea7n ch\u1ee7 ng\u1eef) => D\u00f9ng \u0111\u1ea1i t\u1eeb quan h\u1ec7 'who'.",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 3 - M\u1ec7nh \u0111\u1ec1 quan h\u1ec7)",
  },
{
  "id": "Q-ENG-T02-44",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-02-trat-tu-tu",
  "topicName": "Tuần 2: Trật tự từ và Cụm tính từ (Tiết 3, 4)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "ThongHieu",
  "type": "multiple_choice",
  "content": "For her graduation ceremony, Mai wore a _______ dress designed by a famous Vietnamese tailor.\n\nMark the letter A, B, C, or D to indicate the correct adjective order:",
  "options": [
    {
      "id": "A",
      "content": "silk beautiful traditional"
    },
    {
      "id": "B",
      "content": "traditional beautiful silk"
    },
    {
      "id": "C",
      "content": "beautiful traditional silk"
    },
    {
      "id": "D",
      "content": "beautiful silk traditional"
    }
  ],
  "correctAnswer": "C",
  "hints": {
    "level1_concept": "Quy tắc trật tự tính từ trước danh từ OSASCOMP.",
    "level2_formula": "Opinion (beautiful) -> Origin/Style (traditional) -> Material (silk) + Noun (dress).",
    "level3_steps": "Theo quy tắc OSASCOMP, tính từ chỉ quan điểm đứng trước tính từ chỉ nguồn gốc/phong cách, và tính từ chỉ chất liệu đứng sát danh từ nhất. Xét 3 tính từ beautiful (quan điểm), traditional (phong cách/nguồn gốc), silk (chất liệu) — em nghĩ tính từ nào nên đứng sát danh từ 'dress' nhất, và tính từ nào đứng đầu tiên?"
  },
  "explanation": "Quy tắc sắp xếp trật tự tính từ OSASCOMP:\n- beautiful: tính từ chỉ quan điểm/nhận xét (Opinion) -> đứng đầu.\n- traditional: tính từ chỉ phong cách/nguồn gốc (Origin/Style) -> đứng giữa.\n- silk: danh từ chỉ chất liệu (Material) làm tính từ bổ nghĩa -> đứng sát danh từ 'dress'.\n=> Trật tự chuẩn: beautiful traditional silk dress. Đáp án đúng là C.",
  "sourceDocTitle": "TIẾT 3,4.docx (Tổ Tiếng Anh - THPT Nguyễn Sinh Sắc)"
},
{
  "id": "Q-ENG-T02-45",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-02-trat-tu-tu",
  "topicName": "Tuần 2: Trật tự từ và Cụm tính từ (Tiết 3, 4)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "ThongHieu",
  "type": "multiple_choice",
  "content": "The tourists enjoyed staying in a _______ villa overlooking the pine forest during their trip to Da Lat.\n\nMark the letter A, B, C, or D to indicate the correct order of adjectives:",
  "options": [
    {
      "id": "A",
      "content": "luxurious French wooden"
    },
    {
      "id": "B",
      "content": "French luxurious wooden"
    },
    {
      "id": "C",
      "content": "wooden French luxurious"
    },
    {
      "id": "D",
      "content": "luxurious wooden French"
    }
  ],
  "correctAnswer": "A",
  "hints": {
    "level1_concept": "Quy tắc OSASCOMP: Opinion -> Origin -> Material.",
    "level2_formula": "luxurious (Opinion: sang trọng) -> French (Origin: gốc Pháp) -> wooden (Material: bằng gỗ) + Noun (villa).",
    "level3_steps": "Theo quy tắc OSASCOMP, thứ tự là quan điểm rồi đến nguồn gốc, cuối cùng là chất liệu đứng sát danh từ. Xét 3 tính từ luxurious (quan điểm), French (nguồn gốc), wooden (chất liệu) — em nghĩ tính từ nào đứng sát danh từ 'villa' nhất, và tính từ nào mở đầu cụm?"
  },
  "explanation": "Quy tắc trật tự tính từ OSASCOMP:\n- luxurious: Opinion (đánh giá, quan điểm) -> đứng đầu.\n- French: Origin (nguồn gốc xuất xứ) -> đứng thứ hai.\n- wooden: Material (chất liệu) -> đứng cuối cùng ngay trước danh từ 'villa'.\n=> Trật tự chuẩn: luxurious French wooden villa. Đáp án đúng là A.",
  "sourceDocTitle": "TIẾT 3,4.docx (Tổ Tiếng Anh - THPT Nguyễn Sinh Sắc)"
},
{
  "id": "Q-ENG-T02-46",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-02-trat-tu-tu",
  "topicName": "Tuần 2: Trật tự từ và Cụm tính từ (Tiết 3, 4)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "NhanBiet",
  "type": "multiple_choice",
  "content": "The nature documentary about wildlife in Tram Chim National Park was so _______ that we watched it twice.\n\nMark the letter A, B, C, or D to indicate the correct adjective form:",
  "options": [
    {
      "id": "A",
      "content": "fascinated"
    },
    {
      "id": "B",
      "content": "fascinating"
    },
    {
      "id": "C",
      "content": "fascination"
    },
    {
      "id": "D",
      "content": "fascinate"
    }
  ],
  "correctAnswer": "B",
  "hints": {
    "level1_concept": "Phân biệt tính từ đuôi -ing (bản chất sự vật) và tính từ đuôi -ed (cảm xúc con người).",
    "level2_formula": "Chủ ngữ là sự vật/sự việc 'The nature documentary' -> Dùng tính từ đuôi -ing mang nghĩa 'có tính chất lôi cuốn'.",
    "level3_steps": "Chủ ngữ 'The nature documentary' là sự vật, nên tính từ miêu tả nó phải mang nghĩa 'có tính chất gây ra cảm xúc' chứ không phải cảm xúc của con người. Xét 4 phương án: fascinated (cảm thấy bị cuốn hút), fascinating (có tính cuốn hút), fascination (danh từ), fascinate (động từ) — em nghĩ bộ phim tài liệu này mang bản chất như thế nào, và từ loại nào diễn tả được bản chất đó?"
  },
  "explanation": "Quy tắc phân biệt tính từ đuôi -ing và -ed (trích giáo án Tiết 3, 4):\n- Tính từ đuôi -ing: diễn tả bản chất, đặc điểm của đối tượng (sự vật/hiện tượng).\n- Tính từ đuôi -ed: diễn tả cảm xúc, tâm trạng do tác động từ bên ngoài (con người).\n- Chủ ngữ 'The nature documentary' (bộ phim tài liệu) là sự vật, có đặc tính hấp dẫn -> chọn 'fascinating'.\n=> Đáp án đúng là B.",
  "sourceDocTitle": "TIẾT 3,4.docx (Tổ Tiếng Anh - THPT Nguyễn Sinh Sắc)"
},
{
  "id": "Q-ENG-T02-47",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-02-trat-tu-tu",
  "topicName": "Tuần 2: Trật tự từ và Cụm tính từ (Tiết 3, 4)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "ThongHieu",
  "type": "multiple_choice",
  "content": "To ensure comfortable learning conditions, our school has installed a modern _______ system in all exam rooms.\n\nMark the letter A, B, C, or D to indicate the correct compound noun order:",
  "options": [
    {
      "id": "A",
      "content": "conditioning air"
    },
    {
      "id": "B",
      "content": "air conditioning"
    },
    {
      "id": "C",
      "content": "air conditioned"
    },
    {
      "id": "D",
      "content": "conditioned air"
    }
  ],
  "correctAnswer": "B",
  "hints": {
    "level1_concept": "Trật tự cụm danh từ ghép (Compound Noun): Noun + Noun.",
    "level2_formula": "Cụm danh từ ghép cố định: 'air conditioning system' (hệ thống điều hòa không khí).",
    "level3_steps": "Cụm danh từ ghép chỉ hệ thống điều hòa có hai danh từ, trong đó danh từ thứ nhất bổ nghĩa cho danh từ thứ hai. Xét 4 phương án: conditioning air, air conditioning, air conditioned, conditioned air — em nghĩ danh từ nào đứng trước để bổ nghĩa, và cụm nào là tên gọi cố định của hệ thống làm mát không khí?"
  },
  "explanation": "Quy tắc danh từ ghép (Compound Nouns - Tiết 3, 4):\n- Danh từ ghép cố định trong tiếng Anh: 'air conditioning' (máy lạnh / điều hòa không khí).\n- Khi kết hợp với 'system' tạo thành cụm danh từ: 'air conditioning system' (hệ thống điều hòa).\n=> Đáp án đúng là B (air conditioning).",
  "sourceDocTitle": "TIẾT 3,4.docx (Tổ Tiếng Anh - THPT Nguyễn Sinh Sắc)"
},
{
  "id": "Q-ENG-T02-48",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-02-trat-tu-tu",
  "topicName": "Tuần 2: Trật tự từ và Cụm tính từ (Tiết 3, 4)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "ThongHieu",
  "type": "multiple_choice",
  "content": "Teacher Nguyen is a _______ educator who has spent thirty years mentoring generations of gifted students.\n\nMark the letter A, B, C, or D to indicate the correct word order:",
  "options": [
    {
      "id": "A",
      "content": "dedicated highly"
    },
    {
      "id": "B",
      "content": "highly dedicated"
    },
    {
      "id": "C",
      "content": "dedicated high"
    },
    {
      "id": "D",
      "content": "high dedication"
    }
  ],
  "correctAnswer": "B",
  "hints": {
    "level1_concept": "Trật tự cụm: Trạng từ chỉ mức độ (Adv) + Tính từ (Adj) + Danh từ (Noun).",
    "level2_formula": "Cấu trúc chuẩn: a/an + Adv (highly) + Adj (dedicated) + Noun (educator).",
    "level3_steps": "Trước danh từ 'educator' cần một tính từ, và trước tính từ đó có thể có một trạng từ chỉ mức độ để bổ nghĩa. Xét 4 phương án: dedicated highly, highly dedicated, dedicated high, high dedication — em nghĩ cụm nào có đúng trật tự trạng từ mức độ + tính từ + danh từ?"
  },
  "explanation": "Trật tự từ trong cụm tính từ - danh từ (Tiết 3, 4):\n- Trạng từ chỉ mức độ (Adv) đứng ngay trước tính từ (Adj) mà nó bổ nghĩa, sau đó tới danh từ (Noun).\n- Cấu trúc: a + highly (Adv) + dedicated (Adj) + educator (Noun) = một nhà giáo vô cùng tận tụy.\n=> Đáp án đúng là B (highly dedicated).",
  "sourceDocTitle": "TIẾT 3,4.docx (Tổ Tiếng Anh - THPT Nguyễn Sinh Sắc)"
},
{
  "id": "Q-ENG-T02-49",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-02-trat-tu-tu",
  "topicName": "Tuần 2: Trật tự từ và Cụm tính từ (Tiết 3, 4)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "ThongHieu",
  "type": "multiple_choice",
  "content": "Mark the letter A, B, C or D to indicate the best arrangement of sentences to make a meaningful announcement for the Photography Exhibition:\n\na. First, all entries must be submitted to the art club by this Friday.\nb. The Youth Club is pleased to announce our annual Photography Exhibition.\nc. Finally, selected photographs will be displayed in the school lobby next Monday.\nd. All students are warmly invited to share their best campus life moments.",
  "options": [
    {
      "id": "A",
      "content": "b - d - a - c"
    },
    {
      "id": "B",
      "content": "b - a - d - c"
    },
    {
      "id": "C",
      "content": "a - b - d - c"
    },
    {
      "id": "D",
      "content": "d - b - a - c"
    }
  ],
  "correctAnswer": "A",
  "hints": {
    "level1_concept": "Trình tự mạch lạc của một thông báo sự kiện học đường: Giới thiệu sự kiện -> Lời mời tham gia -> Hướng dẫn bước nộp bài -> Lịch trưng bày kết thúc.",
    "level2_formula": "Mở đầu: (b) Thông báo sự kiện -> (d) Mời học sinh -> (a) Hướng dẫn bước 1 ('First') -> (c) Kết quả/bước cuối ('Finally').",
    "level3_steps": "Trong 4 câu có một câu nêu lịch trưng bày kết thúc với từ nối 'Finally', một câu giới thiệu sự kiện triển lãm, một câu hướng dẫn nộp bài mở đầu bằng 'First', và một lời mời học sinh tham gia. Em nghĩ câu nào nên đứng đầu thông báo, câu nào là lời mời, và hai câu còn lại sắp xếp thế nào theo trình tự thời gian?"
  },
  "explanation": "Trình tự sắp xếp văn bản thông báo (dạng bài sắp xếp câu chuẩn 2025):\n- (b) Câu mở đầu nêu mục đích thông báo: 'The Youth Club is pleased to announce...'\n- (d) Lời kêu gọi học sinh tham gia: 'All students are warmly invited...'\n- (a) Mốc thời gian nộp bài đầu tiên ('First'): 'First, all entries must be submitted...'\n- (c) Mốc kết thúc trưng bày ('Finally'): 'Finally, selected photographs will be displayed...'\n=> Trật tự đúng là: b - d - a - c (Đáp án A).",
  "sourceDocTitle": "TIẾT 3,4.docx (Tổ Tiếng Anh - THPT Nguyễn Sinh Sắc)"
},
{
  "id": "Q-ENG-T02-50",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-02-trat-tu-tu",
  "topicName": "Tuần 2: Trật tự từ và Cụm tính từ (Tiết 3, 4)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "NhanBiet",
  "type": "multiple_choice",
  "content": "Mark the letter A, B, C or D to indicate the best arrangement of utterances to make a meaningful conversation in the library:\n\na. Librarian: Go straight ahead, then turn left at the reference desk. The IELTS books are on shelf number 4.\nb. Nam: Excuse me, could you show me where the English preparation books are?\nc. Nam: Thank you very much for your helpful guidance, ma'am!",
  "options": [
    {
      "id": "A",
      "content": "b - a - c"
    },
    {
      "id": "B",
      "content": "a - b - c"
    },
    {
      "id": "C",
      "content": "c - b - a"
    },
    {
      "id": "D",
      "content": "b - c - a"
    }
  ],
  "correctAnswer": "A",
  "hints": {
    "level1_concept": "Trật tự hội thoại giao tiếp lịch sự: Hỏi thông tin lịch sự -> Chỉ dẫn -> Cảm ơn.",
    "level2_formula": "(b) Excuse me (hỏi) -> (a) Chỉ đường -> (c) Thank you (cảm ơn).",
    "level3_steps": "Trong 3 câu thoại ở thư viện có một câu hỏi lịch sự xin chỉ đường, một câu chỉ dẫn cụ thể và một lời cảm ơn. Em nghĩ câu nào nên đứng cuối cuộc trò chuyện, câu nào mở đầu bằng lời hỏi lịch sự, và câu còn lại đóng vai trò gì ở giữa?"
  },
  "explanation": "Trật tự logic của hội thoại giao tiếp:\n1. (b) Nam bắt đầu bằng lời chào lịch sự và hỏi vị trí sách: 'Excuse me, could you show me...'\n2. (a) Thủ thư nhiệt tình chỉ dẫn: 'Go straight ahead, then turn left...'\n3. (c) Nam cảm ơn người chỉ dẫn: 'Thank you very much...'\n=> Trật tự chuẩn: b - a - c (Đáp án A).",
  "sourceDocTitle": "TIẾT 3,4.docx (Tổ Tiếng Anh - THPT Nguyễn Sinh Sắc)"
},
  {
    "id": "Q-ENG-T02-51",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-02-trat-tu-tu",
    "topicName": "Tuần 2: Trật tự từ và Cụm tính từ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (1):\n\nIn today’s competitive job market, having (1) ________ is just as important as technical expertise. Employers often look for candidates who demonstrate (2) ________ and a commitment to professional growth. During the (3) ________, candidates need to showcase not only their qualifications but also their problem-solving abilities and communication skills. A (4) ________ can open many doors, but success ultimately depends on how well one navigates their (5) ________. It’s crucial to adapt to new trends, continuously learn, and build connections to achieve long-term success.",
    "options": [
      {
        "id": "A",
        "content": "strong soft skills"
      },
      {
        "id": "B",
        "content": "strong skills soft"
      },
      {
        "id": "C",
        "content": "soft strong skills"
      },
      {
        "id": "D",
        "content": "soft skills strong"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Trật tự tính từ trong tiếng Anh: tính từ chỉ ý kiến/đánh giá đứng trước tính từ chỉ loại/phân loại, rồi mới đến danh từ.",
      "level2_formula": "Cấu trúc: tính từ chỉ ý kiến (strong) + tính từ phân loại (soft) + danh từ (skills).",
      "level3_steps": "Cụm này gồm tính từ chỉ ý kiến 'strong', tính từ phân loại 'soft' và danh từ 'skills'. Trong các cách sắp xếp 'strong soft skills', 'strong skills soft', 'soft strong skills', 'soft skills strong': tính từ nào đứng trước danh từ, và tính từ chỉ ý kiến đứng trước hay sau tính từ phân loại?"
    },
    "explanation": "Đáp án A ('strong soft skills'): tính từ chỉ ý kiến 'strong' đứng trước tính từ phân loại 'soft', cả hai đứng trước danh từ 'skills'. Các phương án còn lại đặt danh từ hoặc tính từ sai vị trí.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 2 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T02-52",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-02-trat-tu-tu",
    "topicName": "Tuần 2: Trật tự từ và Cụm tính từ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (2):\n\nIn today’s competitive job market, having (1) ________ is just as important as technical expertise. Employers often look for candidates who demonstrate (2) ________ and a commitment to professional growth. During the (3) ________, candidates need to showcase not only their qualifications but also their problem-solving abilities and communication skills. A (4) ________ can open many doors, but success ultimately depends on how well one navigates their (5) ________. It’s crucial to adapt to new trends, continuously learn, and build connections to achieve long-term success.",
    "options": [
      {
        "id": "A",
        "content": "career clear goals"
      },
      {
        "id": "B",
        "content": "clear goals career"
      },
      {
        "id": "C",
        "content": "clear career goals"
      },
      {
        "id": "D",
        "content": "career goals clear"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Trật tự tính từ: tính từ chỉ ý kiến đứng trước danh từ dùng làm tính từ chỉ loại, rồi mới đến danh từ chính.",
      "level2_formula": "Cấu trúc: tính từ chỉ ý kiến (clear) + danh từ bổ nghĩa (career) + danh từ chính (goals).",
      "level3_steps": "Cụm này gồm tính từ chỉ ý kiến 'clear', danh từ bổ nghĩa 'career' và danh từ chính 'goals'. Trong các cách sắp xếp 'career clear goals', 'clear goals career', 'clear career goals', 'career goals clear': thành phần nào đứng ngay trước danh từ chính 'goals' và tính từ chỉ ý kiến đứng ở đâu?"
    },
    "explanation": "Đáp án C ('clear career goals'): 'clear' (ý kiến) đứng trước 'career' (bổ nghĩa), cả hai đứng trước danh từ chính 'goals'. Các phương án còn lại sắp xếp sai thứ tự.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 2 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T02-53",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-02-trat-tu-tu",
    "topicName": "Tuần 2: Trật tự từ và Cụm tính từ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (3):\n\nIn today’s competitive job market, having (1) ________ is just as important as technical expertise. Employers often look for candidates who demonstrate (2) ________ and a commitment to professional growth. During the (3) ________, candidates need to showcase not only their qualifications but also their problem-solving abilities and communication skills. A (4) ________ can open many doors, but success ultimately depends on how well one navigates their (5) ________. It’s crucial to adapt to new trends, continuously learn, and build connections to achieve long-term success.",
    "options": [
      {
        "id": "A",
        "content": "challenging process application"
      },
      {
        "id": "B",
        "content": "challenging application process"
      },
      {
        "id": "C",
        "content": "application process challenging"
      },
      {
        "id": "D",
        "content": "application challenging process"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Trật tự tính từ: tính từ chỉ ý kiến đứng trước danh từ dùng làm tính từ chỉ loại, rồi mới đến danh từ chính.",
      "level2_formula": "Cấu trúc: tính từ chỉ ý kiến (challenging) + danh từ bổ nghĩa (application) + danh từ chính (process).",
      "level3_steps": "Cụm này gồm tính từ chỉ ý kiến 'challenging', danh từ bổ nghĩa 'application' và danh từ chính 'process'. Trong các cách sắp xếp 'challenging process application', 'challenging application process', 'application process challenging', 'application challenging process': thành phần nào đứng ngay trước danh từ chính 'process' và tính từ chỉ ý kiến đứng ở đâu?"
    },
    "explanation": "Đáp án B ('challenging application process'): 'challenging' (ý kiến) đứng trước 'application' (bổ nghĩa), cả hai đứng trước danh từ chính 'process'. Các phương án còn lại sắp xếp sai thứ tự.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 2 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T02-54",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-02-trat-tu-tu",
    "topicName": "Tuần 2: Trật tự từ và Cụm tính từ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (4):\n\nIn today’s competitive job market, having (1) ________ is just as important as technical expertise. Employers often look for candidates who demonstrate (2) ________ and a commitment to professional growth. During the (3) ________, candidates need to showcase not only their qualifications but also their problem-solving abilities and communication skills. A (4) ________ can open many doors, but success ultimately depends on how well one navigates their (5) ________. It’s crucial to adapt to new trends, continuously learn, and build connections to achieve long-term success.",
    "options": [
      {
        "id": "A",
        "content": "university valuable degree"
      },
      {
        "id": "B",
        "content": "valuable degree university"
      },
      {
        "id": "C",
        "content": "degree valuable university"
      },
      {
        "id": "D",
        "content": "valuable university degree"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Trật tự tính từ: tính từ chỉ ý kiến đứng trước danh từ dùng làm tính từ chỉ loại, rồi mới đến danh từ chính.",
      "level2_formula": "Cấu trúc: tính từ chỉ ý kiến (valuable) + danh từ bổ nghĩa (university) + danh từ chính (degree).",
      "level3_steps": "Cụm này gồm tính từ chỉ ý kiến 'valuable', danh từ bổ nghĩa 'university' và danh từ chính 'degree'. Trong các cách sắp xếp 'university valuable degree', 'valuable degree university', 'degree valuable university', 'valuable university degree': thành phần nào đứng ngay trước danh từ chính 'degree' và tính từ chỉ ý kiến đứng ở đâu?"
    },
    "explanation": "Đáp án D ('valuable university degree'): 'valuable' (ý kiến) đứng trước 'university' (bổ nghĩa), cả hai đứng trước danh từ chính 'degree'. Các phương án còn lại sắp xếp sai thứ tự.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 2 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T02-55",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-02-trat-tu-tu",
    "topicName": "Tuần 2: Trật tự từ và Cụm tính từ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (5):\n\nIn today’s competitive job market, having (1) ________ is just as important as technical expertise. Employers often look for candidates who demonstrate (2) ________ and a commitment to professional growth. During the (3) ________, candidates need to showcase not only their qualifications but also their problem-solving abilities and communication skills. A (4) ________ can open many doors, but success ultimately depends on how well one navigates their (5) ________. It’s crucial to adapt to new trends, continuously learn, and build connections to achieve long-term success.",
    "options": [
      {
        "id": "A",
        "content": "career dynamic path"
      },
      {
        "id": "B",
        "content": "dynamic career path"
      },
      {
        "id": "C",
        "content": "career path dynamic"
      },
      {
        "id": "D",
        "content": "dynamic path career"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Trật tự tính từ: tính từ chỉ ý kiến đứng trước danh từ dùng làm tính từ chỉ loại, rồi mới đến danh từ chính.",
      "level2_formula": "Cấu trúc: tính từ chỉ ý kiến (dynamic) + danh từ bổ nghĩa (career) + danh từ chính (path).",
      "level3_steps": "Cụm này gồm tính từ chỉ ý kiến 'dynamic', danh từ bổ nghĩa 'career' và danh từ chính 'path'. Trong các cách sắp xếp 'career dynamic path', 'dynamic career path', 'career path dynamic', 'dynamic path career': thành phần nào đứng ngay trước danh từ chính 'path' và tính từ chỉ ý kiến đứng ở đâu?"
    },
    "explanation": "Đáp án B ('dynamic career path'): 'dynamic' (ý kiến) đứng trước 'career' (bổ nghĩa), cả hai đứng trước danh từ chính 'path'. Các phương án còn lại sắp xếp sai thứ tự.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 2 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T02-56",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-02-trat-tu-tu",
    "topicName": "Tuần 2: Trật tự từ và Cụm tính từ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (6):\n\nCulture is an essential part of every society, shaping people’s beliefs, values, and traditions. A (6) ________ allows individuals to connect with their ancestors and appreciate their historical background. In many countries, traditional festivals play a (7) ________, bringing families and communities together. For example, the Lunar New Year in several Asian countries is a (8) ________ where people exchange gifts and share festive meals. Moreover, different cultures influence each other through globalization, leading to a fascinating mix of traditions. However, preserving cultural identity in a modern world can be challenging. Younger generations often adopt (9) ________, sometimes forgetting their authentic cultural roots. Therefore, it is crucial to promote cultural awareness through education, media, and public events. A (10) ________ helps people develop respect for others and fosters a more inclusive society.",
    "options": [
      {
        "id": "A",
        "content": "cultural rich heritage"
      },
      {
        "id": "B",
        "content": "rich heritage cultural"
      },
      {
        "id": "C",
        "content": "rich cultural heritage"
      },
      {
        "id": "D",
        "content": "heritage rich cultural"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Trật tự tính từ: tính từ chỉ ý kiến đứng trước tính từ chỉ nguồn gốc/loại hình, rồi mới đến danh từ.",
      "level2_formula": "Cấu trúc: tính từ chỉ ý kiến (rich) + tính từ chỉ loại (cultural) + danh từ (heritage).",
      "level3_steps": "Cụm này gồm tính từ chỉ ý kiến 'rich', tính từ chỉ loại 'cultural' và danh từ 'heritage'. Trong các cách sắp xếp 'cultural rich heritage', 'rich heritage cultural', 'rich cultural heritage', 'heritage rich cultural': tính từ nào đứng ngay trước danh từ 'heritage' và tính từ chỉ ý kiến đứng ở đâu?"
    },
    "explanation": "Đáp án C ('rich cultural heritage'): 'rich' (ý kiến) đứng trước 'cultural' (loại), cả hai đứng trước danh từ 'heritage'. Các phương án còn lại sắp xếp sai thứ tự.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 2 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T02-57",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-02-trat-tu-tu",
    "topicName": "Tuần 2: Trật tự từ và Cụm tính từ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (7):\n\nCulture is an essential part of every society, shaping people’s beliefs, values, and traditions. A (6) ________ allows individuals to connect with their ancestors and appreciate their historical background. In many countries, traditional festivals play a (7) ________, bringing families and communities together. For example, the Lunar New Year in several Asian countries is a (8) ________ where people exchange gifts and share festive meals. Moreover, different cultures influence each other through globalization, leading to a fascinating mix of traditions. However, preserving cultural identity in a modern world can be challenging. Younger generations often adopt (9) ________, sometimes forgetting their authentic cultural roots. Therefore, it is crucial to promote cultural awareness through education, media, and public events. A (10) ________ helps people develop respect for others and fosters a more inclusive society.",
    "options": [
      {
        "id": "A",
        "content": "significant social role"
      },
      {
        "id": "B",
        "content": "social significant role"
      },
      {
        "id": "C",
        "content": "role significant social"
      },
      {
        "id": "D",
        "content": "significant role social"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Trật tự tính từ: tính từ chỉ ý kiến đứng trước tính từ chỉ loại hình, rồi mới đến danh từ.",
      "level2_formula": "Cấu trúc: tính từ chỉ ý kiến (significant) + tính từ chỉ loại (social) + danh từ (role).",
      "level3_steps": "Cụm này gồm tính từ chỉ ý kiến 'significant', tính từ chỉ loại 'social' và danh từ 'role'. Trong các cách sắp xếp 'significant social role', 'social significant role', 'role significant social', 'significant role social': tính từ nào đứng ngay trước danh từ 'role' và tính từ chỉ ý kiến đứng ở đâu?"
    },
    "explanation": "Đáp án A ('significant social role'): 'significant' (ý kiến) đứng trước 'social' (loại), cả hai đứng trước danh từ 'role'. Các phương án còn lại sắp xếp sai thứ tự.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 2 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T02-58",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-02-trat-tu-tu",
    "topicName": "Tuần 2: Trật tự từ và Cụm tính từ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (8):\n\nCulture is an essential part of every society, shaping people’s beliefs, values, and traditions. A (6) ________ allows individuals to connect with their ancestors and appreciate their historical background. In many countries, traditional festivals play a (7) ________, bringing families and communities together. For example, the Lunar New Year in several Asian countries is a (8) ________ where people exchange gifts and share festive meals. Moreover, different cultures influence each other through globalization, leading to a fascinating mix of traditions. However, preserving cultural identity in a modern world can be challenging. Younger generations often adopt (9) ________, sometimes forgetting their authentic cultural roots. Therefore, it is crucial to promote cultural awareness through education, media, and public events. A (10) ________ helps people develop respect for others and fosters a more inclusive society.",
    "options": [
      {
        "id": "A",
        "content": "family joyful occasion"
      },
      {
        "id": "B",
        "content": "joyful family occasion"
      },
      {
        "id": "C",
        "content": "occasion joyful family"
      },
      {
        "id": "D",
        "content": "joyful occasion family"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Trật tự tính từ: tính từ chỉ ý kiến đứng trước danh từ dùng làm tính từ chỉ loại, rồi mới đến danh từ chính.",
      "level2_formula": "Cấu trúc: tính từ chỉ ý kiến (joyful) + danh từ bổ nghĩa (family) + danh từ chính (occasion).",
      "level3_steps": "Cụm này gồm tính từ chỉ ý kiến 'joyful', danh từ bổ nghĩa 'family' và danh từ chính 'occasion'. Trong các cách sắp xếp 'family joyful occasion', 'joyful family occasion', 'occasion joyful family', 'joyful occasion family': thành phần nào đứng ngay trước danh từ chính 'occasion' và tính từ chỉ ý kiến đứng ở đâu?"
    },
    "explanation": "Đáp án B ('joyful family occasion'): 'joyful' (ý kiến) đứng trước 'family' (bổ nghĩa), cả hai đứng trước danh từ chính 'occasion'. Các phương án còn lại sắp xếp sai thứ tự.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 2 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T02-59",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-02-trat-tu-tu",
    "topicName": "Tuần 2: Trật tự từ và Cụm tính từ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (9):\n\nCulture is an essential part of every society, shaping people’s beliefs, values, and traditions. A (6) ________ allows individuals to connect with their ancestors and appreciate their historical background. In many countries, traditional festivals play a (7) ________, bringing families and communities together. For example, the Lunar New Year in several Asian countries is a (8) ________ where people exchange gifts and share festive meals. Moreover, different cultures influence each other through globalization, leading to a fascinating mix of traditions. However, preserving cultural identity in a modern world can be challenging. Younger generations often adopt (9) ________, sometimes forgetting their authentic cultural roots. Therefore, it is crucial to promote cultural awareness through education, media, and public events. A (10) ________ helps people develop respect for others and fosters a more inclusive society.",
    "options": [
      {
        "id": "A",
        "content": "lifestyle trends foreign"
      },
      {
        "id": "B",
        "content": "foreign trends lifestyle"
      },
      {
        "id": "C",
        "content": "lifestyle foreign trends"
      },
      {
        "id": "D",
        "content": "foreign lifestyle trends"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Trật tự tính từ: tính từ chỉ nguồn gốc đứng trước danh từ dùng làm tính từ chỉ loại, rồi mới đến danh từ chính.",
      "level2_formula": "Cấu trúc: tính từ chỉ nguồn gốc (foreign) + danh từ bổ nghĩa (lifestyle) + danh từ chính (trends).",
      "level3_steps": "Cụm này gồm tính từ chỉ nguồn gốc 'foreign', danh từ bổ nghĩa 'lifestyle' và danh từ chính 'trends'. Trong các cách sắp xếp 'lifestyle trends foreign', 'foreign trends lifestyle', 'lifestyle foreign trends', 'foreign lifestyle trends': thành phần nào đứng ngay trước danh từ chính 'trends' và tính từ chỉ nguồn gốc đứng ở đâu?"
    },
    "explanation": "Đáp án D ('foreign lifestyle trends'): 'foreign' (nguồn gốc) đứng trước 'lifestyle' (bổ nghĩa), cả hai đứng trước danh từ chính 'trends'. Các phương án còn lại sắp xếp sai thứ tự.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 2 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T02-60",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-02-trat-tu-tu",
    "topicName": "Tuần 2: Trật tự từ và Cụm tính từ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (10):\n\nCulture is an essential part of every society, shaping people’s beliefs, values, and traditions. A (6) ________ allows individuals to connect with their ancestors and appreciate their historical background. In many countries, traditional festivals play a (7) ________, bringing families and communities together. For example, the Lunar New Year in several Asian countries is a (8) ________ where people exchange gifts and share festive meals. Moreover, different cultures influence each other through globalization, leading to a fascinating mix of traditions. However, preserving cultural identity in a modern world can be challenging. Younger generations often adopt (9) ________, sometimes forgetting their authentic cultural roots. Therefore, it is crucial to promote cultural awareness through education, media, and public events. A (10) ________ helps people develop respect for others and fosters a more inclusive society.",
    "options": [
      {
        "id": "A",
        "content": "diverse cultural environment"
      },
      {
        "id": "B",
        "content": "cultural diverse environment"
      },
      {
        "id": "C",
        "content": "diverse environment cultural"
      },
      {
        "id": "D",
        "content": "cultural environment diverse"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Trật tự tính từ: tính từ chỉ ý kiến đứng trước tính từ chỉ loại hình, rồi mới đến danh từ.",
      "level2_formula": "Cấu trúc: tính từ chỉ ý kiến (diverse) + tính từ chỉ loại (cultural) + danh từ (environment).",
      "level3_steps": "Cụm này gồm tính từ chỉ ý kiến 'diverse', tính từ chỉ loại 'cultural' và danh từ 'environment'. Trong các cách sắp xếp 'diverse cultural environment', 'cultural diverse environment', 'diverse environment cultural', 'cultural environment diverse': tính từ nào đứng ngay trước danh từ 'environment' và tính từ chỉ ý kiến đứng ở đâu?"
    },
    "explanation": "Đáp án A ('diverse cultural environment'): 'diverse' (ý kiến) đứng trước 'cultural' (loại), cả hai đứng trước danh từ 'environment'. Các phương án còn lại sắp xếp sai thứ tự.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 2 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T02-61",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-02-trat-tu-tu",
    "topicName": "Tuần 2: Trật tự từ và Cụm tính từ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Join our (31) ____.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "Creative Writing Workshop"
      },
      {
        "id": "B",
        "content": "Writing Creative Workshop"
      },
      {
        "id": "C",
        "content": "Workshop Creative Writing"
      },
      {
        "id": "D",
        "content": "Workshop Writing Creative"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Trật tự từ: trong cụm danh từ, tính từ đứng trước danh từ bổ nghĩa, danh từ chính đứng cuối cùng.",
      "level2_formula": "Cấu trúc: tính từ + danh động từ bổ nghĩa + danh từ chính (Creative + Writing + Workshop: hội thảo viết sáng tạo).",
      "level3_steps": "Cụm này gồm tính từ 'Creative', danh động từ 'Writing' và danh từ chính 'Workshop'. Trong các cụm 'Creative Writing Workshop', 'Writing Creative Workshop', 'Workshop Creative Writing', 'Workshop Writing Creative': cụm nào đặt tính từ trước danh động từ bổ nghĩa và danh từ chính ở cuối?"
    },
    "explanation": "Đáp án A ('Creative Writing Workshop'): đúng trật tự tính từ + danh động từ bổ nghĩa + danh từ chính. Các phương án còn lại đặt 'Workshop' hoặc 'Writing' sai vị trí nên không đúng trật tự từ trong tiếng Anh.",
    "sourceDocTitle": "Nguồn: tiet-7-8.docx (PRACTICE — Tiết 7, 8)"
  },
  {
    "id": "Q-ENG-T02-62",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-02-trat-tu-tu",
    "topicName": "Tuần 2: Trật tự từ và Cụm tính từ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Study with our (43) _______, who have years of experience teaching English to international students.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "skilled highly teachers"
      },
      {
        "id": "B",
        "content": "teachers highly skilled"
      },
      {
        "id": "C",
        "content": "highly skilled teachers"
      },
      {
        "id": "D",
        "content": "highly teachers skilled"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Trật tự từ: trong cụm danh từ, trạng từ bổ nghĩa cho tính từ đứng trước tính từ, và tính từ đứng trước danh từ chính.",
      "level2_formula": "Cấu trúc: trạng từ + tính từ + danh từ (highly + skilled + teachers: những giáo viên có tay nghề cao).",
      "level3_steps": "Cụm này gồm trạng từ 'highly', tính từ 'skilled' và danh từ 'teachers'. Trong các cụm 'skilled highly teachers', 'teachers highly skilled', 'highly skilled teachers', 'highly teachers skilled': cụm nào đặt trạng từ trước tính từ và tính từ trước danh từ chính?"
    },
    "explanation": "Đáp án C ('highly skilled teachers'): đúng trật tự trạng từ + tính từ + danh từ. Các phương án còn lại đặt 'teachers', 'highly' hoặc 'skilled' sai vị trí nên không đúng trật tự từ trong tiếng Anh.",
    "sourceDocTitle": "Nguồn: tiet-7-8.docx (PRACTICE — Tiết 7, 8)"
  },

  {
    id: "Q-ENG-T03-02",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-03-menh-de-quan-he",
    topicName: "Tu\u1ea7n 3: \u0110\u1ea1i t\u1eeb quan h\u1ec7 & R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Green Future Club is looking for enthusiastic young volunteers who care deeply about preserving wildlife habitats. This volunteer program, (2) _______ takes place in Bach Ma National Park next month, offers hand-on experiences.\n\nMark the letter A, B, C or D to indicate the best option for blank (2):",
    options: [
      { id: "A", content: "that" },
      { id: "B", content: "which" },
      { id: "C", content: "where" },
      { id: "D", content: "whom" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "\u0110\u1ea1i t\u1eeb quan h\u1ec7 'which' thay th\u1ebf cho danh t\u1eeb ch\u1ec9 v\u1eadt 'volunteer program' trong m\u1ec7nh \u0111\u1ec1 quan h\u1ec7 kh\u00f4ng x\u00e1c \u0111\u1ecbnh (c\u00f3 d\u1ea5u ph\u1ea9y, kh\u00f4ng d\u00f9ng that).",
      level2_formula: "X\u00e9t danh t\u1eeb \u0111\u1ee9ng tr\u01b0\u1edbc (ng\u01b0\u1eddi hay v\u1eadt, c\u00f3 s\u1edf h\u1eefu hay n\u01a1i ch\u1ed1n) v\u00e0 x\u00e9t th\u1ec3 ch\u1ee7 \u0111\u1ed9ng (V-ing) / b\u1ecb \u0111\u1ed9ng (V3/ed) / sau the first, so s\u00e1nh nh\u1ea5t (To-V).",
      level3_steps: "'This volunteer program' l\u00e0 danh t\u1eeb ch\u1ec9 v\u1eadt. V\u00ec \u0111\u00e2y l\u00e0 m\u1ec7nh \u0111\u1ec1 kh\u00f4ng x\u00e1c \u0111\u1ecbnh c\u00f3 d\u1ea5u ph\u1ea9y ng\u0103n c\u00e1ch n\u00ean kh\u00f4ng \u0111\u01b0\u1ee3c d\u00f9ng 'that' m\u00e0 ph\u1ea3i d\u00f9ng 'which'.",
    },
    explanation: "'This volunteer program' l\u00e0 danh t\u1eeb ch\u1ec9 v\u1eadt. V\u00ec \u0111\u00e2y l\u00e0 m\u1ec7nh \u0111\u1ec1 kh\u00f4ng x\u00e1c \u0111\u1ecbnh c\u00f3 d\u1ea5u ph\u1ea9y ng\u0103n c\u00e1ch n\u00ean kh\u00f4ng \u0111\u01b0\u1ee3c d\u00f9ng 'that' m\u00e0 ph\u1ea3i d\u00f9ng 'which'.",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 3 - M\u1ec7nh \u0111\u1ec1 quan h\u1ec7)",
  },
  {
    id: "Q-ENG-T03-03",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-03-menh-de-quan-he",
    topicName: "Tu\u1ea7n 3: \u0110\u1ea1i t\u1eeb quan h\u1ec7 & R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Volunteers will assist park rangers (3) _______ rare bird species and protect local flora.\n\nMark the letter A, B, C or D to indicate the best option for blank (3):",
    options: [
      { id: "A", content: "monitored" },
      { id: "B", content: "monitoring" },
      { id: "C", content: "to monitor" },
      { id: "D", content: "monitor" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7 ch\u1ee7 \u0111\u1ed9ng (active participle): 'park rangers who monitor...' r\u00fat g\u1ecdn th\u00e0nh 'monitoring'.",
      level2_formula: "X\u00e9t danh t\u1eeb \u0111\u1ee9ng tr\u01b0\u1edbc (ng\u01b0\u1eddi hay v\u1eadt, c\u00f3 s\u1edf h\u1eefu hay n\u01a1i ch\u1ed1n) v\u00e0 x\u00e9t th\u1ec3 ch\u1ee7 \u0111\u1ed9ng (V-ing) / b\u1ecb \u0111\u1ed9ng (V3/ed) / sau the first, so s\u00e1nh nh\u1ea5t (To-V).",
      level3_steps: "M\u1ec7nh \u0111\u1ec1 g\u1ed1c \u0111\u1ea7y \u0111\u1ee7: 'park rangers who monitor rare bird species'. Khi r\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7 d\u1ea1ng ch\u1ee7 \u0111\u1ed9ng (rangers t\u1ef1 th\u1ef1c hi\u1ec7n h\u00e0nh \u0111\u1ed9ng monitor), ta d\u00f9ng Hi\u1ec7n t\u1ea1i ph\u00e2n t\u1eeb V-ing ('monitoring').",
    },
    explanation: "M\u1ec7nh \u0111\u1ec1 g\u1ed1c \u0111\u1ea7y \u0111\u1ee7: 'park rangers who monitor rare bird species'. Khi r\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7 d\u1ea1ng ch\u1ee7 \u0111\u1ed9ng (rangers t\u1ef1 th\u1ef1c hi\u1ec7n h\u00e0nh \u0111\u1ed9ng monitor), ta d\u00f9ng Hi\u1ec7n t\u1ea1i ph\u00e2n t\u1eeb V-ing ('monitoring').",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 3 - M\u1ec7nh \u0111\u1ec1 quan h\u1ec7)",
  },
  {
    id: "Q-ENG-T03-04",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-03-menh-de-quan-he",
    topicName: "Tu\u1ea7n 3: \u0110\u1ea1i t\u1eeb quan h\u1ec7 & R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "EduSmart is a revolutionary learning application (4) _______ algorithms analyze each student's test history to create personalized study pathways. Students (5) _______ difficult mathematical concepts will receive instant step-by-step video explanations. The application, (6) _______ by a team of leading education experts in 2024, has helped over 50,000 learners.\n\nMark the letter A, B, C or D to indicate the best option for blank (4):",
    options: [
      { id: "A", content: "which" },
      { id: "B", content: "whose" },
      { id: "C", content: "that" },
      { id: "D", content: "where" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "\u0110\u1ea1i t\u1eeb quan h\u1ec7 ch\u1ec9 s\u1edf h\u1eefu 'whose' \u0111\u1ee9ng tr\u01b0\u1edbc danh t\u1eeb 'algorithms' (whose algorithms = algorithms of the app).",
      level2_formula: "X\u00e9t danh t\u1eeb \u0111\u1ee9ng tr\u01b0\u1edbc (ng\u01b0\u1eddi hay v\u1eadt, c\u00f3 s\u1edf h\u1eefu hay n\u01a1i ch\u1ed1n) v\u00e0 x\u00e9t th\u1ec3 ch\u1ee7 \u0111\u1ed9ng (V-ing) / b\u1ecb \u0111\u1ed9ng (V3/ed) / sau the first, so s\u00e1nh nh\u1ea5t (To-V).",
      level3_steps: "M\u1ed1i quan h\u1ec7 s\u1edf h\u1eefu gi\u1eefa 'learning application' v\u00e0 danh t\u1eeb 'algorithms' (thu\u1eadt to\u00e1n c\u1ee7a \u1ee9ng d\u1ee5ng) => D\u00f9ng \u0111\u1ea1i t\u1eeb quan h\u1ec7 ch\u1ec9 s\u1edf h\u1eefu 'whose'.",
    },
    explanation: "M\u1ed1i quan h\u1ec7 s\u1edf h\u1eefu gi\u1eefa 'learning application' v\u00e0 danh t\u1eeb 'algorithms' (thu\u1eadt to\u00e1n c\u1ee7a \u1ee9ng d\u1ee5ng) => D\u00f9ng \u0111\u1ea1i t\u1eeb quan h\u1ec7 ch\u1ec9 s\u1edf h\u1eefu 'whose'.",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 3 - M\u1ec7nh \u0111\u1ec1 quan h\u1ec7)",
  },
  {
    id: "Q-ENG-T03-05",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-03-menh-de-quan-he",
    topicName: "Tu\u1ea7n 3: \u0110\u1ea1i t\u1eeb quan h\u1ec7 & R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Students (5) _______ difficult mathematical concepts will receive instant step-by-step video explanations.\n\nMark the letter A, B, C or D to indicate the best option for blank (5):",
    options: [
      { id: "A", content: "struggled" },
      { id: "B", content: "struggling with" },
      { id: "C", content: "to struggle" },
      { id: "D", content: "struggle" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7 ch\u1ee7 \u0111\u1ed9ng: 'Students who struggle with...' r\u00fat g\u1ecdn th\u00e0nh 'Students struggling with...'.",
      level2_formula: "X\u00e9t danh t\u1eeb \u0111\u1ee9ng tr\u01b0\u1edbc (ng\u01b0\u1eddi hay v\u1eadt, c\u00f3 s\u1edf h\u1eefu hay n\u01a1i ch\u1ed1n) v\u00e0 x\u00e9t th\u1ec3 ch\u1ee7 \u0111\u1ed9ng (V-ing) / b\u1ecb \u0111\u1ed9ng (V3/ed) / sau the first, so s\u00e1nh nh\u1ea5t (To-V).",
      level3_steps: "M\u1ec7nh \u0111\u1ec1 g\u1ed1c ch\u1ee7 \u0111\u1ed9ng: 'Students who struggle with difficult concepts'. R\u00fat g\u1ecdn b\u1eb1ng V-ing: 'struggling with'.",
    },
    explanation: "M\u1ec7nh \u0111\u1ec1 g\u1ed1c ch\u1ee7 \u0111\u1ed9ng: 'Students who struggle with difficult concepts'. R\u00fat g\u1ecdn b\u1eb1ng V-ing: 'struggling with'.",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 3 - M\u1ec7nh \u0111\u1ec1 quan h\u1ec7)",
  },
  {
    id: "Q-ENG-T03-06",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-03-menh-de-quan-he",
    topicName: "Tu\u1ea7n 3: \u0110\u1ea1i t\u1eeb quan h\u1ec7 & R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "The application, (6) _______ by a team of leading education experts in 2024, has helped over 50,000 learners.\n\nMark the letter A, B, C or D to indicate the best option for blank (6):",
    options: [
      { id: "A", content: "developing" },
      { id: "B", content: "developed" },
      { id: "C", content: "was developed" },
      { id: "D", content: "which developed" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7 b\u1ecb \u0111\u1ed9ng (passive participle): 'which was developed by...' r\u00fat g\u1ecdn th\u00e0nh 'developed'.",
      level2_formula: "X\u00e9t danh t\u1eeb \u0111\u1ee9ng tr\u01b0\u1edbc (ng\u01b0\u1eddi hay v\u1eadt, c\u00f3 s\u1edf h\u1eefu hay n\u01a1i ch\u1ed1n) v\u00e0 x\u00e9t th\u1ec3 ch\u1ee7 \u0111\u1ed9ng (V-ing) / b\u1ecb \u0111\u1ed9ng (V3/ed) / sau the first, so s\u00e1nh nh\u1ea5t (To-V).",
      level3_steps: "M\u1ec7nh \u0111\u1ec1 g\u1ed1c b\u1ecb \u0111\u1ed9ng: 'The application, which was developed by...'. R\u00fat g\u1ecdn b\u1ecf \u0111\u1ea1i t\u1eeb quan h\u1ec7 v\u00e0 to be, ch\u1ec9 gi\u1eef l\u1ea1i Qu\u00e1 kh\u1ee9 ph\u00e2n t\u1eeb V3/ed ('developed').",
    },
    explanation: "M\u1ec7nh \u0111\u1ec1 g\u1ed1c b\u1ecb \u0111\u1ed9ng: 'The application, which was developed by...'. R\u00fat g\u1ecdn b\u1ecf \u0111\u1ea1i t\u1eeb quan h\u1ec7 v\u00e0 to be, ch\u1ec9 gi\u1eef l\u1ea1i Qu\u00e1 kh\u1ee9 ph\u00e2n t\u1eeb V3/ed ('developed').",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 3 - M\u1ec7nh \u0111\u1ec1 quan h\u1ec7)",
  },
  {
    id: "Q-ENG-T03-07",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-03-menh-de-quan-he",
    topicName: "Tu\u1ea7n 3: \u0110\u1ea1i t\u1eeb quan h\u1ec7 & R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "The International Youth Summit is an inspiring event (7) _______ ambitious students from 30 countries gather to discuss sustainable development goals. All delegates (8) _______ selected for the summit will have all travel expenses fully sponsored. Professor David Clark, (9) _______ you may know from the popular TED talk on climate innovation, will deliver the opening keynote.\n\nMark the letter A, B, C or D to indicate the best option for blank (7):",
    options: [
      { id: "A", content: "where" },
      { id: "B", content: "which" },
      { id: "C", content: "that" },
      { id: "D", content: "whose" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "Tr\u1ea1ng t\u1eeb quan h\u1ec7 'where' (ho\u1eb7c in which) thay th\u1ebf cho tr\u1ea1ng t\u1eeb ch\u1ec9 n\u01a1i ch\u1ed1n/s\u1ef1 ki\u1ec7n n\u01a1i di\u1ec5n ra c\u00e1c ho\u1ea1t \u0111\u1ed9ng.",
      level2_formula: "X\u00e9t danh t\u1eeb \u0111\u1ee9ng tr\u01b0\u1edbc (ng\u01b0\u1eddi hay v\u1eadt, c\u00f3 s\u1edf h\u1eefu hay n\u01a1i ch\u1ed1n) v\u00e0 x\u00e9t th\u1ec3 ch\u1ee7 \u0111\u1ed9ng (V-ing) / b\u1ecb \u0111\u1ed9ng (V3/ed) / sau the first, so s\u00e1nh nh\u1ea5t (To-V).",
      level3_steps: "'an inspiring event' trong ng\u1eef c\u1ea3nh l\u00e0 \u0111\u1ecba \u0111i\u1ec3m/kh\u00f4ng gian n\u01a1i c\u00e1c \u0111\u1ea1i bi\u1ec3u quy t\u1ee5 l\u1ea1i ('gather to discuss') => D\u00f9ng tr\u1ea1ng t\u1eeb quan h\u1ec7 'where'.",
    },
    explanation: "'an inspiring event' trong ng\u1eef c\u1ea3nh l\u00e0 \u0111\u1ecba \u0111i\u1ec3m/kh\u00f4ng gian n\u01a1i c\u00e1c \u0111\u1ea1i bi\u1ec3u quy t\u1ee5 l\u1ea1i ('gather to discuss') => D\u00f9ng tr\u1ea1ng t\u1eeb quan h\u1ec7 'where'.",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 3 - M\u1ec7nh \u0111\u1ec1 quan h\u1ec7)",
  },
  {
    id: "Q-ENG-T03-08",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-03-menh-de-quan-he",
    topicName: "Tu\u1ea7n 3: \u0110\u1ea1i t\u1eeb quan h\u1ec7 & R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "All delegates (8) _______ for the summit will have all travel expenses fully sponsored.\n\nMark the letter A, B, C or D to indicate the best option for blank (8):",
    options: [
      { id: "A", content: "selecting" },
      { id: "B", content: "selected" },
      { id: "C", content: "select" },
      { id: "D", content: "are selected" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7 b\u1ecb \u0111\u1ed9ng: 'delegates who are selected...' r\u00fat g\u1ecdn th\u00e0nh 'selected'.",
      level2_formula: "X\u00e9t danh t\u1eeb \u0111\u1ee9ng tr\u01b0\u1edbc (ng\u01b0\u1eddi hay v\u1eadt, c\u00f3 s\u1edf h\u1eefu hay n\u01a1i ch\u1ed1n) v\u00e0 x\u00e9t th\u1ec3 ch\u1ee7 \u0111\u1ed9ng (V-ing) / b\u1ecb \u0111\u1ed9ng (V3/ed) / sau the first, so s\u00e1nh nh\u1ea5t (To-V).",
      level3_steps: "C\u00e1c \u0111\u1ea1i bi\u1ec3u \u0111\u01b0\u1ee3c l\u1ef1a ch\u1ecdn (b\u1ecb \u0111\u1ed9ng) n\u00ean r\u00fat g\u1ecdn th\u00e0nh d\u1ea1ng qu\u00e1 kh\u1ee9 ph\u00e2n t\u1eeb V3/ed: 'selected'.",
    },
    explanation: "C\u00e1c \u0111\u1ea1i bi\u1ec3u \u0111\u01b0\u1ee3c l\u1ef1a ch\u1ecdn (b\u1ecb \u0111\u1ed9ng) n\u00ean r\u00fat g\u1ecdn th\u00e0nh d\u1ea1ng qu\u00e1 kh\u1ee9 ph\u00e2n t\u1eeb V3/ed: 'selected'.",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 3 - M\u1ec7nh \u0111\u1ec1 quan h\u1ec7)",
  },
  {
    id: "Q-ENG-T03-09",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-03-menh-de-quan-he",
    topicName: "Tu\u1ea7n 3: \u0110\u1ea1i t\u1eeb quan h\u1ec7 & R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Professor David Clark, (9) _______ you may know from the popular TED talk on climate innovation, will deliver the keynote.\n\nMark the letter A, B, C or D to indicate the best option for blank (9):",
    options: [
      { id: "A", content: "whom" },
      { id: "B", content: "which" },
      { id: "C", content: "whose" },
      { id: "D", content: "where" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "\u0110\u1ea1i t\u1eeb quan h\u1ec7 'whom' (ho\u1eb7c who) thay th\u1ebf cho ng\u01b0\u1eddi l\u00e0m t\u00e2n ng\u1eef trong m\u1ec7nh \u0111\u1ec1 c\u00f3 d\u1ea5u ph\u1ea9y: 'you may know [him]'.",
      level2_formula: "X\u00e9t danh t\u1eeb \u0111\u1ee9ng tr\u01b0\u1edbc (ng\u01b0\u1eddi hay v\u1eadt, c\u00f3 s\u1edf h\u1eefu hay n\u01a1i ch\u1ed1n) v\u00e0 x\u00e9t th\u1ec3 ch\u1ee7 \u0111\u1ed9ng (V-ing) / b\u1ecb \u0111\u1ed9ng (V3/ed) / sau the first, so s\u00e1nh nh\u1ea5t (To-V).",
      level3_steps: "'Professor David Clark' l\u00e0 ng\u01b0\u1eddi, \u0111\u00f3ng vai tr\u00f2 t\u00e2n ng\u1eef c\u1ee7a \u0111\u1ed9ng t\u1eeb 'know' trong m\u1ec7nh \u0111\u1ec1 ph\u1ee5 c\u00f3 d\u1ea5u ph\u1ea9y => D\u00f9ng 'whom'.",
    },
    explanation: "'Professor David Clark' l\u00e0 ng\u01b0\u1eddi, \u0111\u00f3ng vai tr\u00f2 t\u00e2n ng\u1eef c\u1ee7a \u0111\u1ed9ng t\u1eeb 'know' trong m\u1ec7nh \u0111\u1ec1 ph\u1ee5 c\u00f3 d\u1ea5u ph\u1ea9y => D\u00f9ng 'whom'.",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 3 - M\u1ec7nh \u0111\u1ec1 quan h\u1ec7)",
  },
  {
    id: "Q-ENG-T03-10",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-03-menh-de-quan-he",
    topicName: "Tu\u1ea7n 3: \u0110\u1ea1i t\u1eeb quan h\u1ec7 & R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Neil Armstrong was the first person (10) _______ on the surface of the Moon in 1969.",
    options: [
      { id: "A", content: "walked" },
      { id: "B", content: "walking" },
      { id: "C", content: "to walk" },
      { id: "D", content: "walk" },
    ],
    correctAnswer: "C",
    hints: {
      level1_concept: "R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7 sau c\u00e1c t\u1eeb ch\u1ec9 th\u1ee9 t\u1ef1 'the first, the second, the last, the only, so s\u00e1nh nh\u1ea5t' d\u00f9ng 'To-infinitive'.",
      level2_formula: "X\u00e9t danh t\u1eeb \u0111\u1ee9ng tr\u01b0\u1edbc (ng\u01b0\u1eddi hay v\u1eadt, c\u00f3 s\u1edf h\u1eefu hay n\u01a1i ch\u1ed1n) v\u00e0 x\u00e9t th\u1ec3 ch\u1ee7 \u0111\u1ed9ng (V-ing) / b\u1ecb \u0111\u1ed9ng (V3/ed) / sau the first, so s\u00e1nh nh\u1ea5t (To-V).",
      level3_steps: "Sau danh t\u1eeb c\u00f3 t\u1eeb h\u1ea1n \u0111\u1ecbnh \u0111\u1eb7c bi\u1ec7t 'the first' ('the first person'), m\u1ec7nh \u0111\u1ec1 quan h\u1ec7 'who walked' b\u1eaft bu\u1ed9c ph\u1ea3i r\u00fat g\u1ecdn b\u1eb1ng 'to-V': 'to walk'.",
    },
    explanation: "Sau danh t\u1eeb c\u00f3 t\u1eeb h\u1ea1n \u0111\u1ecbnh \u0111\u1eb7c bi\u1ec7t 'the first' ('the first person'), m\u1ec7nh \u0111\u1ec1 quan h\u1ec7 'who walked' b\u1eaft bu\u1ed9c ph\u1ea3i r\u00fat g\u1ecdn b\u1eb1ng 'to-V': 'to walk'.",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 3 - M\u1ec7nh \u0111\u1ec1 quan h\u1ec7)",
  },
  {
    id: "Q-ENG-T03-11",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-03-menh-de-quan-he",
    topicName: "Tu\u1ea7n 3: \u0110\u1ea1i t\u1eeb quan h\u1ec7 & R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "The historical documents (11) _______ by researchers in the old library provided valuable insights into ancient architecture.",
    options: [
      { id: "A", content: "discovering" },
      { id: "B", content: "discovered" },
      { id: "C", content: "which discovered" },
      { id: "D", content: "were discovered" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7 d\u1ea1ng b\u1ecb \u0111\u1ed9ng: 'which were discovered by...' r\u00fat g\u1ecdn th\u00e0nh 'discovered'.",
      level2_formula: "X\u00e9t danh t\u1eeb \u0111\u1ee9ng tr\u01b0\u1edbc (ng\u01b0\u1eddi hay v\u1eadt, c\u00f3 s\u1edf h\u1eefu hay n\u01a1i ch\u1ed1n) v\u00e0 x\u00e9t th\u1ec3 ch\u1ee7 \u0111\u1ed9ng (V-ing) / b\u1ecb \u0111\u1ed9ng (V3/ed) / sau the first, so s\u00e1nh nh\u1ea5t (To-V).",
      level3_steps: "T\u00e0i li\u1ec7u l\u1ecbch s\u1eed \u0111\u01b0\u1ee3c ph\u00e1t hi\u1ec7n b\u1edfi c\u00e1c nh\u00e0 nghi\u00ean c\u1ee9u mang \u00fd ngh\u0129a b\u1ecb \u0111\u1ed9ng => R\u00fat g\u1ecdn th\u00e0nh qu\u00e1 kh\u1ee9 ph\u00e2n t\u1eeb V3/ed ('discovered').",
    },
    explanation: "T\u00e0i li\u1ec7u l\u1ecbch s\u1eed \u0111\u01b0\u1ee3c ph\u00e1t hi\u1ec7n b\u1edfi c\u00e1c nh\u00e0 nghi\u00ean c\u1ee9u mang \u00fd ngh\u0129a b\u1ecb \u0111\u1ed9ng => R\u00fat g\u1ecdn th\u00e0nh qu\u00e1 kh\u1ee9 ph\u00e2n t\u1eeb V3/ed ('discovered').",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 3 - M\u1ec7nh \u0111\u1ec1 quan h\u1ec7)",
  },
  {
    id: "Q-ENG-T03-12",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-03-menh-de-quan-he",
    topicName: "Tu\u1ea7n 3: \u0110\u1ea1i t\u1eeb quan h\u1ec7 & R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "The factory was closed down due to toxic wastewater (12) _______ directly into the municipal river system.",
    options: [
      { id: "A", content: "discharged" },
      { id: "B", content: "discharging" },
      { id: "C", content: "to discharge" },
      { id: "D", content: "was discharging" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7 d\u1ea1ng ch\u1ee7 \u0111\u1ed9ng: 'wastewater which discharged / was discharging' r\u00fat g\u1ecdn th\u00e0nh 'discharging'.",
      level2_formula: "X\u00e9t danh t\u1eeb \u0111\u1ee9ng tr\u01b0\u1edbc (ng\u01b0\u1eddi hay v\u1eadt, c\u00f3 s\u1edf h\u1eefu hay n\u01a1i ch\u1ed1n) v\u00e0 x\u00e9t th\u1ec3 ch\u1ee7 \u0111\u1ed9ng (V-ing) / b\u1ecb \u0111\u1ed9ng (V3/ed) / sau the first, so s\u00e1nh nh\u1ea5t (To-V).",
      level3_steps: "N\u01b0\u1edbc th\u1ea3i \u0111\u1ed9c h\u1ea1i t\u1ef1 ch\u1ea3y/x\u1ea3 ra s\u00f4ng (ch\u1ee7 \u0111\u1ed9ng) => R\u00fat g\u1ecdn th\u00e0nh hi\u1ec7n t\u1ea1i ph\u00e2n t\u1eeb V-ing ('discharging').",
    },
    explanation: "N\u01b0\u1edbc th\u1ea3i \u0111\u1ed9c h\u1ea1i t\u1ef1 ch\u1ea3y/x\u1ea3 ra s\u00f4ng (ch\u1ee7 \u0111\u1ed9ng) => R\u00fat g\u1ecdn th\u00e0nh hi\u1ec7n t\u1ea1i ph\u00e2n t\u1eeb V-ing ('discharging').",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 3 - M\u1ec7nh \u0111\u1ec1 quan h\u1ec7)",
  },
  {
    id: "Q-ENG-T03-13",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-03-menh-de-quan-he",
    topicName: "Tu\u1ea7n 3: \u0110\u1ea1i t\u1eeb quan h\u1ec7 & R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "The scholarship committee interviewed twelve candidates, none of (13) _______ had less than an 8.5 GPA.",
    options: [
      { id: "A", content: "who" },
      { id: "B", content: "whom" },
      { id: "C", content: "which" },
      { id: "D", content: "them" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac l\u01b0\u1ee3ng t\u1eeb + gi\u1edbi t\u1eeb + \u0111\u1ea1i t\u1eeb quan h\u1ec7 ch\u1ec9 ng\u01b0\u1eddi: 'none of whom'.",
      level2_formula: "X\u00e9t danh t\u1eeb \u0111\u1ee9ng tr\u01b0\u1edbc (ng\u01b0\u1eddi hay v\u1eadt, c\u00f3 s\u1edf h\u1eefu hay n\u01a1i ch\u1ed1n) v\u00e0 x\u00e9t th\u1ec3 ch\u1ee7 \u0111\u1ed9ng (V-ing) / b\u1ecb \u0111\u1ed9ng (V3/ed) / sau the first, so s\u00e1nh nh\u1ea5t (To-V).",
      level3_steps: "Sau gi\u1edbi t\u1eeb 'of' ch\u1ec9 ng\u01b0\u1eddi trong m\u1ec7nh \u0111\u1ec1 quan h\u1ec7 n\u1ed1i hai c\u00e2u, b\u1eaft bu\u1ed9c ph\u1ea3i d\u00f9ng \u0111\u1ea1i t\u1eeb t\u00e2n ng\u1eef 'whom' ('none of whom').",
    },
    explanation: "Sau gi\u1edbi t\u1eeb 'of' ch\u1ec9 ng\u01b0\u1eddi trong m\u1ec7nh \u0111\u1ec1 quan h\u1ec7 n\u1ed1i hai c\u00e2u, b\u1eaft bu\u1ed9c ph\u1ea3i d\u00f9ng \u0111\u1ea1i t\u1eeb t\u00e2n ng\u1eef 'whom' ('none of whom').",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 3 - M\u1ec7nh \u0111\u1ec1 quan h\u1ec7)",
  },
  {
    id: "Q-ENG-T03-14",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-03-menh-de-quan-he",
    topicName: "Tu\u1ea7n 3: \u0110\u1ea1i t\u1eeb quan h\u1ec7 & R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "The ancient temple, (14) _______ roof was destroyed during the severe typhoon, is now undergoing full restoration.",
    options: [
      { id: "A", content: "which" },
      { id: "B", content: "whose" },
      { id: "C", content: "that" },
      { id: "D", content: "where" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "\u0110\u1ea1i t\u1eeb quan h\u1ec7 ch\u1ec9 s\u1edf h\u1eefu 'whose' ch\u1ec9 m\u1ed1i quan h\u1ec7 s\u1edf h\u1eefu \u0111\u1ed1i v\u1edbi v\u1eadt ('the roof of the temple').",
      level2_formula: "X\u00e9t danh t\u1eeb \u0111\u1ee9ng tr\u01b0\u1edbc (ng\u01b0\u1eddi hay v\u1eadt, c\u00f3 s\u1edf h\u1eefu hay n\u01a1i ch\u1ed1n) v\u00e0 x\u00e9t th\u1ec3 ch\u1ee7 \u0111\u1ed9ng (V-ing) / b\u1ecb \u0111\u1ed9ng (V3/ed) / sau the first, so s\u00e1nh nh\u1ea5t (To-V).",
      level3_steps: "'whose roof' thay cho 'the roof of the ancient temple' th\u1ec3 hi\u1ec7n quy\u1ec1n s\u1edf h\u1eefu c\u1ee7a ng\u00f4i \u0111\u1ec1n c\u1ed5 \u0111\u1ed1i v\u1edbi ph\u1ea7n m\u00e1i.",
    },
    explanation: "'whose roof' thay cho 'the roof of the ancient temple' th\u1ec3 hi\u1ec7n quy\u1ec1n s\u1edf h\u1eefu c\u1ee7a ng\u00f4i \u0111\u1ec1n c\u1ed5 \u0111\u1ed1i v\u1edbi ph\u1ea7n m\u00e1i.",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 3 - M\u1ec7nh \u0111\u1ec1 quan h\u1ec7)",
  },
  {
    id: "Q-ENG-T03-15",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-03-menh-de-quan-he",
    topicName: "Tu\u1ea7n 3: \u0110\u1ea1i t\u1eeb quan h\u1ec7 & R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "The high school students organized a charity musical night, (15) _______ raised over 30 million VND for disadvantaged children.",
    options: [
      { id: "A", content: "that" },
      { id: "B", content: "which" },
      { id: "C", content: "what" },
      { id: "D", content: "where" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "\u0110\u1ea1i t\u1eeb quan h\u1ec7 'which' \u0111\u1ee9ng sau d\u1ea5u ph\u1ea9y \u0111\u1ec3 thay th\u1ebf cho to\u00e0n b\u1ed9 s\u1ef1 vi\u1ec7c \u1edf m\u1ec7nh \u0111\u1ec1 \u0111\u1ee9ng tr\u01b0\u1edbc.",
      level2_formula: "X\u00e9t danh t\u1eeb \u0111\u1ee9ng tr\u01b0\u1edbc (ng\u01b0\u1eddi hay v\u1eadt, c\u00f3 s\u1edf h\u1eefu hay n\u01a1i ch\u1ed1n) v\u00e0 x\u00e9t th\u1ec3 ch\u1ee7 \u0111\u1ed9ng (V-ing) / b\u1ecb \u0111\u1ed9ng (V3/ed) / sau the first, so s\u00e1nh nh\u1ea5t (To-V).",
      level3_steps: "M\u1ec7nh \u0111\u1ec1 'which raised over 30 million VND' b\u1ed5 ngh\u0129a cho to\u00e0n b\u1ed9 s\u1ef1 vi\u1ec7c h\u1ecdc sinh t\u1ed5 ch\u1ee9c \u0111\u00eam nh\u1ea1c t\u1eeb thi\u1ec7n \u1edf ph\u00eda tr\u01b0\u1edbc => D\u00f9ng 'which' c\u00f3 d\u1ea5u ph\u1ea9y.",
    },
    explanation: "M\u1ec7nh \u0111\u1ec1 'which raised over 30 million VND' b\u1ed5 ngh\u0129a cho to\u00e0n b\u1ed9 s\u1ef1 vi\u1ec7c h\u1ecdc sinh t\u1ed5 ch\u1ee9c \u0111\u00eam nh\u1ea1c t\u1eeb thi\u1ec7n \u1edf ph\u00eda tr\u01b0\u1edbc => D\u00f9ng 'which' c\u00f3 d\u1ea5u ph\u1ea9y.",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 3 - M\u1ec7nh \u0111\u1ec1 quan h\u1ec7)",
  },
  {
    id: "Q-ENG-T03-16",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-03-menh-de-quan-he",
    topicName: "Tu\u1ea7n 3: \u0110\u1ea1i t\u1eeb quan h\u1ec7 & R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "Students (16) _______ all graduation requirements by May will be invited to participate in the commencement ceremony.",
    options: [
      { id: "A", content: "having completed" },
      { id: "B", content: "completed" },
      { id: "C", content: "to complete" },
      { id: "D", content: "complete" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7 b\u1eb1ng ph\u00e2n t\u1eeb ho\u00e0n th\u00e0nh 'having + V3/ed' \u0111\u1ec3 nh\u1ea5n m\u1ea1nh h\u00e0nh \u0111\u1ed9ng ho\u00e0n th\u00e0nh tr\u01b0\u1edbc.",
      level2_formula: "X\u00e9t danh t\u1eeb \u0111\u1ee9ng tr\u01b0\u1edbc (ng\u01b0\u1eddi hay v\u1eadt, c\u00f3 s\u1edf h\u1eefu hay n\u01a1i ch\u1ed1n) v\u00e0 x\u00e9t th\u1ec3 ch\u1ee7 \u0111\u1ed9ng (V-ing) / b\u1ecb \u0111\u1ed9ng (V3/ed) / sau the first, so s\u00e1nh nh\u1ea5t (To-V).",
      level3_steps: "H\u1ecdc sinh \u0111\u00e3 ho\u00e0n th\u00e0nh \u0111\u1ea7y \u0111\u1ee7 y\u00eau c\u1ea7u t\u1ed1t nghi\u1ec7p tr\u01b0\u1edbc khi l\u1ec5 ra tr\u01b0\u1eddng di\u1ec5n ra => D\u00f9ng ph\u00e2n t\u1eeb ho\u00e0n th\u00e0nh 'Having completed'.",
    },
    explanation: "H\u1ecdc sinh \u0111\u00e3 ho\u00e0n th\u00e0nh \u0111\u1ea7y \u0111\u1ee7 y\u00eau c\u1ea7u t\u1ed1t nghi\u1ec7p tr\u01b0\u1edbc khi l\u1ec5 ra tr\u01b0\u1eddng di\u1ec5n ra => D\u00f9ng ph\u00e2n t\u1eeb ho\u00e0n th\u00e0nh 'Having completed'.",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 3 - M\u1ec7nh \u0111\u1ec1 quan h\u1ec7)",
  },
  {
    id: "Q-ENG-T03-17",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-03-menh-de-quan-he",
    topicName: "Tu\u1ea7n 3: \u0110\u1ea1i t\u1eeb quan h\u1ec7 & R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "The newly constructed bridge (17) _______ the two remote islands has significantly boosted local economic growth.",
    options: [
      { id: "A", content: "connecting" },
      { id: "B", content: "connected" },
      { id: "C", content: "to connect" },
      { id: "D", content: "connects" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7 ch\u1ee7 \u0111\u1ed9ng: 'The bridge which connects...' r\u00fat g\u1ecdn th\u00e0nh 'The bridge connecting...'.",
      level2_formula: "X\u00e9t danh t\u1eeb \u0111\u1ee9ng tr\u01b0\u1edbc (ng\u01b0\u1eddi hay v\u1eadt, c\u00f3 s\u1edf h\u1eefu hay n\u01a1i ch\u1ed1n) v\u00e0 x\u00e9t th\u1ec3 ch\u1ee7 \u0111\u1ed9ng (V-ing) / b\u1ecb \u0111\u1ed9ng (V3/ed) / sau the first, so s\u00e1nh nh\u1ea5t (To-V).",
      level3_steps: "C\u00e2y c\u1ea7u th\u1ef1c hi\u1ec7n ch\u1ee9c n\u0103ng n\u1ed1i li\u1ec1n hai h\u00f2n \u0111\u1ea3o (ch\u1ee7 \u0111\u1ed9ng) => D\u00f9ng hi\u1ec7n t\u1ea1i ph\u00e2n t\u1eeb V-ing ('connecting').",
    },
    explanation: "C\u00e2y c\u1ea7u th\u1ef1c hi\u1ec7n ch\u1ee9c n\u0103ng n\u1ed1i li\u1ec1n hai h\u00f2n \u0111\u1ea3o (ch\u1ee7 \u0111\u1ed9ng) => D\u00f9ng hi\u1ec7n t\u1ea1i ph\u00e2n t\u1eeb V-ing ('connecting').",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 3 - M\u1ec7nh \u0111\u1ec1 quan h\u1ec7)",
  },
  {
    id: "Q-ENG-T03-18",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-03-menh-de-quan-he",
    topicName: "Tu\u1ea7n 3: \u0110\u1ea1i t\u1eeb quan h\u1ec7 & R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDungCao",
    type: "multiple_choice",
    content: "He showed us the old laboratory (18) _______ his team had conducted groundbreaking renewable energy experiments.",
    options: [
      { id: "A", content: "where" },
      { id: "B", content: "which" },
      { id: "C", content: "which in" },
      { id: "D", content: "that" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "Tr\u1ea1ng t\u1eeb quan h\u1ec7 'where' thay th\u1ebf cho c\u1ee5m tr\u1ea1ng t\u1eeb ch\u1ec9 n\u01a1i ch\u1ed1n: 'in the laboratory'.",
      level2_formula: "X\u00e9t danh t\u1eeb \u0111\u1ee9ng tr\u01b0\u1edbc (ng\u01b0\u1eddi hay v\u1eadt, c\u00f3 s\u1edf h\u1eefu hay n\u01a1i ch\u1ed1n) v\u00e0 x\u00e9t th\u1ec3 ch\u1ee7 \u0111\u1ed9ng (V-ing) / b\u1ecb \u0111\u1ed9ng (V3/ed) / sau the first, so s\u00e1nh nh\u1ea5t (To-V).",
      level3_steps: "V\u1ebf sau l\u00e0 m\u1ec7nh \u0111\u1ec1 \u0111\u1ea7y \u0111\u1ee7 'his team had conducted experiments [in that laboratory]' => D\u00f9ng tr\u1ea1ng t\u1eeb quan h\u1ec7 'where' (b\u1eb1ng 'in which').",
    },
    explanation: "V\u1ebf sau l\u00e0 m\u1ec7nh \u0111\u1ec1 \u0111\u1ea7y \u0111\u1ee7 'his team had conducted experiments [in that laboratory]' => D\u00f9ng tr\u1ea1ng t\u1eeb quan h\u1ec7 'where' (b\u1eb1ng 'in which').",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 3 - M\u1ec7nh \u0111\u1ec1 quan h\u1ec7)",
  },
  {
    id: "Q-ENG-T03-19",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-03-menh-de-quan-he",
    topicName: "Tu\u1ea7n 3: \u0110\u1ea1i t\u1eeb quan h\u1ec7 & R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDungCao",
    type: "multiple_choice",
    content: "Dr. Jane Goodall is the renowned scientist (19) _______ lifelong dedication to chimpanzee conservation inspired millions.",
    options: [
      { id: "A", content: "who" },
      { id: "B", content: "whose" },
      { id: "C", content: "whom" },
      { id: "D", content: "that" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "\u0110\u1ea1i t\u1eeb quan h\u1ec7 ch\u1ec9 s\u1edf h\u1eefu 'whose' \u0111\u1ee9ng tr\u01b0\u1edbc danh t\u1eeb 'lifelong dedication' (s\u1ef1 c\u1ed1ng hi\u1ebfn tr\u1ecdn \u0111\u1eddi c\u1ee7a b\u00e0).",
      level2_formula: "X\u00e9t danh t\u1eeb \u0111\u1ee9ng tr\u01b0\u1edbc (ng\u01b0\u1eddi hay v\u1eadt, c\u00f3 s\u1edf h\u1eefu hay n\u01a1i ch\u1ed1n) v\u00e0 x\u00e9t th\u1ec3 ch\u1ee7 \u0111\u1ed9ng (V-ing) / b\u1ecb \u0111\u1ed9ng (V3/ed) / sau the first, so s\u00e1nh nh\u1ea5t (To-V).",
      level3_steps: "'whose lifelong dedication' mang ngh\u0129a s\u1ef1 c\u1ed1ng hi\u1ebfn tr\u1ecdn \u0111\u1eddi c\u1ee7a nh\u00e0 khoa h\u1ecdc Jane Goodall => D\u00f9ng 'whose'.",
    },
    explanation: "'whose lifelong dedication' mang ngh\u0129a s\u1ef1 c\u1ed1ng hi\u1ebfn tr\u1ecdn \u0111\u1eddi c\u1ee7a nh\u00e0 khoa h\u1ecdc Jane Goodall => D\u00f9ng 'whose'.",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 3 - M\u1ec7nh \u0111\u1ec1 quan h\u1ec7)",
  },
  {
    id: "Q-ENG-T03-20",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-03-menh-de-quan-he",
    topicName: "Tu\u1ea7n 3: \u0110\u1ea1i t\u1eeb quan h\u1ec7 & R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDungCao",
    type: "multiple_choice",
    content: "She was the youngest female athlete (20) _______ a gold medal at the Asian Games that season.",
    options: [
      { id: "A", content: "to win" },
      { id: "B", content: "winning" },
      { id: "C", content: "won" },
      { id: "D", content: "wins" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "R\u00fat g\u1ecdn m\u1ec7nh \u0111\u1ec1 quan h\u1ec7 sau t\u00ednh t\u1eeb so s\u00e1nh nh\u1ea5t 'the youngest' d\u00f9ng 'To-infinitive': 'to win'.",
      level2_formula: "X\u00e9t danh t\u1eeb \u0111\u1ee9ng tr\u01b0\u1edbc (ng\u01b0\u1eddi hay v\u1eadt, c\u00f3 s\u1edf h\u1eefu hay n\u01a1i ch\u1ed1n) v\u00e0 x\u00e9t th\u1ec3 ch\u1ee7 \u0111\u1ed9ng (V-ing) / b\u1ecb \u0111\u1ed9ng (V3/ed) / sau the first, so s\u00e1nh nh\u1ea5t (To-V).",
      level3_steps: "C\u00f3 t\u1eeb ch\u1ec9 so s\u00e1nh nh\u1ea5t 'the youngest female athlete' n\u00ean m\u1ec7nh \u0111\u1ec1 quan h\u1ec7 r\u00fat g\u1ecdn b\u1eaft bu\u1ed9c d\u00f9ng 'to-V': 'to win'.",
    },
    explanation: "C\u00f3 t\u1eeb ch\u1ec9 so s\u00e1nh nh\u1ea5t 'the youngest female athlete' n\u00ean m\u1ec7nh \u0111\u1ec1 quan h\u1ec7 r\u00fat g\u1ecdn b\u1eaft bu\u1ed9c d\u00f9ng 'to-V': 'to win'.",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 3 - M\u1ec7nh \u0111\u1ec1 quan h\u1ec7)",
  },

  // ==========================================
  // TUẦN 4: ĐỘNG TỪ NGUYÊN MẪU & DANH ĐỘNG TỪ (30 CÂU)
  // Chuẩn hóa theo Kế hoạch ôn tập Tổ Tiếng Anh 12
  // ==========================================
  {
    id: "Q-ENG-T04-01",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
    topicName: "Tu\u1ea7n 4: \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu (Vo/To Vo) & Danh \u0111\u1ed9ng t\u1eeb (V-ing)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "TechNova Solutions is thrilled to invite undergraduate students to apply for our upcoming Summer Internship Program. We aim (1) _______ aspiring young minds with real-world exposure to software engineering. Candidates must be willing (2) _______ under pressure and collaborate effectively in multidisciplinary teams. We strictly avoid (3) _______ interns with menial administrative chores, ensuring an enriching learning journey.\n\nMark the letter A, B, C or D to indicate the best option for blank (1):",
    options: [
      { id: "A", content: "providing" },
      { id: "B", content: "to provide" },
      { id: "C", content: "provide" },
      { id: "D", content: "provided" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac: 'aim + to-V' (c\u00f3 m\u1ee5c ti\u00eau, h\u01b0\u1edbng t\u1edbi l\u00e0m g\u00ec).",
      level2_formula: "Quy t\u1eafc: V + to-V (decide, want, hope...), V + V-ing (avoid, enjoy, suggest...), Make/Let + O + Vo, v\u00e0 c\u00e1c tr\u01b0\u1eddng h\u1ee3p \u0111\u1ed5i ngh\u0129a (remember, stop, regret).",
      level3_steps: "\u0110\u1ed9ng t\u1eeb 'aim' \u0111i v\u1edbi \u0111\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu c\u00f3 to: 'aim to provide' (nh\u1eb1m cung c\u1ea5p/h\u01b0\u1edbng t\u1edbi vi\u1ec7c \u0111em l\u1ea1i).",
    },
    explanation: "\u0110\u1ed9ng t\u1eeb 'aim' \u0111i v\u1edbi \u0111\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu c\u00f3 to: 'aim to provide' (nh\u1eb1m cung c\u1ea5p/h\u01b0\u1edbng t\u1edbi vi\u1ec7c \u0111em l\u1ea1i).",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 4 - \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu & Danh \u0111\u1ed9ng t\u1eeb)",
  },
{
  "id": "Q-ENG-T03-21",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-03-menh-de-quan-he",
  "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "VanDung",
  "type": "multiple_choice",
  "content": "The Youth Innovation Club is hosting an interactive workshop _______ participants will learn how to design mobile apps for educational purposes.\n\nMark the letter A, B, C, or D to indicate the correct preposition and relative pronoun:",
  "options": [
    {
      "id": "A",
      "content": "in which"
    },
    {
      "id": "B",
      "content": "which"
    },
    {
      "id": "C",
      "content": "that"
    },
    {
      "id": "D",
      "content": "where which"
    }
  ],
  "correctAnswer": "A",
  "hints": {
    "level1_concept": "Giới từ đi kèm đại từ quan hệ: Trong văn cảnh trang trọng, khi danh từ chỉ sự kiện/hội thảo (workshop), ta dùng giới từ 'in' + 'which' để chỉ 'trong buổi hội thảo đó'.",
    "level2_formula": "Preposition + which/whom: workshop là danh từ chỉ vật -> dùng 'in which' (= where/during which). Đại từ 'that' tuyệt đối không đứng sau giới từ.",
    "level3_steps": "Khi thay thế cho danh từ chỉ sự kiện 'workshop', giới từ 'in' đi kèm đại từ quan hệ phải đứng trước đại từ đó, và đại từ 'that' tuyệt đối không đứng sau giới từ. Xét 4 phương án: in which, which, that, where which — em nghĩ cụm nào vừa giữ được giới từ 'in' vừa dùng đúng đại từ quan hệ cho danh từ chỉ vật?"
  },
  "explanation": "Cấu trúc giới từ đi với đại từ quan hệ:\n- 'participate in / learn in a workshop' -> khi đưa ra làm mệnh đề quan hệ, giới từ 'in' đứng trước đại từ 'which' (in which = nơi mà / trong đó).\n- 'that' không bao giờ đi sau giới từ.\n=> Đáp án đúng là A (in which).",
  "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
},
{
  "id": "Q-ENG-T03-22",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-03-menh-de-quan-he",
  "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "ThongHieu",
  "type": "multiple_choice",
  "content": "Eco-friendly tourists _______ national parks this summer are strongly requested to leave no plastic waste along the trekking trails.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
  "options": [
    {
      "id": "A",
      "content": "visited"
    },
    {
      "id": "B",
      "content": "visiting"
    },
    {
      "id": "C",
      "content": "to visit"
    },
    {
      "id": "D",
      "content": "who visited"
    }
  ],
  "correctAnswer": "B",
  "hints": {
    "level1_concept": "Rút gọn mệnh đề quan hệ ở thể chủ động bằng hiện tại phân từ (V-ing).",
    "level2_formula": "Mệnh đề gốc: 'tourists who visit national parks...' -> Rút gọn: Bỏ đại từ quan hệ và trợ động từ/to be, chuyển V thành V-ing.",
    "level3_steps": "Chủ ngữ 'tourists' thực hiện hành động 'đến thăm' một cách chủ động, nên mệnh đề quan hệ rút gọn dùng hiện tại phân từ. Xét 4 phương án: visited, visiting, to visit, who visited — em nghĩ dạng nào vừa là phân từ hiện tại vừa diễn tả hành động chủ động của du khách?"
  },
  "explanation": "Quy tắc rút gọn mệnh đề quan hệ thể chủ động:\n- Mệnh đề đầy đủ: 'tourists who visit national parks'\n- Khi rút gọn: bỏ đại từ quan hệ 'who', đổi động từ chủ động sang dạng V-ing -> 'visiting'.\n=> Đáp án đúng là B.",
  "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
},
{
  "id": "Q-ENG-T03-23",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-03-menh-de-quan-he",
  "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "ThongHieu",
  "type": "multiple_choice",
  "content": "All organic honey jars _______ by local beekeepers in Dong Thap province are certified to meet international safety standards.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
  "options": [
    {
      "id": "A",
      "content": "producing"
    },
    {
      "id": "B",
      "content": "produced"
    },
    {
      "id": "C",
      "content": "are produced"
    },
    {
      "id": "D",
      "content": "which produced"
    }
  ],
  "correctAnswer": "B",
  "hints": {
    "level1_concept": "Rút gọn mệnh đề quan hệ ở thể bị động bằng quá khứ phân từ (V-ed / V3).",
    "level2_formula": "Mệnh đề gốc: 'jars which are produced by...' -> Rút gọn bỏ 'which are', giữ lại phân từ 2 'produced'.",
    "level3_steps": "Chủ ngữ 'honey jars' không tự sản xuất mà được người nuôi ong sản xuất, nên mệnh đề quan hệ rút gọn dùng quá khứ phân từ. Xét 4 phương án: producing, produced, are produced, which produced — em nghĩ dạng nào diễn tả được ý bị động 'được sản xuất' mà vẫn rút gọn đúng mệnh đề?"
  },
  "explanation": "Rút gọn mệnh đề quan hệ dạng bị động:\n- Câu gốc: 'All organic honey jars which are produced by local beekeepers... are certified...'\n- Vì động từ chính của câu là 'are certified', phần mệnh đề quan hệ được rút gọn ở dạng bị động: lược bỏ 'which are', chỉ còn quá khứ phân từ 'produced'.\n=> Đáp án đúng là B.",
  "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
},
{
  "id": "Q-ENG-T03-24",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-03-menh-de-quan-he",
  "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "VanDung",
  "type": "multiple_choice",
  "content": "Professor Hoang was the first Vietnamese researcher _______ a prestigious scientific award in green technology.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
  "options": [
    {
      "id": "A",
      "content": "winning"
    },
    {
      "id": "B",
      "content": "won"
    },
    {
      "id": "C",
      "content": "to win"
    },
    {
      "id": "D",
      "content": "who win"
    }
  ],
  "correctAnswer": "C",
  "hints": {
    "level1_concept": "Rút gọn mệnh đề quan hệ bằng động từ nguyên mẫu có 'to' (to-infinitive).",
    "level2_formula": "Khi danh từ đứng trước có các từ hạn định chỉ số thứ tự (the first, the second, the last), the only, hoặc so sánh nhất (the most/the best) -> rút gọn bằng 'to + Vo'.",
    "level3_steps": "Trước chỗ trống có cụm 'the first Vietnamese researcher' — số thứ tự 'the first' là dấu hiệu của một dạng rút gọn đặc biệt. Xét 4 phương án: winning, won, to win, who win — em nghĩ sau 'the first' thì mệnh đề quan hệ rút gọn bằng dạng động từ nào?"
  },
  "explanation": "Quy tắc rút gọn mệnh đề quan hệ bằng to-infinitive:\n- Khi danh từ trước mệnh đề quan hệ đi cùng các từ chỉ thứ tự (the first, the second,... the last), 'the only', hoặc cấp so sánh nhất, mệnh đề quan hệ rút gọn về 'to + Vo' (hoặc 'to be V3' nếu bị động).\n- Ở đây là hành động chủ động 'win' -> 'to win'.\n=> Đáp án đúng là C.",
  "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
},
{
  "id": "Q-ENG-T03-25",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-03-menh-de-quan-he",
  "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "ThongHieu",
  "type": "multiple_choice",
  "content": "Students _______ science projects won first prize in the provincial competition will represent the school at the national contest.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
  "options": [
    {
      "id": "A",
      "content": "whom"
    },
    {
      "id": "B",
      "content": "whose"
    },
    {
      "id": "C",
      "content": "which"
    },
    {
      "id": "D",
      "content": "that"
    }
  ],
  "correctAnswer": "B",
  "hints": {
    "level1_concept": "Đại từ quan hệ chỉ sở hữu 'whose' dùng thay thế cho tính từ sở hữu hoặc sở hữu cách.",
    "level2_formula": "Cấu trúc: N (người/vật) + whose + N (vật thuộc sở hữu) + V.",
    "level3_steps": "Chỗ trống đứng giữa danh từ 'Students' và danh từ 'science projects', tức là cần một đại từ nối hai danh từ này bằng quan hệ sở hữu. Xét 4 phương án: whom (tân ngữ chỉ người), whose (sở hữu), which (chỉ vật), that (chủ ngữ/tân ngữ) — em nghĩ đại từ nào thể hiện được rằng các dự án khoa học thuộc về những học sinh đó?"
  },
  "explanation": "Đại từ quan hệ sở hữu 'whose':\n- Dùng để chỉ sự sở hữu: 'their science projects' -> 'whose science projects'.\n- Cấu trúc: Danh từ + whose + Danh từ + Động từ.\n=> Đáp án đúng là B (whose).",
  "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
},
{
  "id": "Q-ENG-T03-26",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-03-menh-de-quan-he",
  "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "ThongHieu",
  "type": "multiple_choice",
  "content": "Nguyen Sinh Sac High School has installed a modern rooftop solar energy system, _______ helps cut down power consumption by 35%.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
  "options": [
    {
      "id": "A",
      "content": "that"
    },
    {
      "id": "B",
      "content": "which"
    },
    {
      "id": "C",
      "content": "what"
    },
    {
      "id": "D",
      "content": "this"
    }
  ],
  "correctAnswer": "B",
  "hints": {
    "level1_concept": "Mệnh đề quan hệ không xác định có dấu phẩy đứng trước và thay thế cho toàn bộ mệnh đề phía trước.",
    "level2_formula": "Mệnh đề độc lập, + which + V: 'which' thay thế cho toàn bộ sự việc ở mệnh đề trước. 'that' tuyệt đối không đứng sau dấu phẩy.",
    "level3_steps": "Dấu phẩy đứng trước chỗ trống cho thấy đây là mệnh đề quan hệ không xác định, thay thế cho toàn bộ sự việc ở mệnh đề trước, và một đại từ quan hệ quen thuộc tuyệt đối không đứng sau dấu phẩy. Xét 4 phương án: that, which, what, this — em nghĩ đại từ nào có thể thay thế cho cả sự việc 'nhà trường lắp hệ thống điện mặt trời'?"
  },
  "explanation": "Đại từ 'which' thay thế cho cả mệnh đề:\n- Trong mệnh đề quan hệ không xác định (có dấu phẩy), 'which' có thể thay thế cho cả ý của mệnh đề đứng trước nó.\n- Chú ý: 'that' không bao giờ được dùng sau dấu phẩy trong mệnh đề quan hệ.\n=> Đáp án đúng là B (which).",
  "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
},
{
  "id": "Q-ENG-T03-27",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-03-menh-de-quan-he",
  "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "NhanBiet",
  "type": "multiple_choice",
  "content": "The school digital library, _______ students can access thousands of free e-books and past exam papers, is open 24/7.\n\nMark the letter A, B, C, or D to indicate the correct relative adverb:",
  "options": [
    {
      "id": "A",
      "content": "where"
    },
    {
      "id": "B",
      "content": "when"
    },
    {
      "id": "C",
      "content": "which"
    },
    {
      "id": "D",
      "content": "why"
    }
  ],
  "correctAnswer": "A",
  "hints": {
    "level1_concept": "Trạng từ quan hệ 'where' thay thế cho từ/cụm từ chỉ nơi chốn (in/at which).",
    "level2_formula": "N (place) + where + S + V: 'where' đóng vai trò trạng ngữ nơi chốn trong mệnh đề quan hệ.",
    "level3_steps": "'The school digital library' là danh từ chỉ nơi chốn, và vế sau 'students can access...' đã đủ chủ ngữ và vị ngữ, nên chỗ trống cần một trạng từ quan hệ chỉ nơi chốn. Xét 4 phương án: where, when, which, why — em nghĩ từ nào thay thế cho cụm 'tại thư viện đó'?"
  },
  "explanation": "Trạng từ quan hệ chỉ nơi chốn:\n- 'where' thay thế cho địa điểm nơi chốn (in the library), sau 'where' là một mệnh đề hoàn chỉnh (S + V + O: students can access thousands of free e-books).\n=> Đáp án đúng là A (where).",
  "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
},
{
  "id": "Q-ENG-T03-28",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-03-menh-de-quan-he",
  "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "NhanBiet",
  "type": "multiple_choice",
  "content": "May and June are usually the stressful months _______ twelfth-graders across the nation concentrate intensely on reviewing for their graduation exam.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
  "options": [
    {
      "id": "A",
      "content": "which"
    },
    {
      "id": "B",
      "content": "when"
    },
    {
      "id": "C",
      "content": "where"
    },
    {
      "id": "D",
      "content": "whose"
    }
  ],
  "correctAnswer": "B",
  "hints": {
    "level1_concept": "Trạng từ quan hệ 'when' thay thế cho danh từ chỉ thời gian (on/at/in which).",
    "level2_formula": "N (time) + when + S + V: 'when' làm trạng ngữ thời gian trong mệnh đề quan hệ.",
    "level3_steps": "'months' là danh từ chỉ thời gian, và vế sau là mệnh đề hoàn chỉnh diễn tả sự việc xảy ra trong khoảng thời gian đó, nên chỗ trống cần một trạng từ quan hệ chỉ thời gian. Xét 4 phương án: which, when, where, whose — em nghĩ từ nào thay thế cho cụm 'vào những tháng đó'?"
  },
  "explanation": "Trạng từ quan hệ chỉ thời gian:\n- 'the stressful months' chỉ mốc thời gian -> dùng trạng từ quan hệ 'when' (= in which) để liên kết.\n=> Đáp án đúng là B (when).",
  "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
},
{
  "id": "Q-ENG-T03-29",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-03-menh-de-quan-he",
  "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "ThongHieu",
  "type": "multiple_choice",
  "content": "Read the following flyer and mark the letter A, B, C or D to choose the correct relative pronoun:\n\n*DISCOVER GREEN LIVING EXPO 2026*\nJoin us at the municipal exhibition hall to explore smart home technologies (1) _______ reduce carbon footprints and save energy bill. Visitors will also meet environmental activists and join hands-on recycling workshops.",
  "options": [
    {
      "id": "A",
      "content": "who"
    },
    {
      "id": "B",
      "content": "that"
    },
    {
      "id": "C",
      "content": "whose"
    },
    {
      "id": "D",
      "content": "whom"
    }
  ],
  "correctAnswer": "B",
  "hints": {
    "level1_concept": "Đại từ quan hệ làm chủ ngữ thay thế cho danh từ chỉ sự vật/công nghệ.",
    "level2_formula": "N (thing) + which/that + V: 'technologies' là danh từ số nhiều chỉ đồ vật -> dùng 'that' hoặc 'which'.",
    "level3_steps": "Chỗ trống làm chủ ngữ của động từ 'reduce', thay thế cho danh từ số nhiều chỉ vật 'technologies'. Xét 4 phương án: who và whom thay thế cho người, whose chỉ sở hữu, that thay thế cho cả người lẫn vật làm chủ ngữ — em nghĩ trong 4 từ trên, từ nào vừa làm được chủ ngữ vừa thay thế được cho danh từ chỉ vật?"
  },
  "explanation": "Trong dạng bài đục lỗ quảng cáo:\n- 'smart home technologies' là danh từ chỉ vật làm tiền từ.\n- Vị trí (1) đóng vai trò chủ ngữ của động từ 'reduce' -> Cần đại từ quan hệ chỉ vật 'that' hoặc 'which'.\n=> Phương án B (that) là đáp án đúng.",
  "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
},
{
  "id": "Q-ENG-T03-30",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-03-menh-de-quan-he",
  "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "VanDung",
  "type": "multiple_choice",
  "content": "Read the announcement about English Speaking Contest 2026:\n\nAll video entries _______ by contestants must not exceed 3 minutes in duration and must adhere to copyright guidelines. The videos will be uploaded to the official school fanpage for public voting.\n\nMark the letter A, B, C or D to choose the best option:",
  "options": [
    {
      "id": "A",
      "content": "submitted"
    },
    {
      "id": "B",
      "content": "submitting"
    },
    {
      "id": "C",
      "content": "were submitted"
    },
    {
      "id": "D",
      "content": "to submit"
    }
  ],
  "correctAnswer": "A",
  "hints": {
    "level1_concept": "Rút gọn mệnh đề quan hệ dạng quá khứ phân từ trong câu có sẵn vị ngữ chính.",
    "level2_formula": "Câu đã có động từ chính là 'must not exceed'. Vì vậy động từ bổ nghĩa cho 'video entries' phải ở dạng phân từ rút gọn bị động.",
    "level3_steps": "Câu đã có động từ chính là 'must not exceed', nên cụm bổ nghĩa cho 'video entries' phải ở dạng phân từ rút gọn, và các bài dự thi 'được nộp' bởi thí sinh chứ không tự nộp. Xét 4 phương án: submitted, submitting, were submitted, to submit — em nghĩ dạng nào vừa là phân từ rút gọn vừa diễn tả ý bị động?"
  },
  "explanation": "Phân tích cấu trúc câu thông báo:\n- Chủ ngữ chính: 'All video entries'\n- Vị ngữ chính: 'must not exceed 3 minutes'\n- Chỗ trống là mệnh đề quan hệ rút gọn bổ nghĩa cho 'entries'. Vì bài dự thi được nộp bởi thí sinh (bị động: which are submitted by...), ta rút gọn thành quá khứ phân từ 'submitted'.\n=> Đáp án đúng là A.",
  "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
},
  {
    "id": "Q-ENG-T03-31",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-03-menh-de-quan-he",
    "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "The company ______ products are eco-friendly has gained a lot of customers.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "that"
      },
      {
        "id": "B",
        "content": "which"
      },
      {
        "id": "C",
        "content": "whose"
      },
      {
        "id": "D",
        "content": "where"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Đại từ quan hệ 'whose' diễn tả quan hệ sở hữu: danh từ đứng sau nó thuộc về danh từ đứng trước.",
      "level2_formula": "Cấu trúc: danh từ chỉ người/vật + whose + danh từ (của...). Sau 'whose' phải là một danh từ, không phải động từ.",
      "level3_steps": "Sau chỗ trống là danh từ 'products' (sản phẩm của công ty). Trong các từ 'that', 'which', 'whose', 'where': 'that' và 'which' thay cho danh từ làm chủ ngữ hoặc tân ngữ, 'where' chỉ nơi chốn, còn từ nào đứng trước một danh từ để diễn tả 'của...'?"
    },
    "explanation": "Đáp án C ('whose'): 'products' là danh từ chỉ vật sở hữu của 'The company', nên cần 'whose'. 'Which'/'that' không đi trước danh từ, 'where' chỉ nơi chốn.",
    "sourceDocTitle": "Nguồn: tiet-5-6.docx (Tuần 3 — Mệnh đề quan hệ)"
  },
  {
    "id": "Q-ENG-T03-32",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-03-menh-de-quan-he",
    "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "The car ______ was stolen last night was found abandoned in a parking lot.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "which"
      },
      {
        "id": "B",
        "content": "whom"
      },
      {
        "id": "C",
        "content": "who"
      },
      {
        "id": "D",
        "content": "whose"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Đại từ quan hệ 'which' thay cho danh từ chỉ vật và có thể làm chủ ngữ của mệnh đề quan hệ.",
      "level2_formula": "Khi sau chỗ trống là một động từ (mệnh đề thiếu chủ ngữ) và danh từ đứng trước chỉ vật, dùng 'which' (hoặc 'that').",
      "level3_steps": "Danh từ đứng trước là 'car' (vật), sau chỗ trống là động từ 'was stolen' — vị trí này cần một chủ ngữ. Trong các từ 'which', 'whom', 'who', 'whose': 'whom' làm tân ngữ chỉ người, 'who' làm chủ ngữ chỉ người, 'whose' chỉ sở hữu — từ nào vừa chỉ vật vừa làm chủ ngữ?"
    },
    "explanation": "Đáp án A ('which'): 'car' là vật, mệnh đề 'was stolen' thiếu chủ ngữ nên cần 'which'. 'Who'/'whom' chỉ dùng cho người, 'whose' chỉ sở hữu.",
    "sourceDocTitle": "Nguồn: tiet-5-6.docx (Tuần 3 — Mệnh đề quan hệ)"
  },
  {
    "id": "Q-ENG-T03-33",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-03-menh-de-quan-he",
    "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "The athlete ______ broke the world record had trained for years before achieving success.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "whom"
      },
      {
        "id": "B",
        "content": "who"
      },
      {
        "id": "C",
        "content": "which"
      },
      {
        "id": "D",
        "content": "whose"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "'Who' là đại từ quan hệ chỉ người, làm chủ ngữ hoặc tân ngữ trong mệnh đề quan hệ.",
      "level2_formula": "Khi danh từ đứng trước chỉ người và sau chỗ trống là động từ (mệnh đề thiếu chủ ngữ), dùng 'who'.",
      "level3_steps": "Danh từ đứng trước là 'athlete' (người), sau chỗ trống là động từ 'broke' — vị trí này cần chủ ngữ chỉ người. Trong các từ 'whom', 'who', 'which', 'whose': 'whom' làm tân ngữ chỉ người, 'which' chỉ vật, 'whose' chỉ sở hữu — từ nào làm chủ ngữ chỉ người?"
    },
    "explanation": "Đáp án B ('who'): 'athlete' là người và mệnh đề thiếu chủ ngữ ('broke the world record') nên dùng 'who'. 'Which' chỉ vật, 'whom' làm tân ngữ, 'whose' chỉ sở hữu.",
    "sourceDocTitle": "Nguồn: tiet-5-6.docx (Tuần 3 — Mệnh đề quan hệ)"
  },
  {
    "id": "Q-ENG-T03-34",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-03-menh-de-quan-he",
    "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "The movie ______ won the Oscar last year is based on a true story.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "where"
      },
      {
        "id": "B",
        "content": "when"
      },
      {
        "id": "C",
        "content": "who"
      },
      {
        "id": "D",
        "content": "that"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "'That' có thể thay cho danh từ chỉ người hoặc vật, làm chủ ngữ hoặc tân ngữ trong mệnh đề quan hệ xác định.",
      "level2_formula": "Sau 'that' làm chủ ngữ là một động từ; 'that' thường dùng khi mệnh đề quan hệ là thành phần bắt buộc của câu.",
      "level3_steps": "Danh từ đứng trước là 'movie' (vật), sau chỗ trống là động từ 'won' — vị trí này cần chủ ngữ chỉ vật. Trong các từ 'where', 'when', 'who', 'that': 'where' chỉ nơi chốn, 'when' chỉ thời gian, 'who' chỉ người — từ nào thay cho vật làm chủ ngữ?"
    },
    "explanation": "Đáp án D ('that'): 'movie' là vật, mệnh đề thiếu chủ ngữ ('won the Oscar') nên dùng 'that' (cũng có thể dùng 'which'). 'Where'/'when' chỉ nơi chốn/thời gian, 'who' chỉ người.",
    "sourceDocTitle": "Nguồn: tiet-5-6.docx (Tuần 3 — Mệnh đề quan hệ)"
  },
  {
    "id": "Q-ENG-T03-35",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-03-menh-de-quan-he",
    "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "The restaurant ______ we had dinner last night serves amazing seafood.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "which"
      },
      {
        "id": "B",
        "content": "where"
      },
      {
        "id": "C",
        "content": "that"
      },
      {
        "id": "D",
        "content": "All are correct"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "'Where' là trạng từ quan hệ chỉ nơi chốn, thay cho cụm 'at/in + danh từ chỉ nơi chốn'.",
      "level2_formula": "Khi trong mệnh đề quan hệ đã có đủ chủ ngữ và động từ, chỉ thiếu trạng ngữ chỉ nơi chốn (không có giới từ 'at'/'in' đi kèm), dùng 'where'.",
      "level3_steps": "Danh từ đứng trước là 'restaurant' (nơi chốn); trong mệnh đề đã có chủ ngữ 'we' và động từ 'had dinner', không có giới từ 'at' — nghĩa là 'ăn tối tại nhà hàng đó'. Trong các từ 'which', 'where', 'that', 'All are correct': 'which' và 'that' cần làm chủ ngữ hoặc tân ngữ, mà ở đây chủ ngữ và tân ngữ đã đủ — từ nào thay cho cả cụm trạng ngữ chỉ nơi chốn?"
    },
    "explanation": "Đáp án B ('where'): mệnh đề đã đủ chủ ngữ 'we' và tân ngữ, chỉ thiếu trạng ngữ nơi chốn nên dùng 'where' (= at which). 'Which'/'that' không làm trạng ngữ chỉ nơi chốn khi không có giới từ đi kèm.",
    "sourceDocTitle": "Nguồn: tiet-5-6.docx (Tuần 3 — Mệnh đề quan hệ)"
  },
  {
    "id": "Q-ENG-T03-36",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-03-menh-de-quan-he",
    "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "The restaurant ______ we had dinner at last night serves amazing seafood.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "which"
      },
      {
        "id": "B",
        "content": "where"
      },
      {
        "id": "C",
        "content": "whose"
      },
      {
        "id": "D",
        "content": "when"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Khi giới từ bị đẩy xuống cuối mệnh đề quan hệ ('... at'), đại từ quan hệ đứng trước phải là 'which' (vật) hoặc 'whom' (người).",
      "level2_formula": "Cấu trúc: danh từ chỉ nơi chốn/vật + which + S + V + giới từ (at/in/on...) ở cuối mệnh đề.",
      "level3_steps": "Danh từ đứng trước là 'restaurant', trong mệnh đề có chủ ngữ 'we', động từ 'had dinner' và giới từ 'at' ở cuối — chỗ trống là tân ngữ của giới từ 'at'. Trong các từ 'which', 'where', 'whose', 'when': 'where' không đi với giới từ 'at' ở cuối, 'whose' chỉ sở hữu, 'when' chỉ thời gian — từ nào làm tân ngữ của 'at' và chỉ vật/nơi chốn?"
    },
    "explanation": "Đáp án A ('which'): giới từ 'at' ở cuối mệnh đề cần tân ngữ là 'which' (the restaurant at which we had dinner). 'Where' không dùng khi đã có 'at', 'whose' chỉ sở hữu, 'when' chỉ thời gian.",
    "sourceDocTitle": "Nguồn: tiet-5-6.docx (Tuần 3 — Mệnh đề quan hệ)"
  },
  {
    "id": "Q-ENG-T03-37",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-03-menh-de-quan-he",
    "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "The restaurant ______ serves amazing seafood is always fully booked on weekends.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "where"
      },
      {
        "id": "B",
        "content": "which"
      },
      {
        "id": "C",
        "content": "that"
      },
      {
        "id": "D",
        "content": "Both B and C are correct"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "'Which' và 'that' đều có thể thay cho danh từ chỉ vật làm chủ ngữ trong mệnh đề quan hệ xác định.",
      "level2_formula": "Khi danh từ đứng trước chỉ vật và sau chỗ trống là động từ (mệnh đề thiếu chủ ngữ), cả 'which' và 'that' đều đúng.",
      "level3_steps": "Danh từ đứng trước là 'restaurant' (vật), sau chỗ trống là động từ 'serves' — vị trí này cần chủ ngữ chỉ vật. Trong các từ 'where', 'which', 'that', 'Both B and C are correct': 'where' chỉ nơi chốn, còn 'which' và 'that' đều thay được cho vật làm chủ ngữ — lựa chọn nào ghi nhận cả hai đều đúng?"
    },
    "explanation": "Đáp án D ('Both B and C are correct'): 'restaurant' là vật, mệnh đề thiếu chủ ngữ nên cả 'which' và 'that' đều đúng. 'Where' chỉ nơi chốn, không làm chủ ngữ.",
    "sourceDocTitle": "Nguồn: tiet-5-6.docx (Tuần 3 — Mệnh đề quan hệ)"
  },
  {
    "id": "Q-ENG-T03-38",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-03-menh-de-quan-he",
    "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "The book ______ was so interesting that I couldn’t put it down.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "that I borrowed from the library"
      },
      {
        "id": "B",
        "content": "from that I borrowed the library"
      },
      {
        "id": "C",
        "content": "from which I borrowed the library"
      },
      {
        "id": "D",
        "content": "which I borrowed the library"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Mệnh đề quan hệ có thể có đủ chủ ngữ và động từ riêng; khi đó đại từ quan hệ làm tân ngữ và có thể là 'that', 'which' (vật) hoặc 'whom'/'who' (người).",
      "level2_formula": "Sau danh từ 'book' cần một mệnh đề quan hệ đầy đủ: đại từ + chủ ngữ 'I' + động từ 'borrowed' + 'from the library'.",
      "level3_steps": "Chỗ trống nằm giữa danh từ 'book' và mệnh đề 'I borrowed...' — cần một đại từ quan hệ làm tân ngữ, đi với cụm 'from the library'. Trong các lựa chọn: 'that I borrowed from the library' (đầy đủ chủ ngữ + động từ + giới từ), 'from that I borrowed the library' (thừa giới từ 'from' ở đầu, thiếu tân ngữ), 'from which I borrowed the library' và 'which I borrowed the library' (đều thiếu giới từ 'from' trước 'the library') — lựa chọn nào có đủ chủ ngữ, động từ và giới từ đúng chỗ?"
    },
    "explanation": "Đáp án A ('that I borrowed from the library'): mệnh đề quan hệ đầy đủ 'that I borrowed from the library' bổ nghĩa cho 'book'. Các lựa chọn còn lại đặt sai giới từ 'from' hoặc thiếu nó trước 'the library'.",
    "sourceDocTitle": "Nguồn: tiet-5-6.docx (Tuần 3 — Mệnh đề quan hệ)"
  },
  {
    "id": "Q-ENG-T03-39",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-03-menh-de-quan-he",
    "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "The woman ______ we met at the conference is an expert in artificial intelligence.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "whose"
      },
      {
        "id": "B",
        "content": "whom"
      },
      {
        "id": "C",
        "content": "that"
      },
      {
        "id": "D",
        "content": "Both B and C are correct"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "'Whom' và 'that' đều có thể làm tân ngữ chỉ người trong mệnh đề quan hệ xác định.",
      "level2_formula": "Khi danh từ đứng trước chỉ người và trong mệnh đề đã có chủ ngữ ('we') + động từ ('met'), chỗ trống là tân ngữ — dùng 'whom' hoặc 'that'.",
      "level3_steps": "Danh từ đứng trước là 'woman' (người); trong mệnh đề đã có chủ ngữ 'we' và động từ 'met' nên chỗ trống là tân ngữ chỉ người. Trong các từ 'whose', 'whom', 'that', 'Both B and C are correct': 'whose' chỉ sở hữu, còn 'whom' và 'that' đều làm được tân ngữ chỉ người — lựa chọn nào ghi nhận cả hai đều đúng?"
    },
    "explanation": "Đáp án D ('Both B and C are correct'): 'woman' là người, mệnh đề đã đủ chủ ngữ và động từ nên 'whom' và 'that' đều làm tân ngữ được. 'Whose' chỉ sở hữu.",
    "sourceDocTitle": "Nguồn: tiet-5-6.docx (Tuần 3 — Mệnh đề quan hệ)"
  },
  {
    "id": "Q-ENG-T03-40",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-03-menh-de-quan-he",
    "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "I will never forget the day ______ I received my university acceptance letter.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "where"
      },
      {
        "id": "B",
        "content": "when"
      },
      {
        "id": "C",
        "content": "which"
      },
      {
        "id": "D",
        "content": "that"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "'When' là trạng từ quan hệ chỉ thời gian, thay cho cụm 'on/in + danh từ chỉ thời gian'.",
      "level2_formula": "Sau các danh từ chỉ thời gian như 'day', 'time', 'moment' thường dùng 'when' để mở mệnh đề quan hệ.",
      "level3_steps": "Danh từ đứng trước là 'day' (thời gian); trong mệnh đề đã có chủ ngữ 'I' và động từ 'received'. Trong các từ 'where', 'when', 'which', 'that': 'where' chỉ nơi chốn, 'which'/'that' cần làm chủ ngữ hoặc tân ngữ mà ở đây đã đủ — từ nào chỉ thời gian và thay cho cụm 'on that day'?"
    },
    "explanation": "Đáp án B ('when'): 'the day' là danh từ chỉ thời gian, mệnh đề đã đủ chủ ngữ và động từ nên dùng 'when'. 'Where' chỉ nơi chốn, 'which'/'that' không làm trạng ngữ thời gian.",
    "sourceDocTitle": "Nguồn: tiet-5-6.docx (Tuần 3 — Mệnh đề quan hệ)"
  },
  {
    "id": "Q-ENG-T03-41",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-03-menh-de-quan-he",
    "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "I don’t understand the reason ______ he ignored my messages yesterday.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "why"
      },
      {
        "id": "B",
        "content": "where"
      },
      {
        "id": "C",
        "content": "which"
      },
      {
        "id": "D",
        "content": "whose"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "'Why' là trạng từ quan hệ chỉ lý do, dùng sau danh từ 'reason'.",
      "level2_formula": "Cấu trúc cố định: the reason + why + S + V (lý do mà...).",
      "level3_steps": "Danh từ đứng trước là 'reason' (lý do); trong mệnh đề đã có chủ ngữ 'he' và động từ 'ignored'. Trong các từ 'why', 'where', 'which', 'whose': 'where' chỉ nơi chốn, 'which' thay cho vật làm chủ ngữ/tân ngữ, 'whose' chỉ sở hữu — từ nào đi sau 'reason' để hỏi lý do?"
    },
    "explanation": "Đáp án A ('why'): cụm cố định 'the reason why' (lý do mà...). 'Where' chỉ nơi chốn, 'which' chỉ vật, 'whose' chỉ sở hữu.",
    "sourceDocTitle": "Nguồn: tiet-5-6.docx (Tuần 3 — Mệnh đề quan hệ)"
  },
  {
    "id": "Q-ENG-T03-42",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-03-menh-de-quan-he",
    "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "The museum ______ we visited last weekend had an amazing collection of ancient artifacts.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "where"
      },
      {
        "id": "B",
        "content": "in which"
      },
      {
        "id": "C",
        "content": "which"
      },
      {
        "id": "D",
        "content": "in where"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "'Which' thay cho danh từ chỉ vật/nơi chốn làm tân ngữ khi trong mệnh đề đã có chủ ngữ và động từ.",
      "level2_formula": "Khi động từ trong mệnh đề ('visited') còn thiếu tân ngữ, chỗ trống là tân ngữ — dùng 'which' (vật), không dùng 'where'.",
      "level3_steps": "Danh từ đứng trước là 'museum'; trong mệnh đề có chủ ngữ 'we' và động từ 'visited' — động từ 'visit' cần tân ngữ (thăm cái gì). Trong các từ 'where', 'in which', 'which', 'in where': 'where' và 'in where' làm trạng ngữ nơi chốn, 'in which' cần đi với động từ không cần tân ngữ trực tiếp — từ nào làm tân ngữ trực tiếp của 'visited'?"
    },
    "explanation": "Đáp án C ('which'): 'visited' là ngoại động từ cần tân ngữ nên dùng 'which' làm tân ngữ. 'Where' chỉ nơi chốn, 'in which' thừa giới từ 'in', 'in where' sai ngữ pháp.",
    "sourceDocTitle": "Nguồn: tiet-5-6.docx (Tuần 3 — Mệnh đề quan hệ)"
  },
  {
    "id": "Q-ENG-T03-43",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-03-menh-de-quan-he",
    "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "The actor with ______ I had a chance to take a photo is incredibly talented.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "which"
      },
      {
        "id": "B",
        "content": "whose"
      },
      {
        "id": "C",
        "content": "who"
      },
      {
        "id": "D",
        "content": "whom"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Sau giới từ (with, to, for, about...) trong mệnh đề quan hệ phải dùng đại từ tân ngữ: 'whom' (người) hoặc 'which' (vật).",
      "level2_formula": "Cấu trúc: giới từ + whom/which + S + V. Không dùng 'who' sau giới từ trong văn phong chuẩn.",
      "level3_steps": "Ngay trước chỗ trống là giới từ 'with' — sau giới từ cần một đại từ làm tân ngữ. Danh từ chỉ người là 'actor'. Trong các từ 'which', 'whose', 'who', 'whom': 'which' chỉ vật, 'whose' chỉ sở hữu, 'who' làm chủ ngữ — từ nào là dạng tân ngữ chỉ người và đứng được sau giới từ?"
    },
    "explanation": "Đáp án D ('whom'): sau giới từ 'with' phải dùng dạng tân ngữ 'whom' (người). 'Which' chỉ vật, 'whose' chỉ sở hữu, 'who' là dạng chủ ngữ.",
    "sourceDocTitle": "Nguồn: tiet-5-6.docx (Tuần 3 — Mệnh đề quan hệ)"
  },
  {
    "id": "Q-ENG-T03-44",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-03-menh-de-quan-he",
    "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "The novel ______ the movie is based was written over 50 years ago.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "which"
      },
      {
        "id": "B",
        "content": "on which"
      },
      {
        "id": "C",
        "content": "from which"
      },
      {
        "id": "D",
        "content": "that"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Cụm 'be based on' (dựa trên) khi đưa vào mệnh đề quan hệ sẽ thành 'on which' (giới từ + which).",
      "level2_formula": "Cấu trúc: danh từ + on which + S + V (khi động từ trong mệnh đề đi với giới từ 'on').",
      "level3_steps": "Động từ 'based' luôn đi với giới từ 'on' ('be based on' = dựa trên). Trong mệnh đề, chủ ngữ là 'the movie' và động từ là 'is based'. Trong các từ 'which', 'on which', 'from which', 'that': từ nào giữ được giới từ 'on' đi với 'based' và thay cho danh từ 'novel'?"
    },
    "explanation": "Đáp án B ('on which'): 'the movie is based on the novel' → mệnh đề quan hệ dùng 'on which' để giữ giới từ 'on' của 'based on'. 'Which'/'that' thiếu giới từ, 'from which' sai giới từ.",
    "sourceDocTitle": "Nguồn: tiet-5-6.docx (Tuần 3 — Mệnh đề quan hệ)"
  },
  {
    "id": "Q-ENG-T03-45",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-03-menh-de-quan-he",
    "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "Taylor Swift, ______ millions of fans adore, has won multiple Grammy Awards.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "that"
      },
      {
        "id": "B",
        "content": "whose"
      },
      {
        "id": "C",
        "content": "whom"
      },
      {
        "id": "D",
        "content": "which"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Trong mệnh đề quan hệ không xác định (sau dấu phẩy), không dùng 'that'; tân ngữ chỉ người dùng 'whom'.",
      "level2_formula": "Khi mệnh đề đã có chủ ngữ ('millions of fans') và động từ ('adore'), chỗ trống là tân ngữ chỉ người — dùng 'whom'.",
      "level3_steps": "Trước chỗ trống có dấu phẩy (mệnh đề không xác định), danh từ là 'Taylor Swift' (người); trong mệnh đề đã có chủ ngữ 'millions of fans' và động từ 'adore'. Trong các từ 'that', 'whose', 'whom', 'which': 'that' không dùng sau dấu phẩy, 'whose' chỉ sở hữu, 'which' chỉ vật — từ nào làm tân ngữ chỉ người?"
    },
    "explanation": "Đáp án C ('whom'): mệnh đề không xác định nên không dùng 'that'; 'adore' cần tân ngữ chỉ người nên dùng 'whom'. 'Whose' chỉ sở hữu, 'which' chỉ vật.",
    "sourceDocTitle": "Nguồn: tiet-5-6.docx (Tuần 3 — Mệnh đề quan hệ)"
  },
  {
    "id": "Q-ENG-T03-46",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-03-menh-de-quan-he",
    "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "Paris, ______, is one of the most visited cities in the world.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "is the capital of France"
      },
      {
        "id": "B",
        "content": "which was the capital of France"
      },
      {
        "id": "C",
        "content": "where is the capital of France"
      },
      {
        "id": "D",
        "content": "the capital of France"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Cụm danh từ đồng vị (appositive) đứng giữa hai dấu phẩy để giải thích thêm cho danh từ đứng trước, không có động từ riêng.",
      "level2_formula": "Sau 'Paris,' cần một cụm danh từ ('the capital of France'), không phải mệnh đề có động từ chia thì — vì câu đã có động từ chính 'is'.",
      "level3_steps": "Câu đã có chủ ngữ 'Paris' và động từ chính 'is' ở cuối; giữa hai dấu phẩy chỉ cần một cụm giải thích 'Paris là gì'. Trong các lựa chọn: 'is the capital of France' (thừa động từ 'is'), 'which was the capital of France' (mệnh đề nhưng dùng 'was' — Paris vẫn là thủ đô), 'where is the capital of France' (sai cấu trúc), 'the capital of France' (cụm danh từ) — lựa chọn nào chỉ là cụm danh từ, không thêm động từ?"
    },
    "explanation": "Đáp án D ('the capital of France'): đây là cụm danh từ đồng vị giải thích cho 'Paris'. Các lựa chọn còn lại thêm động từ 'is'/'was' làm câu thừa vị ngữ, hoặc sai cấu trúc.",
    "sourceDocTitle": "Nguồn: tiet-5-6.docx (Tuần 3 — Mệnh đề quan hệ)"
  },
  {
    "id": "Q-ENG-T03-47",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-03-menh-de-quan-he",
    "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "You’ll get to find great literature, meet fellow scribblers and build a writing habit, (35) ____ your writing journey to the next level.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "that take"
      },
      {
        "id": "B",
        "content": "that takes"
      },
      {
        "id": "C",
        "content": "which takes"
      },
      {
        "id": "D",
        "content": "which take"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Mệnh đề quan hệ không xác định: sau dấu phẩy phải dùng 'which' (không dùng 'that'), và động từ trong mệnh đề phải hòa hợp với chủ ngữ số ít.",
      "level2_formula": "Cấu trúc: dấu phẩy + which + động từ số ít (which takes...). 'Which' thay cho cả ý trước đó, và 'takes' hòa hợp với chủ ngữ số ít.",
      "level3_steps": "Chỗ trống đứng sau dấu phẩy nên cần một đại từ quan hệ không xác định, và động từ phải chia số ít. Trong các cụm 'that take', 'that takes', 'which takes', 'which take': 'that take' và 'which take' dùng động từ số nhiều, còn 'that' và 'which' thì từ nào được dùng sau dấu phẩy trong mệnh đề quan hệ không xác định?"
    },
    "explanation": "Đáp án C ('which takes'): mệnh đề quan hệ không xác định sau dấu phẩy dùng 'which', không dùng 'that', và động từ 'takes' chia số ít. 'That take' và 'that takes' sai vì 'that' không dùng sau dấu phẩy; 'which take' sai vì động từ số nhiều không hòa hợp.",
    "sourceDocTitle": "Nguồn: tiet-7-8.docx (PRACTICE — Tiết 7, 8)"
  },
  {
    "id": "Q-ENG-T03-48",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-03-menh-de-quan-he",
    "topicName": "Tuần 3: Đại từ quan hệ & Rút gọn mệnh đề quan hệ",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Our flexible classes, (44) _______ online and in person, allow you to learn at your own pace.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "which offered"
      },
      {
        "id": "B",
        "content": "are offered"
      },
      {
        "id": "C",
        "content": "offering"
      },
      {
        "id": "D",
        "content": "offered"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Rút gọn mệnh đề quan hệ bị động: mệnh đề 'which are offered' có thể rút gọn thành phân từ quá khứ (V-ed) đứng sau danh từ.",
      "level2_formula": "Cấu trúc: danh từ + phân từ quá khứ (classes, offered online and in person — các lớp học được tổ chức trực tuyến và trực tiếp). Dạng bị động vì lớp học 'được tổ chức', không tự tổ chức.",
      "level3_steps": "Chỗ trống đứng sau dấu phẩy, bổ nghĩa cho 'classes', và các lớp học 'được tổ chức' nên cần dạng bị động rút gọn. Trong các cụm 'which offered', 'are offered', 'offering', 'offered': 'which offered' thiếu trợ động từ, 'are offered' là động từ đầy đủ không đứng sau dấu phẩy trong cấu trúc này, 'offering' là dạng chủ động — dạng nào là phân từ quá khứ diễn tả nghĩa bị động?"
    },
    "explanation": "Đáp án D ('offered'): dạng rút gọn bị động của 'which are offered', nghĩa là 'các lớp học được tổ chức trực tuyến và trực tiếp'. 'Which offered' thiếu trợ động từ; 'are offered' không dùng được sau dấu phẩy ở vị trí bổ nghĩa; 'offering' là dạng chủ động, sai nghĩa.",
    "sourceDocTitle": "Nguồn: tiet-7-8.docx (PRACTICE — Tiết 7, 8)"
  },


  {
    id: "Q-ENG-T04-02",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
    topicName: "Tu\u1ea7n 4: \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu (Vo/To Vo) & Danh \u0111\u1ed9ng t\u1eeb (V-ing)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Candidates must be willing (2) _______ under pressure and collaborate effectively in multidisciplinary teams.\n\nMark the letter A, B, C or D to indicate the best option for blank (2):",
    options: [
      { id: "A", content: "working" },
      { id: "B", content: "to work" },
      { id: "C", content: "work" },
      { id: "D", content: "worked" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac t\u00ednh t\u1eeb: 'be willing + to-V' (s\u1eb5n s\u00e0ng l\u00e0m vi\u1ec7c g\u00ec).",
      level2_formula: "Quy t\u1eafc: V + to-V (decide, want, hope...), V + V-ing (avoid, enjoy, suggest...), Make/Let + O + Vo, v\u00e0 c\u00e1c tr\u01b0\u1eddng h\u1ee3p \u0111\u1ed5i ngh\u0129a (remember, stop, regret).",
      level3_steps: "Sau t\u00ednh t\u1eeb 'willing' l\u00e0 \u0111\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu c\u00f3 'to': 'be willing to work under pressure'.",
    },
    explanation: "Sau t\u00ednh t\u1eeb 'willing' l\u00e0 \u0111\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu c\u00f3 'to': 'be willing to work under pressure'.",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 4 - \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu & Danh \u0111\u1ed9ng t\u1eeb)",
  },
  {
    id: "Q-ENG-T04-03",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
    topicName: "Tu\u1ea7n 4: \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu (Vo/To Vo) & Danh \u0111\u1ed9ng t\u1eeb (V-ing)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "We strictly avoid (3) _______ interns with menial administrative chores, ensuring an enriching journey.\n\nMark the letter A, B, C or D to indicate the best option for blank (3):",
    options: [
      { id: "A", content: "burdening" },
      { id: "B", content: "to burden" },
      { id: "C", content: "burden" },
      { id: "D", content: "burdened" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac: 'avoid + V-ing' (tr\u00e1nh l\u00e0m vi\u1ec7c g\u00ec).",
      level2_formula: "Quy t\u1eafc: V + to-V (decide, want, hope...), V + V-ing (avoid, enjoy, suggest...), Make/Let + O + Vo, v\u00e0 c\u00e1c tr\u01b0\u1eddng h\u1ee3p \u0111\u1ed5i ngh\u0129a (remember, stop, regret).",
      level3_steps: "\u0110\u1ed9ng t\u1eeb 'avoid' b\u1eaft bu\u1ed9c \u0111i k\u00e8m v\u1edbi danh \u0111\u1ed9ng t\u1eeb (Gerund V-ing): 'avoid burdening' (tr\u00e1nh ch\u1ea5t g\u00e1nh n\u1eb7ng l\u00ean).",
    },
    explanation: "\u0110\u1ed9ng t\u1eeb 'avoid' b\u1eaft bu\u1ed9c \u0111i k\u00e8m v\u1edbi danh \u0111\u1ed9ng t\u1eeb (Gerund V-ing): 'avoid burdening' (tr\u00e1nh ch\u1ea5t g\u00e1nh n\u1eb7ng l\u00ean).",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 4 - \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu & Danh \u0111\u1ed9ng t\u1eeb)",
  },
  {
    id: "Q-ENG-T04-04",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
    topicName: "Tu\u1ea7n 4: \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu (Vo/To Vo) & Danh \u0111\u1ed9ng t\u1eeb (V-ing)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Are you finding it hard to unplug from your smartphone in the evening? Health specialists suggest (4) _______ screen time at least one hour before bedtime. Many students tend (5) _______ late at night checking notifications, which impairs sleep quality. You should practice (6) _______ digital devices outside your bedroom to develop sound rest patterns.\n\nMark the letter A, B, C or D to indicate the best option for blank (4):",
    options: [
      { id: "A", content: "to limit" },
      { id: "B", content: "limiting" },
      { id: "C", content: "limit" },
      { id: "D", content: "limited" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac: 'suggest + V-ing' (g\u1ee3i \u00fd, \u0111\u1ec1 xu\u1ea5t l\u00e0m g\u00ec).",
      level2_formula: "Quy t\u1eafc: V + to-V (decide, want, hope...), V + V-ing (avoid, enjoy, suggest...), Make/Let + O + Vo, v\u00e0 c\u00e1c tr\u01b0\u1eddng h\u1ee3p \u0111\u1ed5i ngh\u0129a (remember, stop, regret).",
      level3_steps: "Sau \u0111\u1ed9ng t\u1eeb 'suggest' (khi kh\u00f4ng c\u00f3 m\u1ec7nh \u0111\u1ec1 that) ta d\u00f9ng danh \u0111\u1ed9ng t\u1eeb V-ing: 'suggest limiting' (khuy\u00ean n\u00ean h\u1ea1n ch\u1ebf).",
    },
    explanation: "Sau \u0111\u1ed9ng t\u1eeb 'suggest' (khi kh\u00f4ng c\u00f3 m\u1ec7nh \u0111\u1ec1 that) ta d\u00f9ng danh \u0111\u1ed9ng t\u1eeb V-ing: 'suggest limiting' (khuy\u00ean n\u00ean h\u1ea1n ch\u1ebf).",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 4 - \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu & Danh \u0111\u1ed9ng t\u1eeb)",
  },
  {
    id: "Q-ENG-T04-05",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
    topicName: "Tu\u1ea7n 4: \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu (Vo/To Vo) & Danh \u0111\u1ed9ng t\u1eeb (V-ing)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Many students tend (5) _______ late at night checking notifications, which impairs sleep quality.\n\nMark the letter A, B, C or D to indicate the best option for blank (5):",
    options: [
      { id: "A", content: "staying up" },
      { id: "B", content: "to stay up" },
      { id: "C", content: "stay up" },
      { id: "D", content: "stayed up" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac: 'tend + to-V' (c\u00f3 xu h\u01b0\u1edbng l\u00e0m g\u00ec).",
      level2_formula: "Quy t\u1eafc: V + to-V (decide, want, hope...), V + V-ing (avoid, enjoy, suggest...), Make/Let + O + Vo, v\u00e0 c\u00e1c tr\u01b0\u1eddng h\u1ee3p \u0111\u1ed5i ngh\u0129a (remember, stop, regret).",
      level3_steps: "Sau \u0111\u1ed9ng t\u1eeb 'tend' l\u00e0 \u0111\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu c\u00f3 to: 'tend to stay up late' (c\u00f3 xu h\u01b0\u1edbng th\u1ee9c khuya).",
    },
    explanation: "Sau \u0111\u1ed9ng t\u1eeb 'tend' l\u00e0 \u0111\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu c\u00f3 to: 'tend to stay up late' (c\u00f3 xu h\u01b0\u1edbng th\u1ee9c khuya).",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 4 - \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu & Danh \u0111\u1ed9ng t\u1eeb)",
  },
  {
    id: "Q-ENG-T04-06",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
    topicName: "Tu\u1ea7n 4: \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu (Vo/To Vo) & Danh \u0111\u1ed9ng t\u1eeb (V-ing)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "You should practice (6) _______ digital devices outside your bedroom to develop sound rest patterns.\n\nMark the letter A, B, C or D to indicate the best option for blank (6):",
    options: [
      { id: "A", content: "leaving" },
      { id: "B", content: "to leave" },
      { id: "C", content: "leave" },
      { id: "D", content: "left" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac: 'practice + V-ing' (luy\u1ec7n t\u1eadp, r\u00e8n th\u00f3i quen l\u00e0m g\u00ec).",
      level2_formula: "Quy t\u1eafc: V + to-V (decide, want, hope...), V + V-ing (avoid, enjoy, suggest...), Make/Let + O + Vo, v\u00e0 c\u00e1c tr\u01b0\u1eddng h\u1ee3p \u0111\u1ed5i ngh\u0129a (remember, stop, regret).",
      level3_steps: "\u0110\u1ed9ng t\u1eeb 'practice' \u0111i v\u1edbi danh \u0111\u1ed9ng t\u1eeb V-ing: 'practice leaving digital devices' (t\u1eadp th\u00f3i quen \u0111\u1ec3 thi\u1ebft b\u1ecb \u0111i\u1ec7n t\u1eed b\u00ean ngo\u00e0i).",
    },
    explanation: "\u0110\u1ed9ng t\u1eeb 'practice' \u0111i v\u1edbi danh \u0111\u1ed9ng t\u1eeb V-ing: 'practice leaving digital devices' (t\u1eadp th\u00f3i quen \u0111\u1ec3 thi\u1ebft b\u1ecb \u0111i\u1ec7n t\u1eed b\u00ean ngo\u00e0i).",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 4 - \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu & Danh \u0111\u1ed9ng t\u1eeb)",
  },
  {
    id: "Q-ENG-T04-07",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
    topicName: "Tu\u1ea7n 4: \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu (Vo/To Vo) & Danh \u0111\u1ed9ng t\u1eeb (V-ing)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "The Youth Union has decided (7) _______ a monthly environmental cleanup along the coastal shores. Local authorities encourage all residents (8) _______ in sorting plastic waste. We look forward to (9) _______ our beaches clean, safe, and beautiful for generations to come.\n\nMark the letter A, B, C or D to indicate the best option for blank (7):",
    options: [
      { id: "A", content: "launching" },
      { id: "B", content: "to launch" },
      { id: "C", content: "launch" },
      { id: "D", content: "launched" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac: 'decide + to-V' (quy\u1ebft \u0111\u1ecbnh l\u00e0m g\u00ec).",
      level2_formula: "Quy t\u1eafc: V + to-V (decide, want, hope...), V + V-ing (avoid, enjoy, suggest...), Make/Let + O + Vo, v\u00e0 c\u00e1c tr\u01b0\u1eddng h\u1ee3p \u0111\u1ed5i ngh\u0129a (remember, stop, regret).",
      level3_steps: "Sau \u0111\u1ed9ng t\u1eeb 'decide' d\u00f9ng \u0111\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu c\u00f3 to: 'decide to launch' (quy\u1ebft \u0111\u1ecbnh kh\u1edfi \u0111\u1ed9ng).",
    },
    explanation: "Sau \u0111\u1ed9ng t\u1eeb 'decide' d\u00f9ng \u0111\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu c\u00f3 to: 'decide to launch' (quy\u1ebft \u0111\u1ecbnh kh\u1edfi \u0111\u1ed9ng).",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 4 - \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu & Danh \u0111\u1ed9ng t\u1eeb)",
  },
  {
    id: "Q-ENG-T04-08",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
    topicName: "Tu\u1ea7n 4: \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu (Vo/To Vo) & Danh \u0111\u1ed9ng t\u1eeb (V-ing)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Local authorities encourage all residents (8) _______ in sorting plastic waste.\n\nMark the letter A, B, C or D to indicate the best option for blank (8):",
    options: [
      { id: "A", content: "participating" },
      { id: "B", content: "to participate" },
      { id: "C", content: "participate" },
      { id: "D", content: "participated" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac: 'encourage somebody + to-V' (khuy\u1ebfn kh\u00edch ai l\u00e0m g\u00ec).",
      level2_formula: "Quy t\u1eafc: V + to-V (decide, want, hope...), V + V-ing (avoid, enjoy, suggest...), Make/Let + O + Vo, v\u00e0 c\u00e1c tr\u01b0\u1eddng h\u1ee3p \u0111\u1ed5i ngh\u0129a (remember, stop, regret).",
      level3_steps: "C\u1ea5u tr\u00fac \u0111\u1ed9ng t\u1eeb 'encourage + O + to-infinitive': 'encourage residents to participate'.",
    },
    explanation: "C\u1ea5u tr\u00fac \u0111\u1ed9ng t\u1eeb 'encourage + O + to-infinitive': 'encourage residents to participate'.",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 4 - \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu & Danh \u0111\u1ed9ng t\u1eeb)",
  },
  {
    id: "Q-ENG-T04-09",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
    topicName: "Tu\u1ea7n 4: \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu (Vo/To Vo) & Danh \u0111\u1ed9ng t\u1eeb (V-ing)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "We look forward to (9) _______ our beaches clean, safe, and beautiful for generations to come.\n\nMark the letter A, B, C or D to indicate the best option for blank (9):",
    options: [
      { id: "A", content: "seeing" },
      { id: "B", content: "to see" },
      { id: "C", content: "see" },
      { id: "D", content: "saw" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac th\u00e0nh ng\u1eef: 'look forward to + V-ing' (tr\u00f4ng \u0111\u1ee3i, mong m\u1ecfi \u0111i\u1ec1u g\u00ec).",
      level2_formula: "Quy t\u1eafc: V + to-V (decide, want, hope...), V + V-ing (avoid, enjoy, suggest...), Make/Let + O + Vo, v\u00e0 c\u00e1c tr\u01b0\u1eddng h\u1ee3p \u0111\u1ed5i ngh\u0129a (remember, stop, regret).",
      level3_steps: "Trong c\u1ee5m 'look forward to', t\u1eeb 'to' l\u00e0 gi\u1edbi t\u1eeb n\u00ean theo sau b\u1eaft bu\u1ed9c l\u00e0 danh \u0111\u1ed9ng t\u1eeb V-ing: 'look forward to seeing'.",
    },
    explanation: "Trong c\u1ee5m 'look forward to', t\u1eeb 'to' l\u00e0 gi\u1edbi t\u1eeb n\u00ean theo sau b\u1eaft bu\u1ed9c l\u00e0 danh \u0111\u1ed9ng t\u1eeb V-ing: 'look forward to seeing'.",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 4 - \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu & Danh \u0111\u1ed9ng t\u1eeb)",
  },
  {
    id: "Q-ENG-T04-10",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
    topicName: "Tu\u1ea7n 4: \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu (Vo/To Vo) & Danh \u0111\u1ed9ng t\u1eeb (V-ing)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "The sudden loud explosion made everyone in the busy convenience store (10) _______ in panic.",
    options: [
      { id: "A", content: "to scream" },
      { id: "B", content: "screaming" },
      { id: "C", content: "scream" },
      { id: "D", content: "screamed" },
    ],
    correctAnswer: "C",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac c\u1ea7u khi\u1ebfn ch\u1ee7 \u0111\u1ed9ng: 'make + Object + Bare Infinitive (Vo)' (khi\u1ebfn cho ai l\u00e0m g\u00ec).",
      level2_formula: "Quy t\u1eafc: V + to-V (decide, want, hope...), V + V-ing (avoid, enjoy, suggest...), Make/Let + O + Vo, v\u00e0 c\u00e1c tr\u01b0\u1eddng h\u1ee3p \u0111\u1ed5i ngh\u0129a (remember, stop, regret).",
      level3_steps: "Sau \u0111\u1ed9ng t\u1eeb sai khi\u1ebfn 'make + t\u00e2n ng\u1eef', \u0111\u1ed9ng t\u1eeb theo sau \u1edf d\u1ea1ng nguy\u00ean m\u1eabu kh\u00f4ng to (bare infinitive): 'made everyone scream'.",
    },
    explanation: "Sau \u0111\u1ed9ng t\u1eeb sai khi\u1ebfn 'make + t\u00e2n ng\u1eef', \u0111\u1ed9ng t\u1eeb theo sau \u1edf d\u1ea1ng nguy\u00ean m\u1eabu kh\u00f4ng to (bare infinitive): 'made everyone scream'.",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 4 - \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu & Danh \u0111\u1ed9ng t\u1eeb)",
  },
  {
    id: "Q-ENG-T04-11",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
    topicName: "Tu\u1ea7n 4: \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu (Vo/To Vo) & Danh \u0111\u1ed9ng t\u1eeb (V-ing)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "ThongHieu",
    type: "multiple_choice",
    content: "Please remember (11) _______ the security doors before leaving the office this evening.",
    options: [
      { id: "A", content: "to lock" },
      { id: "B", content: "locking" },
      { id: "C", content: "lock" },
      { id: "D", content: "locked" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "Ph\u00e2n bi\u1ec7t 'remember to-V' (nh\u1edb ph\u1ea3i l\u00e0m vi\u1ec7c g\u00ec trong t\u01b0\u01a1ng lai) v\u00e0 'remember V-ing' (nh\u1edb \u0111\u00e3 l\u00e0m g\u00ec trong qu\u00e1 kh\u1ee9).",
      level2_formula: "Quy t\u1eafc: V + to-V (decide, want, hope...), V + V-ing (avoid, enjoy, suggest...), Make/Let + O + Vo, v\u00e0 c\u00e1c tr\u01b0\u1eddng h\u1ee3p \u0111\u1ed5i ngh\u0129a (remember, stop, regret).",
      level3_steps: "C\u00e2u nh\u1eafc nh\u1edf vi\u1ec7c c\u1ea7n l\u00e0m tr\u01b0\u1edbc khi ra v\u1ec1 v\u00e0o chi\u1ec1u t\u1ed1i nay (ch\u01b0a di\u1ec5n ra) => D\u00f9ng 'remember to lock' (H\u00e3y nh\u1edb kh\u00f3a c\u1eeda).",
    },
    explanation: "C\u00e2u nh\u1eafc nh\u1edf vi\u1ec7c c\u1ea7n l\u00e0m tr\u01b0\u1edbc khi ra v\u1ec1 v\u00e0o chi\u1ec1u t\u1ed1i nay (ch\u01b0a di\u1ec5n ra) => D\u00f9ng 'remember to lock' (H\u00e3y nh\u1edb kh\u00f3a c\u1eeda).",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 4 - \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu & Danh \u0111\u1ed9ng t\u1eeb)",
  },
  {
    id: "Q-ENG-T04-12",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
    topicName: "Tu\u1ea7n 4: \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu (Vo/To Vo) & Danh \u0111\u1ed9ng t\u1eeb (V-ing)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "I clearly remember (12) _______ my passport in this drawer yesterday, but now it has disappeared.",
    options: [
      { id: "A", content: "to put" },
      { id: "B", content: "putting" },
      { id: "C", content: "put" },
      { id: "D", content: "had put" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "Ph\u00e2n bi\u1ec7t 'remember V-ing' (nh\u1edb m\u1ed9t vi\u1ec7c \u0111\u00e3 x\u1ea3y ra trong qu\u00e1 kh\u1ee9).",
      level2_formula: "Quy t\u1eafc: V + to-V (decide, want, hope...), V + V-ing (avoid, enjoy, suggest...), Make/Let + O + Vo, v\u00e0 c\u00e1c tr\u01b0\u1eddng h\u1ee3p \u0111\u1ed5i ngh\u0129a (remember, stop, regret).",
      level3_steps: "Ng\u01b0\u1eddi n\u00f3i nh\u1edb l\u1ea1i h\u00e0nh \u0111\u1ed9ng \u0111\u00e3 c\u1ea5t h\u1ed9 chi\u1ebfu v\u00e0o ng\u0103n k\u00e9o ng\u00e0y h\u00f4m qua (\u0111\u00e3 x\u1ea3y ra) => D\u00f9ng 'remember putting'.",
    },
    explanation: "Ng\u01b0\u1eddi n\u00f3i nh\u1edb l\u1ea1i h\u00e0nh \u0111\u1ed9ng \u0111\u00e3 c\u1ea5t h\u1ed9 chi\u1ebfu v\u00e0o ng\u0103n k\u00e9o ng\u00e0y h\u00f4m qua (\u0111\u00e3 x\u1ea3y ra) => D\u00f9ng 'remember putting'.",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 4 - \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu & Danh \u0111\u1ed9ng t\u1eeb)",
  },
  {
    id: "Q-ENG-T04-13",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
    topicName: "Tu\u1ea7n 4: \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu (Vo/To Vo) & Danh \u0111\u1ed9ng t\u1eeb (V-ing)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "After driving continuously for five hours, we decided to stop (13) _______ a cup of coffee and stretch our legs.",
    options: [
      { id: "A", content: "having" },
      { id: "B", content: "to have" },
      { id: "C", content: "have" },
      { id: "D", content: "had" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "Ph\u00e2n bi\u1ec7t 'stop to-V' (d\u1eebng l\u1ea1i \u0111\u1ec3 l\u00e0m g\u00ec kh\u00e1c) v\u00e0 'stop V-ing' (d\u1eebng h\u1eb3n h\u00e0nh \u0111\u1ed9ng \u0111ang l\u00e0m).",
      level2_formula: "Quy t\u1eafc: V + to-V (decide, want, hope...), V + V-ing (avoid, enjoy, suggest...), Make/Let + O + Vo, v\u00e0 c\u00e1c tr\u01b0\u1eddng h\u1ee3p \u0111\u1ed5i ngh\u0129a (remember, stop, regret).",
      level3_steps: "D\u1eebng vi\u1ec7c l\u00e1i xe l\u1ea1i \u0110\u1ec2 u\u1ed1ng c\u00e0 ph\u00ea (m\u1ee5c \u0111\u00edch) => D\u00f9ng 'stop to have a cup of coffee'.",
    },
    explanation: "D\u1eebng vi\u1ec7c l\u00e1i xe l\u1ea1i \u0110\u1ec2 u\u1ed1ng c\u00e0 ph\u00ea (m\u1ee5c \u0111\u00edch) => D\u00f9ng 'stop to have a cup of coffee'.",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 4 - \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu & Danh \u0111\u1ed9ng t\u1eeb)",
  },
  {
    id: "Q-ENG-T04-14",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
    topicName: "Tu\u1ea7n 4: \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu (Vo/To Vo) & Danh \u0111\u1ed9ng t\u1eeb (V-ing)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "The doctor advised my uncle to stop (14) _______ immediately because of his worsening respiratory condition.",
    options: [
      { id: "A", content: "smoking" },
      { id: "B", content: "to smoke" },
      { id: "C", content: "smoke" },
      { id: "D", content: "smoked" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "Ph\u00e2n bi\u1ec7t 'stop V-ing' (t\u1eeb b\u1ecf, ch\u1ea5m d\u1ee9t ho\u00e0n to\u00e0n m\u1ed9t th\u00f3i quen).",
      level2_formula: "Quy t\u1eafc: V + to-V (decide, want, hope...), V + V-ing (avoid, enjoy, suggest...), Make/Let + O + Vo, v\u00e0 c\u00e1c tr\u01b0\u1eddng h\u1ee3p \u0111\u1ed5i ngh\u0129a (remember, stop, regret).",
      level3_steps: "B\u00e1c s\u0129 khuy\u00ean ch\u00fa t\u00f4i t\u1eeb b\u1ecf vi\u1ec7c h\u00fat thu\u1ed1c l\u00e1 (ch\u1ea5m d\u1ee9t h\u00e0nh \u0111\u1ed9ng) => D\u00f9ng 'stop smoking'.",
    },
    explanation: "B\u00e1c s\u0129 khuy\u00ean ch\u00fa t\u00f4i t\u1eeb b\u1ecf vi\u1ec7c h\u00fat thu\u1ed1c l\u00e1 (ch\u1ea5m d\u1ee9t h\u00e0nh \u0111\u1ed9ng) => D\u00f9ng 'stop smoking'.",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 4 - \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu & Danh \u0111\u1ed9ng t\u1eeb)",
  },
  {
    id: "Q-ENG-T04-15",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
    topicName: "Tu\u1ea7n 4: \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu (Vo/To Vo) & Danh \u0111\u1ed9ng t\u1eeb (V-ing)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "My family cannot afford (15) _______ overseas during the summer vacation due to tight budget constraints.",
    options: [
      { id: "A", content: "traveling" },
      { id: "B", content: "to travel" },
      { id: "C", content: "travel" },
      { id: "D", content: "traveled" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac: 'afford + to-V' (\u0111\u1ee7 kh\u1ea3 n\u0103ng t\u00e0i ch\u00ednh \u0111\u1ec3 l\u00e0m g\u00ec).",
      level2_formula: "Quy t\u1eafc: V + to-V (decide, want, hope...), V + V-ing (avoid, enjoy, suggest...), Make/Let + O + Vo, v\u00e0 c\u00e1c tr\u01b0\u1eddng h\u1ee3p \u0111\u1ed5i ngh\u0129a (remember, stop, regret).",
      level3_steps: "Sau \u0111\u1ed9ng t\u1eeb 'afford' lu\u00f4n \u0111i k\u00e8m v\u1edbi \u0111\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu c\u00f3 to: 'afford to travel'.",
    },
    explanation: "Sau \u0111\u1ed9ng t\u1eeb 'afford' lu\u00f4n \u0111i k\u00e8m v\u1edbi \u0111\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu c\u00f3 to: 'afford to travel'.",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 4 - \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu & Danh \u0111\u1ed9ng t\u1eeb)",
  },
  {
    id: "Q-ENG-T04-16",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
    topicName: "Tu\u1ea7n 4: \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu (Vo/To Vo) & Danh \u0111\u1ed9ng t\u1eeb (V-ing)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "Would you mind (16) _______ down the music volume a little bit so I can concentrate on my revision?",
    options: [
      { id: "A", content: "turning" },
      { id: "B", content: "to turn" },
      { id: "C", content: "turn" },
      { id: "D", content: "turned" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac l\u1eddi \u0111\u1ec1 ngh\u1ecb l\u1ecbch s\u1ef1: 'Would you mind + V-ing?' (B\u1ea1n c\u00f3 phi\u1ec1n l\u00e0m g\u00ec kh\u00f4ng?).",
      level2_formula: "Quy t\u1eafc: V + to-V (decide, want, hope...), V + V-ing (avoid, enjoy, suggest...), Make/Let + O + Vo, v\u00e0 c\u00e1c tr\u01b0\u1eddng h\u1ee3p \u0111\u1ed5i ngh\u0129a (remember, stop, regret).",
      level3_steps: "Sau 'Would you mind' b\u1eaft bu\u1ed9c d\u00f9ng danh \u0111\u1ed9ng t\u1eeb V-ing: 'turning down'.",
    },
    explanation: "Sau 'Would you mind' b\u1eaft bu\u1ed9c d\u00f9ng danh \u0111\u1ed9ng t\u1eeb V-ing: 'turning down'.",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 4 - \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu & Danh \u0111\u1ed9ng t\u1eeb)",
  },
  {
    id: "Q-ENG-T04-17",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
    topicName: "Tu\u1ea7n 4: \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu (Vo/To Vo) & Danh \u0111\u1ed9ng t\u1eeb (V-ing)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDung",
    type: "multiple_choice",
    content: "The teacher allowed us (17) _______ scientific calculators during the final mathematics examination.",
    options: [
      { id: "A", content: "using" },
      { id: "B", content: "to use" },
      { id: "C", content: "use" },
      { id: "D", content: "used" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac: 'allow somebody + to-V' (cho ph\u00e9p ai l\u00e0m vi\u1ec7c g\u00ec).",
      level2_formula: "Quy t\u1eafc: V + to-V (decide, want, hope...), V + V-ing (avoid, enjoy, suggest...), Make/Let + O + Vo, v\u00e0 c\u00e1c tr\u01b0\u1eddng h\u1ee3p \u0111\u1ed5i ngh\u0129a (remember, stop, regret).",
      level3_steps: "C\u1ea5u tr\u00fac 'allow + O + to-infinitive': 'allowed us to use'.",
    },
    explanation: "C\u1ea5u tr\u00fac 'allow + O + to-infinitive': 'allowed us to use'.",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 4 - \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu & Danh \u0111\u1ed9ng t\u1eeb)",
  },
  {
    id: "Q-ENG-T04-18",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
    topicName: "Tu\u1ea7n 4: \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu (Vo/To Vo) & Danh \u0111\u1ed9ng t\u1eeb (V-ing)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDungCao",
    type: "multiple_choice",
    content: "Her parents let her (18) _______ out with classmates on Saturday nights provided she returns before 10 PM.",
    options: [
      { id: "A", content: "going" },
      { id: "B", content: "to go" },
      { id: "C", content: "go" },
      { id: "D", content: "went" },
    ],
    correctAnswer: "C",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac: 'let somebody + Bare Infinitive (Vo)' (cho ph\u00e9p ai l\u00e0m g\u00ec m\u00e0 kh\u00f4ng d\u00f9ng to).",
      level2_formula: "Quy t\u1eafc: V + to-V (decide, want, hope...), V + V-ing (avoid, enjoy, suggest...), Make/Let + O + Vo, v\u00e0 c\u00e1c tr\u01b0\u1eddng h\u1ee3p \u0111\u1ed5i ngh\u0129a (remember, stop, regret).",
      level3_steps: "Sau \u0111\u1ed9ng t\u1eeb 'let + t\u00e2n ng\u1eef', \u0111\u1ed9ng t\u1eeb theo sau l\u00e0 nguy\u00ean m\u1eabu kh\u00f4ng to (bare infinitive): 'let her go out'.",
    },
    explanation: "Sau \u0111\u1ed9ng t\u1eeb 'let + t\u00e2n ng\u1eef', \u0111\u1ed9ng t\u1eeb theo sau l\u00e0 nguy\u00ean m\u1eabu kh\u00f4ng to (bare infinitive): 'let her go out'.",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 4 - \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu & Danh \u0111\u1ed9ng t\u1eeb)",
  },
  {
    id: "Q-ENG-T04-19",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
    topicName: "Tu\u1ea7n 4: \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu (Vo/To Vo) & Danh \u0111\u1ed9ng t\u1eeb (V-ing)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDungCao",
    type: "multiple_choice",
    content: "It is no use (19) _______ over spilt milk; what we need to focus on right now is finding practical solutions.",
    options: [
      { id: "A", content: "crying" },
      { id: "B", content: "to cry" },
      { id: "C", content: "cry" },
      { id: "D", content: "cried" },
    ],
    correctAnswer: "A",
    hints: {
      level1_concept: "C\u1ea5u tr\u00fac th\u00e0nh ng\u1eef: 'It is no use / It is no good + V-ing' (Th\u1eadt v\u00f4 \u00edch khi l\u00e0m g\u00ec).",
      level2_formula: "Quy t\u1eafc: V + to-V (decide, want, hope...), V + V-ing (avoid, enjoy, suggest...), Make/Let + O + Vo, v\u00e0 c\u00e1c tr\u01b0\u1eddng h\u1ee3p \u0111\u1ed5i ngh\u0129a (remember, stop, regret).",
      level3_steps: "Sau c\u1ea5u tr\u00fac 'It is no use' b\u1eaft bu\u1ed9c \u0111i v\u1edbi danh \u0111\u1ed9ng t\u1eeb V-ing: 'crying over spilt milk'.",
    },
    explanation: "Sau c\u1ea5u tr\u00fac 'It is no use' b\u1eaft bu\u1ed9c \u0111i v\u1edbi danh \u0111\u1ed9ng t\u1eeb V-ing: 'crying over spilt milk'.",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 4 - \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu & Danh \u0111\u1ed9ng t\u1eeb)",
  },
  {
    id: "Q-ENG-T04-20",
    subjectId: "tieng-anh-12",
    topicId: "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
    topicName: "Tu\u1ea7n 4: \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu (Vo/To Vo) & Danh \u0111\u1ed9ng t\u1eeb (V-ing)",
    chapterName: "Ch\u1ee7 \u0111\u1ec1 1: D\u1ea1ng b\u00e0i \u0111\u1ee5c l\u1ed7 1 (Form b\u00e0i qu\u1ea3ng c\u00e1o) (Tu\u1ea7n 1 \u2013 5)",
    difficulty: "VanDungCao",
    type: "multiple_choice",
    content: "I regret (20) _______ you that your job application has been unsuccessful on this occasion.",
    options: [
      { id: "A", content: "informing" },
      { id: "B", content: "to inform" },
      { id: "C", content: "inform" },
      { id: "D", content: "informed" },
    ],
    correctAnswer: "B",
    hints: {
      level1_concept: "Ph\u00e2n bi\u1ec7t 'regret to-V' (l\u1ea5y l\u00e0m ti\u1ebfc ph\u1ea3i th\u00f4ng b\u00e1o \u0111i\u1ec1u g\u00ec ch\u01b0a hay) v\u00e0 'regret V-ing' (h\u1ed1i h\u1eadn v\u00ec \u0111\u00e3 l\u00e0m g\u00ec).",
      level2_formula: "Quy t\u1eafc: V + to-V (decide, want, hope...), V + V-ing (avoid, enjoy, suggest...), Make/Let + O + Vo, v\u00e0 c\u00e1c tr\u01b0\u1eddng h\u1ee3p \u0111\u1ed5i ngh\u0129a (remember, stop, regret).",
      level3_steps: "C\u1ea5u tr\u00fac th\u00f4ng b\u00e1o tin bu\u1ed3n trong th\u01b0 trang tr\u1ecdng: 'regret to inform you that...' (r\u1ea5t l\u1ea5y l\u00e0m ti\u1ebfc khi ph\u1ea3i th\u00f4ng b\u00e1o t\u1edbi b\u1ea1n r\u1eb1ng...).",
    },
    explanation: "C\u1ea5u tr\u00fac th\u00f4ng b\u00e1o tin bu\u1ed3n trong th\u01b0 trang tr\u1ecdng: 'regret to inform you that...' (r\u1ea5t l\u1ea5y l\u00e0m ti\u1ebfc khi ph\u1ea3i th\u00f4ng b\u00e1o t\u1edbi b\u1ea1n r\u1eb1ng...).",
    sourceDocTitle: "K\u1ebf ho\u1ea1ch \u00d4n thi TN THPT m\u00f4n Ti\u1ebfng Anh 12 (Tu\u1ea7n 4 - \u0110\u1ed9ng t\u1eeb nguy\u00ean m\u1eabu & Danh \u0111\u1ed9ng t\u1eeb)",
  },
{
  "id": "Q-ENG-T04-21",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
  "topicName": "Tuần 4: Động từ nguyên mẫu (Vo/To Vo) & Danh động từ (V-ing)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "NhanBiet",
  "type": "multiple_choice",
  "content": "Many families with low incomes cannot afford _______ expensive laptops for their children's online education.\n\nMark the letter A, B, C, or D to indicate the correct form:",
  "options": [
    {
      "id": "A",
      "content": "buying"
    },
    {
      "id": "B",
      "content": "to buy"
    },
    {
      "id": "C",
      "content": "buy"
    },
    {
      "id": "D",
      "content": "bought"
    }
  ],
  "correctAnswer": "B",
  "hints": {
    "level1_concept": "Động từ 'afford' (có đủ khả năng tài chính/thời gian) luôn đi với động từ nguyên mẫu có 'to'.",
    "level2_formula": "Cấu trúc: afford + to-infinitive (afford to do something).",
    "level3_steps": "Động từ 'afford' luôn đi với một dạng động từ nhất định phía sau. Xét 4 phương án: buying, to buy, buy, bought — em nghĩ sau 'cannot afford' cần dạng động từ nào, và dạng đó có 'to' hay không?"
  },
  "explanation": "Cấu trúc động từ nguyên mẫu có 'to':\n- 'afford + to Vo': có đủ tiền/khả năng để làm gì.\n- Ví dụ: We cannot afford to buy a new car.\n=> Đáp án đúng là B (to buy).",
  "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
},
{
  "id": "Q-ENG-T04-22",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
  "topicName": "Tuần 4: Động từ nguyên mẫu (Vo/To Vo) & Danh động từ (V-ing)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "NhanBiet",
  "type": "multiple_choice",
  "content": "When writing official essays, high school students should avoid _______ informal abbreviations and slang words.\n\nMark the letter A, B, C, or D to indicate the correct form:",
  "options": [
    {
      "id": "A",
      "content": "using"
    },
    {
      "id": "B",
      "content": "to use"
    },
    {
      "id": "C",
      "content": "use"
    },
    {
      "id": "D",
      "content": "to using"
    }
  ],
  "correctAnswer": "A",
  "hints": {
    "level1_concept": "Động từ 'avoid' (tránh) bắt buộc đi kèm danh động từ (V-ing).",
    "level2_formula": "Cấu trúc: avoid + V-ing.",
    "level3_steps": "Động từ 'avoid' bắt buộc đi với một dạng động từ nhất định phía sau. Xét 4 phương án: using, to use, use, to using — em nghĩ sau 'avoid' cần dạng V-ing hay to-infinitive?"
  },
  "explanation": "Quy tắc động từ đi với danh động từ (Gerund):\n- 'avoid + V-ing': tránh làm việc gì.\n- Các từ tương tự: mind, practice, consider, enjoy, postpone + V-ing.\n=> Đáp án đúng là A (using).",
  "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
},
{
  "id": "Q-ENG-T04-23",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
  "topicName": "Tuần 4: Động từ nguyên mẫu (Vo/To Vo) & Danh động từ (V-ing)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "ThongHieu",
  "type": "multiple_choice",
  "content": "During the emergency drill yesterday, the teachers saw all the students _______ out of the classroom safely in an orderly line.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
  "options": [
    {
      "id": "A",
      "content": "evacuate"
    },
    {
      "id": "B",
      "content": "to evacuate"
    },
    {
      "id": "C",
      "content": "evacuated"
    },
    {
      "id": "D",
      "content": "to evacuating"
    }
  ],
  "correctAnswer": "A",
  "hints": {
    "level1_concept": "Động từ chỉ giác quan (see, hear, watch, notice) đi với tân ngữ và động từ nguyên mẫu không 'to' (Vo) khi chứng kiến toàn bộ sự việc.",
    "level2_formula": "Cấu trúc: see/hear/watch + O + Vo (chứng kiến toàn bộ quá trình hành động từ đầu đến cuối).",
    "level3_steps": "Động từ chỉ giác quan 'saw' đi với tân ngữ và một dạng động từ khi người nói chứng kiến toàn bộ hành động từ đầu đến cuối. Xét 4 phương án: evacuate, to evacuate, evacuated, to evacuating — em nghĩ giáo viên chứng kiến toàn bộ quá trình sơ tán thì sau 'saw' dùng dạng động từ nào?"
  },
  "explanation": "Động từ giác quan (Verbs of Perception):\n- 'see/watch/hear + O + Vo': chứng kiến toàn bộ hành động diễn ra và kết thúc.\n- 'see/watch/hear + O + V-ing': chứng kiến một phần hành động đang diễn ra.\n- Ở đây là cuộc diễn tập kết thúc an toàn -> dùng bare infinitive 'evacuate'.\n=> Đáp án đúng là A.",
  "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
},
{
  "id": "Q-ENG-T04-24",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
  "topicName": "Tuần 4: Động từ nguyên mẫu (Vo/To Vo) & Danh động từ (V-ing)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "ThongHieu",
  "type": "multiple_choice",
  "content": "Before leaving the science laboratory, students must remember _______ all gas taps and electrical switches.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
  "options": [
    {
      "id": "A",
      "content": "turning off"
    },
    {
      "id": "B",
      "content": "to turn off"
    },
    {
      "id": "C",
      "content": "turn off"
    },
    {
      "id": "D",
      "content": "turned off"
    }
  ],
  "correctAnswer": "B",
  "hints": {
    "level1_concept": "Phân biệt 'remember to Vo' (nhớ phải làm gì trong tương lai) và 'remember V-ing' (nhớ đã làm gì trong quá khứ).",
    "level2_formula": "remember + to Vo = không quên bổn phận/nhiệm vụ cần thực hiện.",
    "level3_steps": "Trước khi rời phòng thí nghiệm, học sinh phải nhớ một nhiệm vụ cần làm trong tương lai chứ không phải nhớ lại việc đã làm. Xét 4 phương án: turning off, to turn off, turn off, turned off — em nghĩ 'remember' đi với dạng nào khi diễn tả việc cần nhớ phải làm?"
  },
  "explanation": "Phân biệt remember to Vo và remember V-ing:\n- 'remember + to Vo': nhớ để làm gì (việc chưa làm, mang tính chất bổn phận, dặn dò).\n- 'remember + V-ing': nhớ là đã làm gì trong quá khứ.\n- Ngữ cảnh: dặn dò trước khi ra về phải nhớ tắt thiết bị -> 'to turn off'.\n=> Đáp án đúng là B.",
  "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
},
{
  "id": "Q-ENG-T04-25",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
  "topicName": "Tuần 4: Động từ nguyên mẫu (Vo/To Vo) & Danh động từ (V-ing)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "ThongHieu",
  "type": "multiple_choice",
  "content": "On her way to the library, Lan stopped _______ a cup of hot green tea at the campus convenience store.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
  "options": [
    {
      "id": "A",
      "content": "buying"
    },
    {
      "id": "B",
      "content": "to buy"
    },
    {
      "id": "C",
      "content": "buy"
    },
    {
      "id": "D",
      "content": "bought"
    }
  ],
  "correctAnswer": "B",
  "hints": {
    "level1_concept": "Phân biệt 'stop to Vo' (dừng lại để làm việc gì khác) và 'stop V-ing' (dừng hẳn hành động đang làm).",
    "level2_formula": "stop + to Vo: dừng một hành động lại nhằm mục đích làm một việc khác.",
    "level3_steps": "Lan đang trên đường đến thư viện thì dừng lại, và việc dừng này nhằm mục đích thực hiện một hành động khác. Xét 4 phương án: buying, to buy, buy, bought — em nghĩ 'stop' đi với dạng nào khi diễn tả dừng lại để làm một việc khác?"
  },
  "explanation": "Phân biệt stop to Vo và stop V-ing:\n- 'stop + to Vo': dừng lại để làm gì (chỉ mục đích của việc dừng lại).\n- 'stop + V-ing': từ bỏ hoặc ngừng hẳn một thói quen/hành động đang làm.\n- Lan dừng bước trên đường đi để mua một ly trà xanh -> 'to buy'.\n=> Đáp án đúng là B.",
  "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
},
{
  "id": "Q-ENG-T04-26",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
  "topicName": "Tuần 4: Động từ nguyên mẫu (Vo/To Vo) & Danh động từ (V-ing)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "ThongHieu",
  "type": "multiple_choice",
  "content": "The scientists tried _______ the solar panel system with new nanomaterials to see whether it would boost electric output.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
  "options": [
    {
      "id": "A",
      "content": "coating"
    },
    {
      "id": "B",
      "content": "to coat"
    },
    {
      "id": "C",
      "content": "coat"
    },
    {
      "id": "D",
      "content": "coated"
    }
  ],
  "correctAnswer": "A",
  "hints": {
    "level1_concept": "Phân biệt 'try to Vo' (nỗ lực, cố gắng vượt qua khó khăn) và 'try V-ing' (thử làm một phương pháp/thí nghiệm mới xem hiệu quả ra sao).",
    "level2_formula": "try + V-ing = thử làm gì xem kết quả thế nào ('to see whether...').",
    "level3_steps": "Vế sau có cụm 'to see whether...' cho thấy các nhà khoa học đang thử một phương pháp mới để xem kết quả ra sao, chứ không phải cố gắng vượt qua khó khăn. Xét 4 phương án: coating, to coat, coat, coated — em nghĩ 'try' đi với dạng nào khi diễn tả thử làm một việc để xem hiệu quả?"
  },
  "explanation": "Phân biệt try to Vo và try V-ing:\n- 'try + V-ing': thử làm điều gì (mang tính chất thí nghiệm, thử giải pháp mới để xem kết quả).\n- 'try + to Vo': cố gắng, nỗ lực hết sức để làm gì.\n- Do câu có 'to see whether it would boost electric output' (để xem liệu có tăng sản lượng hay không) -> thử nghiệm phương pháp mới -> dùng 'coating'.\n=> Đáp án đúng là A.",
  "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
},
{
  "id": "Q-ENG-T04-27",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
  "topicName": "Tuần 4: Động từ nguyên mẫu (Vo/To Vo) & Danh động từ (V-ing)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "NhanBiet",
  "type": "multiple_choice",
  "content": "Education experts recommend that high school graduates should not spend too much time _______ videos on TikTok before exams.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
  "options": [
    {
      "id": "A",
      "content": "watch"
    },
    {
      "id": "B",
      "content": "to watch"
    },
    {
      "id": "C",
      "content": "watching"
    },
    {
      "id": "D",
      "content": "watched"
    }
  ],
  "correctAnswer": "C",
  "hints": {
    "level1_concept": "Cấu trúc 'spend time/money doing something'.",
    "level2_formula": "spend + time/money + V-ing (dành thời gian/tiền bạc vào việc gì).",
    "level3_steps": "Cấu trúc 'spend time' đi với một dạng động từ nhất định phía sau. Xét 4 phương án: watch, to watch, watching, watched — em nghĩ sau 'spend too much time' cần dạng động từ nào?"
  },
  "explanation": "Cấu trúc với Spend:\n- 'spend + time + V-ing': tiêu tốn/dành thời gian làm việc gì.\n- Tương tự: 'waste + time + V-ing'.\n=> Đáp án đúng là C (watching).",
  "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
},
{
  "id": "Q-ENG-T04-28",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
  "topicName": "Tuần 4: Động từ nguyên mẫu (Vo/To Vo) & Danh động từ (V-ing)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "NhanBiet",
  "type": "multiple_choice",
  "content": "All students in grade 12 are extremely looking forward to _______ part in the annual Cultural Festival next Saturday.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
  "options": [
    {
      "id": "A",
      "content": "take"
    },
    {
      "id": "B",
      "content": "taking"
    },
    {
      "id": "C",
      "content": "to take"
    },
    {
      "id": "D",
      "content": "taken"
    }
  ],
  "correctAnswer": "B",
  "hints": {
    "level1_concept": "Cụm thành ngữ 'look forward to' đi kèm danh động từ (trong cụm này 'to' là giới từ chứ không phải to-infinitive).",
    "level2_formula": "look forward to + V-ing / Noun (rất mong đợi điều gì).",
    "level3_steps": "Trong cụm 'look forward to', từ 'to' là giới từ chứ không phải dấu hiệu của to-infinitive, nên dạng động từ theo sau nó cũng tuân theo quy tắc của giới từ. Xét 4 phương án: take, taking, to take, taken — em nghĩ sau một giới từ thì động từ phải ở dạng nào?"
  },
  "explanation": "Cụm từ cố định với giới từ 'to':\n- 'look forward to + V-ing': mong đợi, trông ngóng làm gì.\n- Các cụm tương tự: 'be/get used to + V-ing', 'object to + V-ing', 'with a view to + V-ing'.\n=> Đáp án đúng là B (taking).",
  "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
},
{
  "id": "Q-ENG-T04-29",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
  "topicName": "Tuần 4: Động từ nguyên mẫu (Vo/To Vo) & Danh động từ (V-ing)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "ThongHieu",
  "type": "multiple_choice",
  "content": "Read the volunteer recruitment poster:\n\n*JOIN OUR GREEN COMMUNITY TEAM!*\nWe strongly encourage young volunteers (1) _______ in planting 1,000 mangrove trees along the riverbank this Sunday. Your dedication helps build a greener future for our hometown.\n\nMark the letter A, B, C or D to choose the correct answer:",
  "options": [
    {
      "id": "A",
      "content": "participate"
    },
    {
      "id": "B",
      "content": "to participate"
    },
    {
      "id": "C",
      "content": "participating"
    },
    {
      "id": "D",
      "content": "participated"
    }
  ],
  "correctAnswer": "B",
  "hints": {
    "level1_concept": "Cấu trúc động từ theo sau bởi tân ngữ và động từ nguyên mẫu có 'to'.",
    "level2_formula": "encourage + someone + to Vo: khuyến khích / cổ vũ ai làm điều gì.",
    "level3_steps": "Cấu trúc 'encourage someone' đi với một dạng động từ nhất định để diễn tả việc được khuyến khích làm. Xét 4 phương án: participate, to participate, participating, participated — em nghĩ sau 'encourage young volunteers' cần dạng động từ nào?"
  },
  "explanation": "Dạng bài đục lỗ quảng cáo:\n- Cấu trúc: 'encourage + sb + to Vo' (khuyến khích ai làm gì).\n- Các động từ tương tự: invite, remind, warn, permit, allow, enable + O + to Vo.\n=> Đáp án đúng là B (to participate).",
  "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
},
{
  "id": "Q-ENG-T04-30",
  "subjectId": "tieng-anh-12",
  "topicId": "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
  "topicName": "Tuần 4: Động từ nguyên mẫu (Vo/To Vo) & Danh động từ (V-ing)",
  "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
  "difficulty": "VanDung",
  "type": "multiple_choice",
  "content": "The school computer room has several broken keyboards and monitors that need _______ immediately before the upcoming national exam.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
  "options": [
    {
      "id": "A",
      "content": "to replace"
    },
    {
      "id": "B",
      "content": "replacing"
    },
    {
      "id": "C",
      "content": "replace"
    },
    {
      "id": "D",
      "content": "being replaced"
    }
  ],
  "correctAnswer": "B",
  "hints": {
    "level1_concept": "Cấu trúc đặc biệt của 'need': mang nghĩa bị động khi chủ ngữ là đồ vật.",
    "level2_formula": "Chủ ngữ chỉ vật + need + V-ing (= need to be V3/ed).",
    "level3_steps": "Chủ ngữ 'broken keyboards and monitors' là đồ vật cần được thay thế, và sau 'need' với chủ ngữ chỉ vật có một cấu trúc đặc biệt mang nghĩa bị động. Xét 4 phương án: to replace, replacing, replace, being replaced — em nghĩ dạng nào vừa diễn tả ý 'cần được thay thế' vừa đứng đúng sau 'need'?"
  },
  "explanation": "Cấu trúc bị động đặc biệt với Need:\n- Khi chủ ngữ là danh từ chỉ vật (keyboards and monitors), động từ 'need' đi với V-ing để biểu đạt ý nghĩa bị động:\n  S (vật) + need + V-ing = S + need + to be + V3/ed.\n- Do đó, 'need replacing' = 'need to be replaced'.\n=> Đáp án đúng là B (replacing).",
  "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
},
  {
    "id": "Q-ENG-T04-31",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
    "topicName": "Tuần 4: Động từ nguyên mẫu (Vo/To Vo) & Danh động từ (V-ing)",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Don’t delay (46) _______ your English learning journey today and begin (47) _______ fluently like a native speaker.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "making"
      },
      {
        "id": "B",
        "content": "planning"
      },
      {
        "id": "C",
        "content": "starting"
      },
      {
        "id": "D",
        "content": "taking"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Danh động từ: động từ 'delay' (trì hoãn) đi với danh động từ (V-ing), không đi với động từ nguyên mẫu.",
      "level2_formula": "Cấu trúc: delay + V-ing (delay starting... — đừng trì hoãn việc bắt đầu...). Trong ngữ cảnh này, động từ đi sau 'delay' phải mang nghĩa 'bắt đầu hành trình'.",
      "level3_steps": "Động từ 'delay' đi với danh động từ, và chỗ trống đứng trước 'your English learning journey'. Trong các từ 'making', 'planning', 'starting', 'taking': 'making' nghĩa là tạo ra, 'planning' nghĩa là lên kế hoạch, 'taking' nghĩa là thực hiện/mang đi — từ nào kết hợp với 'journey' thành cụm có nghĩa 'bắt đầu hành trình'?"
    },
    "explanation": "Đáp án C ('starting'): 'delay starting your English learning journey' (đừng trì hoãn việc bắt đầu hành trình học tiếng Anh) — 'delay' đi với V-ing và 'starting' hợp nghĩa với 'journey'. 'Making', 'planning' và 'taking' tuy đều là V-ing nhưng không kết hợp tự nhiên với 'journey' trong nghĩa 'bắt đầu hành trình'.",
    "sourceDocTitle": "Nguồn: tiet-7-8.docx (PRACTICE — Tiết 7, 8)"
  },
  {
    "id": "Q-ENG-T04-32",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-04-dong-tu-nguyen-mau-danh-dong-tu",
    "topicName": "Tuần 4: Động từ nguyên mẫu (Vo/To Vo) & Danh động từ (V-ing)",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Don’t delay (46) _______ your English learning journey today and begin (47) _______ fluently like a native speaker.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "to speaking"
      },
      {
        "id": "B",
        "content": "speak"
      },
      {
        "id": "C",
        "content": "speaking"
      },
      {
        "id": "D",
        "content": "spoke"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Danh động từ: động từ 'begin' (bắt đầu) đi với danh động từ (V-ing) hoặc động từ nguyên mẫu có 'to'.",
      "level2_formula": "Cấu trúc: begin + V-ing (begin speaking fluently — bắt đầu nói lưu loát). Sau 'begin' không dùng động từ nguyên mẫu không 'to' hay dạng quá khứ.",
      "level3_steps": "Động từ 'begin' đi với danh động từ hoặc 'to + động từ nguyên mẫu'. Trong các cụm 'to speaking', 'speak', 'speaking', 'spoke': 'to speaking' sai vì sau 'to' không dùng V-ing, 'speak' là nguyên mẫu không 'to', 'spoke' là dạng quá khứ — dạng nào là danh động từ hợp lệ sau 'begin'?"
    },
    "explanation": "Đáp án C ('speaking'): 'begin speaking' (bắt đầu nói) là cấu trúc đúng vì 'begin' đi với V-ing. 'To speaking' sai vì sau 'to' phải là động từ nguyên mẫu; 'speak' sai vì 'begin' không đi với nguyên mẫu không 'to'; 'spoke' là dạng quá khứ, không dùng được sau 'begin'.",
    "sourceDocTitle": "Nguồn: tiet-7-8.docx (PRACTICE — Tiết 7, 8)"
  },


  // ==========================================
  // TUẦN 5: ÔN TẬP DẠNG BÀI ĐỤC LỖ QUẢNG CÁO (30 CÂU)
  // ==========================================
  {
    "id": "Q-ENG-T05-01",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following advertisement and mark the letter A, B, C, or D to indicate the correct option that best fits blank (31):\n\n**📰 Join Us to Make a Difference!**\nAre you looking for a way to help those in need? Hope for All, **(31)** _______, is dedicated to supporting underprivileged communities. Our mission is to provide food, clean water, and education to children whose families struggle to afford basic necessities.",
    "options": [
      {
        "id": "A",
        "content": "which was a non-profit organization"
      },
      {
        "id": "B",
        "content": "is a non-profit organization"
      },
      {
        "id": "C",
        "content": "a non-profit organization"
      },
      {
        "id": "D",
        "content": "that is a non-profit organization"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Cụm danh từ đồng vị (Appositive phrase) đứng giữa hai dấu phẩy bổ nghĩa cho chủ ngữ.",
      "level2_formula": "S (Hope for All), [cụm danh từ đồng vị], V chính (is dedicated)... Không được chọn mệnh đề có động từ chính chia thì vì câu đã có 'is dedicated'.",
      "level3_steps": "A sai thì (was). B sai cấu trúc vì thừa động từ 'is'. D sai vì mệnh đề quan hệ 'that' không được dùng sau dấu phẩy (non-defining). C là cụm danh từ đồng vị hoàn toàn chính xác."
    },
    "explanation": "'Hope for All' là chủ ngữ, 'is dedicated' là vị ngữ chính của câu. Giữa hai dấu phẩy cần một cụm đồng vị ngữ (appositive phrase) giải thích cho 'Hope for All', chọn 'a non-profit organization'. Không dùng 'that' sau dấu phẩy (loại D); không dùng 'is' làm câu bị hai động từ chính (loại B); không dùng 'was' vì tổ chức hiện tại vẫn đang hoạt động (loại A).",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-02",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "Read the following advertisement and mark the letter A, B, C, or D to indicate the correct option that best fits blank (32):\n\nOur mission is to provide food, clean water, and education to children **(32)** _______ families struggle to afford basic necessities. Every donation helps change lives.",
    "options": [
      {
        "id": "A",
        "content": "whose"
      },
      {
        "id": "B",
        "content": "whom"
      },
      {
        "id": "C",
        "content": "who"
      },
      {
        "id": "D",
        "content": "that"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Đại từ quan hệ chỉ quyền sở hữu giữa danh từ đứng trước và danh từ đứng sau.",
      "level2_formula": "Danh từ (children) + whose + danh từ (families) + V: gia đình của những đứa trẻ.",
      "level3_steps": "Phía sau chỗ trống là danh từ 'families' (gia đình của các em). Ta cần đại từ sở hữu 'whose'."
    },
    "explanation": "'Whose' là đại từ quan hệ chỉ sở hữu, đứng giữa danh từ chỉ người 'children' và danh từ 'families' (gia đình của những đứa trẻ này). 'Who'/'whom'/'that' không mang nghĩa sở hữu.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-03",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following advertisement and mark the letter A, B, C, or D to indicate the correct option that best fits blank (33):\n\nEvery donation, which goes directly to those in need, **(33)** _______ change lives. We organize monthly charity events for our volunteers.",
    "options": [
      {
        "id": "A",
        "content": "which helps"
      },
      {
        "id": "B",
        "content": "helping"
      },
      {
        "id": "C",
        "content": "helps"
      },
      {
        "id": "D",
        "content": "help"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Sự hòa hợp giữa chủ ngữ và động từ chính của mệnh đề chính.",
      "level2_formula": "Chủ ngữ là 'Every donation' (số ít), theo sau bởi mệnh đề quan hệ xen vào ', which goes... ,'. Chỗ trống cần động từ chính của câu chia ở thì hiện tại đơn ngôi thứ 3 số ít.",
      "level3_steps": "'Every + danh từ số ít' đi với động từ số ít thêm -s/es -> 'helps'. Loại A vì thừa 'which', loại B vì V-ing không làm động từ chính, loại D vì số nhiều."
    },
    "explanation": "Chủ ngữ chính của câu là 'Every donation' (danh từ số ít sau Every). Mệnh đề 'which goes directly to those in need' là mệnh đề phụ xen giữa hai dấu phẩy. Chỗ trống là vị ngữ chính của câu, do đó cần động từ số ít 'helps'.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-04",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "Read the following advertisement and mark the letter A, B, C, or D to indicate the correct option that best fits blank (34):\n\nWe organize monthly charity events, **(34)** _______ volunteers can contribute their time and skills to make a real impact on society.",
    "options": [
      {
        "id": "A",
        "content": "which"
      },
      {
        "id": "B",
        "content": "where"
      },
      {
        "id": "C",
        "content": "when"
      },
      {
        "id": "D",
        "content": "that"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Trạng từ quan hệ thay thế cho danh từ chỉ địa điểm/hoạt động diễn ra sự việc.",
      "level2_formula": "charity events, where + S + V: tại các sự kiện từ thiện đó, các tình nguyện viên có thể đóng góp thời gian.",
      "level3_steps": "Mệnh đề sau đầy đủ S (volunteers) + V (can contribute) + O (their time and skills). Sau dấu phẩy không dùng 'that'. Để chỉ 'nơi mà/tại sự kiện mà', dùng 'where' (= at which)."
    },
    "explanation": "'Where' thay thế cho 'monthly charity events' với nghĩa 'nơi/ở các sự kiện đó', theo sau là một mệnh đề hoàn chỉnh (volunteers can contribute...). Không dùng 'that' sau dấu phẩy; 'which' cần giới từ 'at which' vì vế sau không khuyết chủ ngữ hay tân ngữ.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-05",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following advertisement and mark the letter A, B, C, or D to indicate the correct option that best fits blank (35):\n\nLast year, we built five schools **(35)** _______ over 1,000 children in remote areas.",
    "options": [
      {
        "id": "A",
        "content": "that now educates"
      },
      {
        "id": "B",
        "content": "now educate"
      },
      {
        "id": "C",
        "content": "which now educate"
      },
      {
        "id": "D",
        "content": "now educated"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Mệnh đề quan hệ bổ nghĩa cho danh từ số nhiều 'five schools'.",
      "level2_formula": "five schools (danh từ số nhiều) + which/that + động từ số nhiều (educate không chia đuôi -s).",
      "level3_steps": "A sai vì 'educates' là số ít. B sai vì thiếu đại từ quan hệ nối hai mệnh đề. C đúng vì 'which' thay cho 'five schools' và động từ 'educate' chia số nhiều ở hiện tại theo 'now'."
    },
    "explanation": "'Five schools' là danh từ số nhiều. Mệnh đề quan hệ bổ nghĩa cần dùng đại từ 'which' và động từ chia số nhiều nguyên mẫu 'educate' do có trạng từ 'now' chỉ thực tế hiện tại. Phương án A sai vì 'educates' chia số ít.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-06",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following advertisement and mark the letter A, B, C, or D to indicate the correct option that best fits blank (36):\n\nYou can be the next person **(36)** _______ hope and happiness to others. Join us today and become a part of our community!",
    "options": [
      {
        "id": "A",
        "content": "who bringing"
      },
      {
        "id": "B",
        "content": "brings"
      },
      {
        "id": "C",
        "content": "bringing"
      },
      {
        "id": "D",
        "content": "to bring"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Rút gọn mệnh đề quan hệ khi danh từ đi sau các từ như 'the first', 'the second', 'the next', 'the last', 'the only'.",
      "level2_formula": "the next + N + to V (thay thế cho 'who brings/will bring').",
      "level3_steps": "Trước chỗ trống có 'the next person' -> dùng cụm động từ nguyên mẫu có to: 'to bring'."
    },
    "explanation": "Quy tắc rút gọn mệnh đề quan hệ: Khi danh từ đứng trước có các từ chỉ thứ tự (the first, the next, the last, the only), ta rút gọn bằng 'to V' (nghĩa chủ động). Do đó chọn 'to bring'.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-07",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following event flyer and mark the letter A, B, C, or D to indicate the correct option that best fits blank (37):\n\n**🎬 Discover the Magic of Cinema! 🎬**\nAre you a movie lover **(37)** _______ thrilling adventures and heartwarming stories? If so, you can’t miss our upcoming Film Festival!",
    "options": [
      {
        "id": "A",
        "content": "who enjoy"
      },
      {
        "id": "B",
        "content": "enjoys"
      },
      {
        "id": "C",
        "content": "enjoying"
      },
      {
        "id": "D",
        "content": "enjoyed"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Rút gọn mệnh đề quan hệ thể chủ động bằng hiện tại phân từ V-ing.",
      "level2_formula": "a movie lover who enjoys... -> rút gọn thành: a movie lover enjoying...",
      "level3_steps": "Nếu dùng đại từ 'who' thì động từ phải chia theo 'a movie lover' (số ít) thành 'who enjoys' (A sai vì dùng 'who enjoy'). B sai vì câu đã có động từ 'Are'. Do đó rút gọn dạng chủ động dùng 'enjoying' (C)."
    },
    "explanation": "Câu rút gọn mệnh đề quan hệ chủ động: 'a movie lover who enjoys...' rút gọn thành 'a movie lover enjoying...'. Phương án A sai vì 'a movie lover' là số ít nên nếu có 'who' phải là 'who enjoys'.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-08",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following event flyer and mark the letter A, B, C, or D to indicate the correct option that best fits blank (38):\n\nIf so, you can’t miss our upcoming Film Festival, **(38)** _______ place at the Grand Cinema from April 20 to April 25.",
    "options": [
      {
        "id": "A",
        "content": "which will take"
      },
      {
        "id": "B",
        "content": "will take"
      },
      {
        "id": "C",
        "content": "which will be taken"
      },
      {
        "id": "D",
        "content": "taken"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Mệnh đề quan hệ không xác định (sau dấu phẩy) chỉ sự việc trong tương lai.",
      "level2_formula": "Cụm thành ngữ 'take place' mang nghĩa diễn ra (nội động từ, luôn dùng thể chủ động, không dùng bị động).",
      "level3_steps": "Sau dấu phẩy cần đại từ 'which' thay cho 'Film Festival'. 'take place' mang nghĩa diễn ra ở tương lai nên dùng chủ động: 'which will take'. C và D sai vì chia bị động."
    },
    "explanation": "Sau dấu phẩy dùng mệnh đề quan hệ không xác định với đại từ 'which'. Cụm 'take place' (diễn ra) là nội động từ mang nghĩa chủ động, không chia bị động nên loại C và D. Loại B vì thiếu đại từ quan hệ.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-09",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following event flyer and mark the letter A, B, C, or D to indicate the correct option that best fits blank (39):\n\nThis festival, **(39)** _______ award-winning films from around the world, is a perfect opportunity for film enthusiasts to experience different cultures.",
    "options": [
      {
        "id": "A",
        "content": "Features"
      },
      {
        "id": "B",
        "content": "which features"
      },
      {
        "id": "C",
        "content": "to feature"
      },
      {
        "id": "D",
        "content": "featured"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Mệnh đề quan hệ không xác định bổ nghĩa cho chủ ngữ 'This festival'.",
      "level2_formula": "S (This festival), which + V (features), is a perfect opportunity...",
      "level3_steps": "Chủ ngữ là 'This festival', động từ chính của câu là 'is'. Giữa hai dấu phẩy cần mệnh đề quan hệ 'which features' (trình chiếu/nổi bật với). A sai vì làm câu có hai vị ngữ chính; D sai nghĩa bị động."
    },
    "explanation": "'This festival' là chủ ngữ, 'is a perfect opportunity' là vị ngữ chính. Phần giữa hai dấu phẩy là mệnh đề quan hệ bổ sung thông tin: 'which features' (nơi trình chiếu các bộ phim đoạt giải).",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-10",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "VanDung",
    "type": "multiple_choice",
    "content": "Read the following event flyer and mark the letter A, B, C, or D to indicate the correct option that best fits blank (40):\n\nOne of the highlights is 'Beyond the Stars', which was directed by the famous filmmaker John Carter and **(40)** _______ international acclaim.",
    "options": [
      {
        "id": "A",
        "content": "receiving"
      },
      {
        "id": "B",
        "content": "has received"
      },
      {
        "id": "C",
        "content": "which has received"
      },
      {
        "id": "D",
        "content": "received"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Cấu trúc song hành trong mệnh đề quan hệ nối bởi liên từ 'and'.",
      "level2_formula": "which [was directed...] and [has received...]: hai động từ cùng chia thì vị ngữ bổ nghĩa cho 'Beyond the Stars'.",
      "level3_steps": "'and' liên kết hai hành động trong mệnh đề quan hệ: phim đã được đạo diễn và hiện nay đã đạt được thành công quốc tế -> 'has received'."
    },
    "explanation": "Liên từ 'and' kết nối vị ngữ thứ hai trong mệnh đề quan hệ bắt đầu bởi 'which': 'which was directed ... and has received international acclaim'.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-11",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "Read the following emergency notice and mark the letter A, B, C, or D to indicate the correct option that best fits blank (41):\n\nDear Residents, We regret to inform you **(41)** _______ a severe flood is expected to hit our area due to continuous heavy rainfall.",
    "options": [
      {
        "id": "A",
        "content": "that"
      },
      {
        "id": "B",
        "content": "which"
      },
      {
        "id": "C",
        "content": "where"
      },
      {
        "id": "D",
        "content": "when"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Mệnh đề danh từ làm tân ngữ sau động từ 'inform sb'.",
      "level2_formula": "inform somebody that + clause (thông báo với ai rằng điều gì xảy ra).",
      "level3_steps": "Phía sau là một mệnh đề hoàn chỉnh (a severe flood is expected to hit...). Cần liên từ 'that'."
    },
    "explanation": "Cấu trúc thông báo: 'inform somebody that + clause' (thông báo với ai rằng...). Do đó chọn 'that'.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-12",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following emergency notice and mark the letter A, B, C, or D to indicate the correct option that best fits blank (42):\n\nA severe flood is expected to hit our area due to continuous heavy rainfall **(42)** _______ for the past three days.",
    "options": [
      {
        "id": "A",
        "content": "has been ongoing"
      },
      {
        "id": "B",
        "content": "which has been ongoing"
      },
      {
        "id": "C",
        "content": "to be ongoing"
      },
      {
        "id": "D",
        "content": "which ongoing"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Mệnh đề quan hệ bổ nghĩa cho danh từ chỉ vật 'continuous heavy rainfall'.",
      "level2_formula": "danh từ chỉ vật + which/that + V chia theo thì hiện tại hoàn thành tiếp diễn (for the past three days).",
      "level3_steps": "A sai vì thiếu đại từ quan hệ làm chủ ngữ. D sai vì thiếu to be trước tính từ 'ongoing'. C sai ngữ pháp. B hoàn toàn đúng."
    },
    "explanation": "'Which has been ongoing' là mệnh đề quan hệ đầy đủ gồm đại từ quan hệ 'which' thay thế cho 'heavy rainfall' và vị ngữ chia thì HTHT tiếp diễn theo dấu hiệu 'for the past three days'.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-13",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "VanDung",
    "type": "multiple_choice",
    "content": "Read the following emergency notice and mark the letter A, B, C, or D to indicate the correct option that best fits blank (43):\n\nThe local authorities, **(43)** _______ the situation, have declared a state of emergency to ensure everyone's safety.",
    "options": [
      {
        "id": "A",
        "content": "who is closely monitoring"
      },
      {
        "id": "B",
        "content": "whom are closely monitoring"
      },
      {
        "id": "C",
        "content": "are closely monitoring"
      },
      {
        "id": "D",
        "content": "closely monitoring"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Rút gọn mệnh đề quan hệ thể chủ động bằng cụm phân từ hiện tại (V-ing phrase).",
      "level2_formula": "The local authorities, who are closely monitoring..., have declared... -> rút gọn thành: The local authorities, closely monitoring...",
      "level3_steps": "A sai vì 'authorities' số nhiều mà dùng 'who is'. B sai vì 'whom' không làm chủ ngữ. C sai vì làm câu thừa vị ngữ chính. D là cụm hiện tại phân từ rút gọn chính xác."
    },
    "explanation": "Rút gọn mệnh đề quan hệ chủ động: 'who are closely monitoring' -> 'closely monitoring'. Phương án A sai vì 'authorities' số nhiều không đi với 'is'; B sai vì 'whom' không làm chủ ngữ; C sai vì làm câu có 2 vị ngữ chính.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-14",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following emergency notice and mark the letter A, B, C, or D to indicate the correct option that best fits blank (44):\n\nThe main roads **(44)** _______ the town to neighboring cities are already partially flooded and may become impassable soon.",
    "options": [
      {
        "id": "A",
        "content": "which connects"
      },
      {
        "id": "B",
        "content": "connected"
      },
      {
        "id": "C",
        "content": "connecting"
      },
      {
        "id": "D",
        "content": "connect"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Rút gọn mệnh đề quan hệ chủ động bổ nghĩa cho danh từ số nhiều 'The main roads'.",
      "level2_formula": "The main roads which connect... -> rút gọn chủ động bằng V-ing: 'connecting'.",
      "level3_steps": "A sai vì 'roads' số nhiều không đi với 'connects'. B sai vì đường tự nối chứ không bị động. D sai vì câu đã có động từ chính 'are'. Chọn C."
    },
    "explanation": "'The main roads' là chủ ngữ số nhiều, 'are already partially flooded' là vị ngữ chính. Chỗ trống cần dạng rút gọn mệnh đề quan hệ chủ động (con đường nối thị trấn với các thành phố lân cận), dùng V-ing 'connecting'.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-15",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following emergency notice and mark the letter A, B, C, or D to indicate the correct option that best fits blank (45):\n\nResidents whose homes are located in low-lying areas **(45)** _______ to evacuate immediately.",
    "options": [
      {
        "id": "A",
        "content": "are strongly advised"
      },
      {
        "id": "B",
        "content": "strongly advised"
      },
      {
        "id": "C",
        "content": "who are strongly advised"
      },
      {
        "id": "D",
        "content": "strongly advising"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Xác định động từ chính của câu ở thể bị động.",
      "level2_formula": "Chủ ngữ: 'Residents' [whose homes are located... là mệnh đề quan hệ] + V chính của câu chia bị động: 'are strongly advised'.",
      "level3_steps": "Câu chưa có động từ chính cho chủ ngữ 'Residents'. Người dân được khuyên nên sơ tán ngay lập tức -> dạng bị động 'are strongly advised'."
    },
    "explanation": "'Residents' là chủ ngữ chính, theo sau là mệnh đề quan hệ 'whose homes are located in low-lying areas'. Do đó chỗ trống cần động từ chính của câu, chia ở thể bị động: 'are strongly advised' (được khuyến cáo mạnh mẽ).",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-16",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "VanDung",
    "type": "multiple_choice",
    "content": "Read the following emergency notice and mark the letter A, B, C, or D to indicate the correct option that best fits blank (46):\n\nThe emergency shelters **(46)** _______ at the community center and local schools are now open for those in need.",
    "options": [
      {
        "id": "A",
        "content": "which has been set up"
      },
      {
        "id": "B",
        "content": "which have been set up"
      },
      {
        "id": "C",
        "content": "set up"
      },
      {
        "id": "D",
        "content": "have been set up"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Mệnh đề quan hệ bổ nghĩa cho danh từ số nhiều 'The emergency shelters' ở thể bị động.",
      "level2_formula": "The emergency shelters (số nhiều) + which have been set up...",
      "level3_steps": "A sai vì 'has' là số ít. D sai vì làm câu thừa vị ngữ chính ('are now open' là vị ngữ chính). B là mệnh đề quan hệ chuẩn xác."
    },
    "explanation": "'The emergency shelters' là danh từ số nhiều, vị ngữ chính của câu là 'are now open'. Mệnh đề quan hệ bổ nghĩa ở thể bị động số nhiều là 'which have been set up' (các nơi trú ẩn khẩn cấp được thiết lập tại...).",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-17",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following emergency notice and mark the letter A, B, C, or D to indicate the correct option that best fits blank (47):\n\nRescue teams **(47)** _______ to assist affected families will provide further instructions.",
    "options": [
      {
        "id": "A",
        "content": "have been deployed"
      },
      {
        "id": "B",
        "content": "who have been deployed"
      },
      {
        "id": "C",
        "content": "deploying"
      },
      {
        "id": "D",
        "content": "to deploy"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Mệnh đề quan hệ bổ nghĩa cho chủ ngữ chỉ người 'Rescue teams'.",
      "level2_formula": "Rescue teams + who have been deployed... + will provide (vị ngữ chính).",
      "level3_steps": "Vị ngữ chính của câu là 'will provide'. Chỗ trống thuộc mệnh đề quan hệ bổ nghĩa cho 'Rescue teams' được điều động đi làm nhiệm vụ -> 'who have been deployed'."
    },
    "explanation": "Chủ ngữ là 'Rescue teams', vị ngữ chính là 'will provide further instructions'. Chỗ trống cần mệnh đề quan hệ chỉ người ở thể bị động bổ nghĩa cho chủ ngữ: 'who have been deployed' (những đội cứu hộ đã được triển khai).",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-18",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following emergency notice and mark the letter A, B, C, or D to indicate the correct option that best fits blank (48):\n\nFor emergency assistance, please contact the disaster hotline **(48)** _______ 24/7.",
    "options": [
      {
        "id": "A",
        "content": "which is operated"
      },
      {
        "id": "B",
        "content": "which operates"
      },
      {
        "id": "C",
        "content": "to operate"
      },
      {
        "id": "D",
        "content": "operated"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Động từ 'operate' dùng với chủ ngữ 'hotline' mang nghĩa 'hoạt động'.",
      "level2_formula": "the hotline which operates 24/7 (đường dây nóng hoạt động 24/7).",
      "level3_steps": "'operate' ở đây là nội động từ mang nghĩa 'hoạt động', chủ ngữ số ít 'the hotline' đi với 'which operates'."
    },
    "explanation": "'The disaster hotline' là số ít, động từ 'operate' dùng ở dạng chủ động mang nghĩa hoạt động liên tục: 'which operates 24/7' (hoạt động 24/7).",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-19",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "Read the following advertisement and mark the letter A, B, C, or D to indicate the correct option that best fits blank (1):\n\n**🎉 PERFECT TET SOLUTIONS 🎉**\nWith your busy schedule, finding time to prepare for Tet can be **(1)** _______. That’s why we’re here to make things easy for you!",
    "options": [
      {
        "id": "A",
        "content": "frustrating"
      },
      {
        "id": "B",
        "content": "frustrated"
      },
      {
        "id": "C",
        "content": "frustratingly"
      },
      {
        "id": "D",
        "content": "frustration"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Tính từ đuôi -ing miêu tả tính chất của sự việc, tình huống.",
      "level2_formula": "Sau linking verb 'can be' cần tính từ (Adj). Sự việc 'finding time to prepare for Tet' gây mệt mỏi, căng thẳng nên dùng tính từ đuôi -ing: 'frustrating'.",
      "level3_steps": "Chủ ngữ là danh từ/V-ing chỉ sự việc ('finding time...') -> dùng tính từ đuôi -ing. Loại B (-ed chỉ cảm xúc con người), C (trạng từ), D (danh từ)."
    },
    "explanation": "Sau động từ liên kết 'be' cần tính từ. Chủ ngữ 'finding time to prepare for Tet' là một sự việc/hành động mang tính chất gây căng thẳng, khó khăn nên dùng tính từ chủ động tận cùng bằng -ing: 'frustrating'.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-20",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following advertisement and mark the letter A, B, C, or D to indicate the correct option that best fits blank (2):\n\nWe provide top-notch **(2)** _______ to assist your family during the festive season with absolute peace of mind.",
    "options": [
      {
        "id": "A",
        "content": "service customer professional"
      },
      {
        "id": "B",
        "content": "customer professional service"
      },
      {
        "id": "C",
        "content": "professional customer service"
      },
      {
        "id": "D",
        "content": "service professional customer"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Trật tự từ trong cụm danh từ: Tính từ + Danh từ phụ + Danh từ chính.",
      "level2_formula": "Tính từ 'professional' (chuyên nghiệp) bổ nghĩa cho cụm danh từ 'customer service' (dịch vụ khách hàng).",
      "level3_steps": "Thứ tự đúng: professional (tính từ) + customer (danh từ bổ nghĩa) + service (danh từ trung tâm) -> 'professional customer service'."
    },
    "explanation": "Trật tự cụm danh từ trong tiếng Anh: tính từ đứng trước danh từ ghép để bổ nghĩa: 'professional customer service' (dịch vụ chăm sóc khách hàng chuyên nghiệp).",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-21",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following advertisement and mark the letter A, B, C, or D to indicate the correct option that best fits blank (3):\n\nEnjoy our traditional holiday dishes **(3)** _______ with authentic organic ingredients and time-honored recipes.",
    "options": [
      {
        "id": "A",
        "content": "are made"
      },
      {
        "id": "B",
        "content": "making"
      },
      {
        "id": "C",
        "content": "made"
      },
      {
        "id": "D",
        "content": "which made"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Rút gọn mệnh đề quan hệ thể bị động bằng quá khứ phân từ (V-ed/V3).",
      "level2_formula": "dishes which are made with... -> rút gọn thành: dishes made with...",
      "level3_steps": "Món ăn được chế biến từ nguyên liệu hữu cơ (bị động) -> dùng phân từ hai 'made'."
    },
    "explanation": "Câu rút gọn mệnh đề quan hệ bị động bổ nghĩa cho 'dishes': 'which are made with...' được rút gọn thành 'made with...'.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-22",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following advertisement and mark the letter A, B, C, or D to indicate the correct option that best fits blank (4):\n\nThey are prepared so perfectly that you simply can’t resist **(4)** _______ them.",
    "options": [
      {
        "id": "A",
        "content": "to tasting"
      },
      {
        "id": "B",
        "content": "tasting"
      },
      {
        "id": "C",
        "content": "to taste"
      },
      {
        "id": "D",
        "content": "taste"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Sau 'can't resist' (không thể cưỡng lại) động từ ở dạng V-ing.",
      "level2_formula": "can't resist + V-ing (không thể cưỡng lại việc làm gì).",
      "level3_steps": "Cụm 'can't resist' luôn đi với dạng nào của động từ? Trong 4 phương án to tasting / tasting / to taste / taste, dạng nào đứng sau 'can't resist'?"
    },
    "explanation": "'Can't resist' (không thể cưỡng lại) luôn đi với V-ing. Vì vậy đáp án đúng là B 'tasting'.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-23",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following advertisement and mark the letter A, B, C, or D to indicate the correct option that best fits blank (5):\n\nDon’t let a messy house **(5)** _______ people the wrong impression that you don’t care about your home or the holiday spirit.",
    "options": [
      {
        "id": "A",
        "content": "make"
      },
      {
        "id": "B",
        "content": "create"
      },
      {
        "id": "C",
        "content": "give"
      },
      {
        "id": "D",
        "content": "put"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Cụm từ cố định 'give someone the wrong impression' (tạo ấn tượng sai cho ai).",
      "level2_formula": "give + somebody + the impression (tạo ấn tượng cho ai đó).",
      "level3_steps": "Câu nói về ngôi nhà bừa bộn tạo ấn tượng sai cho khách đến chơi. Trong 4 động từ make / create / give / put, động từ nào kết hợp với 'people the wrong impression'?"
    },
    "explanation": "Cụm cố định là 'give someone the wrong impression' (gây ấn tượng sai cho ai). Đáp án đúng là C 'give'.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-24",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "Read the following advertisement and mark the letter A, B, C, or D to indicate the correct option that best fits blank (6):\n\nWe’ll also provide decorations that differ **(6)** _______ style and theme, bringing a unique and festive vibe to your home for a memorable Tet celebration.",
    "options": [
      {
        "id": "A",
        "content": "in"
      },
      {
        "id": "B",
        "content": "from"
      },
      {
        "id": "C",
        "content": "with"
      },
      {
        "id": "D",
        "content": "about"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Cụm từ 'differ in' (khác nhau về mặt nào đó).",
      "level2_formula": "differ + in + danh từ (khác nhau về...).",
      "level3_steps": "Câu nói về đồ trang trí khác nhau về phong cách và chủ đề. Trong 4 giới từ in / from / with / about, giới từ nào đi sau 'differ' khi nói khác nhau về một khía cạnh?"
    },
    "explanation": "'Differ in something' có nghĩa là khác nhau về mặt nào đó (ở đây là về style and theme). Đáp án đúng là A 'in'.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-25",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following technology product advertisement and mark the letter A, B, C, or D to indicate the correct option that best fits blank (15):\n\n**📱 SMARTPHONES & PRODUCTIVITY 📱**\nSmartphones have become an essential part of our daily lives, **(15)** _______ a plenty of apps that can help us with our daily tasks.",
    "options": [
      {
        "id": "A",
        "content": "offered"
      },
      {
        "id": "B",
        "content": "offering"
      },
      {
        "id": "C",
        "content": "which is offered"
      },
      {
        "id": "D",
        "content": "is offering"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Rút gọn mệnh đề quan hệ thể chủ động hoặc phân từ hiện tại chỉ kết quả/bổ sung.",
      "level2_formula": "Smartphones have become..., offering... (mang lại vô số ứng dụng hỗ trợ công việc).",
      "level3_steps": "Điện thoại thông minh chủ động cung cấp ứng dụng -> dùng hiện tại phân từ V-ing: 'offering'."
    },
    "explanation": "Dùng hiện tại phân từ (V-ing) 'offering' để rút gọn mệnh đề quan hệ chủ động (which offer a plenty of apps...) bổ sung ý nghĩa cho mệnh đề trước.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-26",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following technology product advertisement and mark the letter A, B, C, or D to indicate the correct option that best fits blank (16):\n\nStudyPro is a **(16)** _______ that allows high school seniors to organize study schedules effectively.",
    "options": [
      {
        "id": "A",
        "content": "useful smartphone app"
      },
      {
        "id": "B",
        "content": "useful app smartphone"
      },
      {
        "id": "C",
        "content": "app useful smartphone"
      },
      {
        "id": "D",
        "content": "smartphone useful app"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Trật tự từ trong cụm danh từ tiếng Anh.",
      "level2_formula": "Tính từ (useful) + Danh từ đóng vai trò bổ nghĩa (smartphone) + Danh từ chính (app).",
      "level3_steps": "Ứng dụng trên điện thoại thông minh hữu ích: 'useful' đứng trước 'smartphone app'."
    },
    "explanation": "Cụm danh từ đúng quy tắc trật tự từ: Tính từ 'useful' đứng trước cụm danh từ ghép 'smartphone app' tạo thành 'useful smartphone app' (ứng dụng điện thoại thông minh hữu ích).",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-27",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "Read the following technology product advertisement and mark the letter A, B, C, or D to indicate the correct option that best fits blank (17):\n\nThe app comes fully equipped **(17)** _______ smart notifications, cloud sync, and progress charts.",
    "options": [
      {
        "id": "A",
        "content": "at"
      },
      {
        "id": "B",
        "content": "for"
      },
      {
        "id": "C",
        "content": "with"
      },
      {
        "id": "D",
        "content": "in"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Giới từ đi với phân từ/tính từ 'equipped'.",
      "level2_formula": "be equipped with something (được trang bị với cái gì).",
      "level3_steps": "'equipped' đi kèm với giới từ 'with'."
    },
    "explanation": "Cụm từ: 'equipped with sth' (được trang bị tính năng gì). Do đó giới từ đúng là 'with'.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-28",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following technology product advertisement and mark the letter A, B, C, or D to indicate the correct option that best fits blank (18):\n\nWith this app, users can easily manage study sessions, making it simpler to **(18)** _______ track of what needs to be reviewed before exams.",
    "options": [
      {
        "id": "A",
        "content": "set"
      },
      {
        "id": "B",
        "content": "keep"
      },
      {
        "id": "C",
        "content": "pay"
      },
      {
        "id": "D",
        "content": "take"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Cụm thành ngữ mang nghĩa theo dõi, nắm bắt thông tin.",
      "level2_formula": "keep track of something (theo dõi tiến độ/thông tin của cái gì).",
      "level3_steps": "Đi với 'track of' là động từ 'keep'."
    },
    "explanation": "Thành ngữ: 'keep track of sth' có nghĩa là theo dõi, ghi nhớ và kiểm soát tiến độ của cái gì. Các từ khác không tạo thành cụm từ có nghĩa này.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-29",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following technology product advertisement and mark the letter A, B, C, or D to indicate the correct option that best fits blank (19):\n\nDo not hesitate **(19)** _______ your learning statistics every evening to evaluate your daily progress.",
    "options": [
      {
        "id": "A",
        "content": "check"
      },
      {
        "id": "B",
        "content": "checking"
      },
      {
        "id": "C",
        "content": "to checking"
      },
      {
        "id": "D",
        "content": "to check"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Dạng động từ theo sau 'hesitate'.",
      "level2_formula": "hesitate to do something (ngập ngừng, ngần ngại làm việc gì).",
      "level3_steps": "'hesitate' đi trực tiếp với to V -> 'to check'."
    },
    "explanation": "Cấu trúc: 'hesitate + to V' (do dự, ngần ngại làm gì). Trong câu phủ định/mệnh lệnh: 'Do not hesitate to check...' (Đừng ngần ngại kiểm tra...).",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T05-30",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-05-duc-lo-quang-cao",
    "topicName": "Tuần 5: Ôn tập dạng bài đục lỗ quảng cáo",
    "chapterName": "Chủ đề 1: Dạng bài đục lỗ 1 (Form bài quảng cáo) (Tuần 1 – 5)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following technology product advertisement and mark the letter A, B, C, or D to indicate the correct option that best fits blank (20):\n\nMany people also enjoy the feature that allows them **(19)** ________ their progress daily, which can be very **(20)** ________.",
    "options": [
      {
        "id": "A",
        "content": "motivated"
      },
      {
        "id": "B",
        "content": "motivating"
      },
      {
        "id": "C",
        "content": "motivatingly"
      },
      {
        "id": "D",
        "content": "motivate"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Tính từ đuôi -ing miêu tả sự vật gây ra cảm xúc; tính từ đuôi -ed miêu tả cảm xúc của người.",
      "level2_formula": "Mệnh đề 'which can be very (20) ___' miêu tả 'the feature' (tính năng — sự vật) → dùng tính từ -ing.",
      "level3_steps": "Chỗ trống (20) miêu tả 'the feature' — một tính năng gây cảm hứng cho người dùng. Trong 4 dạng motivated / motivating / motivatingly / motivate, dạng nào là tính từ miêu tả sự vật gây ra cảm xúc?"
    },
    "explanation": "Mệnh đề 'which can be very (20) ___' miêu tả 'the feature' (tính năng — sự vật gây cảm hứng) nên dùng tính từ -ing 'motivating'. 'Motivated' chỉ dùng cho người cảm thấy có động lực. Đáp án đúng là B.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },

  // ==========================================
  // TUẦN 6: GIỚI TỪ THEO SAU TÍNH TỪ VÀ ĐỘNG TỪ (30 CÂU)
  // ==========================================
  {
    "id": "Q-ENG-T06-01",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "Lan is exceptionally good _______ solving complex mathematical equations under strict time limits.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "at"
      },
      {
        "id": "B",
        "content": "in"
      },
      {
        "id": "C",
        "content": "on"
      },
      {
        "id": "D",
        "content": "with"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Giới từ đi với tính từ 'good' chỉ năng khiếu hoặc sự thành thạo trong một lĩnh vực.",
      "level2_formula": "be good at + V-ing / Noun (giỏi về việc gì/môn gì).",
      "level3_steps": "Sau 'good' chỉ sự giỏi giang trong giải toán -> chọn giới từ 'at'."
    },
    "explanation": "Cấu trúc: 'be good at + N/V-ing' có nghĩa là giỏi về cái gì hoặc thành thạo làm việc gì. Ngược lại là 'be bad at'. Do đó đáp án đúng là A (at).",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-02",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "Many high school students are deeply interested _______ artificial intelligence and robotic engineering.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "for"
      },
      {
        "id": "B",
        "content": "in"
      },
      {
        "id": "C",
        "content": "about"
      },
      {
        "id": "D",
        "content": "with"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Giới từ đi với tính từ 'interested' chỉ sự hứng thú, quan tâm.",
      "level2_formula": "be interested in + N/V-ing (hứng thú, quan tâm đến cái gì).",
      "level3_steps": "'interested' luôn đi kèm với giới từ 'in'."
    },
    "explanation": "Cấu trúc: 'be interested in something' (quan tâm, có hứng thú với điều gì). Đáp án đúng là B (in).",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-03",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "The teachers and parents were extremely proud _______ Nam when he won first place in the national science contest.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "about"
      },
      {
        "id": "B",
        "content": "of"
      },
      {
        "id": "C",
        "content": "with"
      },
      {
        "id": "D",
        "content": "for"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Giới từ đi với tính từ 'proud' biểu thị sự tự hào.",
      "level2_formula": "be proud of somebody / something (tự hào về ai / cái gì) = take pride in.",
      "level3_steps": "'proud' luôn kết hợp với giới từ 'of'."
    },
    "explanation": "Cấu trúc: 'be proud of sb/sth' (tự hào về ai/điều gì). Đồng nghĩa với cụm 'take pride in sb/sth'. Đáp án B.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-04",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "The monitor is responsible _______ keeping attendance records and maintaining order in the classroom.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "with"
      },
      {
        "id": "B",
        "content": "to"
      },
      {
        "id": "C",
        "content": "for"
      },
      {
        "id": "D",
        "content": "in"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Giới từ đi với tính từ 'responsible' chỉ trách nhiệm.",
      "level2_formula": "be responsible for + N / V-ing (chịu trách nhiệm về việc gì).",
      "level3_steps": "'responsible' đi với giới từ 'for'."
    },
    "explanation": "Cấu trúc: 'be responsible for sth/doing sth' có nghĩa là chịu trách nhiệm về việc gì. Đáp án C.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-05",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "My younger sister is very keen _______ learning foreign languages, especially French and Japanese.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "on"
      },
      {
        "id": "B",
        "content": "in"
      },
      {
        "id": "C",
        "content": "at"
      },
      {
        "id": "D",
        "content": "of"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Giới từ đi với tính từ 'keen' mang nghĩa say mê, thích thú.",
      "level2_formula": "be keen on + N/V-ing (say mê, thích thú cái gì) = be fond of.",
      "level3_steps": "'keen' luôn đi với giới từ 'on'."
    },
    "explanation": "Cấu trúc: 'be keen on + V-ing/N' (say mê, rất thích cái gì). Phân biệt với 'be fond of' và 'be interested in'. Đáp án A.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-06",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "All twelfth-graders are extremely excited _______ the upcoming cultural field trip to Da Lat.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "about"
      },
      {
        "id": "B",
        "content": "with"
      },
      {
        "id": "C",
        "content": "for"
      },
      {
        "id": "D",
        "content": "to"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Giới từ đi với tính từ 'excited' chỉ tâm trạng háo hức, phấn khích.",
      "level2_formula": "be excited about + N / V-ing (hào hứng, phấn khởi về cái gì).",
      "level3_steps": "'excited' đi với 'about'."
    },
    "explanation": "Cấu trúc: 'be excited about something' mang nghĩa háo hức, phấn khởi về điều gì sắp tới. Đáp án A.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-07",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "When he was a little child, he used to be terrified and afraid _______ the dark.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "at"
      },
      {
        "id": "B",
        "content": "with"
      },
      {
        "id": "C",
        "content": "of"
      },
      {
        "id": "D",
        "content": "from"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Giới từ đi với các tính từ chỉ nỗi sợ hãi (afraid, scared, terrified).",
      "level2_formula": "be afraid / scared / terrified of + N / V-ing (sợ cái gì).",
      "level3_steps": "'afraid' luôn đi kèm giới từ 'of'."
    },
    "explanation": "Cấu trúc: 'be afraid of sth' (sợ hãi cái gì). Tương tự: 'scared of', 'frightened of'. Đáp án C.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-08",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "With adequate training, human beings are capable _______ accomplishing extraordinary intellectual feats.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "for"
      },
      {
        "id": "B",
        "content": "to"
      },
      {
        "id": "C",
        "content": "of"
      },
      {
        "id": "D",
        "content": "in"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Giới từ đi với tính từ 'capable' chỉ khả năng, năng lực.",
      "level2_formula": "be capable of + V-ing / N (có khả năng làm gì). Lưu ý: 'able' thì đi với 'to V'.",
      "level3_steps": "Sau 'capable' đi kèm giới từ 'of' + V-ing."
    },
    "explanation": "Cấu trúc: 'be capable of + V-ing' (có khả năng làm được việc gì). Phân biệt với 'be able to V'. Đáp án C.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-09",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "It took the foreign exchange students several months to get accustomed _______ the tropical climate of Vietnam.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "with"
      },
      {
        "id": "B",
        "content": "to"
      },
      {
        "id": "C",
        "content": "for"
      },
      {
        "id": "D",
        "content": "in"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Giới từ đi với tính từ 'accustomed' chỉ sự quen thuộc với điều gì.",
      "level2_formula": "be / get accustomed to + N / V-ing (quen với cái gì) = be used to.",
      "level3_steps": "'accustomed' luôn đi với giới từ 'to'."
    },
    "explanation": "Cấu trúc: 'be/get accustomed to + N/V-ing' có nghĩa là đã quen thuộc thích nghi với cái gì. Đáp án B.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-10",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "Dong Thap province is famous _______ its vast lotus fields, friendly local people, and scenic eco-tourism spots.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "for"
      },
      {
        "id": "B",
        "content": "about"
      },
      {
        "id": "C",
        "content": "with"
      },
      {
        "id": "D",
        "content": "by"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Giới từ đi với tính từ 'famous' chỉ sự nổi tiếng vì một đặc điểm nào đó.",
      "level2_formula": "be famous for something (nổi tiếng vì cái gì) = be well-known for.",
      "level3_steps": "'famous' đi với giới từ 'for'."
    },
    "explanation": "Cấu trúc: 'be famous for sth' (nổi tiếng vì điều gì/đặc sản gì). Đáp án A.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-11",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "Life in modern bustling metropolises is completely different _______ life in peaceful rural villages.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "with"
      },
      {
        "id": "B",
        "content": "from"
      },
      {
        "id": "C",
        "content": "to"
      },
      {
        "id": "D",
        "content": "against"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Giới từ đi với tính từ 'different' biểu thị sự khác biệt.",
      "level2_formula": "be different from something (khác biệt với cái gì).",
      "level3_steps": "'different' kết hợp chuẩn nhất với 'from'."
    },
    "explanation": "Cấu trúc: 'be different from sth' (khác biệt với cái gì). Đáp án B.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-12",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Young citizens should be fully aware _______ their environmental responsibilities to combat climate change.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "of"
      },
      {
        "id": "B",
        "content": "for"
      },
      {
        "id": "C",
        "content": "about"
      },
      {
        "id": "D",
        "content": "with"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Giới từ đi với tính từ 'aware' mang nghĩa ý thức, nhận thức được.",
      "level2_formula": "be aware of something (ý thức, nhận biết được điều gì) = be conscious of.",
      "level3_steps": "'aware' luôn đi kèm giới từ 'of'."
    },
    "explanation": "Cấu trúc: 'be aware of sth' (nhận thức được cái gì). Đáp án A.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-13",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "The school principal was highly satisfied _______ the disciplined and creative performance of all contestants.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "with"
      },
      {
        "id": "B",
        "content": "to"
      },
      {
        "id": "C",
        "content": "for"
      },
      {
        "id": "D",
        "content": "about"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Giới từ đi với tính từ 'satisfied' chỉ sự hài lòng.",
      "level2_formula": "be satisfied with something (hài lòng, thỏa mãn với cái gì) = be pleased with.",
      "level3_steps": "'satisfied' đi với giới từ 'with'."
    },
    "explanation": "Cấu trúc: 'be satisfied with sth' (hài lòng, thỏa mãn với điều gì). Đáp án A.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-14",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "After graduating from university, young adults should strive to be financially independent _______ their parents.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "on"
      },
      {
        "id": "B",
        "content": "of"
      },
      {
        "id": "C",
        "content": "with"
      },
      {
        "id": "D",
        "content": "to"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Phân biệt giới từ giữa 'dependent' và 'independent'.",
      "level2_formula": "dependent ON (phụ thuộc vào) >< independent OF (độc lập, không phụ thuộc vào).",
      "level3_steps": "Ở đây dùng tính từ 'independent' nên giới từ đi kèm là 'of'."
    },
    "explanation": "Cấu trúc quan trọng cần phân biệt:\n- be dependent ON sth/sb: phụ thuộc vào ai/cái gì.\n- be independent OF sth/sb: độc lập, tự chủ, không lệ thuộc vào ai/cái gì.\nDo đó đáp án đúng là B (of).",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-15",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "This advanced vocational training course is extremely suitable _______ candidates seeking immediate employment.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "to"
      },
      {
        "id": "B",
        "content": "for"
      },
      {
        "id": "C",
        "content": "with"
      },
      {
        "id": "D",
        "content": "in"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Giới từ đi với tính từ 'suitable' chỉ sự phù hợp.",
      "level2_formula": "be suitable for somebody / something (phù hợp, thích hợp cho ai/cái gì).",
      "level3_steps": "'suitable' đi kèm với 'for'."
    },
    "explanation": "Cấu trúc: 'be suitable for sb/sth' (phù hợp, thích hợp với ai/mục đích gì). Đáp án B.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-16",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "Your future academic success depends largely _______ your personal diligence and consistent daily effort.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "on"
      },
      {
        "id": "B",
        "content": "in"
      },
      {
        "id": "C",
        "content": "to"
      },
      {
        "id": "D",
        "content": "for"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Giới từ đi với động từ 'depend' mang nghĩa phụ thuộc vào.",
      "level2_formula": "depend on somebody / something (phụ thuộc vào ai/cái gì) = rely on.",
      "level3_steps": "'depend' luôn đi với giới từ 'on'."
    },
    "explanation": "Cấu trúc: 'depend on sb/sth' (phụ thuộc, dựa vào ai/cái gì). Đồng nghĩa với 'rely on'. Đáp án A.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-17",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "All students are looking forward _______ receiving the final results of their high school graduation trial exam.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "to"
      },
      {
        "id": "B",
        "content": "for"
      },
      {
        "id": "C",
        "content": "at"
      },
      {
        "id": "D",
        "content": "about"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Cụm động từ 'look forward to' là cấu trúc đặc biệt đi với V-ing.",
      "level2_formula": "look forward to + V-ing / Noun ('to' ở đây là giới từ, không phải to-V).",
      "level3_steps": "Cụm cố định: look forward + to + V-ing -> chọn giới từ 'to'."
    },
    "explanation": "Cấu trúc: 'look forward to + V-ing/N' (trông đợi, mong chờ điều gì). 'To' ở đây là giới từ đi kèm. Đáp án A.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-18",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "He sincerely apologized to the teacher _______ arriving late for the morning revision session.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "with"
      },
      {
        "id": "B",
        "content": "about"
      },
      {
        "id": "C",
        "content": "for"
      },
      {
        "id": "D",
        "content": "at"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Cấu trúc của động từ 'apologize'.",
      "level2_formula": "apologize to somebody for something / doing something (xin lỗi ai vì việc gì).",
      "level3_steps": "Sau 'to the teacher' là lý do xin lỗi -> dùng giới từ 'for' + V-ing."
    },
    "explanation": "Cấu trúc: 'apologize to sb for doing sth' (xin lỗi ai vì đã làm điều gì). Do đó chọn 'for'. Đáp án C.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-19",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "Through perseverance and disciplined practice, she finally succeeded _______ passing the IELTS exam with a score of 8.0.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "in"
      },
      {
        "id": "B",
        "content": "on"
      },
      {
        "id": "C",
        "content": "at"
      },
      {
        "id": "D",
        "content": "with"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Giới từ đi với động từ 'succeed'.",
      "level2_formula": "succeed in + V-ing / N (thành công trong việc gì).",
      "level3_steps": "'succeed' luôn đi kèm với giới từ 'in'."
    },
    "explanation": "Cấu trúc: 'succeed in doing sth' có nghĩa là thành công trong việc làm gì. Phân biệt với 'manage to V'. Đáp án A.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-20",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "Please turn off all mobile notifications so that you can concentrate _______ your reading task.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "into"
      },
      {
        "id": "B",
        "content": "on"
      },
      {
        "id": "C",
        "content": "for"
      },
      {
        "id": "D",
        "content": "with"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Giới từ đi với động từ 'concentrate' biểu thị sự tập trung.",
      "level2_formula": "concentrate on + N / V-ing (tập trung vào cái gì) = focus on.",
      "level3_steps": "'concentrate' luôn đi cùng giới từ 'on'."
    },
    "explanation": "Cấu trúc: 'concentrate on sth' (tập trung vào điều gì). Tương đương với 'focus on'. Đáp án B.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-21",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "More than two hundred youths enthusiastically participated _______ the green campus clean-up campaign.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "to"
      },
      {
        "id": "B",
        "content": "in"
      },
      {
        "id": "C",
        "content": "for"
      },
      {
        "id": "D",
        "content": "at"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Giới từ đi với động từ 'participate' chỉ sự tham gia.",
      "level2_formula": "participate in something (tham gia vào cái gì) = take part in.",
      "level3_steps": "'participate' luôn đi cùng giới từ 'in'."
    },
    "explanation": "Cấu trúc: 'participate in sth' (tham gia vào hoạt động gì). Đồng nghĩa với 'take part in', 'join in'. Đáp án B.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-22",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "High school seniors often find effective relaxation techniques to cope _______ severe exam stress.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "with"
      },
      {
        "id": "B",
        "content": "for"
      },
      {
        "id": "C",
        "content": "against"
      },
      {
        "id": "D",
        "content": "about"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Cụm động từ mang nghĩa đối phó, xử lý tình huống khó khăn.",
      "level2_formula": "cope with something = deal with something (đối phó, xử lý cái gì).",
      "level3_steps": "'cope' luôn đi kèm với giới từ 'with'."
    },
    "explanation": "Cấu trúc: 'cope with sth' có nghĩa là đương đầu, giải quyết, đối phó với khó khăn. Đáp án A.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-23",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Protective face masks and helmets help prevent workers _______ breathing toxic dust and suffering injuries.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "against"
      },
      {
        "id": "B",
        "content": "from"
      },
      {
        "id": "C",
        "content": "out of"
      },
      {
        "id": "D",
        "content": "with"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Cấu trúc ngăn chặn ai làm gì hoặc bị cái gì tác động.",
      "level2_formula": "prevent sb / sth from + V-ing = stop sb / sth from + V-ing.",
      "level3_steps": "Đi với 'prevent sb' là giới từ 'from' + V-ing."
    },
    "explanation": "Cấu trúc: 'prevent someone from doing something' (ngăn chặn ai làm gì/khỏi cái gì). Đáp án B.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-24",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Whenever I visit Sa Dec flower village, the vibrant blooming flowers remind me _______ my tranquil childhood.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "about"
      },
      {
        "id": "B",
        "content": "of"
      },
      {
        "id": "C",
        "content": "with"
      },
      {
        "id": "D",
        "content": "for"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Cấu trúc 'remind' khi gợi nhớ về kỷ niệm hoặc hình ảnh trong quá khứ.",
      "level2_formula": "remind somebody of somebody / something (gợi cho ai nhớ đến ai/cái gì).",
      "level3_steps": "Gợi nhớ kỷ niệm tuổi thơ -> 'remind me of'."
    },
    "explanation": "Cấu trúc: 'remind sb of sb/sth' (khiến ai nhớ đến ai/cái gì). Lưu ý: 'remind sb to V' là nhắc nhở ai làm gì. Ở đây là gợi nhớ kỷ niệm nên dùng 'of'. Đáp án B.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-25",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "The school management board warmly congratulated the debate team _______ winning the provincial championship.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "for"
      },
      {
        "id": "B",
        "content": "on"
      },
      {
        "id": "C",
        "content": "with"
      },
      {
        "id": "D",
        "content": "in"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Giới từ đi với động từ 'congratulate' để chúc mừng nhân dịp/thành tích gì.",
      "level2_formula": "congratulate somebody on something / doing something (chúc mừng ai vì thành tích gì).",
      "level3_steps": "Đi với 'congratulate sb' là giới từ 'on'."
    },
    "explanation": "Cấu trúc: 'congratulate sb on sth/doing sth' (chúc mừng ai về thành tích/dịp gì). Đáp án B (on).",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-26",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "VanDung",
    "type": "multiple_choice",
    "content": "Several environmental groups strongly objected _______ building a coal-fired power plant near the sanctuary.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "against"
      },
      {
        "id": "B",
        "content": "with"
      },
      {
        "id": "C",
        "content": "to"
      },
      {
        "id": "D",
        "content": "for"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Động từ 'object' mang nghĩa phản đối, 'to' là giới từ đi với V-ing.",
      "level2_formula": "object to + V-ing / Noun (phản đối việc gì).",
      "level3_steps": "'object' đi với giới từ 'to' + V-ing."
    },
    "explanation": "Cấu trúc: 'object to + V-ing/N' (phản đối điều gì). Giới từ bắt buộc là 'to'. Đáp án C.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-27",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Teenagers should avoid spending too much money and valuable time _______ addictive mobile video games.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "for"
      },
      {
        "id": "B",
        "content": "in"
      },
      {
        "id": "C",
        "content": "on"
      },
      {
        "id": "D",
        "content": "with"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Cấu trúc của động từ 'spend' khi đi với tiền bạc hoặc thời gian cho một đối tượng danh từ.",
      "level2_formula": "spend time / money on something (dành tiền/thời gian vào việc gì). Nếu là động từ thì spend time + V-ing.",
      "level3_steps": "Phía sau là cụm danh từ 'addictive mobile video games' -> dùng giới từ 'on'."
    },
    "explanation": "Cấu trúc: 'spend money/time on sth' (chi tiêu tiền/thời gian vào cái gì). Do đó chọn giới từ 'on'. Đáp án C.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-28",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "Interested applicants should sign up _______ the international volunteer leadership training before the end of this month.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "for"
      },
      {
        "id": "B",
        "content": "to"
      },
      {
        "id": "C",
        "content": "with"
      },
      {
        "id": "D",
        "content": "at"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Cụm động từ chỉ sự đăng ký tham gia một khóa học, hoạt động.",
      "level2_formula": "sign up for something (đăng ký tham gia cái gì).",
      "level3_steps": "'sign up' luôn đi kèm với giới từ 'for'."
    },
    "explanation": "Cụm động từ: 'sign up for sth' mang nghĩa đăng ký tham gia khóa học/hoạt động nào đó (xuất hiện trong văn bản quảng cáo Tiết 7+8). Đáp án A.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-29",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "The charitable foundation aims to provide underprivileged students _______ free textbooks and scholarship grants.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "for"
      },
      {
        "id": "B",
        "content": "with"
      },
      {
        "id": "C",
        "content": "to"
      },
      {
        "id": "D",
        "content": "in"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Cấu trúc của động từ 'provide'.",
      "level2_formula": "provide somebody WITH something = provide something TO / FOR somebody (cung cấp cho ai cái gì).",
      "level3_steps": "Phía sau là tân ngữ chỉ người 'underprivileged students' + chỗ trống + vật -> dùng giới từ 'with'."
    },
    "explanation": "Cấu trúc phân biệt:\n- provide sb WITH sth: cung cấp cho ai cái gì.\n- provide sth TO/FOR sb: cung cấp cái gì cho ai.\nỞ đây tân ngữ là 'underprivileged students' (người) nên dùng 'with'. Đáp án B.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },
  {
    "id": "Q-ENG-T06-30",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Regular physical exercise and healthy nutrition contribute greatly _______ enhancing cognitive abilities and overall well-being.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "to"
      },
      {
        "id": "B",
        "content": "for"
      },
      {
        "id": "C",
        "content": "into"
      },
      {
        "id": "D",
        "content": "in"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Giới từ đi với động từ 'contribute' chỉ sự đóng góp, góp phần.",
      "level2_formula": "contribute to + N / V-ing (đóng góp vào, góp phần vào việc gì).",
      "level3_steps": "'contribute' luôn đi kèm với giới từ 'to'."
    },
    "explanation": "Cấu trúc: 'contribute to + N/V-ing' có nghĩa là góp phần vào việc gì. Giới từ đúng là 'to'. Đáp án A.",
    "sourceDocTitle": "Kế hoạch Ôn thi TN THPT - Tổ Tiếng Anh THPT Nguyễn Sinh Sắc"
  },  {
    "id": "Q-ENG-T06-31",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (1):\n\n\"How can I fully immerse myself (1) _____ a new culture? Will I feel (2) _____ an advantage or struggle to adapt?\" These are common concerns, but now you have the perfect solution! Introducing Culture Exchange Hub, a platform (3) _____ to travelers, students, and cultural enthusiasts. Whether you are (4) _____ about history, art, or traditions, we provide resources that help you assimilate into new environments effortlessly. Our program is (5) _____ of immersive experiences, including live discussions with locals, virtual city tours, and interactive language workshops. You can explore activities (6) _____ to all ages and backgrounds.\n(7) _____ the end of the program, you will be (8) _____ with global customs and traditions. This initiative is beneficial (9) _____ anyone eager to broaden their cultural knowledge. We believe culture should be accessible to everyone, which is why our materials are free (10) _____ unnecessary barriers like language limitations.",
    "options": [
      {
        "id": "A",
        "content": "with"
      },
      {
        "id": "B",
        "content": "by"
      },
      {
        "id": "C",
        "content": "for"
      },
      {
        "id": "D",
        "content": "in"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Động từ 'immerse' (đắm mình) luôn đi với giới từ 'in' (immerse oneself in sth).",
      "level2_formula": "Cấu trúc: immerse (oneself) in + danh từ (nền văn hóa, ngôn ngữ...).",
      "level3_steps": "Sau 'immerse myself' cần một giới từ trước 'a new culture'. Trong các giới từ 'with', 'by', 'for', 'in': 'with' chỉ cùng với, 'by' chỉ cách thức, 'for' chỉ mục đích — giới từ nào đi với 'immerse' để chỉ 'đắm mình trong'?"
    },
    "explanation": "Đáp án D ('in'): cụm cố định 'immerse oneself in a new culture' (đắm mình trong nền văn hóa mới). 'With'/'by'/'for' không kết hợp với 'immerse'.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-32",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (2):\n\n\"How can I fully immerse myself (1) _____ a new culture? Will I feel (2) _____ an advantage or struggle to adapt?\" These are common concerns, but now you have the perfect solution! Introducing Culture Exchange Hub, a platform (3) _____ to travelers, students, and cultural enthusiasts. Whether you are (4) _____ about history, art, or traditions, we provide resources that help you assimilate into new environments effortlessly. Our program is (5) _____ of immersive experiences, including live discussions with locals, virtual city tours, and interactive language workshops. You can explore activities (6) _____ to all ages and backgrounds.\n(7) _____ the end of the program, you will be (8) _____ with global customs and traditions. This initiative is beneficial (9) _____ anyone eager to broaden their cultural knowledge. We believe culture should be accessible to everyone, which is why our materials are free (10) _____ unnecessary barriers like language limitations.",
    "options": [
      {
        "id": "A",
        "content": "on"
      },
      {
        "id": "B",
        "content": "at"
      },
      {
        "id": "C",
        "content": "in"
      },
      {
        "id": "D",
        "content": "to"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Cụm cố định 'at an advantage' (ở thế thuận lợi) và 'at a disadvantage' (ở thế bất lợi).",
      "level2_formula": "Sau 'feel' cần giới từ 'at' để tạo cụm 'feel at an advantage' (cảm thấy mình có lợi thế).",
      "level3_steps": "Sau 'feel' là cụm 'an advantage' — cần một giới từ tạo thành cụm chỉ 'ở thế thuận lợi'. Trong các giới từ 'on', 'at', 'in', 'to': 'on' chỉ trên bề mặt, 'in' chỉ trong, 'to' chỉ hướng tới — giới từ nào tạo thành cụm '... an advantage'?"
    },
    "explanation": "Đáp án B ('at'): cụm cố định 'at an advantage' (ở thế thuận lợi). 'On'/'in'/'to' không tạo thành cụm này.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-33",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (3):\n\n\"How can I fully immerse myself (1) _____ a new culture? Will I feel (2) _____ an advantage or struggle to adapt?\" These are common concerns, but now you have the perfect solution! Introducing Culture Exchange Hub, a platform (3) _____ to travelers, students, and cultural enthusiasts. Whether you are (4) _____ about history, art, or traditions, we provide resources that help you assimilate into new environments effortlessly. Our program is (5) _____ of immersive experiences, including live discussions with locals, virtual city tours, and interactive language workshops. You can explore activities (6) _____ to all ages and backgrounds.\n(7) _____ the end of the program, you will be (8) _____ with global customs and traditions. This initiative is beneficial (9) _____ anyone eager to broaden their cultural knowledge. We believe culture should be accessible to everyone, which is why our materials are free (10) _____ unnecessary barriers like language limitations.",
    "options": [
      {
        "id": "A",
        "content": "sensitive"
      },
      {
        "id": "B",
        "content": "relevant"
      },
      {
        "id": "C",
        "content": "available"
      },
      {
        "id": "D",
        "content": "harmful"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Tính từ 'available' (có sẵn, sẵn có) đi với giới từ 'to' khi nói cái gì sẵn có cho ai (available to sb).",
      "level2_formula": "Cấu trúc: be available to + người/nhóm người.",
      "level3_steps": "Chỗ trống đứng sau 'a platform' và trước 'to travelers...' — cần một tính từ chỉ 'sẵn có cho' du khách, sinh viên. Trong các tính từ 'sensitive', 'relevant', 'available', 'harmful': 'sensitive' đi với 'to' nhưng nghĩa là 'nhạy cảm', 'relevant' đi với 'to' nghĩa là 'liên quan', 'harmful' đi với 'to' nghĩa là 'có hại' — tính từ nào chỉ 'sẵn có, sẵn sàng phục vụ'?"
    },
    "explanation": "Đáp án C ('available'): 'a platform available to travelers' (nền tảng sẵn có cho du khách). 'Sensitive'/'relevant'/'harmful' không hợp nghĩa trong ngữ cảnh này.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-34",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (4):\n\n\"How can I fully immerse myself (1) _____ a new culture? Will I feel (2) _____ an advantage or struggle to adapt?\" These are common concerns, but now you have the perfect solution! Introducing Culture Exchange Hub, a platform (3) _____ to travelers, students, and cultural enthusiasts. Whether you are (4) _____ about history, art, or traditions, we provide resources that help you assimilate into new environments effortlessly. Our program is (5) _____ of immersive experiences, including live discussions with locals, virtual city tours, and interactive language workshops. You can explore activities (6) _____ to all ages and backgrounds.\n(7) _____ the end of the program, you will be (8) _____ with global customs and traditions. This initiative is beneficial (9) _____ anyone eager to broaden their cultural knowledge. We believe culture should be accessible to everyone, which is why our materials are free (10) _____ unnecessary barriers like language limitations.",
    "options": [
      {
        "id": "A",
        "content": "enthusiastic"
      },
      {
        "id": "B",
        "content": "selfish"
      },
      {
        "id": "C",
        "content": "regretful"
      },
      {
        "id": "D",
        "content": "pessimistic"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Tính từ 'enthusiastic' (hào hứng) đi với giới từ 'about' (enthusiastic about sth).",
      "level2_formula": "Cấu trúc: be enthusiastic about + danh từ/V-ing (hào hứng về điều gì).",
      "level3_steps": "Chỗ trống đứng sau 'are' và trước 'about history, art, or traditions' — cần một tính từ chỉ cảm xúc hào hứng. Trong các tính từ 'enthusiastic', 'selfish', 'regretful', 'pessimistic': 'selfish' nghĩa là ích kỷ, 'regretful' là hối tiếc, 'pessimistic' là bi quan — tính từ nào diễn tả sự hào hứng về lịch sử, nghệ thuật?"
    },
    "explanation": "Đáp án A ('enthusiastic'): 'enthusiastic about history, art, or traditions' (hào hứng về lịch sử, nghệ thuật). Các tính từ còn lại mang nghĩa tiêu cực, không hợp ngữ cảnh.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-35",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (5):\n\n\"How can I fully immerse myself (1) _____ a new culture? Will I feel (2) _____ an advantage or struggle to adapt?\" These are common concerns, but now you have the perfect solution! Introducing Culture Exchange Hub, a platform (3) _____ to travelers, students, and cultural enthusiasts. Whether you are (4) _____ about history, art, or traditions, we provide resources that help you assimilate into new environments effortlessly. Our program is (5) _____ of immersive experiences, including live discussions with locals, virtual city tours, and interactive language workshops. You can explore activities (6) _____ to all ages and backgrounds.\n(7) _____ the end of the program, you will be (8) _____ with global customs and traditions. This initiative is beneficial (9) _____ anyone eager to broaden their cultural knowledge. We believe culture should be accessible to everyone, which is why our materials are free (10) _____ unnecessary barriers like language limitations.",
    "options": [
      {
        "id": "A",
        "content": "terrified"
      },
      {
        "id": "B",
        "content": "composed"
      },
      {
        "id": "C",
        "content": "frightened"
      },
      {
        "id": "D",
        "content": "ashamed"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Cụm 'be composed of' (được tạo thành từ, bao gồm) dùng để liệt kê thành phần.",
      "level2_formula": "Cấu trúc: be composed of + danh từ (các thành phần).",
      "level3_steps": "Chỗ trống đứng sau 'is' và trước 'of immersive experiences' — cần một từ chỉ 'được tạo thành từ' nhiều trải nghiệm. Trong các từ 'terrified', 'composed', 'frightened', 'ashamed': 'terrified' và 'frightened' nghĩa là sợ hãi, 'ashamed' là xấu hổ — từ nào kết hợp với 'of' để chỉ 'bao gồm'?"
    },
    "explanation": "Đáp án B ('composed'): 'be composed of immersive experiences' (bao gồm nhiều trải nghiệm). 'Terrified'/'frightened'/'ashamed' chỉ cảm xúc sợ hãi/xấu hổ, không hợp nghĩa.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-36",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (6):\n\n\"How can I fully immerse myself (1) _____ a new culture? Will I feel (2) _____ an advantage or struggle to adapt?\" These are common concerns, but now you have the perfect solution! Introducing Culture Exchange Hub, a platform (3) _____ to travelers, students, and cultural enthusiasts. Whether you are (4) _____ about history, art, or traditions, we provide resources that help you assimilate into new environments effortlessly. Our program is (5) _____ of immersive experiences, including live discussions with locals, virtual city tours, and interactive language workshops. You can explore activities (6) _____ to all ages and backgrounds.\n(7) _____ the end of the program, you will be (8) _____ with global customs and traditions. This initiative is beneficial (9) _____ anyone eager to broaden their cultural knowledge. We believe culture should be accessible to everyone, which is why our materials are free (10) _____ unnecessary barriers like language limitations.",
    "options": [
      {
        "id": "A",
        "content": "referring"
      },
      {
        "id": "B",
        "content": "subscribing"
      },
      {
        "id": "C",
        "content": "appealing"
      },
      {
        "id": "D",
        "content": "replying"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Tính từ 'appealing' (hấp dẫn) đi với giới từ 'to' khi nói hấp dẫn đối với ai (appealing to sb).",
      "level2_formula": "Cấu trúc: be appealing to + người (hấp dẫn đối với ai).",
      "level3_steps": "Chỗ trống đứng sau 'activities' và trước 'to all ages and backgrounds' — cần một từ chỉ 'hấp dẫn đối với' mọi lứa tuổi. Trong các từ 'referring', 'subscribing', 'appealing', 'replying': 'referring' đi với 'to' nghĩa là đề cập đến, 'subscribing' đi với 'to' nghĩa là đăng ký, 'replying' đi với 'to' nghĩa là trả lời — từ nào diễn tả sự hấp dẫn?"
    },
    "explanation": "Đáp án C ('appealing'): 'activities appealing to all ages' (hoạt động hấp dẫn với mọi lứa tuổi). 'Referring'/'subscribing'/'replying' không hợp nghĩa.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-37",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (7):\n\n\"How can I fully immerse myself (1) _____ a new culture? Will I feel (2) _____ an advantage or struggle to adapt?\" These are common concerns, but now you have the perfect solution! Introducing Culture Exchange Hub, a platform (3) _____ to travelers, students, and cultural enthusiasts. Whether you are (4) _____ about history, art, or traditions, we provide resources that help you assimilate into new environments effortlessly. Our program is (5) _____ of immersive experiences, including live discussions with locals, virtual city tours, and interactive language workshops. You can explore activities (6) _____ to all ages and backgrounds.\n(7) _____ the end of the program, you will be (8) _____ with global customs and traditions. This initiative is beneficial (9) _____ anyone eager to broaden their cultural knowledge. We believe culture should be accessible to everyone, which is why our materials are free (10) _____ unnecessary barriers like language limitations.",
    "options": [
      {
        "id": "A",
        "content": "By"
      },
      {
        "id": "B",
        "content": "On"
      },
      {
        "id": "C",
        "content": "In"
      },
      {
        "id": "D",
        "content": "Up"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Cụm 'by the end of...' (vào cuối...) chỉ thời điểm hoàn thành; 'in the end' (cuối cùng) chỉ kết quả.",
      "level2_formula": "Trước 'the end of the program' cần giới từ 'by' (vào cuối chương trình, bạn sẽ...).",
      "level3_steps": "Chỗ trống đứng đầu câu, trước 'the end of the program' — cần một giới từ chỉ 'vào cuối chương trình'. Trong các từ 'By', 'On', 'In', 'Up': 'On' chỉ trên bề mặt hoặc vào ngày cụ thể, 'In' chỉ trong khoảng thời gian, 'Up' không đi với 'the end' — từ nào tạo thành cụm '... the end of...' chỉ thời điểm cuối?"
    },
    "explanation": "Đáp án A ('By'): cụm 'by the end of the program' (vào cuối chương trình). 'On'/'in'/'up' không tạo thành cụm chỉ thời điểm này.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-38",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (8):\n\n\"How can I fully immerse myself (1) _____ a new culture? Will I feel (2) _____ an advantage or struggle to adapt?\" These are common concerns, but now you have the perfect solution! Introducing Culture Exchange Hub, a platform (3) _____ to travelers, students, and cultural enthusiasts. Whether you are (4) _____ about history, art, or traditions, we provide resources that help you assimilate into new environments effortlessly. Our program is (5) _____ of immersive experiences, including live discussions with locals, virtual city tours, and interactive language workshops. You can explore activities (6) _____ to all ages and backgrounds.\n(7) _____ the end of the program, you will be (8) _____ with global customs and traditions. This initiative is beneficial (9) _____ anyone eager to broaden their cultural knowledge. We believe culture should be accessible to everyone, which is why our materials are free (10) _____ unnecessary barriers like language limitations.",
    "options": [
      {
        "id": "A",
        "content": "familiar"
      },
      {
        "id": "B",
        "content": "awash"
      },
      {
        "id": "C",
        "content": "careful"
      },
      {
        "id": "D",
        "content": "busy"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Tính từ 'familiar' (quen thuộc, am hiểu) đi với giới từ 'with' (familiar with sth).",
      "level2_formula": "Cấu trúc: be familiar with + danh từ (quen thuộc/am hiểu về điều gì).",
      "level3_steps": "Chỗ trống đứng sau 'be' và trước 'with global customs and traditions' — cần một tính từ chỉ 'quen thuộc, am hiểu'. Trong các tính từ 'familiar', 'awash', 'careful', 'busy': 'awash' đi với 'with' nghĩa là tràn ngập, 'careful' đi với 'with' nghĩa là cẩn thận, 'busy' đi với 'with' nghĩa là bận rộn — tính từ nào chỉ sự quen thuộc, am hiểu về phong tục?"
    },
    "explanation": "Đáp án A ('familiar'): 'be familiar with global customs' (quen thuộc với phong tục toàn cầu). 'Awash'/'careful'/'busy' không hợp nghĩa.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-39",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (9):\n\n\"How can I fully immerse myself (1) _____ a new culture? Will I feel (2) _____ an advantage or struggle to adapt?\" These are common concerns, but now you have the perfect solution! Introducing Culture Exchange Hub, a platform (3) _____ to travelers, students, and cultural enthusiasts. Whether you are (4) _____ about history, art, or traditions, we provide resources that help you assimilate into new environments effortlessly. Our program is (5) _____ of immersive experiences, including live discussions with locals, virtual city tours, and interactive language workshops. You can explore activities (6) _____ to all ages and backgrounds.\n(7) _____ the end of the program, you will be (8) _____ with global customs and traditions. This initiative is beneficial (9) _____ anyone eager to broaden their cultural knowledge. We believe culture should be accessible to everyone, which is why our materials are free (10) _____ unnecessary barriers like language limitations.",
    "options": [
      {
        "id": "A",
        "content": "in"
      },
      {
        "id": "B",
        "content": "with"
      },
      {
        "id": "C",
        "content": "to"
      },
      {
        "id": "D",
        "content": "off"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Tính từ 'beneficial' (có lợi) đi với giới từ 'to' (beneficial to sb/sth).",
      "level2_formula": "Cấu trúc: be beneficial to + người/vật (có lợi cho ai/cái gì).",
      "level3_steps": "Chỗ trống đứng sau 'beneficial' và trước 'anyone eager...' — cần giới từ chỉ 'có lợi cho' mọi người. Trong các giới từ 'in', 'with', 'to', 'off': 'in' chỉ trong, 'with' chỉ cùng với, 'off' chỉ rời khỏi — giới từ nào đi với 'beneficial' để chỉ 'có lợi cho'?"
    },
    "explanation": "Đáp án C ('to'): cụm cố định 'beneficial to anyone' (có lợi cho bất kỳ ai). 'In'/'with'/'off' không kết hợp với 'beneficial'.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-40",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (10):\n\n\"How can I fully immerse myself (1) _____ a new culture? Will I feel (2) _____ an advantage or struggle to adapt?\" These are common concerns, but now you have the perfect solution! Introducing Culture Exchange Hub, a platform (3) _____ to travelers, students, and cultural enthusiasts. Whether you are (4) _____ about history, art, or traditions, we provide resources that help you assimilate into new environments effortlessly. Our program is (5) _____ of immersive experiences, including live discussions with locals, virtual city tours, and interactive language workshops. You can explore activities (6) _____ to all ages and backgrounds.\n(7) _____ the end of the program, you will be (8) _____ with global customs and traditions. This initiative is beneficial (9) _____ anyone eager to broaden their cultural knowledge. We believe culture should be accessible to everyone, which is why our materials are free (10) _____ unnecessary barriers like language limitations.",
    "options": [
      {
        "id": "A",
        "content": "with"
      },
      {
        "id": "B",
        "content": "from"
      },
      {
        "id": "C",
        "content": "into"
      },
      {
        "id": "D",
        "content": "away"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Tính từ 'free' đi với 'from' khi chỉ 'không còn, thoát khỏi' điều gì (free from sth).",
      "level2_formula": "Cấu trúc: be free from + danh từ (không còn rào cản, gánh nặng...).",
      "level3_steps": "Chỗ trống đứng sau 'free' và trước 'unnecessary barriers' — cần giới từ chỉ 'thoát khỏi' rào cản không cần thiết. Trong các giới từ 'with', 'from', 'into', 'away': 'with' chỉ cùng với, 'into' chỉ đi vào, 'away' không đi với 'free' theo cách này — giới từ nào đi với 'free' để chỉ 'không còn rào cản'?"
    },
    "explanation": "Đáp án B ('from'): cụm 'free from unnecessary barriers' (không còn rào cản không cần thiết). 'With'/'into'/'away' không kết hợp với 'free' theo nghĩa này.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-41",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (11):\n\n\"How can I make a real difference in saving the planet? Is climate action (11) ______ to a sustainable future?\"\nIf these are your concerns, now is the time to take action! Join Eco Future, an organization (12) ______ to combating climate change through real-world initiatives. Our projects are advantageous to both the environment and communities affected by pollution. Volunteers will not only (13) ______ to conservation but also become aware (14) ______ global environmental challenges. Our efforts include tree-planting campaigns (15) ______ to individuals and corporate groups, as well as educational programs designed for schools and universities. Our research is (16) ______ on cutting-edge climate studies, ensuring effective solutions. With cities flooded with waste and air pollution associated (17) ______ urbanization, immediate action is necessary. We aim to create a world without harmful emissions and wasteful habits. Are you ready to be part of the change?",
    "options": [
      {
        "id": "A",
        "content": "familiar"
      },
      {
        "id": "B",
        "content": "attractive"
      },
      {
        "id": "C",
        "content": "essential"
      },
      {
        "id": "D",
        "content": "allergic"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Tính từ 'essential' (thiết yếu) đi với giới từ 'to' hoặc 'for' (essential to/for sth).",
      "level2_formula": "Cấu trúc: be essential to + danh từ (thiết yếu đối với điều gì).",
      "level3_steps": "Chỗ trống đứng sau 'climate action' và trước 'to a sustainable future' — cần một tính từ chỉ 'thiết yếu đối với' tương lai bền vững. Trong các tính từ 'familiar', 'attractive', 'essential', 'allergic': 'familiar' đi với 'to' nghĩa là quen thuộc, 'attractive' đi với 'to' nghĩa là hấp dẫn, 'allergic' đi với 'to' nghĩa là dị ứng — tính từ nào diễn tả tầm quan trọng thiết yếu?"
    },
    "explanation": "Đáp án C ('essential'): 'climate action is essential to a sustainable future' (hành động vì khí hậu thiết yếu cho tương lai bền vững). Các tính từ còn lại không hợp nghĩa.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-42",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (12):\n\n\"How can I make a real difference in saving the planet? Is climate action (11) ______ to a sustainable future?\"\nIf these are your concerns, now is the time to take action! Join Eco Future, an organization (12) ______ to combating climate change through real-world initiatives. Our projects are advantageous to both the environment and communities affected by pollution. Volunteers will not only (13) ______ to conservation but also become aware (14) ______ global environmental challenges. Our efforts include tree-planting campaigns (15) ______ to individuals and corporate groups, as well as educational programs designed for schools and universities. Our research is (16) ______ on cutting-edge climate studies, ensuring effective solutions. With cities flooded with waste and air pollution associated (17) ______ urbanization, immediate action is necessary. We aim to create a world without harmful emissions and wasteful habits. Are you ready to be part of the change?",
    "options": [
      {
        "id": "A",
        "content": "committed"
      },
      {
        "id": "B",
        "content": "addicted"
      },
      {
        "id": "C",
        "content": "communicated"
      },
      {
        "id": "D",
        "content": "restricted"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Tính từ 'committed' (cam kết, tận tâm) đi với giới từ 'to' (committed to sth/V-ing).",
      "level2_formula": "Cấu trúc: be committed to + danh từ/V-ing (cam kết với việc gì).",
      "level3_steps": "Chỗ trống đứng sau 'an organization' và trước 'to combating climate change' — cần một từ chỉ 'cam kết chống biến đổi khí hậu'. Trong các từ 'committed', 'addicted', 'communicated', 'restricted': 'addicted' đi với 'to' nghĩa là nghiện, 'communicated' không đi với 'to' theo cách này, 'restricted' đi với 'to' nghĩa là bị hạn chế — từ nào diễn tả sự cam kết?"
    },
    "explanation": "Đáp án A ('committed'): 'an organization committed to combating climate change' (tổ chức cam kết chống biến đổi khí hậu). 'Addicted' nghĩa là nghiện, 'restricted' nghĩa là bị hạn chế.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-43",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (13):\n\n\"How can I make a real difference in saving the planet? Is climate action (11) ______ to a sustainable future?\"\nIf these are your concerns, now is the time to take action! Join Eco Future, an organization (12) ______ to combating climate change through real-world initiatives. Our projects are advantageous to both the environment and communities affected by pollution. Volunteers will not only (13) ______ to conservation but also become aware (14) ______ global environmental challenges. Our efforts include tree-planting campaigns (15) ______ to individuals and corporate groups, as well as educational programs designed for schools and universities. Our research is (16) ______ on cutting-edge climate studies, ensuring effective solutions. With cities flooded with waste and air pollution associated (17) ______ urbanization, immediate action is necessary. We aim to create a world without harmful emissions and wasteful habits. Are you ready to be part of the change?",
    "options": [
      {
        "id": "A",
        "content": "contribute"
      },
      {
        "id": "B",
        "content": "glue"
      },
      {
        "id": "C",
        "content": "respond"
      },
      {
        "id": "D",
        "content": "adjust"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Động từ 'contribute' (đóng góp) đi với giới từ 'to' (contribute to sth).",
      "level2_formula": "Cấu trúc: contribute to + danh từ (đóng góp vào việc gì); sau 'not only' cần động từ nguyên mẫu.",
      "level3_steps": "Chỗ trống đứng sau 'will not only' và trước 'to conservation' — cần một động từ chỉ 'đóng góp vào' bảo tồn. Trong các động từ 'contribute', 'glue', 'respond', 'adjust': 'glue' nghĩa là dán, 'respond' đi với 'to' nghĩa là phản hồi, 'adjust' đi với 'to' nghĩa là thích nghi — động từ nào diễn tả việc đóng góp?"
    },
    "explanation": "Đáp án A ('contribute'): 'contribute to conservation' (đóng góp cho bảo tồn). 'Glue' nghĩa là dán, 'respond' là phản hồi, 'adjust' là điều chỉnh/thích nghi.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-44",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (14):\n\n\"How can I make a real difference in saving the planet? Is climate action (11) ______ to a sustainable future?\"\nIf these are your concerns, now is the time to take action! Join Eco Future, an organization (12) ______ to combating climate change through real-world initiatives. Our projects are advantageous to both the environment and communities affected by pollution. Volunteers will not only (13) ______ to conservation but also become aware (14) ______ global environmental challenges. Our efforts include tree-planting campaigns (15) ______ to individuals and corporate groups, as well as educational programs designed for schools and universities. Our research is (16) ______ on cutting-edge climate studies, ensuring effective solutions. With cities flooded with waste and air pollution associated (17) ______ urbanization, immediate action is necessary. We aim to create a world without harmful emissions and wasteful habits. Are you ready to be part of the change?",
    "options": [
      {
        "id": "A",
        "content": "with"
      },
      {
        "id": "B",
        "content": "of"
      },
      {
        "id": "C",
        "content": "about"
      },
      {
        "id": "D",
        "content": "to"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Tính từ 'aware' (nhận thức được) đi với giới từ 'of' (aware of sth).",
      "level2_formula": "Cấu trúc: be aware of + danh từ (nhận thức được điều gì).",
      "level3_steps": "Chỗ trống đứng sau 'become aware' và trước 'global environmental challenges' — cần giới từ chỉ 'nhận thức về' thách thức môi trường. Trong các giới từ 'with', 'of', 'about', 'to': 'with' chỉ cùng với, 'about' chỉ về (chủ đề chung), 'to' chỉ hướng tới — giới từ nào đi với 'aware' để chỉ 'nhận thức được'?"
    },
    "explanation": "Đáp án B ('of'): cụm cố định 'aware of global challenges' (nhận thức được các thách thức toàn cầu). 'With'/'about'/'to' không kết hợp với 'aware'.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-45",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (15):\n\n\"How can I make a real difference in saving the planet? Is climate action (11) ______ to a sustainable future?\"\nIf these are your concerns, now is the time to take action! Join Eco Future, an organization (12) ______ to combating climate change through real-world initiatives. Our projects are advantageous to both the environment and communities affected by pollution. Volunteers will not only (13) ______ to conservation but also become aware (14) ______ global environmental challenges. Our efforts include tree-planting campaigns (15) ______ to individuals and corporate groups, as well as educational programs designed for schools and universities. Our research is (16) ______ on cutting-edge climate studies, ensuring effective solutions. With cities flooded with waste and air pollution associated (17) ______ urbanization, immediate action is necessary. We aim to create a world without harmful emissions and wasteful habits. Are you ready to be part of the change?",
    "options": [
      {
        "id": "A",
        "content": "strange"
      },
      {
        "id": "B",
        "content": "close"
      },
      {
        "id": "C",
        "content": "home"
      },
      {
        "id": "D",
        "content": "open"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Tính từ 'open' (mở, sẵn sàng đón nhận) đi với giới từ 'to' (open to sb/sth).",
      "level2_formula": "Cấu trúc: be open to + người (mở cửa đón, sẵn sàng với ai).",
      "level3_steps": "Chỗ trống đứng sau 'campaigns' và trước 'to individuals and corporate groups' — cần một từ chỉ 'mở cho' cá nhân và nhóm doanh nghiệp. Trong các từ 'strange', 'close', 'home', 'open': 'strange' đi với 'to' nghĩa là lạ lẫm, 'close' đi với 'to' nghĩa là gần gũi, 'home' không đi với 'to' theo cách này — từ nào diễn tả 'mở cửa đón' mọi người?"
    },
    "explanation": "Đáp án D ('open'): 'campaigns open to individuals' (chiến dịch mở cho cá nhân). 'Strange'/'close' không hợp nghĩa, 'home' không kết hợp với 'to'.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-46",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (16):\n\n\"How can I make a real difference in saving the planet? Is climate action (11) ______ to a sustainable future?\"\nIf these are your concerns, now is the time to take action! Join Eco Future, an organization (12) ______ to combating climate change through real-world initiatives. Our projects are advantageous to both the environment and communities affected by pollution. Volunteers will not only (13) ______ to conservation but also become aware (14) ______ global environmental challenges. Our efforts include tree-planting campaigns (15) ______ to individuals and corporate groups, as well as educational programs designed for schools and universities. Our research is (16) ______ on cutting-edge climate studies, ensuring effective solutions. With cities flooded with waste and air pollution associated (17) ______ urbanization, immediate action is necessary. We aim to create a world without harmful emissions and wasteful habits. Are you ready to be part of the change?",
    "options": [
      {
        "id": "A",
        "content": "dependent"
      },
      {
        "id": "B",
        "content": "hooked"
      },
      {
        "id": "C",
        "content": "keen"
      },
      {
        "id": "D",
        "content": "based"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Cụm 'be based on' (dựa trên) dùng để chỉ nền tảng, căn cứ của điều gì.",
      "level2_formula": "Cấu trúc: be based on + danh từ (dựa trên nghiên cứu, dữ liệu...).",
      "level3_steps": "Chỗ trống đứng sau 'is' và trước 'on cutting-edge climate studies' — cần một từ chỉ 'dựa trên' nghiên cứu khí hậu. Trong các từ 'dependent', 'hooked', 'keen', 'based': 'dependent' đi với 'on' nghĩa là phụ thuộc, 'hooked' đi với 'on' nghĩa là nghiện, 'keen' đi với 'on' nghĩa là ham thích — từ nào diễn tả 'dựa trên'?"
    },
    "explanation": "Đáp án D ('based'): 'research is based on climate studies' (nghiên cứu dựa trên các nghiên cứu khí hậu). 'Dependent' là phụ thuộc, 'hooked' là nghiện, 'keen' là ham thích.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-47",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (17):\n\n\"How can I make a real difference in saving the planet? Is climate action (11) ______ to a sustainable future?\"\nIf these are your concerns, now is the time to take action! Join Eco Future, an organization (12) ______ to combating climate change through real-world initiatives. Our projects are advantageous to both the environment and communities affected by pollution. Volunteers will not only (13) ______ to conservation but also become aware (14) ______ global environmental challenges. Our efforts include tree-planting campaigns (15) ______ to individuals and corporate groups, as well as educational programs designed for schools and universities. Our research is (16) ______ on cutting-edge climate studies, ensuring effective solutions. With cities flooded with waste and air pollution associated (17) ______ urbanization, immediate action is necessary. We aim to create a world without harmful emissions and wasteful habits. Are you ready to be part of the change?",
    "options": [
      {
        "id": "A",
        "content": "about"
      },
      {
        "id": "B",
        "content": "with"
      },
      {
        "id": "C",
        "content": "from"
      },
      {
        "id": "D",
        "content": "down"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Tính từ 'associated' (gắn liền) đi với giới từ 'with' (associated with sth).",
      "level2_formula": "Cấu trúc: be associated with + danh từ (gắn liền với điều gì).",
      "level3_steps": "Chỗ trống đứng sau 'air pollution associated' và trước 'urbanization' — cần giới từ chỉ ô nhiễm 'gắn liền với' đô thị hóa. Trong các giới từ 'about', 'with', 'from', 'down': 'about' chỉ về chủ đề, 'from' chỉ nguồn gốc, 'down' không đi với 'associated' — giới từ nào đi với 'associated'?"
    },
    "explanation": "Đáp án B ('with'): cụm 'associated with urbanization' (gắn liền với đô thị hóa). 'About'/'from'/'down' không kết hợp với 'associated'.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-48",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (18):\n\nWe are excited about the upcoming TechWorld Conference 2025, where experts from around the world will discuss the role of Artificial Intelligence in shaping the future. AI is now (18) ______ with almost every aspect of life, from healthcare to transportation.",
    "options": [
      {
        "id": "A",
        "content": "connected"
      },
      {
        "id": "B",
        "content": "satisfied"
      },
      {
        "id": "C",
        "content": "filled"
      },
      {
        "id": "D",
        "content": "diagnosed"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Tính từ 'connected' (gắn kết) đi với giới từ 'with' hoặc 'to' (connected with/to sth).",
      "level2_formula": "Cấu trúc: be connected with + danh từ (gắn liền với mọi mặt của đời sống).",
      "level3_steps": "Chỗ trống đứng sau 'is now' và trước 'with almost every aspect of life' — cần một từ chỉ AI 'gắn liền với' mọi mặt đời sống. Trong các từ 'connected', 'satisfied', 'filled', 'diagnosed': 'satisfied' đi với 'with' nghĩa là hài lòng, 'filled' đi với 'with' nghĩa là chứa đầy, 'diagnosed' đi với 'with' nghĩa là chẩn đoán — từ nào diễn tả sự gắn kết, liên hệ?"
    },
    "explanation": "Đáp án A ('connected'): 'AI is now connected with almost every aspect of life' (AI gắn liền với mọi mặt đời sống). 'Satisfied' là hài lòng, 'filled' là chứa đầy, 'diagnosed' là chẩn đoán.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-49",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (19):\n\nThis event will be (19) ______ with professionals who are well-known (20) ______ their contributions to AI development. Attendees will also have the chance to explore cutting-edge innovations that are (21) ______ with the latest AI-driven technology.",
    "options": [
      {
        "id": "A",
        "content": "fitted"
      },
      {
        "id": "B",
        "content": "crowded"
      },
      {
        "id": "C",
        "content": "disappointed"
      },
      {
        "id": "D",
        "content": "enclosed"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Tính từ 'crowded' (đông đúc) đi với giới từ 'with' (crowded with sb/sth).",
      "level2_formula": "Cấu trúc: be crowded with + người (đông đúc, chật kín người).",
      "level3_steps": "Chỗ trống đứng sau 'will be' và trước 'with professionals' — cần một từ chỉ sự kiện 'đông đúc' chuyên gia. Trong các từ 'fitted', 'crowded', 'disappointed', 'enclosed': 'fitted' đi với 'with' nghĩa là lắp đặt, 'disappointed' đi với 'with' nghĩa là thất vọng, 'enclosed' đi với 'with' nghĩa là bao quanh — từ nào diễn tả đông đúc người?"
    },
    "explanation": "Đáp án B ('crowded'): 'be crowded with professionals' (đông đúc chuyên gia). 'Fitted' là lắp đặt, 'disappointed' là thất vọng, 'enclosed' là bao quanh.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-50",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (20):\n\nThis event will be (19) ______ with professionals who are well-known (20) ______ their contributions to AI development. Attendees will also have the chance to explore cutting-edge innovations that are (21) ______ with the latest AI-driven technology.",
    "options": [
      {
        "id": "A",
        "content": "to"
      },
      {
        "id": "B",
        "content": "of"
      },
      {
        "id": "C",
        "content": "for"
      },
      {
        "id": "D",
        "content": "in"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Tính từ 'well-known' (nổi tiếng) đi với giới từ 'for' khi nói nổi tiếng về điều gì (well-known for sth).",
      "level2_formula": "Cấu trúc: be well-known for + danh từ (nổi tiếng về đóng góp, thành tựu...).",
      "level3_steps": "Chỗ trống đứng sau 'well-known' và trước 'their contributions to AI development' — cần giới từ chỉ 'nổi tiếng về' đóng góp. Trong các giới từ 'to', 'of', 'for', 'in': 'to' chỉ hướng tới, 'of' chỉ sở hữu, 'in' chỉ trong — giới từ nào đi với 'well-known' để chỉ 'nổi tiếng về'?"
    },
    "explanation": "Đáp án C ('for'): cụm 'well-known for their contributions' (nổi tiếng về đóng góp). 'To'/'of'/'in' không kết hợp với 'well-known' theo nghĩa này.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-51",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (21):\n\nThis event will be (19) ______ with professionals who are well-known (20) ______ their contributions to AI development. Attendees will also have the chance to explore cutting-edge innovations that are (21) ______ with the latest AI-driven technology.",
    "options": [
      {
        "id": "A",
        "content": "mixed"
      },
      {
        "id": "B",
        "content": "pleased"
      },
      {
        "id": "C",
        "content": "bored"
      },
      {
        "id": "D",
        "content": "equipped"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Tính từ 'equipped' (được trang bị) đi với giới từ 'with' (equipped with sth).",
      "level2_formula": "Cấu trúc: be equipped with + danh từ (được trang bị công nghệ, thiết bị...).",
      "level3_steps": "Chỗ trống đứng sau 'are' và trước 'with the latest AI-driven technology' — cần một từ chỉ 'được trang bị' công nghệ mới nhất. Trong các từ 'mixed', 'pleased', 'bored', 'equipped': 'mixed' đi với 'with' nghĩa là trộn lẫn, 'pleased' đi với 'with' nghĩa là hài lòng, 'bored' đi với 'with' nghĩa là chán — từ nào diễn tả được trang bị?"
    },
    "explanation": "Đáp án D ('equipped'): 'equipped with the latest technology' (được trang bị công nghệ mới nhất). 'Mixed' là trộn lẫn, 'pleased' là hài lòng, 'bored' là chán.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-52",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (22):\n\nHowever, as AI evolves, we must also be (22) ______ of its challenges. Many industries are bombarded (23) ______ ethical concerns, and we should not be (24) ______ about how AI impacts privacy. Additionally, AI-driven automation is (25) ______ from traditional methods, making continuous learning essential.",
    "options": [
      {
        "id": "A",
        "content": "conscious"
      },
      {
        "id": "B",
        "content": "capable"
      },
      {
        "id": "C",
        "content": "independent"
      },
      {
        "id": "D",
        "content": "suspicious"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Tính từ 'conscious' (nhận thức được) đi với giới từ 'of' (conscious of sth).",
      "level2_formula": "Cấu trúc: be conscious of + danh từ (nhận thức được thách thức, rủi ro...).",
      "level3_steps": "Chỗ trống đứng sau 'be' và trước 'of its challenges' — cần một tính từ chỉ 'nhận thức được' thách thức của AI. Trong các tính từ 'conscious', 'capable', 'independent', 'suspicious': 'capable' đi với 'of' nghĩa là có khả năng, 'independent' đi với 'of' nghĩa là độc lập, 'suspicious' đi với 'of' nghĩa là nghi ngờ — tính từ nào diễn tả sự nhận thức?"
    },
    "explanation": "Đáp án A ('conscious'): 'be conscious of its challenges' (nhận thức được thách thức của AI). 'Capable' là có khả năng, 'independent' là độc lập, 'suspicious' là nghi ngờ.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-53",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (23):\n\nHowever, as AI evolves, we must also be (22) ______ of its challenges. Many industries are bombarded (23) ______ ethical concerns, and we should not be (24) ______ about how AI impacts privacy. Additionally, AI-driven automation is (25) ______ from traditional methods, making continuous learning essential.",
    "options": [
      {
        "id": "A",
        "content": "out"
      },
      {
        "id": "B",
        "content": "with"
      },
      {
        "id": "C",
        "content": "for"
      },
      {
        "id": "D",
        "content": "about"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Động từ 'bombard' (dồn dập, tấn công) ở dạng bị động đi với giới từ 'with' (be bombarded with sth).",
      "level2_formula": "Cấu trúc: be bombarded with + danh từ (bị dồn dập bởi câu hỏi, lo ngại...).",
      "level3_steps": "Chỗ trống đứng sau 'are bombarded' và trước 'ethical concerns' — cần giới từ chỉ 'bị dồn dập bởi' lo ngại đạo đức. Trong các từ 'out', 'with', 'for', 'about': 'out' là tiểu từ chỉ ra ngoài, 'for' chỉ mục đích, 'about' chỉ về chủ đề — giới từ nào đi với 'bombarded' ở dạng bị động?"
    },
    "explanation": "Đáp án B ('with'): cụm 'bombarded with ethical concerns' (bị dồn dập bởi lo ngại đạo đức). 'Out'/'for'/'about' không kết hợp với 'bombarded'.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-54",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (24):\n\nHowever, as AI evolves, we must also be (22) ______ of its challenges. Many industries are bombarded (23) ______ ethical concerns, and we should not be (24) ______ about how AI impacts privacy. Additionally, AI-driven automation is (25) ______ from traditional methods, making continuous learning essential.",
    "options": [
      {
        "id": "A",
        "content": "hopeful"
      },
      {
        "id": "B",
        "content": "optimistic"
      },
      {
        "id": "C",
        "content": "careless"
      },
      {
        "id": "D",
        "content": "special"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Tính từ 'careless' (cẩu thả, bất cẩn) đi với giới từ 'about' (careless about sth).",
      "level2_formula": "Cấu trúc: be careless about + danh từ (bất cẩn về điều gì).",
      "level3_steps": "Chỗ trống đứng sau 'should not be' và trước 'about how AI impacts privacy' — cần một tính từ chỉ thái độ 'bất cẩn về' quyền riêng tư (điều không nên). Trong các tính từ 'hopeful', 'optimistic', 'careless', 'special': 'hopeful' và 'optimistic' đi với 'about' nhưng mang nghĩa tích cực (hy vọng, lạc quan), 'special' không đi với 'about' theo cách này — tính từ nào diễn tả sự bất cẩn mà câu đang cảnh báo?"
    },
    "explanation": "Đáp án C ('careless'): 'should not be careless about privacy' (không nên bất cẩn về quyền riêng tư). 'Hopeful'/'optimistic' mang nghĩa tích cực, trái ngữ cảnh cảnh báo.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-55",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (25):\n\nHowever, as AI evolves, we must also be (22) ______ of its challenges. Many industries are bombarded (23) ______ ethical concerns, and we should not be (24) ______ about how AI impacts privacy. Additionally, AI-driven automation is (25) ______ from traditional methods, making continuous learning essential.",
    "options": [
      {
        "id": "A",
        "content": "different"
      },
      {
        "id": "B",
        "content": "absent"
      },
      {
        "id": "C",
        "content": "made"
      },
      {
        "id": "D",
        "content": "formed"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Tính từ 'different' (khác biệt) đi với giới từ 'from' (different from sth) trong tiếng Anh chuẩn.",
      "level2_formula": "Cấu trúc: be different from + danh từ (khác với phương pháp truyền thống).",
      "level3_steps": "Chỗ trống đứng sau 'is' và trước 'from traditional methods' — cần một tính từ chỉ 'khác với' phương pháp truyền thống. Trong các từ 'different', 'absent', 'made', 'formed': 'absent' đi với 'from' nghĩa là vắng mặt, 'made' đi với 'from' nghĩa là làm từ, 'formed' đi với 'from' nghĩa là hình thành từ — tính từ nào diễn tả sự khác biệt?"
    },
    "explanation": "Đáp án A ('different'): 'different from traditional methods' (khác với phương pháp truyền thống). 'Absent' là vắng mặt, 'made' là làm từ, 'formed' là hình thành.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-56",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (26):\n\nSeats are available (26) ______ early registrants, so don’t miss this opportunity to be part of the future!",
    "options": [
      {
        "id": "A",
        "content": "to"
      },
      {
        "id": "B",
        "content": "down"
      },
      {
        "id": "C",
        "content": "in"
      },
      {
        "id": "D",
        "content": "across"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Tính từ 'available' (có sẵn) đi với giới từ 'to' khi nói sẵn có cho ai (available to sb).",
      "level2_formula": "Cấu trúc: be available to + người (chỗ ngồi sẵn có cho người đăng ký sớm).",
      "level3_steps": "Chỗ trống đứng sau 'Seats are available' và trước 'early registrants' — cần giới từ chỉ chỗ ngồi 'sẵn có cho' người đăng ký sớm. Trong các từ 'to', 'down', 'in', 'across': 'down' là tiểu từ chỉ xuống, 'in' chỉ trong, 'across' chỉ ngang qua — giới từ nào đi với 'available' để chỉ 'dành cho'?"
    },
    "explanation": "Đáp án A ('to'): cụm 'available to early registrants' (sẵn có cho người đăng ký sớm). 'Down'/'in'/'across' không kết hợp với 'available'.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-57",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (27):\n\nCyberbullying is becoming (27) ______ for young people as more individuals are (28) ______ the digital world. The internet should be a vehicle (29) ______ education and positive connections, but it has also become a place where many are (30) ______ of online harassment.",
    "options": [
      {
        "id": "A",
        "content": "dangerous"
      },
      {
        "id": "B",
        "content": "compulsory"
      },
      {
        "id": "C",
        "content": "hungry"
      },
      {
        "id": "D",
        "content": "ready"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Tính từ 'dangerous' (nguy hiểm) đi với giới từ 'for' khi nói nguy hiểm đối với ai (dangerous for sb).",
      "level2_formula": "Cấu trúc: be dangerous for + người (nguy hiểm đối với giới trẻ).",
      "level3_steps": "Chỗ trống đứng sau 'is becoming' và trước 'for young people' — cần một tính từ chỉ 'nguy hiểm đối với' giới trẻ. Trong các tính từ 'dangerous', 'compulsory', 'hungry', 'ready': 'compulsory' đi với 'for' nghĩa là bắt buộc, 'hungry' đi với 'for' nghĩa là thèm muốn, 'ready' đi với 'for' nghĩa là sẵn sàng — tính từ nào diễn tả mối nguy hiểm của bắt nạt mạng?"
    },
    "explanation": "Đáp án A ('dangerous'): 'dangerous for young people' (nguy hiểm đối với giới trẻ). 'Compulsory' là bắt buộc, 'hungry' là đói/thèm, 'ready' là sẵn sàng.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-58",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (29):\n\nCyberbullying is becoming (27) ______ for young people as more individuals are (28) ______ the digital world. The internet should be a vehicle (29) ______ education and positive connections, but it has also become a place where many are (30) ______ of online harassment.",
    "options": [
      {
        "id": "A",
        "content": "with"
      },
      {
        "id": "B",
        "content": "up"
      },
      {
        "id": "C",
        "content": "for"
      },
      {
        "id": "D",
        "content": "on"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Danh từ 'vehicle' (phương tiện) đi với giới từ 'for' khi nói phương tiện cho mục đích gì (a vehicle for sth).",
      "level2_formula": "Cấu trúc: a vehicle for + danh từ (phương tiện cho giáo dục, kết nối...).",
      "level3_steps": "Chỗ trống đứng sau 'a vehicle' và trước 'education and positive connections' — cần giới từ chỉ internet là 'phương tiện cho' giáo dục. Trong các giới từ 'with', 'up', 'for', 'on': 'with' chỉ cùng với, 'up' là tiểu từ chỉ lên, 'on' chỉ trên — giới từ nào đi với 'vehicle' để chỉ mục đích?"
    },
    "explanation": "Đáp án C ('for'): cụm 'a vehicle for education' (phương tiện cho giáo dục). 'With'/'up'/'on' không kết hợp với 'vehicle' theo nghĩa này.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-59",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (30):\n\nCyberbullying is becoming (27) ______ for young people as more individuals are (28) ______ the digital world. The internet should be a vehicle (29) ______ education and positive connections, but it has also become a place where many are (30) ______ of online harassment.",
    "options": [
      {
        "id": "A",
        "content": "at risk"
      },
      {
        "id": "B",
        "content": "at least"
      },
      {
        "id": "C",
        "content": "at first"
      },
      {
        "id": "D",
        "content": "at most"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Cụm cố định 'at risk of sth' (có nguy cơ, gặp rủi ro về điều gì).",
      "level2_formula": "Cấu trúc: be at risk of + danh từ (có nguy cơ bị quấy rối trực tuyến).",
      "level3_steps": "Chỗ trống đứng sau 'are' và trước 'of online harassment' — cần một cụm chỉ 'có nguy cơ' bị quấy rối. Trong các cụm 'at risk', 'at least', 'at first', 'at most': 'at least' nghĩa là ít nhất, 'at first' nghĩa là lúc đầu, 'at most' nghĩa là nhiều nhất — cụm nào kết hợp với 'of' để chỉ nguy cơ?"
    },
    "explanation": "Đáp án A ('at risk'): cụm 'at risk of online harassment' (có nguy cơ bị quấy rối trực tuyến). 'At least' là ít nhất, 'at first' là lúc đầu, 'at most' là nhiều nhất.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-60",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (31):\n\nWe must agree (31) ______ the importance of building a safe online community, where respect and kindness are fundamental. This event is designed to help students and parents understand how to be (32) ______ to digital challenges and (33) ______ of ethical online behavior, ensuring they actively support and promote respectful and kind interactions in the digital space.",
    "options": [
      {
        "id": "A",
        "content": "on"
      },
      {
        "id": "B",
        "content": "to"
      },
      {
        "id": "C",
        "content": "for"
      },
      {
        "id": "D",
        "content": "at"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Động từ 'agree' đi với 'on' khi nói đồng ý về một vấn đề (agree on sth).",
      "level2_formula": "Cấu trúc: agree on + danh từ (đồng ý về tầm quan trọng của...); 'agree to' đi với động từ (đồng ý làm gì), 'agree with' đi với người/ý kiến.",
      "level3_steps": "Chỗ trống đứng sau 'must agree' và trước 'the importance of building a safe online community' — cần giới từ chỉ 'đồng ý về' tầm quan trọng. Trong các giới từ 'on', 'to', 'for', 'at': 'to' đi với động từ (đồng ý làm gì), 'for' chỉ mục đích, 'at' chỉ nơi chốn — giới từ nào đi với 'agree' khi sau đó là một vấn đề?"
    },
    "explanation": "Đáp án A ('on'): cụm 'agree on the importance' (đồng ý về tầm quan trọng). 'Agree to' đi với động từ, 'agree with' đi với người, 'for'/'at' không kết hợp với 'agree' theo nghĩa này.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-61",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (32):\n\nWe must agree (31) ______ the importance of building a safe online community, where respect and kindness are fundamental. This event is designed to help students and parents understand how to be (32) ______ to digital challenges and (33) ______ of ethical online behavior, ensuring they actively support and promote respectful and kind interactions in the digital space.",
    "options": [
      {
        "id": "A",
        "content": "related"
      },
      {
        "id": "B",
        "content": "adaptable"
      },
      {
        "id": "C",
        "content": "similar"
      },
      {
        "id": "D",
        "content": "grateful"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Tính từ 'adaptable' (dễ thích nghi) đi với giới từ 'to' (adaptable to sth).",
      "level2_formula": "Cấu trúc: be adaptable to + danh từ (thích nghi được với thách thức...).",
      "level3_steps": "Chỗ trống đứng sau 'be' và trước 'to digital challenges' — cần một tính từ chỉ 'thích nghi được với' thách thức số. Trong các tính từ 'related', 'adaptable', 'similar', 'grateful': 'related' đi với 'to' nghĩa là liên quan, 'similar' đi với 'to' nghĩa là tương tự, 'grateful' đi với 'to' nghĩa là biết ơn — tính từ nào diễn tả khả năng thích nghi?"
    },
    "explanation": "Đáp án B ('adaptable'): 'be adaptable to digital challenges' (thích nghi được với thách thức số). 'Related' là liên quan, 'similar' là tương tự, 'grateful' là biết ơn.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-62",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (33):\n\nWe must agree (31) ______ the importance of building a safe online community, where respect and kindness are fundamental. This event is designed to help students and parents understand how to be (32) ______ to digital challenges and (33) ______ of ethical online behavior, ensuring they actively support and promote respectful and kind interactions in the digital space.",
    "options": [
      {
        "id": "A",
        "content": "smell"
      },
      {
        "id": "B",
        "content": "approve"
      },
      {
        "id": "C",
        "content": "dream"
      },
      {
        "id": "D",
        "content": "beware"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Động từ 'approve' (tán thành) đi với giới từ 'of' (approve of sth).",
      "level2_formula": "Cấu trúc: approve of + danh từ (tán thành hành vi đạo đức trực tuyến).",
      "level3_steps": "Chỗ trống đứng sau 'and' và trước 'of ethical online behavior' — cần một động từ chỉ 'tán thành' hành vi đạo đức. Trong các động từ 'smell', 'approve', 'dream', 'beware': 'smell' đi với 'of' nghĩa là có mùi, 'dream' đi với 'of' nghĩa là mơ về, 'beware' đi với 'of' nghĩa là coi chừng — động từ nào diễn tả sự tán thành, ủng hộ?"
    },
    "explanation": "Đáp án B ('approve'): 'approve of ethical online behavior' (tán thành hành vi đạo đức trực tuyến). 'Smell' là ngửi, 'dream' là mơ, 'beware' là coi chừng.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-63",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (35):\n\nRemember, everyone has the right to feel (35) ______ to others in online spaces, and no one should feel isolated or afraid. Support is available for those experiencing online bullying, and together, we can create a safer digital world.",
    "options": [
      {
        "id": "A",
        "content": "resistant"
      },
      {
        "id": "B",
        "content": "equal"
      },
      {
        "id": "C",
        "content": "superior"
      },
      {
        "id": "D",
        "content": "thankful"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Tính từ 'equal' (bình đẳng, ngang bằng) đi với giới từ 'to' (equal to sb/sth).",
      "level2_formula": "Cấu trúc: feel equal to + người (cảm thấy bình đẳng với người khác).",
      "level3_steps": "Chỗ trống đứng sau 'feel' và trước 'to others in online spaces' — cần một tính từ chỉ 'bình đẳng với' người khác. Trong các tính từ 'resistant', 'equal', 'superior', 'thankful': 'resistant' đi với 'to' nghĩa là kháng cự, 'superior' đi với 'to' nghĩa là vượt trội, 'thankful' đi với 'to' nghĩa là biết ơn — tính từ nào diễn tả sự bình đẳng?"
    },
    "explanation": "Đáp án B ('equal'): 'feel equal to others' (cảm thấy bình đẳng với người khác). 'Resistant' là kháng cự, 'superior' là vượt trội, 'thankful' là biết ơn.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-64",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (36):\n\nLet’s take action (36) ______ of time to stop cyberbullying before it escalates!",
    "options": [
      {
        "id": "A",
        "content": "ahead"
      },
      {
        "id": "B",
        "content": "behind"
      },
      {
        "id": "C",
        "content": "in"
      },
      {
        "id": "D",
        "content": "on"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Cụm cố định 'ahead of time' (trước thời hạn, sớm) chỉ hành động kịp thời.",
      "level2_formula": "Cấu trúc: take action ahead of time (hành động sớm, trước khi quá muộn).",
      "level3_steps": "Chỗ trống đứng sau 'take action' và trước 'of time to stop cyberbullying' — cần một từ tạo thành cụm chỉ 'hành động sớm, trước khi quá muộn'. Trong các từ 'ahead', 'behind', 'in', 'on': 'behind' nghĩa là phía sau, 'in' và 'on' không tạo thành cụm chỉ 'sớm' với 'of time' — từ nào kết hợp với 'of time' để chỉ 'trước thời hạn'?"
    },
    "explanation": "Đáp án A ('ahead'): cụm 'ahead of time' (trước thời hạn). 'Behind of time' không phải cụm cố định, 'in'/'on' không tạo thành cụm này.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-65",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (37):\n\nHave you ever felt (37) ______ of failing? Meet David Carter, a passionate inventor in his twenties, who turned setbacks into success!",
    "options": [
      {
        "id": "A",
        "content": "afraid"
      },
      {
        "id": "B",
        "content": "full"
      },
      {
        "id": "C",
        "content": "proud"
      },
      {
        "id": "D",
        "content": "wary"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Tính từ 'afraid' (sợ hãi) đi với giới từ 'of' (afraid of sth/V-ing).",
      "level2_formula": "Cấu trúc: be afraid of + danh từ/V-ing (sợ thất bại).",
      "level3_steps": "Chỗ trống đứng sau 'felt' và trước 'of failing' — cần một tính từ chỉ cảm giác sợ thất bại. Trong các tính từ 'afraid', 'full', 'proud', 'wary': 'full' đi với 'of' nghĩa là đầy, 'proud' đi với 'of' nghĩa là tự hào, 'wary' đi với 'of' nghĩa là thận trọng — tính từ nào diễn tả nỗi sợ?"
    },
    "explanation": "Đáp án A ('afraid'): 'afraid of failing' (sợ thất bại). 'Full' là đầy, 'proud' là tự hào, 'wary' là thận trọng.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-66",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (38):\n\nDavid was once (38) ______ at engineering and fed up (39) ______ traditional learning methods. Instead of giving up, he (40) ______ to new techniques, worked at his own pace, and pursued his passion. His dedication led to the creation of an AI-powered assistant, originally intended for students struggling with online learning.",
    "options": [
      {
        "id": "A",
        "content": "quick"
      },
      {
        "id": "B",
        "content": "hopeless"
      },
      {
        "id": "C",
        "content": "good"
      },
      {
        "id": "D",
        "content": "impressed"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Tính từ 'hopeless' (tệ, không có hy vọng) đi với giới từ 'at' khi nói kém về môn gì (hopeless at sth).",
      "level2_formula": "Cấu trúc: be hopeless at + danh từ (kém, tệ về kỹ thuật).",
      "level3_steps": "Chỗ trống đứng sau 'was once' và trước 'at engineering' — cần một tính từ chỉ David từng 'kém' về kỹ thuật (trước khi thành công). Trong các tính từ 'quick', 'hopeless', 'good', 'impressed': 'quick' và 'good' đi với 'at' nhưng mang nghĩa tích cực (nhanh nhạy, giỏi), 'impressed' thường đi với 'by' hoặc 'with' chứ không đi với 'at' — tính từ nào diễn tả sự kém cỏi về kỹ thuật, trái với 'good'?"
    },
    "explanation": "Đáp án B ('hopeless'): 'hopeless at engineering' (tệ về kỹ thuật). 'Quick' và 'good' mang nghĩa tích cực, trái ngữ cảnh, 'impressed' không đi với 'at'.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-67",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (39):\n\nDavid was once (38) ______ at engineering and fed up (39) ______ traditional learning methods. Instead of giving up, he (40) ______ to new techniques, worked at his own pace, and pursued his passion. His dedication led to the creation of an AI-powered assistant, originally intended for students struggling with online learning.",
    "options": [
      {
        "id": "A",
        "content": "with"
      },
      {
        "id": "B",
        "content": "in"
      },
      {
        "id": "C",
        "content": "for"
      },
      {
        "id": "D",
        "content": "to"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Cụm 'be fed up with' (chán ngấy, mệt mỏi vì điều gì) là cụm tính từ cố định.",
      "level2_formula": "Cấu trúc: be fed up with + danh từ (chán phương pháp học truyền thống).",
      "level3_steps": "Chỗ trống đứng sau 'fed up' và trước 'traditional learning methods' — cần giới từ đi với 'fed up' để chỉ 'chán ngấy' phương pháp học cũ. Trong các giới từ 'with', 'in', 'for', 'to': 'in' chỉ trong, 'for' chỉ mục đích, 'to' chỉ hướng tới — giới từ nào tạo thành cụm 'fed up...' chỉ sự chán ngấy?"
    },
    "explanation": "Đáp án A ('with'): cụm 'fed up with traditional methods' (chán ngấy phương pháp học truyền thống). 'In'/'for'/'to' không kết hợp với 'fed up'.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-68",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (40):\n\nDavid was once (38) ______ at engineering and fed up (39) ______ traditional learning methods. Instead of giving up, he (40) ______ to new techniques, worked at his own pace, and pursued his passion. His dedication led to the creation of an AI-powered assistant, originally intended for students struggling with online learning.",
    "options": [
      {
        "id": "A",
        "content": "lied"
      },
      {
        "id": "B",
        "content": "belonged"
      },
      {
        "id": "C",
        "content": "glued"
      },
      {
        "id": "D",
        "content": "adapted"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Động từ 'adapt' (thích nghi) đi với giới từ 'to' (adapt to sth).",
      "level2_formula": "Cấu trúc: adapt to + danh từ (thích nghi với kỹ thuật mới); sau 'he' cần động từ quá khứ đơn.",
      "level3_steps": "Chỗ trống đứng sau 'he' và trước 'to new techniques' — cần một động từ quá khứ chỉ 'thích nghi với' kỹ thuật mới. Trong các động từ 'lied', 'belonged', 'glued', 'adapted': 'lied' nghĩa là nói dối, 'belonged' đi với 'to' nghĩa là thuộc về, 'glued' đi với 'to' nghĩa là dán chặt — động từ nào diễn tả sự thích nghi?"
    },
    "explanation": "Đáp án D ('adapted'): 'adapted to new techniques' (thích nghi với kỹ thuật mới). 'Lied' là nói dối, 'belonged' là thuộc về, 'glued' là dán chặt.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-69",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (41):\n\nThis groundbreaking invention quickly gained recognition and is now (41) ______ in over 50 countries! It has been added to major education platforms and is officially (42) ______ to schools and learners worldwide. Now, David is (43) ______ his own startup, committed to improving education through technology.",
    "options": [
      {
        "id": "A",
        "content": "in return"
      },
      {
        "id": "B",
        "content": "in person"
      },
      {
        "id": "C",
        "content": "in fact"
      },
      {
        "id": "D",
        "content": "in use"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Cụm cố định 'in use' (đang được sử dụng) chỉ thứ gì đó đang hoạt động, đang dùng.",
      "level2_formula": "Cấu trúc: be in use (đang được sử dụng ở nhiều nước).",
      "level3_steps": "Chỗ trống đứng sau 'is now' và trước 'in over 50 countries' — cần một cụm chỉ phát minh 'đang được sử dụng' ở hơn 50 nước. Trong các cụm 'in return', 'in person', 'in fact', 'in use': 'in return' nghĩa là để đáp lại, 'in person' nghĩa là trực tiếp, 'in fact' nghĩa là thực tế — cụm nào diễn tả trạng thái đang được dùng?"
    },
    "explanation": "Đáp án D ('in use'): 'is now in use in over 50 countries' (đang được sử dụng ở hơn 50 nước). 'In return' là để đáp lại, 'in person' là trực tiếp, 'in fact' là thực tế.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-70",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (42):\n\nThis groundbreaking invention quickly gained recognition and is now (41) ______ in over 50 countries! It has been added to major education platforms and is officially (42) ______ to schools and learners worldwide. Now, David is (43) ______ his own startup, committed to improving education through technology.",
    "options": [
      {
        "id": "A",
        "content": "in doubt"
      },
      {
        "id": "B",
        "content": "on end"
      },
      {
        "id": "C",
        "content": "for sale"
      },
      {
        "id": "D",
        "content": "under control"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Cụm cố định 'for sale' (để bán, đang được bán) chỉ thứ gì đó được chào bán.",
      "level2_formula": "Cấu trúc: be for sale (to sb) — được bán cho các trường học và người học.",
      "level3_steps": "Chỗ trống đứng sau 'is officially' và trước 'to schools and learners worldwide' — cần một cụm chỉ phát minh 'được bán cho' trường học. Trong các cụm 'in doubt', 'on end', 'for sale', 'under control': 'in doubt' nghĩa là nghi ngờ, 'on end' nghĩa là liên tục, 'under control' nghĩa là được kiểm soát — cụm nào diễn tả việc đang được bán?"
    },
    "explanation": "Đáp án C ('for sale'): 'officially for sale to schools' (chính thức được bán cho các trường học). 'In doubt' là nghi ngờ, 'on end' là liên tục, 'under control' là được kiểm soát.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-71",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (43):\n\nThis groundbreaking invention quickly gained recognition and is now (41) ______ in over 50 countries! It has been added to major education platforms and is officially (42) ______ to schools and learners worldwide. Now, David is (43) ______ his own startup, committed to improving education through technology.",
    "options": [
      {
        "id": "A",
        "content": "in charge of"
      },
      {
        "id": "B",
        "content": "in the middle of"
      },
      {
        "id": "C",
        "content": "in support of"
      },
      {
        "id": "D",
        "content": "in a queue"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Cụm cố định 'in charge of' (phụ trách, quản lý) chỉ người chịu trách nhiệm về điều gì.",
      "level2_formula": "Cấu trúc: be in charge of + danh từ (phụ trách công ty khởi nghiệp của mình).",
      "level3_steps": "Chỗ trống đứng sau 'is' và trước 'his own startup' — cần một cụm chỉ David 'phụ trách' công ty khởi nghiệp của mình. Trong các cụm 'in charge of', 'in the middle of', 'in support of', 'in a queue': 'in the middle of' nghĩa là đang giữa chừng, 'in support of' nghĩa là ủng hộ, 'in a queue' nghĩa là đang xếp hàng — cụm nào diễn tả việc phụ trách, quản lý?"
    },
    "explanation": "Đáp án A ('in charge of'): 'in charge of his own startup' (phụ trách công ty khởi nghiệp của mình). 'In the middle of' là đang giữa chừng, 'in support of' là ủng hộ, 'in a queue' là xếp hàng.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-72",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (44):\n\nHis journey proves that with persistence, anyone can achieve greatness. Be (44) ______ at his story and get inspired to chase your own dreams!",
    "options": [
      {
        "id": "A",
        "content": "skilled"
      },
      {
        "id": "B",
        "content": "amazed"
      },
      {
        "id": "C",
        "content": "terrible"
      },
      {
        "id": "D",
        "content": "angry"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Tính từ 'amazed' (ngạc nhiên, kinh ngạc) đi với giới từ 'at' (amazed at sth).",
      "level2_formula": "Cấu trúc: be amazed at + danh từ (ngạc nhiên trước câu chuyện của anh ấy).",
      "level3_steps": "Chỗ trống đứng sau 'Be' và trước 'at his story' — cần một tính từ chỉ cảm giác ngạc nhiên trước câu chuyện. Trong các tính từ 'skilled', 'amazed', 'terrible', 'angry': 'skilled' đi với 'at' nghĩa là khéo léo, 'terrible' đi với 'at' nghĩa là tệ, 'angry' đi với 'at' nghĩa là tức giận — tính từ nào diễn tả sự ngạc nhiên, thán phục?"
    },
    "explanation": "Đáp án B ('amazed'): 'Be amazed at his story' (hãy ngạc nhiên trước câu chuyện của anh ấy). 'Skilled' là khéo léo, 'terrible' là tệ, 'angry' là tức giận.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-73",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (28):\n\nCyberbullying is becoming (27) ______ for young people as more individuals are (28) ______ the digital world. The internet should be a vehicle (29) ______ education and positive connections, but it has also become a place where many are (30) ______ of online harassment.",
    "options": [
      {
        "id": "A",
        "content": "absorbed in"
      },
      {
        "id": "B",
        "content": "worried about"
      },
      {
        "id": "C",
        "content": "credited with"
      },
      {
        "id": "D",
        "content": "situated in"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Cụm tính từ + giới từ 'be absorbed in sth' (mê mải, đắm chìm trong điều gì) diễn tả trạng thái hoàn toàn tập trung vào việc gì.",
      "level2_formula": "Cấu trúc: be absorbed in + danh từ (mê mải trong thế giới số); các cụm tương tự là 'worried about', 'credited with', 'situated in'.",
      "level3_steps": "Chỗ trống đứng sau 'are' và trước 'the digital world' — cần một cụm tính từ + giới từ chỉ 'mê mải trong' thế giới số. Trong các cụm 'absorbed in', 'worried about', 'credited with', 'situated in': 'worried about' nghĩa là lo lắng về, 'credited with' nghĩa là được ghi công về, 'situated in' nghĩa là tọa lạc ở — cụm nào diễn tả trạng thái đắm chìm, mê mải?"
    },
    "explanation": "Đáp án A ('absorbed in'): 'are absorbed in the digital world' (mê mải trong thế giới số). 'Worried about' là lo lắng, 'credited with' là được ghi công, 'situated in' là tọa lạc.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T06-74",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Experience the richness (28) ______ different traditions and broaden your horizons!\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "at"
      },
      {
        "id": "B",
        "content": "in"
      },
      {
        "id": "C",
        "content": "of"
      },
      {
        "id": "D",
        "content": "on"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Giới từ: danh từ 'richness' (sự phong phú) thường đi với giới từ 'of' để chỉ cái mà sự phong phú đó thuộc về.",
      "level2_formula": "Cấu trúc: the richness of + danh từ (the richness of different traditions — sự phong phú của các truyền thống khác nhau).",
      "level3_steps": "Sau danh từ 'richness' cần một giới từ trước 'different traditions'. Trong các giới từ 'at', 'in', 'of', 'on': 'at' chỉ địa điểm/thời điểm, 'in' chỉ ở trong, 'on' chỉ ở trên — giới từ nào đi với 'richness' để diễn tả 'sự phong phú của...'?"
    },
    "explanation": "Đáp án C ('of'): cụm cố định 'the richness of different traditions' (sự phong phú của các truyền thống khác nhau). 'At', 'in' và 'on' không kết hợp với 'richness' trong nghĩa này.",
    "sourceDocTitle": "Nguồn: tiet-7-8.docx (PRACTICE — Tiết 7, 8)"
  },
  {
    "id": "Q-ENG-T06-75",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Register now (34) ____ information.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "or more"
      },
      {
        "id": "B",
        "content": "no more"
      },
      {
        "id": "C",
        "content": "for more"
      },
      {
        "id": "D",
        "content": "with more"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Cụm từ cố định: 'for more information' là cụm cố định, nghĩa là 'để biết thêm thông tin'.",
      "level2_formula": "Cấu trúc: for more + danh từ (for more information — để biết thêm thông tin). Giới từ 'for' diễn tả mục đích trong cụm này.",
      "level3_steps": "Câu này mời người đọc đăng ký để biết thêm thông tin. Trong các cụm 'or more', 'no more', 'for more', 'with more': 'or more' nghĩa là 'hoặc hơn', 'no more' nghĩa là 'không còn nữa', 'with more' nghĩa là 'cùng với nhiều hơn' — cụm nào có nghĩa 'để biết thêm' khi đứng trước 'information'?"
    },
    "explanation": "Đáp án C ('for more'): cụm cố định 'for more information' (để biết thêm thông tin). 'Or more' nghĩa là 'hoặc hơn', 'no more' nghĩa là 'không còn nữa', 'with more' không tạo thành cụm có nghĩa này.",
    "sourceDocTitle": "Nguồn: tiet-7-8.docx (PRACTICE — Tiết 7, 8)"
  },
  {
    "id": "Q-ENG-T06-76",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-06-gioi-tu",
    "topicName": "Tuần 6: Giới từ theo sau tính từ và động từ",
    "chapterName": "Chủ đề 2: Giới từ, Cụm từ cố định & Dạng bài đục lỗ (Tuần 6 – 8)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "You can join us (45) _______ any of our convenient locations or attend virtual sessions from the comfort of your home.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "at"
      },
      {
        "id": "B",
        "content": "of"
      },
      {
        "id": "C",
        "content": "on"
      },
      {
        "id": "D",
        "content": "by"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Giới từ chỉ địa điểm: 'at' dùng trước một địa điểm cụ thể nơi diễn ra hoạt động.",
      "level2_formula": "Cấu trúc: join us at + địa điểm (join us at any of our convenient locations — hãy tham gia cùng chúng tôi tại bất kỳ địa điểm thuận tiện nào của chúng tôi).",
      "level3_steps": "Sau 'join us' cần một giới từ trước 'any of our convenient locations'. Trong các giới từ 'at', 'of', 'on', 'by': 'of' chỉ sở hữu, 'on' chỉ ở trên bề mặt, 'by' chỉ phương tiện/cách thức — giới từ nào dùng trước một địa điểm cụ thể để chỉ 'tại'?"
    },
    "explanation": "Đáp án A ('at'): 'at' dùng trước địa điểm cụ thể trong cụm 'join us at any of our convenient locations'. 'Of' chỉ sở hữu, 'on' chỉ vị trí trên bề mặt, 'by' chỉ phương tiện — đều không hợp nghĩa trong ngữ cảnh này.",
    "sourceDocTitle": "Nguồn: tiet-7-8.docx (PRACTICE — Tiết 7, 8)"
  },

  // ==========================================
  // TUẦN 9: LƯỢNG TỪ & LIÊN TỪ (35 CÂU)
  // Trích từ WEEK 15.docx - Tổ Tiếng Anh
  // ==========================================
  {
    "id": "Q-ENG-T09-01",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "A small _______ of children are educated at home.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "deal"
      },
      {
        "id": "B",
        "content": "amount"
      },
      {
        "id": "C",
        "content": "many"
      },
      {
        "id": "D",
        "content": "number"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "'A number of' đi với danh từ đếm được số nhiều; 'an amount of' đi với danh từ không đếm được.",
      "level2_formula": "Cấu trúc: a small number of + danh từ đếm được số nhiều. 'A small amount of' chỉ dùng với danh từ không đếm được.",
      "level3_steps": "Sau chỗ trống là 'children' — danh từ đếm được số nhiều. Trong các từ 'deal', 'amount', 'many', 'number': 'deal' và 'amount' đi với danh từ không đếm được ('a great deal of', 'an amount of'), 'many' không đi sau 'a small' — cụm nào kết hợp với 'a small' và danh từ đếm được số nhiều?"
    },
    "explanation": "Đáp án D ('number'): 'children' đếm được nên dùng 'a small number of'. 'Amount'/'deal' dùng với danh từ không đếm được, 'many' không đi sau 'a small'.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-02",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "I suppose you mix with _______ people in your job.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "a wide variety of"
      },
      {
        "id": "B",
        "content": "a small amount of"
      },
      {
        "id": "C",
        "content": "a great deal of"
      },
      {
        "id": "D",
        "content": "a half of"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "'A wide variety of' (nhiều loại khác nhau) đi với danh từ đếm được số nhiều hoặc không đếm được.",
      "level2_formula": "Sau 'mix with' cần một cụm chỉ nhiều loại người khác nhau; 'a small amount of' và 'a great deal of' chỉ dùng với danh từ không đếm được.",
      "level3_steps": "Sau chỗ trống là 'people' — danh từ đếm được số nhiều, ngữ cảnh là gặp gỡ nhiều loại người khác nhau trong công việc. Trong các cụm 'a wide variety of', 'a small amount of', 'a great deal of', 'a half of': hai cụm giữa chỉ dùng với danh từ không đếm được, 'a half of' chỉ một nửa — cụm nào diễn tả 'nhiều loại' người?"
    },
    "explanation": "Đáp án A ('a wide variety of'): 'people' đếm được và ngữ cảnh cần ý 'nhiều loại khác nhau'. 'Amount'/'deal' dùng với danh từ không đếm được, 'a half of' chỉ một nửa.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-03",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "_______ of people approve of the death sentence.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "A great deal"
      },
      {
        "id": "B",
        "content": "A large majority"
      },
      {
        "id": "C",
        "content": "An amount"
      },
      {
        "id": "D",
        "content": "The number of"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "'A large majority of' (phần lớn) đi với danh từ đếm được số nhiều và động từ số nhiều.",
      "level2_formula": "Cấu trúc: a large majority of + danh từ đếm được số nhiều. 'A great deal of' và 'an amount of' chỉ dùng với danh từ không đếm được.",
      "level3_steps": "Chỗ trống đứng đầu câu, sau là 'of people' và động từ 'approve' — cần một cụm chỉ 'phần lớn mọi người'. Trong các cụm 'A great deal', 'A large majority', 'An amount', 'The number of': hai cụm giữa dùng với danh từ không đếm được, 'The number of' thường đi với động từ số ít — cụm nào chỉ phần lớn trong một nhóm người?"
    },
    "explanation": "Đáp án B ('A large majority'): 'people' đếm được, cần ý 'phần lớn' nên dùng 'a large majority of'. 'Deal'/'amount' dùng với danh từ không đếm được.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-04",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "Oil is a very important substance because it has _______ industrial uses.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "a small amount of"
      },
      {
        "id": "B",
        "content": "a wide range of"
      },
      {
        "id": "C",
        "content": "a minority of"
      },
      {
        "id": "D",
        "content": "a great deal of"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "'A wide range of' (nhiều loại, phạm vi rộng) đi với danh từ đếm được số nhiều.",
      "level2_formula": "Cấu trúc: a wide range of + danh từ đếm được số nhiều. 'A great deal of' và 'a small amount of' chỉ dùng với danh từ không đếm được.",
      "level3_steps": "Sau chỗ trống là 'industrial uses' — danh từ đếm được số nhiều, ngữ cảnh là dầu có nhiều công dụng công nghiệp khác nhau. Trong các cụm 'a small amount of', 'a wide range of', 'a minority of', 'a great deal of': hai cụm chỉ lượng không đếm được, 'a minority of' chỉ thiểu số — cụm nào diễn tả 'nhiều loại công dụng'?"
    },
    "explanation": "Đáp án B ('a wide range of'): 'uses' đếm được và cần ý 'phạm vi rộng, nhiều loại'. 'Amount'/'deal' dùng với danh từ không đếm được, 'minority' chỉ thiểu số.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-05",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "_______ effort has gone into making the software reliable.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "Many"
      },
      {
        "id": "B",
        "content": "A great many"
      },
      {
        "id": "C",
        "content": "A wide range of"
      },
      {
        "id": "D",
        "content": "A great deal of"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "'A great deal of' (rất nhiều) đi với danh từ không đếm được.",
      "level2_formula": "Cấu trúc: a great deal of + danh từ không đếm được. 'Many' và 'a great many' chỉ dùng với danh từ đếm được.",
      "level3_steps": "Sau chỗ trống là 'effort' — danh từ không đếm được, ngữ cảnh là đã bỏ rất nhiều công sức. Trong các từ 'Many', 'A great many', 'A wide range of', 'A great deal of': hai lựa chọn đầu dùng với danh từ đếm được, 'a wide range of' diễn tả nhiều loại chứ không phải số lượng lớn — cụm nào đi với danh từ không đếm được và chỉ số lượng lớn?"
    },
    "explanation": "Đáp án D ('A great deal of'): 'effort' không đếm được nên dùng 'a great deal of'. 'Many'/'a great many' chỉ dùng với danh từ đếm được.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-06",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "You have _______ freedom to explore new techniques.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "a wide range of"
      },
      {
        "id": "B",
        "content": "a large number of"
      },
      {
        "id": "C",
        "content": "a certain amount of"
      },
      {
        "id": "D",
        "content": "a great deal"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "'A certain amount of' (một lượng nhất định) đi với danh từ không đếm được.",
      "level2_formula": "Cấu trúc: a certain amount of + danh từ không đếm được. 'A large number of' chỉ dùng với danh từ đếm được số nhiều; 'a great deal' thiếu 'of' nên không đứng trước danh từ.",
      "level3_steps": "Sau chỗ trống là 'freedom' — danh từ không đếm được, ngữ cảnh là có một mức độ tự do nhất định. Trong các cụm 'a wide range of', 'a large number of', 'a certain amount of', 'a great deal': cụm chỉ số lượng đếm được và cụm chỉ nhiều loại không hợp với 'freedom', cụm cuối thiếu 'of' — cụm nào vừa đi với danh từ không đếm được vừa chỉ 'một lượng nhất định'?"
    },
    "explanation": "Đáp án C ('a certain amount of'): 'freedom' không đếm được nên dùng 'amount of'. 'Number of' chỉ dùng với danh từ đếm được, 'a great deal' thiếu 'of'.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-07",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "You’ve met Linda, but I have _______ sister who you haven’t met, called Margaret.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "another"
      },
      {
        "id": "B",
        "content": "other"
      },
      {
        "id": "C",
        "content": "others"
      },
      {
        "id": "D",
        "content": "the other"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "'Another' + danh từ đếm được số ít (một... khác nữa).",
      "level2_formula": "Cấu trúc: another + danh từ số ít. 'Other' phải đi với danh từ số nhiều hoặc không đếm được; 'others' và 'the other' là đại từ, không đứng trước danh từ.",
      "level3_steps": "Sau chỗ trống là danh từ số ít 'sister' — cần một từ chỉ 'một người chị/em gái khác'. Trong các từ 'another', 'other', 'others', 'the other': 'other' đi với danh từ số nhiều, 'others' là đại từ đứng một mình, 'the other' chỉ cái còn lại trong hai cái — từ nào đi trước danh từ số ít để chỉ thêm một người khác?"
    },
    "explanation": "Đáp án A ('another'): 'another + danh từ số ít' (một người chị/em khác). 'Other' đi với danh từ số nhiều, 'others' là đại từ, 'the other' chỉ cái còn lại trong hai cái.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-08",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "Do you want to exchange this book for _______ or do you want your money back?\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "another"
      },
      {
        "id": "B",
        "content": "other"
      },
      {
        "id": "C",
        "content": "others"
      },
      {
        "id": "D",
        "content": "the other"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "'Another' còn dùng như đại từ, thay cho 'another + danh từ số ít' đã nhắc đến.",
      "level2_formula": "Sau 'for' ở đây cần một đại từ chỉ 'một cuốn sách khác' (đổi lấy cuốn khác); 'other' không đứng một mình làm tân ngữ.",
      "level3_steps": "Sau 'for' cần một từ đứng một mình làm tân ngữ, ý là 'đổi lấy một cuốn khác'. Trong các từ 'another', 'other', 'others', 'the other': 'other' phải đi kèm danh từ, 'others' chỉ số nhiều, 'the other' chỉ cái còn lại trong hai cái — từ nào vừa đứng một mình vừa chỉ một cuốn sách khác (không xác định)?"
    },
    "explanation": "Đáp án A ('another'): 'another' làm đại từ chỉ một cuốn sách khác. 'Other' cần danh từ đi kèm, 'others' chỉ số nhiều, 'the other' chỉ cái còn lại trong hai cái.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-09",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "For _______ £50 you can buy the model with a touchscreen.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "other"
      },
      {
        "id": "B",
        "content": "another"
      },
      {
        "id": "C",
        "content": "others"
      },
      {
        "id": "D",
        "content": "the other"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "'Another' + số đếm + danh từ số nhiều (thêm ... nữa).",
      "level2_formula": "Cấu trúc: another + số từ (fifty, two...) + danh từ số nhiều — dùng khi nói thêm một số lượng nữa.",
      "level3_steps": "Sau chỗ trống là số đếm '£50' — cần một từ chỉ 'thêm 50 bảng nữa'. Trong các từ 'other', 'another', 'others', 'the other': 'other' không đi với số đếm theo cách này, 'others' là đại từ số nhiều, 'the other' chỉ cái còn lại trong hai cái — từ nào đi trước số đếm + danh từ để chỉ thêm một lượng nữa?"
    },
    "explanation": "Đáp án B ('another'): 'another + £50' = thêm 50 bảng nữa. 'Other' không dùng với số đếm như vậy, 'others' là đại từ, 'the other' chỉ cái còn lại trong hai cái.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-10",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "She's finished with that boyfriend and found herself _______.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "other one"
      },
      {
        "id": "B",
        "content": "the other one"
      },
      {
        "id": "C",
        "content": "another one"
      },
      {
        "id": "D",
        "content": "the others one"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "'Another one' = một cái khác nữa (one thay cho danh từ số ít đã nhắc đến).",
      "level2_formula": "Sau 'found herself' cần tân ngữ chỉ 'một người bạn trai khác'; 'one' thay cho 'boyfriend'.",
      "level3_steps": "Chỗ trống là tân ngữ sau 'found herself', ý là 'tìm được một anh khác'. Trong các cụm 'other one', 'the other one', 'another one', 'the others one': 'other one' sai vì 'other' không đi với 'one' theo cách này, 'the other one' chỉ người còn lại trong hai người, 'the others one' sai ngữ pháp — cụm nào chỉ 'một người khác nữa' (không xác định)?"
    },
    "explanation": "Đáp án C ('another one'): 'another one' = một người khác nữa. 'The other one' chỉ người còn lại trong hai người, 'other one' và 'the others one' sai ngữ pháp.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-11",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "The plan has been opposed by schools and _______ local organizations.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "another"
      },
      {
        "id": "B",
        "content": "the other"
      },
      {
        "id": "C",
        "content": "other"
      },
      {
        "id": "D",
        "content": "others"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "'Other' + danh từ số nhiều (những... khác).",
      "level2_formula": "Cấu trúc: other + danh từ số nhiều. 'Others' là đại từ nên không đứng trước danh từ; 'another' đi với danh từ số ít.",
      "level3_steps": "Sau chỗ trống là danh từ số nhiều 'local organizations' — cần một từ chỉ 'các tổ chức khác'. Trong các từ 'another', 'the other', 'other', 'others': 'another' đi với danh từ số ít, 'the other' chỉ cái còn lại trong hai cái, 'others' là đại từ không đứng trước danh từ — từ nào đi trước danh từ số nhiều để chỉ 'khác'?"
    },
    "explanation": "Đáp án C ('other'): 'other + danh từ số nhiều' (các tổ chức khác). 'Another' đi với danh từ số ít, 'others' là đại từ, 'the other' chỉ cái còn lại trong hai cái.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-12",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "There is no _______ work available at the moment.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "another"
      },
      {
        "id": "B",
        "content": "the other"
      },
      {
        "id": "C",
        "content": "other"
      },
      {
        "id": "D",
        "content": "others"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "'Other' + danh từ không đếm được (công việc khác, thêm nữa).",
      "level2_formula": "Sau 'no' cần 'other + work' (không còn công việc nào khác); 'another' chỉ đi với danh từ đếm được số ít.",
      "level3_steps": "Sau chỗ trống là 'work' — danh từ không đếm được, trước đó có 'no'. Trong các từ 'another', 'the other', 'other', 'others': 'another' chỉ đi với danh từ đếm được số ít, 'the other' chỉ cái còn lại trong hai cái, 'others' là đại từ — từ nào đi với danh từ không đếm được để chỉ 'khác'?"
    },
    "explanation": "Đáp án C ('other'): 'other + danh từ không đếm được' (no other work = không còn công việc nào khác). 'Another' chỉ đi với danh từ đếm được số ít, 'others' là đại từ.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-13",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "We don’t need those books, we need _______.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "other ones"
      },
      {
        "id": "B",
        "content": "another one"
      },
      {
        "id": "C",
        "content": "the others one"
      },
      {
        "id": "D",
        "content": "the other ones"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "'Other ones' = những cái khác (ones thay cho danh từ số nhiều đã nhắc đến).",
      "level2_formula": "Sau 'need' cần tân ngữ số nhiều chỉ 'những cuốn sách khác'; 'other' + 'ones' thay cho danh từ số nhiều.",
      "level3_steps": "Chỗ trống là tân ngữ sau 'need', ý là 'cần những cuốn khác' (số nhiều). Trong các cụm 'other ones', 'another one', 'the others one', 'the other ones': 'another one' chỉ một cái, 'the others one' sai ngữ pháp, 'the other ones' chỉ những cái còn lại đã xác định — cụm nào chỉ 'những cái khác' (số nhiều, không xác định)?"
    },
    "explanation": "Đáp án A ('other ones'): 'other ones' = những cuốn khác (số nhiều, chưa xác định). 'Another one' chỉ một cái, 'the other ones' chỉ những cái còn lại đã xác định, 'the others one' sai ngữ pháp.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-14",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "Some people prefer a vegetarian diet, while _______ prefer a meat-based diet.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "another"
      },
      {
        "id": "B",
        "content": "other"
      },
      {
        "id": "C",
        "content": "others"
      },
      {
        "id": "D",
        "content": "the other"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "'Others' là đại từ số nhiều, đứng một mình làm chủ ngữ (những người khác).",
      "level2_formula": "Sau 'while' cần chủ ngữ số nhiều chỉ 'những người khác'; 'other' không đứng một mình làm chủ ngữ, 'another' chỉ một người.",
      "level3_steps": "Chỗ trống là chủ ngữ của 'prefer', ý là 'trong khi những người khác thích ăn thịt'. Trong các từ 'another', 'other', 'others', 'the other': 'another' chỉ một người, 'other' phải đi kèm danh từ, 'the other' chỉ người còn lại trong hai người — từ nào đứng một mình làm chủ ngữ số nhiều chỉ 'những người khác'?"
    },
    "explanation": "Đáp án C ('others'): 'others' là đại từ số nhiều làm chủ ngữ. 'Another' chỉ một người, 'other' cần danh từ đi kèm, 'the other' chỉ người còn lại trong hai người.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-15",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "NhanBiet",
    "type": "multiple_choice",
    "content": "I don’t like these postcards. Let’s ask for _______.\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "another"
      },
      {
        "id": "B",
        "content": "other"
      },
      {
        "id": "C",
        "content": "others"
      },
      {
        "id": "D",
        "content": "the other"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "'Others' là đại từ, dùng khi không có danh từ đi kèm (những tấm khác).",
      "level2_formula": "Sau 'ask for' cần tân ngữ là đại từ số nhiều chỉ 'những tấm bưu thiếp khác'.",
      "level3_steps": "Chỗ trống là tân ngữ sau 'ask for', ý là 'xin những tấm khác' (số nhiều, không nhắc lại 'postcards'). Trong các từ 'another', 'other', 'others', 'the other': 'another' chỉ một cái, 'other' phải đi kèm danh từ, 'the other' chỉ cái còn lại trong hai cái — từ nào đứng một mình làm tân ngữ số nhiều?"
    },
    "explanation": "Đáp án C ('others'): 'others' là đại từ số nhiều (những tấm khác). 'Another' chỉ một cái, 'other' cần danh từ đi kèm, 'the other' chỉ cái còn lại trong hai cái.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-16",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (1):\n\nAre you looking for a(n) (1) _____ of job opportunities in a dynamic and fast-growing company? We are hiring a large (2) _____ of passionate and talented individuals to join our team!",
    "options": [
      {
        "id": "A",
        "content": "many"
      },
      {
        "id": "B",
        "content": "much"
      },
      {
        "id": "C",
        "content": "number"
      },
      {
        "id": "D",
        "content": "amount"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "'A number of' đi với danh từ đếm được số nhiều (nhiều...).",
      "level2_formula": "Cấu trúc: a(n) number of + danh từ đếm được số nhiều. 'Much' và 'amount' chỉ dùng với danh từ không đếm được.",
      "level3_steps": "Sau chỗ trống là 'of job opportunities' — danh từ đếm được số nhiều, trước đó có 'a(n)'. Trong các từ 'many', 'much', 'number', 'amount': 'many' không đứng sau 'a(n)', 'much' và 'amount' đi với danh từ không đếm được — từ nào kết hợp với 'a(n)... of' và danh từ đếm được?"
    },
    "explanation": "Đáp án C ('number'): 'a number of job opportunities' (nhiều cơ hội việc làm). 'Much'/'amount' dùng với danh từ không đếm được, 'many' không đi sau mạo từ 'a(n)'.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-17",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (2):\n\nAre you looking for a(n) (1) _____ of job opportunities in a dynamic and fast-growing company? We are hiring a large (2) _____ of passionate and talented individuals to join our team!",
    "options": [
      {
        "id": "A",
        "content": "plenty"
      },
      {
        "id": "B",
        "content": "deal"
      },
      {
        "id": "C",
        "content": "range"
      },
      {
        "id": "D",
        "content": "number"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "'A large number of' (một số lượng lớn) đi với danh từ đếm được số nhiều.",
      "level2_formula": "Cấu trúc: a large number of + danh từ đếm được số nhiều. 'Plenty' thường đứng một mình hoặc với 'of' nhưng không đi sau 'a large'; 'deal' và 'range' không kết hợp với 'large' theo nghĩa này.",
      "level3_steps": "Sau chỗ trống là 'of passionate and talented individuals' — danh từ đếm được số nhiều, trước đó có 'a large'. Trong các từ 'plenty', 'deal', 'range', 'number': 'plenty' không đi sau 'a large', 'a large deal of' không phải cụm cố định, 'a large range of' chỉ phạm vi rộng chứ không phải số lượng người — từ nào kết hợp với 'a large... of' để chỉ số lượng lớn người?"
    },
    "explanation": "Đáp án D ('number'): 'a large number of individuals' (một số lượng lớn cá nhân). 'Plenty' không đi sau 'a large', 'deal' không kết hợp với 'large', 'range' chỉ phạm vi.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-18",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (3):\n\nWe offer a great (3) _____ of professional development, competitive salaries, and a vast (4) _____ of benefits, including health insurance and paid leave. Whether you have a considerable (5) _____ of experience or are just starting your career, we have a good (6) _____ positions waiting for you.",
    "options": [
      {
        "id": "A",
        "content": "host"
      },
      {
        "id": "B",
        "content": "array"
      },
      {
        "id": "C",
        "content": "myriad"
      },
      {
        "id": "D",
        "content": "wealth"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "'A great wealth of' (sự phong phú, dồi dào) đi với danh từ không đếm được hoặc trừu tượng.",
      "level2_formula": "Cấu trúc: a great wealth of + danh từ trừu tượng. 'Host', 'array', 'myriad' thường đi với danh từ đếm được số nhiều.",
      "level3_steps": "Sau chỗ trống là 'of professional development' — danh từ trừu tượng, trước đó có 'a great'. Trong các từ 'host', 'array', 'myriad', 'wealth': 'host' và 'array' thường đi với danh từ đếm được số nhiều, 'myriad' cũng vậy — từ nào kết hợp với 'a great... of' để chỉ sự dồi dào về phát triển chuyên môn?"
    },
    "explanation": "Đáp án D ('wealth'): 'a great wealth of professional development' (sự phát triển chuyên môn phong phú). 'Host'/'array'/'myriad' thường đi với danh từ đếm được số nhiều.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-19",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (4):\n\nWe offer a great (3) _____ of professional development, competitive salaries, and a vast (4) _____ of benefits, including health insurance and paid leave. Whether you have a considerable (5) _____ of experience or are just starting your career, we have a good (6) _____ positions waiting for you.",
    "options": [
      {
        "id": "A",
        "content": "number"
      },
      {
        "id": "B",
        "content": "multitude"
      },
      {
        "id": "C",
        "content": "lot"
      },
      {
        "id": "D",
        "content": "volume"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "'A vast number of' (số lượng rất lớn) đi với danh từ đếm được số nhiều.",
      "level2_formula": "Cấu trúc: a vast number of + danh từ đếm được số nhiều. 'Multitude' đi với 'a multitude of', 'lot' đi với 'a lot of', 'volume' chỉ khối lượng.",
      "level3_steps": "Sau chỗ trống là 'of benefits' — danh từ đếm được số nhiều, trước đó có 'a vast'. Trong các từ 'number', 'multitude', 'lot', 'volume': 'multitude' thường đi với 'a multitude of' (không có 'vast'), 'lot' cần 'a lot of', 'volume' chỉ khối lượng — từ nào kết hợp với 'a vast... of' để chỉ số lượng lớn?"
    },
    "explanation": "Đáp án A ('number'): 'a vast number of benefits' (rất nhiều phúc lợi). 'Multitude' đi với 'a multitude of', 'lot' đi với 'a lot of', 'volume' chỉ khối lượng.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-20",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (5):\n\nWe offer a great (3) _____ of professional development, competitive salaries, and a vast (4) _____ of benefits, including health insurance and paid leave. Whether you have a considerable (5) _____ of experience or are just starting your career, we have a good (6) _____ positions waiting for you.",
    "options": [
      {
        "id": "A",
        "content": "much"
      },
      {
        "id": "B",
        "content": "amount"
      },
      {
        "id": "C",
        "content": "abundance"
      },
      {
        "id": "D",
        "content": "majority"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "'A considerable amount of' (một lượng đáng kể) đi với danh từ không đếm được.",
      "level2_formula": "Cấu trúc: a considerable amount of + danh từ không đếm được. 'Much' không đứng sau 'a considerable'; 'abundance' đi với 'an abundance of', 'majority' chỉ phần lớn trong một nhóm.",
      "level3_steps": "Sau chỗ trống là 'of experience' — danh từ không đếm được, trước đó có 'a considerable'. Trong các từ 'much', 'amount', 'abundance', 'majority': 'much' không đi sau 'a considerable', 'abundance' đi với 'an abundance of', 'majority' chỉ phần lớn trong một nhóm — từ nào kết hợp với 'a considerable... of' và danh từ không đếm được?"
    },
    "explanation": "Đáp án B ('amount'): 'a considerable amount of experience' (lượng kinh nghiệm đáng kể). 'Much' không đi sau 'a considerable', 'abundance' đi với 'an abundance of', 'majority' chỉ phần lớn.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-21",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (6):\n\nWe offer a great (3) _____ of professional development, competitive salaries, and a vast (4) _____ of benefits, including health insurance and paid leave. Whether you have a considerable (5) _____ of experience or are just starting your career, we have a good (6) _____ positions waiting for you.",
    "options": [
      {
        "id": "A",
        "content": "many"
      },
      {
        "id": "B",
        "content": "much"
      },
      {
        "id": "C",
        "content": "few"
      },
      {
        "id": "D",
        "content": "little"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "'A good many' (khá nhiều) đi với danh từ đếm được số nhiều.",
      "level2_formula": "Cấu trúc: a good many + danh từ đếm được số nhiều. 'Much' và 'little' đi với danh từ không đếm được, 'few' chỉ số lượng ít.",
      "level3_steps": "Sau chỗ trống là 'positions' — danh từ đếm được số nhiều, trước đó có 'a good'. Trong các từ 'many', 'much', 'few', 'little': 'much' và 'little' đi với danh từ không đếm được, 'few' chỉ số lượng ít — từ nào kết hợp với 'a good...' để chỉ khá nhiều vị trí đang chờ?"
    },
    "explanation": "Đáp án A ('many'): 'a good many positions' (khá nhiều vị trí). 'Much'/'little' dùng với danh từ không đếm được, 'few' chỉ số lượng ít.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-22",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (7):\n\nLooking for fun? There are quite (7) _____ entertainment choices for everyone!",
    "options": [
      {
        "id": "A",
        "content": "a bit"
      },
      {
        "id": "B",
        "content": "a few"
      },
      {
        "id": "C",
        "content": "a lot"
      },
      {
        "id": "D",
        "content": "host"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "'Quite a few' (khá nhiều) đi với danh từ đếm được số nhiều; 'a few' = một vài, 'few' = rất ít (mang nghĩa phủ định).",
      "level2_formula": "Cấu trúc: quite a few + danh từ đếm được số nhiều. 'A bit' đi với danh từ không đếm được, 'a lot' không đi sau 'quite' theo cách này, 'host' cần 'a host of'.",
      "level3_steps": "Sau chỗ trống là 'entertainment choices' — danh từ đếm được số nhiều, trước đó có 'quite'. Trong các cụm 'a bit', 'a few', 'a lot', 'host': 'a bit' đi với danh từ không đếm được, 'a lot' thường không đi sau 'quite', 'host' cần 'a host of' — cụm nào kết hợp với 'quite' và danh từ đếm được để chỉ khá nhiều lựa chọn?"
    },
    "explanation": "Đáp án B ('a few'): 'quite a few entertainment choices' (khá nhiều lựa chọn giải trí). 'A bit' dùng với danh từ không đếm được, 'a lot' không đi sau 'quite', 'host' cần 'a host of'.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-23",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (8):\n\n🎬 Cinemas & Theaters: Enjoy the latest movies or live performances. (8) _____ cinemas offer discounts on weekdays!\n🎤 Live Music & Clubs: Dance the night away or enjoy acoustic sessions. If you need (9) _____ reason to go out, special events happen every weekend!\n🎨 Museums & Art Galleries: Discover creativity! Few places offer free entry, but (10) _____ have student discounts.\n🌄 Outdoor Adventures: Theme parks and escape rooms bring excitement! (11) _____ experience is unique.",
    "options": [
      {
        "id": "A",
        "content": "Some"
      },
      {
        "id": "B",
        "content": "Every"
      },
      {
        "id": "C",
        "content": "Few"
      },
      {
        "id": "D",
        "content": "Much"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "'Some' dùng trong câu khẳng định với danh từ đếm được số nhiều (một số).",
      "level2_formula": "Cấu trúc: some + danh từ số nhiều. 'Every' cần danh từ số ít, 'few' mang nghĩa phủ định (rất ít), 'much' dùng với danh từ không đếm được.",
      "level3_steps": "Chỗ trống đứng đầu câu, sau là 'cinemas' — danh từ đếm được số nhiều, câu khẳng định nói một số rạp chiếu phim giảm giá. Trong các từ 'Some', 'Every', 'Few', 'Much': 'Every' đi với danh từ số ít, 'Few' mang nghĩa 'rất ít, hầu như không', 'Much' đi với danh từ không đếm được — từ nào chỉ 'một số' trong câu khẳng định?"
    },
    "explanation": "Đáp án A ('Some'): 'Some cinemas offer discounts' (một số rạp chiếu phim giảm giá). 'Every' đi với danh từ số ít, 'few' mang nghĩa phủ định, 'much' dùng với danh từ không đếm được.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-24",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (9):\n\n🎬 Cinemas & Theaters: Enjoy the latest movies or live performances. (8) _____ cinemas offer discounts on weekdays!\n🎤 Live Music & Clubs: Dance the night away or enjoy acoustic sessions. If you need (9) _____ reason to go out, special events happen every weekend!\n🎨 Museums & Art Galleries: Discover creativity! Few places offer free entry, but (10) _____ have student discounts.\n🌄 Outdoor Adventures: Theme parks and escape rooms bring excitement! (11) _____ experience is unique.",
    "options": [
      {
        "id": "A",
        "content": "other"
      },
      {
        "id": "B",
        "content": "others"
      },
      {
        "id": "C",
        "content": "another"
      },
      {
        "id": "D",
        "content": "the other"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "'Another' + danh từ đếm được số ít (một... khác nữa).",
      "level2_formula": "Cấu trúc: another + danh từ số ít. 'Other' đi với danh từ số nhiều, 'others' là đại từ, 'the other' chỉ cái còn lại trong hai cái.",
      "level3_steps": "Sau chỗ trống là danh từ số ít 'reason' — cần một từ chỉ 'một lý do khác'. Trong các từ 'other', 'others', 'another', 'the other': 'other' đi với danh từ số nhiều hoặc không đếm được, 'others' là đại từ đứng một mình, 'the other' chỉ cái còn lại trong hai cái — từ nào đi trước danh từ số ít?"
    },
    "explanation": "Đáp án C ('another'): 'another reason' (một lý do khác). 'Other' đi với danh từ số nhiều, 'others' là đại từ, 'the other' chỉ cái còn lại trong hai cái.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-25",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (10):\n\n🎬 Cinemas & Theaters: Enjoy the latest movies or live performances. (8) _____ cinemas offer discounts on weekdays!\n🎤 Live Music & Clubs: Dance the night away or enjoy acoustic sessions. If you need (9) _____ reason to go out, special events happen every weekend!\n🎨 Museums & Art Galleries: Discover creativity! Few places offer free entry, but (10) _____ have student discounts.\n🌄 Outdoor Adventures: Theme parks and escape rooms bring excitement! (11) _____ experience is unique.",
    "options": [
      {
        "id": "A",
        "content": "others"
      },
      {
        "id": "B",
        "content": "the others"
      },
      {
        "id": "C",
        "content": "another"
      },
      {
        "id": "D",
        "content": "other"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "'Others' là đại từ số nhiều (những nơi khác), đứng một mình làm chủ ngữ.",
      "level2_formula": "Chỗ trống là chủ ngữ của 'have'; 'the others' chỉ những cái còn lại đã xác định, 'another' chỉ một cái, 'other' cần danh từ đi kèm.",
      "level3_steps": "Chỗ trống là chủ ngữ của 'have student discounts', ý là 'những nơi khác (không phải số ít nơi miễn phí) cũng giảm giá cho sinh viên'. Trong các từ 'others', 'the others', 'another', 'other': 'another' chỉ một cái, 'other' phải đi kèm danh từ, 'the others' chỉ những cái còn lại đã xác định trong một nhóm kín — từ nào chỉ 'những nơi khác' nói chung?"
    },
    "explanation": "Đáp án A ('others'): 'others have student discounts' (những nơi khác cũng giảm giá). 'The others' chỉ nhóm còn lại đã xác định, 'another' chỉ một cái, 'other' cần danh từ đi kèm.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-26",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (11):\n\n🎬 Cinemas & Theaters: Enjoy the latest movies or live performances. (8) _____ cinemas offer discounts on weekdays!\n🎤 Live Music & Clubs: Dance the night away or enjoy acoustic sessions. If you need (9) _____ reason to go out, special events happen every weekend!\n🎨 Museums & Art Galleries: Discover creativity! Few places offer free entry, but (10) _____ have student discounts.\n🌄 Outdoor Adventures: Theme parks and escape rooms bring excitement! (11) _____ experience is unique.",
    "options": [
      {
        "id": "A",
        "content": "Much"
      },
      {
        "id": "B",
        "content": "All"
      },
      {
        "id": "C",
        "content": "Many"
      },
      {
        "id": "D",
        "content": "Each"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "'Each' + danh từ đếm được số ít (mỗi), nhấn mạnh từng cái riêng lẻ.",
      "level2_formula": "Cấu trúc: each + danh từ số ít. 'Much' đi với danh từ không đếm được, 'all' và 'many' đi với danh từ số nhiều.",
      "level3_steps": "Sau chỗ trống là 'experience' — danh từ đếm được số ít, ngữ cảnh là mỗi trải nghiệm đều độc đáo. Trong các từ 'Much', 'All', 'Many', 'Each': 'Much' đi với danh từ không đếm được, 'All' và 'Many' đi với danh từ số nhiều — từ nào đi với danh từ số ít để chỉ 'mỗi'?"
    },
    "explanation": "Đáp án D ('Each'): 'Each experience is unique' (mỗi trải nghiệm đều độc đáo). 'Much' dùng với danh từ không đếm được, 'all'/'many' đi với danh từ số nhiều.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-27",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (12):\n\nNo matter what you enjoy, there’s (12) _____ chance of getting bored. (13) _____ indoor and outdoor activities ensure all tastes are covered. Don’t wait—try something new today!",
    "options": [
      {
        "id": "A",
        "content": "few"
      },
      {
        "id": "B",
        "content": "a few"
      },
      {
        "id": "C",
        "content": "little"
      },
      {
        "id": "D",
        "content": "a little"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "'Little' + danh từ không đếm được, mang nghĩa 'rất ít, hầu như không' — dùng khi muốn nói hầu như không có khả năng xảy ra.",
      "level2_formula": "Cấu trúc: little + danh từ không đếm được. 'Few'/'a few' đi với danh từ đếm được, 'a little' mang nghĩa khẳng định 'một chút' (vẫn có khả năng).",
      "level3_steps": "Sau chỗ trống là 'chance' — danh từ không đếm được, ngữ cảnh là 'dù thích gì thì hầu như không có khả năng chán'. Trong các từ 'few', 'a few', 'little', 'a little': 'few' và 'a few' đi với danh từ đếm được, 'a little' nghĩa là 'một chút' (vẫn có) — từ nào vừa đi với danh từ không đếm được vừa diễn tả 'hầu như không có'?"
    },
    "explanation": "Đáp án C ('little'): \"there's little chance of getting bored\" (hầu như không có khả năng chán). 'Few'/'a few' dùng với danh từ đếm được, 'a little' mang nghĩa khẳng định 'một chút'.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-28",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (13):\n\nNo matter what you enjoy, there’s (12) _____ chance of getting bored. (13) _____ indoor and outdoor activities ensure all tastes are covered. Don’t wait—try something new today!",
    "options": [
      {
        "id": "A",
        "content": "All"
      },
      {
        "id": "B",
        "content": "Both"
      },
      {
        "id": "C",
        "content": "Neither"
      },
      {
        "id": "D",
        "content": "None"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "'Both' + danh từ số nhiều khi nói về hai thứ/người (cả hai).",
      "level2_formula": "Ở đây có hai loại hoạt động: 'indoor and outdoor activities'; 'all' chỉ tất cả (nhiều hơn hai), 'neither'/'none' mang nghĩa phủ định.",
      "level3_steps": "Sau chỗ trống là 'indoor and outdoor activities' — hai nhóm hoạt động, động từ 'ensure' số nhiều. Trong các từ 'All', 'Both', 'Neither', 'None': 'All' chỉ tất cả nói chung, 'Neither' và 'None' mang nghĩa phủ định — từ nào chỉ đúng 'cả hai' nhóm hoạt động?"
    },
    "explanation": "Đáp án B ('Both'): 'Both indoor and outdoor activities' (cả hoạt động trong nhà lẫn ngoài trời). 'All' chỉ tất cả, 'neither'/'none' mang nghĩa phủ định.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-29",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (14):\n\nWe are excited to announce that our Annual Sports Festival will take place next month!\nThere will be (14) ______ thrilling competitions, including football, basketball, and swimming. We have prepared plenty of sports equipment and a(n) (15) ______ of prizes for the winners.",
    "options": [
      {
        "id": "A",
        "content": "a lot of"
      },
      {
        "id": "B",
        "content": "lot of"
      },
      {
        "id": "C",
        "content": "a bit of"
      },
      {
        "id": "D",
        "content": "a great many of"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "'A lot of' (rất nhiều) đi với cả danh từ đếm được số nhiều và không đếm được.",
      "level2_formula": "Cấu trúc: a lot of + danh từ. 'Lot of' thiếu mạo từ 'a', 'a bit of' chỉ một chút, 'a great many of' không đứng trực tiếp trước danh từ như vậy.",
      "level3_steps": "Sau chỗ trống là 'thrilling competitions' — danh từ đếm được số nhiều, ngữ cảnh là sẽ có rất nhiều cuộc thi hấp dẫn. Trong các cụm 'a lot of', 'lot of', 'a bit of', 'a great many of': 'lot of' thiếu mạo từ, 'a bit of' chỉ một chút, 'a great many of' không đứng trực tiếp trước danh từ — cụm nào chỉ số lượng lớn và đứng đúng trước danh từ?"
    },
    "explanation": "Đáp án A ('a lot of'): 'a lot of thrilling competitions' (rất nhiều cuộc thi hấp dẫn). 'Lot of' thiếu 'a', 'a bit of' chỉ một chút, 'a great many of' không dùng trực tiếp trước danh từ.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-30",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (15):\n\nWe are excited to announce that our Annual Sports Festival will take place next month!\nThere will be (14) ______ thrilling competitions, including football, basketball, and swimming. We have prepared plenty of sports equipment and a(n) (15) ______ of prizes for the winners.",
    "options": [
      {
        "id": "A",
        "content": "amount"
      },
      {
        "id": "B",
        "content": "abundance"
      },
      {
        "id": "C",
        "content": "volume"
      },
      {
        "id": "D",
        "content": "deal"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "'An abundance of' (sự dồi dào, phong phú) đi với danh từ đếm được số nhiều hoặc không đếm được.",
      "level2_formula": "Cấu trúc: an abundance of + danh từ. 'Amount' đi với danh từ không đếm được, 'volume' chỉ khối lượng/thể tích, 'deal' cần 'a great deal of' và danh từ không đếm được.",
      "level3_steps": "Sau chỗ trống là 'of prizes' — danh từ đếm được số nhiều, trước đó có 'a(n)'. Trong các từ 'amount', 'abundance', 'volume', 'deal': 'amount' đi với danh từ không đếm được, 'volume' chỉ thể tích, 'deal' đi với 'a great deal of' — từ nào kết hợp với 'an... of' để chỉ rất nhiều giải thưởng?"
    },
    "explanation": "Đáp án B ('abundance'): 'an abundance of prizes' (rất nhiều giải thưởng). 'Amount' dùng với danh từ không đếm được, 'volume' chỉ thể tích, 'deal' đi với 'a great deal of'.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-31",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (16):\n\nSince (16) ______ students are interested, we encourage early registration. (17) ______ events require teams, but a (18) ______ are for individuals. If you don’t have a team yet, you can join (19) ______ group or wait for the other available slots.",
    "options": [
      {
        "id": "A",
        "content": "much"
      },
      {
        "id": "B",
        "content": "few"
      },
      {
        "id": "C",
        "content": "little"
      },
      {
        "id": "D",
        "content": "many"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "'Many' + danh từ đếm được số nhiều (nhiều).",
      "level2_formula": "Cấu trúc: many + danh từ số nhiều. 'Much' và 'little' đi với danh từ không đếm được, 'few' mang nghĩa 'rất ít' (trái ngữ cảnh).",
      "level3_steps": "Sau chỗ trống là 'students' — danh từ đếm được số nhiều, ngữ cảnh là có nhiều học sinh quan tâm nên khuyến khích đăng ký sớm. Trong các từ 'much', 'few', 'little', 'many': 'much' và 'little' đi với danh từ không đếm được, 'few' nghĩa là 'rất ít' — từ nào chỉ số lượng lớn học sinh?"
    },
    "explanation": "Đáp án D ('many'): 'many students are interested' (nhiều học sinh quan tâm). 'Much'/'little' dùng với danh từ không đếm được, 'few' mang nghĩa 'rất ít'.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-32",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (17):\n\nSince (16) ______ students are interested, we encourage early registration. (17) ______ events require teams, but a (18) ______ are for individuals. If you don’t have a team yet, you can join (19) ______ group or wait for the other available slots.",
    "options": [
      {
        "id": "A",
        "content": "Most"
      },
      {
        "id": "B",
        "content": "Most of"
      },
      {
        "id": "C",
        "content": "Almost"
      },
      {
        "id": "D",
        "content": "Mostly"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "'Most' + danh từ (hầu hết) — không có 'of' khi sau đó là danh từ không có mạo từ/tính từ sở hữu.",
      "level2_formula": "Cấu trúc: most + danh từ. 'Most of' cần 'the/these/those' hoặc tính từ sở hữu sau 'of'; 'almost' và 'mostly' là trạng từ, không đứng trước danh từ.",
      "level3_steps": "Sau chỗ trống là 'events' — danh từ số nhiều không có 'the'. Trong các từ 'Most', 'Most of', 'Almost', 'Mostly': 'Most of' cần 'the' hoặc tính từ sở hữu sau 'of', 'Almost' là trạng từ chỉ 'gần như' (không đứng trước danh từ), 'Mostly' cũng là trạng từ — từ nào đứng trực tiếp trước danh từ để chỉ 'hầu hết'?"
    },
    "explanation": "Đáp án A ('Most'): 'Most events require teams' (hầu hết các sự kiện cần lập đội). 'Most of' cần 'the' sau 'of', 'almost'/'mostly' là trạng từ.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-33",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (18):\n\nSince (16) ______ students are interested, we encourage early registration. (17) ______ events require teams, but a (18) ______ are for individuals. If you don’t have a team yet, you can join (19) ______ group or wait for the other available slots.",
    "options": [
      {
        "id": "A",
        "content": "few"
      },
      {
        "id": "B",
        "content": "little"
      },
      {
        "id": "C",
        "content": "variety"
      },
      {
        "id": "D",
        "content": "majority"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "'A few' (một vài) đi với danh từ đếm được số nhiều, mang nghĩa khẳng định là có một số.",
      "level2_formula": "Chỗ trống đứng sau 'a' nên cần danh từ/cụm danh từ đếm được; 'a few are for individuals' = một vài sự kiện dành cho cá nhân.",
      "level3_steps": "Trước chỗ trống có mạo từ 'a', sau là 'are for individuals' — cần một cụm chỉ 'một vài' sự kiện. Trong các từ 'few', 'little', 'variety', 'majority': 'little' đi với danh từ không đếm được, 'variety' cần 'a variety of', 'majority' cần 'a majority of' — từ nào kết hợp với 'a' để chỉ 'một vài'?"
    },
    "explanation": "Đáp án A ('few'): 'a few are for individuals' (một vài sự kiện dành cho cá nhân). 'Little' dùng với danh từ không đếm được, 'variety'/'majority' cần 'of' sau đó.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-34",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (19):\n\nSince (16) ______ students are interested, we encourage early registration. (17) ______ events require teams, but a (18) ______ are for individuals. If you don’t have a team yet, you can join (19) ______ group or wait for the other available slots.",
    "options": [
      {
        "id": "A",
        "content": "others"
      },
      {
        "id": "B",
        "content": "other"
      },
      {
        "id": "C",
        "content": "another"
      },
      {
        "id": "D",
        "content": "the other"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "'Another' + danh từ đếm được số ít (một... khác nữa).",
      "level2_formula": "Cấu trúc: another + danh từ số ít. 'Other' đi với danh từ số nhiều, 'others' là đại từ, 'the other' chỉ cái còn lại trong hai cái.",
      "level3_steps": "Sau chỗ trống là danh từ số ít 'group' — cần một từ chỉ 'một nhóm khác'. Trong các từ 'others', 'other', 'another', 'the other': 'others' là đại từ đứng một mình, 'other' đi với danh từ số nhiều, 'the other' chỉ nhóm còn lại trong hai nhóm — từ nào đi trước danh từ số ít?"
    },
    "explanation": "Đáp án C ('another'): 'another group' (một nhóm khác). 'Other' đi với danh từ số nhiều, 'others' là đại từ, 'the other' chỉ cái còn lại trong hai cái.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-35",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (20):\n\nWe believe this festival will bring a (20) ______ of fun and excitement. Don’t miss out!",
    "options": [
      {
        "id": "A",
        "content": "wealth"
      },
      {
        "id": "B",
        "content": "abundance"
      },
      {
        "id": "C",
        "content": "host"
      },
      {
        "id": "D",
        "content": "myriad"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "'A wealth of' (sự phong phú, dồi dào) đi với danh từ không đếm được hoặc trừu tượng.",
      "level2_formula": "Cấu trúc: a wealth of + danh từ trừu tượng. 'Abundance' cần 'an abundance of', 'host' và 'myriad' thường đi với danh từ đếm được số nhiều.",
      "level3_steps": "Sau chỗ trống là 'of fun and excitement' — danh từ trừu tượng, trước đó có 'a'. Trong các từ 'wealth', 'abundance', 'host', 'myriad': 'abundance' cần mạo từ 'an', 'host' và 'myriad' thường đi với danh từ đếm được số nhiều — từ nào kết hợp với 'a... of' để chỉ niềm vui dồi dào?"
    },
    "explanation": "Đáp án A ('wealth'): 'a wealth of fun and excitement' (niềm vui và sự hào hứng dồi dào). 'Abundance' cần 'an abundance of', 'host'/'myriad' thường đi với danh từ đếm được số nhiều.",
    "sourceDocTitle": "Nguồn: week-15.docx (Lượng từ)"
  },
  {
    "id": "Q-ENG-T09-36",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (1):\n\nIn today’s society, social problems are becoming more severe, affecting individuals and communities alike. Among the most pressing issues are poverty, unemployment, and environmental pollution. (1) ______ economic struggles, people also face discrimination and lack of access to proper education.",
    "options": [
      {
        "id": "A",
        "content": "In addition"
      },
      {
        "id": "B",
        "content": "In addition to"
      },
      {
        "id": "C",
        "content": "Moreover"
      },
      {
        "id": "D",
        "content": "Furthermore"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Cụm 'in addition to' (ngoài ra, thêm vào đó) là giới từ, đi với một cụm danh từ.",
      "level2_formula": "Cấu trúc: In addition to + danh từ/cụm danh từ, + mệnh đề; còn 'In addition', 'Moreover', 'Furthermore' là trạng từ nối, đứng trước một mệnh đề đầy đủ.",
      "level3_steps": "Sau chỗ trống là cụm danh từ 'economic struggles', không phải một mệnh đề đầy đủ. Trong các cụm 'In addition', 'In addition to', 'Moreover', 'Furthermore': cụm nào là giới từ đi với danh từ, còn các cụm nào là trạng từ nối đứng trước mệnh đề?"
    },
    "explanation": "Đáp án B ('In addition to'): giới từ đi với cụm danh từ 'economic struggles'. 'In addition', 'Moreover' và 'Furthermore' là trạng từ nối, cần đứng trước một mệnh đề đầy đủ, không đi trực tiếp với danh từ.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 3 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T09-37",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (2):\n\nFirst and foremost, poverty remains a significant challenge. (2) ______ financial instability, many families struggle to afford basic necessities. (3) ______, children from low-income backgrounds often lack educational opportunities, which further deepens the cycle of poverty. (4) ______, unemployment continues to rise, leaving many people without stable incomes. In consequence, crime rates tend to increase as people become desperate for survival.",
    "options": [
      {
        "id": "A",
        "content": "Because"
      },
      {
        "id": "B",
        "content": "In spite of"
      },
      {
        "id": "C",
        "content": "Due to"
      },
      {
        "id": "D",
        "content": "Although"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Cụm 'due to' (do, bởi vì) là giới từ chỉ nguyên nhân, đi với một cụm danh từ.",
      "level2_formula": "Cấu trúc: Due to + danh từ/cụm danh từ, + mệnh đề (chỉ nguyên nhân).",
      "level3_steps": "Sau chỗ trống là cụm danh từ 'financial instability' và câu diễn tả nguyên nhân khiến nhiều gia đình gặp khó khăn. Trong các từ 'Because', 'In spite of', 'Due to', 'Although': 'Because' và 'Although' đi với mệnh đề, 'In spite of' chỉ sự nhượng bộ — cụm nào là giới từ chỉ nguyên nhân đi với danh từ?"
    },
    "explanation": "Đáp án C ('Due to'): giới từ chỉ nguyên nhân đi với cụm danh từ 'financial instability'. 'Because' và 'Although' đi với mệnh đề, 'In spite of' diễn tả sự nhượng bộ (mặc dù), không hợp nghĩa nguyên nhân.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 3 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T09-38",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (3):\n\nFirst and foremost, poverty remains a significant challenge. (2) ______ financial instability, many families struggle to afford basic necessities. (3) ______, children from low-income backgrounds often lack educational opportunities, which further deepens the cycle of poverty. (4) ______, unemployment continues to rise, leaving many people without stable incomes. In consequence, crime rates tend to increase as people become desperate for survival.",
    "options": [
      {
        "id": "A",
        "content": "As a result"
      },
      {
        "id": "B",
        "content": "In contrast"
      },
      {
        "id": "C",
        "content": "In case"
      },
      {
        "id": "D",
        "content": "Thanks to"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Cụm 'as a result' (kết quả là) là trạng từ nối chỉ kết quả của điều vừa nêu.",
      "level2_formula": "Cấu trúc: As a result, + mệnh đề (diễn tả hệ quả của ý trước đó).",
      "level3_steps": "Chỗ trống mở đầu một câu diễn tả hệ quả của nghèo đói: trẻ em thiếu cơ hội học tập. Trong các cụm 'As a result', 'In contrast', 'In case', 'Thanks to': 'In contrast' chỉ đối lập, 'In case' chỉ điều kiện phòng ngừa, 'Thanks to' chỉ nguyên nhân tích cực đi với danh từ — cụm nào diễn tả 'kết quả là'?"
    },
    "explanation": "Đáp án A ('As a result'): diễn tả hệ quả của nghèo đói. 'In contrast' chỉ sự đối lập, 'In case' chỉ điều kiện phòng ngừa, 'Thanks to' là giới từ chỉ nguyên nhân tích cực đi với danh từ.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 3 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T09-39",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (4):\n\nFirst and foremost, poverty remains a significant challenge. (2) ______ financial instability, many families struggle to afford basic necessities. (3) ______, children from low-income backgrounds often lack educational opportunities, which further deepens the cycle of poverty. (4) ______, unemployment continues to rise, leaving many people without stable incomes. In consequence, crime rates tend to increase as people become desperate for survival.",
    "options": [
      {
        "id": "A",
        "content": "However"
      },
      {
        "id": "B",
        "content": "Therefore"
      },
      {
        "id": "C",
        "content": "Nonetheless"
      },
      {
        "id": "D",
        "content": "Furthermore"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Trạng từ 'furthermore' (hơn nữa) dùng để bổ sung thêm một ý cùng chiều với ý trước.",
      "level2_formula": "Cấu trúc: Furthermore, + mệnh đề (thêm một luận điểm cùng hướng).",
      "level3_steps": "Chỗ trống mở đầu một câu bổ sung thêm một vấn đề xã hội nữa (thất nghiệp gia tăng) cùng chiều với ý trước. Trong các từ 'However', 'Therefore', 'Nonetheless', 'Furthermore': 'However' và 'Nonetheless' chỉ đối lập, 'Therefore' chỉ kết quả — từ nào dùng để bổ sung thêm ý cùng chiều?"
    },
    "explanation": "Đáp án D ('Furthermore'): bổ sung thêm một vấn đề cùng chiều (thất nghiệp gia tăng). 'However' và 'Nonetheless' chỉ sự đối lập, 'Therefore' chỉ kết quả suy ra.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 3 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T09-40",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (5):\n\n(5) ______ economic issues, environmental pollution is another alarming concern. For example, plastic waste and air pollution are destroying natural ecosystems, threatening both wildlife (6) ______ human health.\n(7) ______ various efforts to reduce pollution, industrial activities and deforestation continue to harm the planet.",
    "options": [
      {
        "id": "A",
        "content": "Apart from"
      },
      {
        "id": "B",
        "content": "Instead of"
      },
      {
        "id": "C",
        "content": "Owing to"
      },
      {
        "id": "D",
        "content": "Because of"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Cụm 'apart from' (ngoài... ra, bên cạnh...) là giới từ, đi với một cụm danh từ để bổ sung thêm một vấn đề.",
      "level2_formula": "Cấu trúc: Apart from + danh từ/cụm danh từ, + mệnh đề.",
      "level3_steps": "Sau chỗ trống là cụm danh từ 'economic issues' và câu chuyển sang một vấn đề khác (ô nhiễm môi trường). Trong các cụm 'Apart from', 'Instead of', 'Owing to', 'Because of': 'Instead of' chỉ thay thế, 'Owing to' và 'Because of' chỉ nguyên nhân — cụm nào có nghĩa 'ngoài... ra' để bổ sung thêm vấn đề?"
    },
    "explanation": "Đáp án A ('Apart from'): giới từ có nghĩa 'ngoài các vấn đề kinh tế ra', đi với cụm danh từ 'economic issues'. 'Instead of' chỉ sự thay thế, 'Owing to' và 'Because of' chỉ nguyên nhân.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 3 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T09-41",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (6):\n\n(5) ______ economic issues, environmental pollution is another alarming concern. For example, plastic waste and air pollution are destroying natural ecosystems, threatening both wildlife (6) ______ human health.\n(7) ______ various efforts to reduce pollution, industrial activities and deforestation continue to harm the planet.",
    "options": [
      {
        "id": "A",
        "content": "but"
      },
      {
        "id": "B",
        "content": "or"
      },
      {
        "id": "C",
        "content": "and"
      },
      {
        "id": "D",
        "content": "nor"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Cấu trúc song song 'both... and...' (cả... và...) nối hai thành phần tương đương.",
      "level2_formula": "Cấu trúc: both + A + and + B, trong đó A và B cùng loại (ở đây là hai danh từ).",
      "level3_steps": "Chỗ trống đứng sau 'both wildlife' nên cần liên từ hoàn thành cấu trúc 'both... ...'. Trong các từ 'but', 'or', 'and', 'nor': 'but' chỉ đối lập, 'or' chỉ lựa chọn, 'nor' đi với 'neither' — từ nào kết hợp với 'both' thành cặp cố định?"
    },
    "explanation": "Đáp án C ('and'): cặp cố định 'both wildlife and human health' (cả động vật hoang dã và sức khỏe con người). 'But' chỉ đối lập, 'or' chỉ lựa chọn, 'nor' đi với 'neither'.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 3 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T09-42",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (7):\n\n(5) ______ economic issues, environmental pollution is another alarming concern. For example, plastic waste and air pollution are destroying natural ecosystems, threatening both wildlife (6) ______ human health.\n(7) ______ various efforts to reduce pollution, industrial activities and deforestation continue to harm the planet.",
    "options": [
      {
        "id": "A",
        "content": "Since"
      },
      {
        "id": "B",
        "content": "Despite"
      },
      {
        "id": "C",
        "content": "Though"
      },
      {
        "id": "D",
        "content": "Thus"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Giới từ 'despite' (mặc dù) chỉ sự nhượng bộ, đi với một cụm danh từ.",
      "level2_formula": "Cấu trúc: Despite + danh từ/cụm danh từ, + mệnh đề (diễn tả sự đối lập).",
      "level3_steps": "Sau chỗ trống là cụm danh từ 'various efforts' và mệnh đề sau diễn tả điều trái ngược (ô nhiễm vẫn tiếp diễn). Trong các từ 'Since', 'Despite', 'Though', 'Thus': 'Since' chỉ nguyên nhân/thời gian đi với mệnh đề, 'Though' là liên từ đi với mệnh đề, 'Thus' chỉ kết quả — từ nào là giới từ chỉ nhượng bộ đi với danh từ?"
    },
    "explanation": "Đáp án B ('Despite'): giới từ chỉ nhượng bộ đi với cụm danh từ 'various efforts'. 'Since' và 'Though' đi với mệnh đề, 'Thus' chỉ kết quả.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 3 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T09-43",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (8):\n\nTo solve these problems, governments and individuals must take action. (8) ______ creating more job opportunities, governments should implement stricter environmental policies. Likewise, individuals can contribute by supporting charities, recycling, and raising awareness.",
    "options": [
      {
        "id": "A",
        "content": "Besides"
      },
      {
        "id": "B",
        "content": "Moreover"
      },
      {
        "id": "C",
        "content": "Furthermore"
      },
      {
        "id": "D",
        "content": "All are correct"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Giới từ 'besides' (bên cạnh việc...) đi với động từ dạng V-ing để bổ sung thêm một hành động.",
      "level2_formula": "Cấu trúc: Besides + V-ing, + mệnh đề (bổ sung thêm một việc cần làm).",
      "level3_steps": "Sau chỗ trống là động từ dạng V-ing 'creating more job opportunities' và câu bổ sung thêm một biện pháp của chính phủ. Trong các từ 'Besides', 'Moreover', 'Furthermore', 'All are correct': 'Moreover' và 'Furthermore' là trạng từ nối đứng trước mệnh đề đầy đủ — từ nào là giới từ đi với V-ing để bổ sung thêm?"
    },
    "explanation": "Đáp án A ('Besides'): giới từ đi với V-ing 'creating more job opportunities' để bổ sung thêm biện pháp. 'Moreover' và 'Furthermore' là trạng từ nối đứng trước mệnh đề đầy đủ, không đi với V-ing; vì vậy 'All are correct' không đúng.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 3 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T09-44",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (9):\n\nIn conclusion, social problems are complex (9) ______ not impossible to overcome. By working together, we can build a fairer and more sustainable society for future generations. Now is the time to act!",
    "options": [
      {
        "id": "A",
        "content": "or"
      },
      {
        "id": "B",
        "content": "but"
      },
      {
        "id": "C",
        "content": "so"
      },
      {
        "id": "D",
        "content": "and"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Liên từ 'but' (nhưng) nối hai ý đối lập trong cùng một câu.",
      "level2_formula": "Cấu trúc: tính từ + but + not + tính từ (phức tạp nhưng không phải là không thể).",
      "level3_steps": "Chỗ trống nối 'complex' (phức tạp) với 'not impossible' (không phải không thể) — hai ý đối lập nhau. Trong các từ 'or', 'but', 'so', 'and': 'or' chỉ lựa chọn, 'so' chỉ kết quả, 'and' chỉ bổ sung cùng chiều — liên từ nào nối hai ý đối lập?"
    },
    "explanation": "Đáp án B ('but'): nối hai ý đối lập 'complex' và 'not impossible'. 'Or' chỉ lựa chọn, 'so' chỉ kết quả, 'and' chỉ bổ sung cùng chiều.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 3 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T09-45",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (10):\n\n(10) ______ climate change and deforestation are threatening our environment, we must take immediate action to conserve natural resources. (11) ______, we are launching a Green Earth Initiative to promote tree planting and waste reduction.",
    "options": [
      {
        "id": "A",
        "content": "After"
      },
      {
        "id": "B",
        "content": "Before"
      },
      {
        "id": "C",
        "content": "Since"
      },
      {
        "id": "D",
        "content": "When"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Liên từ 'since' (bởi vì, vì) chỉ nguyên nhân, đi với một mệnh đề đầy đủ.",
      "level2_formula": "Cấu trúc: Since + mệnh đề (nguyên nhân), + mệnh đề (kết quả).",
      "level3_steps": "Sau chỗ trống là một mệnh đề đầy đủ 'climate change and deforestation are threatening our environment' diễn tả nguyên nhân của hành động cần làm. Trong các từ 'After', 'Before', 'Since', 'When': 'After' và 'Before' chỉ thời gian trước/sau, 'When' chỉ thời điểm — từ nào vừa chỉ nguyên nhân vừa đi với mệnh đề?"
    },
    "explanation": "Đáp án C ('Since'): liên từ chỉ nguyên nhân đi với mệnh đề. 'After' và 'Before' chỉ quan hệ thời gian, 'When' chỉ thời điểm xảy ra hành động.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 3 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T09-46",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (11):\n\n(10) ______ climate change and deforestation are threatening our environment, we must take immediate action to conserve natural resources. (11) ______, we are launching a Green Earth Initiative to promote tree planting and waste reduction.",
    "options": [
      {
        "id": "A",
        "content": "However"
      },
      {
        "id": "B",
        "content": "Therefore"
      },
      {
        "id": "C",
        "content": "Moreover"
      },
      {
        "id": "D",
        "content": "Whereas"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Trạng từ 'therefore' (do đó, vì vậy) chỉ kết quả suy ra từ ý trước.",
      "level2_formula": "Cấu trúc: Therefore, + mệnh đề (diễn tả kết quả/hành động suy ra từ nguyên nhân đã nêu).",
      "level3_steps": "Chỗ trống mở đầu câu diễn tả hành động được đưa ra vì môi trường đang bị đe dọa (ý trước). Trong các từ 'However', 'Therefore', 'Moreover', 'Whereas': 'However' chỉ đối lập, 'Moreover' chỉ bổ sung, 'Whereas' là liên từ đối lập đi với mệnh đề — từ nào diễn tả 'do đó, vì vậy'?"
    },
    "explanation": "Đáp án B ('Therefore'): diễn tả hành động suy ra từ tình trạng môi trường bị đe dọa. 'However' chỉ sự đối lập, 'Moreover' chỉ bổ sung thêm ý, 'Whereas' là liên từ đối lập đi với mệnh đề.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 3 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T09-47",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (12):\n\nAs soon as this program starts, volunteers will plant trees in urban areas (12) ______ we can improve air quality. (13) ______, workshops on recycling and sustainable living will be held in order that people understand how to minimize waste.",
    "options": [
      {
        "id": "A",
        "content": "so that"
      },
      {
        "id": "B",
        "content": "in case"
      },
      {
        "id": "C",
        "content": "even though"
      },
      {
        "id": "D",
        "content": "even if"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Cụm 'so that' (để mà) mở đầu mệnh đề chỉ mục đích.",
      "level2_formula": "Cấu trúc: mệnh đề chính + so that + mệnh đề (mục đích, thường có can/could/will).",
      "level3_steps": "Chỗ trống nối hành động trồng cây với mục đích 'we can improve air quality'. Trong các cụm 'so that', 'in case', 'even though', 'even if': 'in case' chỉ phòng ngừa, 'even though' và 'even if' chỉ nhượng bộ — cụm nào mở đầu mệnh đề chỉ mục đích?"
    },
    "explanation": "Đáp án A ('so that'): mở đầu mệnh đề chỉ mục đích 'we can improve air quality'. 'In case' chỉ sự phòng ngừa, 'even though' và 'even if' chỉ sự nhượng bộ.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 3 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T09-48",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (13):\n\nAs soon as this program starts, volunteers will plant trees in urban areas (12) ______ we can improve air quality. (13) ______, workshops on recycling and sustainable living will be held in order that people understand how to minimize waste.",
    "options": [
      {
        "id": "A",
        "content": "In other words"
      },
      {
        "id": "B",
        "content": "On the contrary"
      },
      {
        "id": "C",
        "content": "In contrast"
      },
      {
        "id": "D",
        "content": "In addition"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Cụm 'in addition' (thêm vào đó) là trạng từ nối dùng để bổ sung thêm một ý cùng chiều.",
      "level2_formula": "Cấu trúc: In addition, + mệnh đề (bổ sung thêm một hoạt động/ý nữa).",
      "level3_steps": "Chỗ trống mở đầu câu bổ sung thêm một hoạt động nữa (tổ chức hội thảo) cùng chiều với việc trồng cây. Trong các cụm 'In other words', 'On the contrary', 'In contrast', 'In addition': 'In other words' diễn đạt lại ý trước, 'On the contrary' và 'In contrast' chỉ đối lập — cụm nào dùng để bổ sung thêm ý?"
    },
    "explanation": "Đáp án D ('In addition'): bổ sung thêm hoạt động hội thảo cùng chiều với việc trồng cây. 'In other words' diễn đạt lại ý trước bằng lời khác, 'On the contrary' và 'In contrast' chỉ sự đối lập.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 3 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T09-49",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (14):\n\n(14) ______ some may find conservation efforts challenging, the benefits are undeniable. On the other hand, ignoring these issues will lead to irreversible damage. Thus, we encourage everyone to participate.",
    "options": [
      {
        "id": "A",
        "content": "If"
      },
      {
        "id": "B",
        "content": "Unless"
      },
      {
        "id": "C",
        "content": "Though"
      },
      {
        "id": "D",
        "content": "Hence"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Liên từ 'though' (mặc dù) chỉ sự nhượng bộ, đi với một mệnh đề đầy đủ.",
      "level2_formula": "Cấu trúc: Though + mệnh đề (nhượng bộ), + mệnh đề chính (ý đối lập).",
      "level3_steps": "Sau chỗ trống là mệnh đề đầy đủ 'some may find conservation efforts challenging' và mệnh đề chính diễn tả ý đối lập (lợi ích không thể phủ nhận). Trong các từ 'If', 'Unless', 'Though', 'Hence': 'If' và 'Unless' chỉ điều kiện, 'Hence' là trạng từ chỉ kết quả — từ nào là liên từ nhượng bộ đi với mệnh đề?"
    },
    "explanation": "Đáp án C ('Though'): liên từ nhượng bộ đi với mệnh đề 'some may find conservation efforts challenging'. 'If' và 'Unless' chỉ điều kiện, 'Hence' là trạng từ chỉ kết quả.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 3 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T09-50",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (15):\n\nIf you care about the planet, join us! (15) ______, future generations will suffer the consequences.",
    "options": [
      {
        "id": "A",
        "content": "Nevertheless"
      },
      {
        "id": "B",
        "content": "Otherwise"
      },
      {
        "id": "C",
        "content": "While"
      },
      {
        "id": "D",
        "content": "Until"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Trạng từ 'otherwise' (nếu không thì) diễn tả hậu quả sẽ xảy ra nếu không làm điều vừa nêu.",
      "level2_formula": "Cấu trúc: câu kêu gọi hành động. Otherwise, + mệnh đề (hậu quả nếu không hành động).",
      "level3_steps": "Chỗ trống mở đầu câu diễn tả hậu quả sẽ xảy ra nếu chúng ta không tham gia bảo vệ hành tinh. Trong các từ 'Nevertheless', 'Otherwise', 'While', 'Until': 'Nevertheless' chỉ đối lập, 'While' là liên từ chỉ thời gian/đối lập đi với mệnh đề, 'Until' chỉ thời gian — từ nào có nghĩa 'nếu không thì'?"
    },
    "explanation": "Đáp án B ('Otherwise'): diễn tả hậu quả nếu không tham gia ('nếu không, các thế hệ tương lai sẽ gánh chịu hậu quả'). 'Nevertheless' chỉ sự đối lập, 'While' chỉ thời gian hoặc đối lập, 'Until' chỉ mốc thời gian.",
    "sourceDocTitle": "Nguồn: week-14.docx (PART 3 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T09-51",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-09-luong-tu-lien-tu",
    "topicName": "Tuần 9: Lượng từ (another, some...) & Liên từ",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "• (32) ____ experience required\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "Never"
      },
      {
        "id": "B",
        "content": "Not"
      },
      {
        "id": "C",
        "content": "Neither"
      },
      {
        "id": "D",
        "content": "No"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Lượng từ phủ định: 'No' đứng trước danh từ để diễn tả 'không cần/không có' cái gì.",
      "level2_formula": "Cấu trúc: No + danh từ (No experience required — không yêu cầu kinh nghiệm). 'No' là từ hạn định phủ định đứng trực tiếp trước danh từ.",
      "level3_steps": "Chỗ trống đứng ngay trước danh từ 'experience' trong câu '... experience required'. Trong các từ 'Never', 'Not', 'Neither', 'No': 'Never' là trạng từ chỉ tần suất, 'Not' dùng để phủ định động từ/tính từ, 'Neither' dùng với 'nor' để chỉ 'cả hai đều không' — từ nào đứng trực tiếp trước một danh từ để phủ định nó?"
    },
    "explanation": "Đáp án D ('No'): 'No experience required' (không yêu cầu kinh nghiệm) là cách diễn đạt đúng. 'Never' là trạng từ không đứng trước danh từ; 'Not' không đứng trực tiếp trước danh từ trong cấu trúc này; 'Neither' dùng để chỉ 'không cái nào trong hai cái'.",
    "sourceDocTitle": "Nguồn: tiet-7-8.docx (PRACTICE — Tiết 7, 8)"
  },

  // ==========================================
  // TUẦN 10: CỤM ĐỘNG TỪ (PHRASAL VERBS) (1 CÂU)
  // Trích từ WEEK 13.docx - Tổ Tiếng Anh
  // ==========================================
  {
    "id": "Q-ENG-T10-01",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-10-cum-dong-tu",
    "topicName": "Tuần 10: Cụm động từ (Phrasal Verbs)",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (34):\n\nThe importance of (34) ______ digital safety rules",
    "options": [
      {
        "id": "A",
        "content": "complying with"
      },
      {
        "id": "B",
        "content": "adhering to"
      },
      {
        "id": "C",
        "content": "abiding by"
      },
      {
        "id": "D",
        "content": "All are correct"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Ba cụm động từ 'comply with', 'adhere to' và 'abide by' đều có nghĩa là 'tuân thủ' điều gì.",
      "level2_formula": "Cấu trúc: comply with sth = adhere to sth = abide by sth (tuân thủ quy tắc).",
      "level3_steps": "Chỗ trống đứng sau 'The importance of' và trước 'digital safety rules' — cần một cụm động từ chỉ 'tuân thủ' quy tắc an toàn số. Trong các cụm 'complying with', 'adhering to', 'abiding by', 'All are correct': cả ba cụm đều có nghĩa 'tuân thủ' — lựa chọn nào ghi nhận cả ba đều đúng?"
    },
    "explanation": "Đáp án D ('All are correct'): 'comply with', 'adhere to' và 'abide by' đều nghĩa là tuân thủ quy tắc an toàn số, nên cả ba lựa chọn đều đúng.",
    "sourceDocTitle": "Nguồn: week-13.docx (Giới từ & Cụm động từ)"
  },
  {
    "id": "Q-ENG-T10-02",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-10-cum-dong-tu",
    "topicName": "Tuần 10: Cụm động từ (Phrasal Verbs)",
    "chapterName": "Chủ đề 3: Dạng bài đục lỗ 2 (Form tờ rơi) (Tuần 9 – 12)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Sign (9)________ for our Korean cooking course for foreigners today!\n\nMark the letter A, B, C, or D to indicate the correct answer:",
    "options": [
      {
        "id": "A",
        "content": "up"
      },
      {
        "id": "B",
        "content": "in"
      },
      {
        "id": "C",
        "content": "at"
      },
      {
        "id": "D",
        "content": "on"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Cụm động từ: 'sign up' là cụm động từ cố định, nghĩa là đăng ký tham gia.",
      "level2_formula": "Cấu trúc: sign up (for sth) — đăng ký (tham gia khóa học, hoạt động...). Giới từ đi kèm 'sign' trong nghĩa này là 'up'.",
      "level3_steps": "Câu này mời người đọc đăng ký khóa học nấu ăn. Trong các giới từ 'up', 'in', 'at', 'on': 'in' thường chỉ ở trong, 'at' chỉ địa điểm/thời điểm, 'on' chỉ ở trên — giới từ nào kết hợp với 'sign' thành cụm động từ có nghĩa 'đăng ký'?"
    },
    "explanation": "Đáp án A ('up'): cụm cố định 'sign up (for our Korean cooking course)' nghĩa là đăng ký tham gia khóa học. 'Sign in' nghĩa là đăng nhập, 'sign at' và 'sign on' không tạo thành cụm có nghĩa đăng ký trong ngữ cảnh này.",
    "sourceDocTitle": "Nguồn: tiet-7-8.docx (PRACTICE — Tiết 7, 8)"
  },

  // ==========================================
  // TUẦN 16: ÔN TẬP KIẾN THỨC TỔNG HỢP HK1 (36 CÂU)
  // Trích từ WEEK 16.docx - Tổ Tiếng Anh
  // ==========================================
  {
    "id": "Q-ENG-T16-01",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (1):\n\nTourism is getting more and more important, becoming one of the fastest-growing (1) ________ in Vietnam. The reason for the rapid development of tourism is an increasing (2) ________ of foreign visitors coming to Vietnam every year. However, the services for tourism in Vietnam are quite limited. Therefore, great efforts have been made to improve tourism. There are several steps that you should take to ensure the success of your company.",
    "options": [
      {
        "id": "A",
        "content": "companies"
      },
      {
        "id": "B",
        "content": "industries"
      },
      {
        "id": "C",
        "content": "factories"
      },
      {
        "id": "D",
        "content": "retailers"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Cần một danh từ chỉ ngành/lĩnh vực kinh tế mà du lịch đang trở thành một trong những lĩnh vực phát triển nhanh nhất ở Việt Nam.",
      "level2_formula": "Xét nghĩa từng từ trong ngữ cảnh: 'industries' (các ngành công nghiệp/dịch vụ), 'companies' (các công ty), 'factories' (các nhà máy), 'retailers' (các nhà bán lẻ).",
      "level3_steps": "Đoạn văn nói du lịch đang trở thành một trong những lĩnh vực phát triển nhanh nhất ở Việt Nam. Trong các từ 'companies', 'industries', 'factories', 'retailers': từ nào chỉ chung một ngành kinh tế lớn chứ không phải một đơn vị cụ thể?"
    },
    "explanation": "Đáp án B ('industries'): du lịch là một ngành (industry), không phải một công ty hay nhà máy cụ thể. 'Companies'/'factories'/'retailers' chỉ đơn vị cụ thể, không hợp ngữ cảnh 'một trong những ... phát triển nhanh nhất'.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 1 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-02",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (2):\n\nTourism is getting more and more important, becoming one of the fastest-growing (1) ________ in Vietnam. The reason for the rapid development of tourism is an increasing (2) ________ of foreign visitors coming to Vietnam every year. However, the services for tourism in Vietnam are quite limited. Therefore, great efforts have been made to improve tourism. There are several steps that you should take to ensure the success of your company.",
    "options": [
      {
        "id": "A",
        "content": "amount"
      },
      {
        "id": "B",
        "content": "level"
      },
      {
        "id": "C",
        "content": "quality"
      },
      {
        "id": "D",
        "content": "number"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Lượng từ: 'number' dùng với danh từ đếm được số nhiều, 'amount' dùng với danh từ không đếm được.",
      "level2_formula": "Cấu trúc: an increasing number of + danh từ đếm được số nhiều; an increasing amount of + danh từ không đếm được.",
      "level3_steps": "Câu nói về số lượng du khách nước ngoài (foreign visitors) ngày càng tăng. Trong các từ 'amount', 'level', 'quality', 'number': từ nào đi với danh từ đếm được số nhiều 'visitors' để chỉ số lượng tăng lên?"
    },
    "explanation": "Đáp án D ('number'): 'an increasing number of foreign visitors' (số lượng du khách nước ngoài ngày càng tăng) vì 'visitors' đếm được. 'Amount' chỉ dùng với danh từ không đếm được; 'level'/'quality' không hợp nghĩa số lượng tăng.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 1 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-03",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (3):\n\n• Then, you need to make a list of the (3) ________ and write interesting descriptions of these places to attract the customers.",
    "options": [
      {
        "id": "A",
        "content": "locations"
      },
      {
        "id": "B",
        "content": "stations"
      },
      {
        "id": "C",
        "content": "conditions"
      },
      {
        "id": "D",
        "content": "directions"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Cần một danh từ chỉ các địa điểm du lịch để lập danh sách và viết mô tả hấp dẫn thu hút khách hàng.",
      "level2_formula": "Xét nghĩa từng từ trong ngữ cảnh du lịch: 'locations' (các địa điểm), 'stations' (các nhà ga/trạm), 'conditions' (các điều kiện), 'directions' (các hướng đi/chỉ dẫn).",
      "level3_steps": "Câu nói cần lập danh sách các (3) rồi viết mô tả hấp dẫn về những nơi này để thu hút khách hàng. Trong các từ 'locations', 'stations', 'conditions', 'directions': từ nào chỉ các điểm đến du lịch cần giới thiệu?"
    },
    "explanation": "Đáp án A ('locations'): cần liệt kê các địa điểm du lịch rồi mô tả chúng. 'Stations' chỉ nhà ga/trạm, 'conditions' chỉ điều kiện, 'directions' chỉ hướng đi — đều không phải thứ cần mô tả để thu hút khách du lịch.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 1 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-04",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (4):\n\n• After that, you need to arrange the activities to create a perfect (4) ________ for your tourists.",
    "options": [
      {
        "id": "A",
        "content": "timetable"
      },
      {
        "id": "B",
        "content": "routine"
      },
      {
        "id": "C",
        "content": "schedule"
      },
      {
        "id": "D",
        "content": "process"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Cụm từ cố định chỉ lịch trình chuyến đi: 'schedule' là lịch trình các hoạt động được sắp xếp cho khách du lịch.",
      "level2_formula": "Xét nghĩa từng từ: 'timetable' (thời gian biểu, thường cho tàu xe/lớp học), 'routine' (thói quen hằng ngày), 'schedule' (lịch trình), 'process' (quá trình).",
      "level3_steps": "Câu nói cần sắp xếp các hoạt động để tạo ra một (4) hoàn hảo cho khách du lịch. Trong các từ 'timetable', 'routine', 'schedule', 'process': từ nào chỉ lịch trình các hoạt động của một chuyến đi?"
    },
    "explanation": "Đáp án C ('schedule'): 'a perfect schedule' là lịch trình hoàn hảo cho chuyến đi. 'Timetable' thường dùng cho tàu xe/lớp học, 'routine' là thói quen lặp lại hằng ngày, 'process' là quá trình — đều không chỉ lịch trình chuyến du lịch.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 1 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-05",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (6):\n\nThere're lots of things you must do to set up and run a travel agency properly in Vietnam. However, if your company (6) ________, it will not only bring benefits to you but also help to boost Vietnamese tourism.",
    "options": [
      {
        "id": "A",
        "content": "succeeds"
      },
      {
        "id": "B",
        "content": "bankrupts"
      },
      {
        "id": "C",
        "content": "withdraws"
      },
      {
        "id": "D",
        "content": "vanishes"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Cần một động từ chỉ công ty thành công thì mới mang lại lợi ích và thúc đẩy du lịch Việt Nam.",
      "level2_formula": "Xét nghĩa từng động từ: 'succeeds' (thành công), 'bankrupts' (phá sản), 'withdraws' (rút lui), 'vanishes' (biến mất).",
      "level3_steps": "Câu nói nếu công ty của bạn (6) thì sẽ mang lại lợi ích cho bạn và giúp thúc đẩy du lịch Việt Nam. Trong các từ 'succeeds', 'bankrupts', 'withdraws', 'vanishes': từ nào mang nghĩa tích cực, phù hợp với việc mang lại lợi ích?"
    },
    "explanation": "Đáp án A ('succeeds'): chỉ khi công ty thành công mới mang lại lợi ích và thúc đẩy du lịch. 'Bankrupts' (phá sản), 'withdraws' (rút lui), 'vanishes' (biến mất) đều mang nghĩa tiêu cực, trái với 'bring benefits'.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 1 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-06",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (1):\n\nDo you know any secrets to living longer? We talked to health (1) ________ to find out.",
    "options": [
      {
        "id": "A",
        "content": "patients"
      },
      {
        "id": "B",
        "content": "dentists"
      },
      {
        "id": "C",
        "content": "experts"
      },
      {
        "id": "D",
        "content": "services"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Cần một danh từ chỉ người có chuyên môn để hỏi bí quyết sống lâu.",
      "level2_formula": "Xét nghĩa từng từ: 'patients' (bệnh nhân), 'dentists' (nha sĩ), 'experts' (chuyên gia), 'services' (dịch vụ).",
      "level3_steps": "Câu nói chúng ta đã nói chuyện với các (1) về sức khỏe để tìm hiểu bí quyết sống lâu. Trong các từ 'patients', 'dentists', 'experts', 'services': từ nào chỉ những người có chuyên môn về sức khỏe nói chung?"
    },
    "explanation": "Đáp án C ('experts'): 'health experts' là các chuyên gia sức khỏe, đúng đối tượng để hỏi bí quyết sống lâu. 'Patients' là bệnh nhân, 'dentists' chỉ chuyên về răng, 'services' là dịch vụ (không phải người).",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 2 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-07",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (2):\n\nBeing overweight causes health problems when you're older. According to a 2007 study on rats, limiting the (2) ________ you eat by 20–30% can extend your life. However, not eating enough can also have negative health effects.",
    "options": [
      {
        "id": "A",
        "content": "level"
      },
      {
        "id": "B",
        "content": "variety"
      },
      {
        "id": "C",
        "content": "quality"
      },
      {
        "id": "D",
        "content": "amount"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Lượng từ: 'amount' dùng với danh từ không đếm được, 'number' dùng với danh từ đếm được số nhiều.",
      "level2_formula": "Cấu trúc: limiting the amount of + danh từ không đếm được (thức ăn nói chung); the number of + danh từ đếm được số nhiều.",
      "level3_steps": "Câu nói hạn chế (2) thức ăn bạn ăn đi 20–30% có thể kéo dài tuổi thọ. Trong các từ 'level', 'variety', 'quality', 'amount': từ nào chỉ lượng thức ăn (không đếm được) bị cắt giảm?"
    },
    "explanation": "Đáp án D ('amount'): 'the amount you eat' là lượng thức ăn bạn ăn, thức ăn nói chung không đếm được. 'Level' chỉ mức độ, 'variety' chỉ sự đa dạng, 'quality' chỉ chất lượng — đều không chỉ lượng ăn vào.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 2 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-08",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (3):\n\none or two alcoholic drinks at a time may not have heart disease. However, (3) ________ alcohol is best.",
    "options": [
      {
        "id": "A",
        "content": "avoiding"
      },
      {
        "id": "B",
        "content": "adopting"
      },
      {
        "id": "C",
        "content": "agreeing"
      },
      {
        "id": "D",
        "content": "accepting"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Danh động từ (gerund) làm chủ ngữ: V-ing đứng đầu câu mang nghĩa 'việc ... thì tốt nhất'.",
      "level2_formula": "Cấu trúc: V-ing + ... is best (việc ... là tốt nhất); sau đó là mệnh đề nhận xét về thói quen uống rượu.",
      "level3_steps": "Câu nói một hai ly rượu mỗi lần có thể không gây bệnh tim, tuy nhiên (3) rượu là tốt nhất. Trong các từ 'avoiding', 'adopting', 'agreeing', 'accepting': từ nào ở dạng V-ing chỉ việc tránh rượu, phù hợp với ý 'tốt nhất là không uống'?"
    },
    "explanation": "Đáp án A ('avoiding'): 'avoiding alcohol is best' (tránh rượu là tốt nhất). 'Adopting' (áp dụng), 'agreeing' (đồng ý), 'accepting' (chấp nhận) đều không hợp nghĩa tránh rượu.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 2 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-09",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (4):\n\nSleep is one of the most important (4) ________ of your mental and physical health.",
    "options": [
      {
        "id": "A",
        "content": "features"
      },
      {
        "id": "B",
        "content": "aspects"
      },
      {
        "id": "C",
        "content": "subjects"
      },
      {
        "id": "D",
        "content": "areas"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Cụm từ cố định: 'aspect of' chỉ một khía cạnh/mặt của sức khỏe tinh thần và thể chất.",
      "level2_formula": "Xét nghĩa từng từ: 'features' (đặc điểm nổi bật), 'aspects' (khía cạnh), 'subjects' (môn học/chủ đề), 'areas' (lĩnh vực/khu vực).",
      "level3_steps": "Câu nói giấc ngủ là một trong những (4) quan trọng nhất của sức khỏe tinh thần và thể chất. Trong các từ 'features', 'aspects', 'subjects', 'areas': từ nào chỉ một mặt/khía cạnh của sức khỏe?"
    },
    "explanation": "Đáp án B ('aspects'): 'one of the most important aspects of your health' (một trong những khía cạnh quan trọng nhất của sức khỏe). 'Features' chỉ đặc điểm bề ngoài, 'subjects' chỉ môn học, 'areas' chỉ khu vực — đều không hợp ngữ cảnh này.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 2 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-10",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (5):\n\nSitting all day is bad for your (5) ________ and physical health.",
    "options": [
      {
        "id": "A",
        "content": "emotional"
      },
      {
        "id": "B",
        "content": "facial"
      },
      {
        "id": "C",
        "content": "oral"
      },
      {
        "id": "D",
        "content": "mental"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Cần một tính từ đi với 'physical health' để tạo cặp đối lập sức khỏe tinh thần – thể chất.",
      "level2_formula": "Xét nghĩa từng tính từ: 'emotional' (thuộc cảm xúc), 'facial' (thuộc khuôn mặt), 'oral' (thuộc miệng/lời nói), 'mental' (thuộc tinh thần/trí tuệ).",
      "level3_steps": "Câu nói ngồi cả ngày có hại cho sức khỏe (5) và thể chất của bạn, và câu trước đã nhắc đến 'mental and physical health'. Trong các từ 'emotional', 'facial', 'oral', 'mental': từ nào tạo thành cặp quen thuộc với 'physical health'?"
    },
    "explanation": "Đáp án D ('mental'): 'mental and physical health' là cặp cố định chỉ sức khỏe tinh thần và thể chất. 'Emotional' chỉ cảm xúc, 'facial' chỉ khuôn mặt, 'oral' chỉ miệng — đều không tạo cặp với 'physical health' trong ngữ cảnh này.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 2 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-11",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (6):\n\nThere you have it! Start (6) ________ these tips from today to live longer and healthier!",
    "options": [
      {
        "id": "A",
        "content": "pursuing"
      },
      {
        "id": "B",
        "content": "capturing"
      },
      {
        "id": "C",
        "content": "following"
      },
      {
        "id": "D",
        "content": "obeying"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Động từ 'start' đi với V-ing khi chỉ bắt đầu thực hiện một hoạt động.",
      "level2_formula": "Cấu trúc: start + V-ing (bắt đầu làm việc gì); 'follow' (làm theo) là động từ chỉ thực hiện theo các lời khuyên.",
      "level3_steps": "Câu kết luận kêu gọi bắt đầu (6) những lời khuyên này từ hôm nay để sống lâu và khỏe mạnh hơn. Trong các từ 'pursuing', 'capturing', 'following', 'obeying': từ nào ở dạng V-ing sau 'start' và có nghĩa là làm theo các lời khuyên?"
    },
    "explanation": "Đáp án C ('following'): 'start following these tips' (bắt đầu làm theo những lời khuyên này). 'Pursuing' (theo đuổi), 'capturing' (bắt giữ), 'obeying' (tuân lệnh) đều không hợp nghĩa làm theo lời khuyên sức khỏe.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 2 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-12",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (4):\n\n• Plant trees.\nPlants and trees are nature’s lungs. They (4) ______ the oxygen we breathe. They also can shade your home, thus making it cooler so you don’t need to run your air conditioners as much.",
    "options": [
      {
        "id": "A",
        "content": "absorb"
      },
      {
        "id": "B",
        "content": "capture"
      },
      {
        "id": "C",
        "content": "explore"
      },
      {
        "id": "D",
        "content": "produce"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Cần một động từ chỉ cây cối tạo ra khí ô-xi mà chúng ta hít thở.",
      "level2_formula": "Xét nghĩa từng động từ: 'absorb' (hấp thụ), 'capture' (bắt giữ), 'explore' (khám phá), 'produce' (sản xuất/tạo ra).",
      "level3_steps": "Câu nói cây cối là lá phổi của thiên nhiên, chúng (4) khí ô-xi mà chúng ta hít thở. Trong các từ 'absorb', 'capture', 'explore', 'produce': động từ nào chỉ cây tạo ra ô-xi?"
    },
    "explanation": "Đáp án D ('produce'): cây cối sản xuất (tạo ra) ô-xi qua quang hợp. 'Absorb' (hấp thụ) thì ngược nghĩa — cây hấp thụ CO2 chứ không hấp thụ ô-xi để cho ta thở; 'capture' (bắt giữ) và 'explore' (khám phá) không hợp nghĩa.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 3 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-13",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (1):\n\nOne personal (1) ______ goal that many people set for themselves is \"I want to learn a new language.\" The problem with this is that learning a language can be a lifelong task. Phrased this way, the goal is too (2) ______ and too long-term, plus it does not define how you will know that you have achieved the goal.",
    "options": [
      {
        "id": "A",
        "content": "information"
      },
      {
        "id": "B",
        "content": "relationship"
      },
      {
        "id": "C",
        "content": "experience"
      },
      {
        "id": "D",
        "content": "development"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Cụm từ cố định: 'personal development goal' (mục tiêu phát triển bản thân).",
      "level2_formula": "Xét nghĩa từng danh từ đi với 'goal': 'information' (thông tin), 'relationship' (mối quan hệ), 'experience' (kinh nghiệm), 'development' (sự phát triển).",
      "level3_steps": "Câu nói một mục tiêu (1) cá nhân mà nhiều người đặt ra là 'Tôi muốn học một ngôn ngữ mới'. Trong các từ 'information', 'relationship', 'experience', 'development': từ nào kết hợp với 'personal ... goal' để chỉ mục tiêu phát triển bản thân?"
    },
    "explanation": "Đáp án D ('development'): 'personal development goal' là mục tiêu phát triển bản thân, đúng chủ đề cả đoạn văn về đặt mục tiêu học ngôn ngữ. 'Information'/'relationship'/'experience' không tạo cụm quen thuộc với 'personal ... goal'.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 4 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-14",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (2):\n\nOne personal (1) ______ goal that many people set for themselves is \"I want to learn a new language.\" The problem with this is that learning a language can be a lifelong task. Phrased this way, the goal is too (2) ______ and too long-term, plus it does not define how you will know that you have achieved the goal.",
    "options": [
      {
        "id": "A",
        "content": "broad"
      },
      {
        "id": "B",
        "content": "wide"
      },
      {
        "id": "C",
        "content": "deep"
      },
      {
        "id": "D",
        "content": "high"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Cần một tính từ chỉ mục tiêu quá chung chung, không xác định rõ, đối lập với mục tiêu cụ thể ở đoạn sau.",
      "level2_formula": "Xét nghĩa từng tính từ: 'broad' (rộng/chung chung), 'wide' (rộng về bề ngang), 'deep' (sâu), 'high' (cao).",
      "level3_steps": "Câu nói mục tiêu 'học một ngôn ngữ mới' thì quá (2) và quá dài hạn, lại không xác định được khi nào đạt được. Trong các từ 'broad', 'wide', 'deep', 'high': tính từ nào chỉ mục tiêu quá chung chung, không cụ thể?"
    },
    "explanation": "Đáp án A ('broad'): 'too broad' (quá chung chung) đúng với mục tiêu không xác định rõ, đối lập với 'specific goal' ở đoạn sau. 'Wide' chỉ rộng về kích thước, 'deep' chỉ sâu, 'high' chỉ cao — đều không chỉ tính chung chung của mục tiêu.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 4 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-15",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (3):\n\nTo start with, choose a (3) ______ short-term goal, for example, \"I want to take a basic Spanish class\" or \"My English is quite good, but I want to be able to tell jokes in English.\"",
    "options": [
      {
        "id": "A",
        "content": "general"
      },
      {
        "id": "B",
        "content": "specific"
      },
      {
        "id": "C",
        "content": "confusing"
      },
      {
        "id": "D",
        "content": "popular"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Cần một tính từ chỉ mục tiêu ngắn hạn rõ ràng, cụ thể, đối lập với mục tiêu 'too broad' ở trên.",
      "level2_formula": "Xét nghĩa từng tính từ: 'general' (chung chung), 'specific' (cụ thể), 'confusing' (gây nhầm lẫn), 'popular' (phổ biến).",
      "level3_steps": "Câu khuyên nên chọn một mục tiêu ngắn hạn (3), ví dụ 'Tôi muốn học một lớp tiếng Tây Ban Nha cơ bản'. Trong các từ 'general', 'specific', 'confusing', 'popular': tính từ nào chỉ mục tiêu rõ ràng, cụ thể, trái nghĩa với 'broad'?"
    },
    "explanation": "Đáp án B ('specific'): mục tiêu phải cụ thể ('specific short-term goal') mới biết được khi nào đạt được. 'General' đồng nghĩa với 'broad' (chung chung), 'confusing' (gây nhầm lẫn) và 'popular' (phổ biến) không hợp ngữ cảnh.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 4 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-16",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (4):\n\nWill you join a class or (4) ______ on an online course? Will you teach yourself at home? Will you listen to English comedians on YouTube?",
    "options": [
      {
        "id": "A",
        "content": "attend"
      },
      {
        "id": "B",
        "content": "apply"
      },
      {
        "id": "C",
        "content": "enroll"
      },
      {
        "id": "D",
        "content": "register"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Cụm động từ cố định: 'enroll on a course' (đăng ký tham gia một khóa học).",
      "level2_formula": "Xét động từ đi với giới từ 'on' trước 'an online course': 'attend' (tham dự, không đi với 'on'), 'apply' (nộp đơn, đi với 'for'), 'enroll' (đăng ký, đi với 'on/in'), 'register' (đăng ký, đi với 'for').",
      "level3_steps": "Câu hỏi bạn sẽ tham gia lớp học hay (4) một khóa học trực tuyến, và ngay sau chỗ trống là giới từ 'on'. Trong các từ 'attend', 'apply', 'enroll', 'register': động từ nào kết hợp với 'on' thành cụm 'đăng ký tham gia khóa học'?"
    },
    "explanation": "Đáp án C ('enroll'): 'enroll on an online course' (đăng ký tham gia một khóa học trực tuyến). 'Attend' không đi với 'on', 'apply'/'register' đi với 'for' chứ không đi với 'on' trong nghĩa này.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 4 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-17",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (5):\n\nYou need to know that you have achieved your first, small goal before moving on to setting the next goal. How will you do this? Will you know that you have succeeded when you pass a test or complete a course, or manage to make somebody laugh when you tell a joke? Define what your (5) ______ for success will be before you set out to achieve that goal.",
    "options": [
      {
        "id": "A",
        "content": "evidence"
      },
      {
        "id": "B",
        "content": "proof"
      },
      {
        "id": "C",
        "content": "document"
      },
      {
        "id": "D",
        "content": "testament"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Cần một danh từ chỉ bằng chứng/dấu hiệu cho thấy bạn đã đạt được thành công.",
      "level2_formula": "Xét nghĩa từng từ: 'evidence' (bằng chứng/dấu hiệu), 'proof' (chứng cứ xác thực), 'document' (tài liệu), 'testament' (di chúc/bằng chứng long trọng).",
      "level3_steps": "Câu nói hãy xác định (5) cho thành công của bạn sẽ là gì trước khi bắt tay thực hiện mục tiêu, ví dụ vượt qua bài kiểm tra hay khiến ai đó cười. Trong các từ 'evidence', 'proof', 'document', 'testament': từ nào chỉ dấu hiệu cho thấy bạn đã thành công?"
    },
    "explanation": "Đáp án A ('evidence'): 'evidence for success' là bằng chứng/dấu hiệu cho thấy đã thành công (như vượt qua bài kiểm tra). 'Proof' là chứng cứ mang tính xác thực tuyệt đối, 'document' là tài liệu giấy tờ, 'testament' là di chúc — đều không hợp ngữ cảnh dấu hiệu đạt mục tiêu.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 4 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-18",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (6):\n\nFollow and repeat Steps 1 to 3 as often as needed until you achieve your big goal. This way you program yourself for success instead of (6) ______!",
    "options": [
      {
        "id": "A",
        "content": "progress"
      },
      {
        "id": "B",
        "content": "failure"
      },
      {
        "id": "C",
        "content": "improvement"
      },
      {
        "id": "D",
        "content": "victory"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Cần một danh từ đối lập với 'success' (thành công): lập trình bản thân để thành công thay vì ...",
      "level2_formula": "Xét nghĩa từng từ: 'progress' (tiến bộ), 'failure' (thất bại), 'improvement' (sự cải thiện), 'victory' (chiến thắng).",
      "level3_steps": "Câu nói lặp lại các bước cho đến khi đạt mục tiêu lớn, như vậy bạn lập trình bản thân để thành công thay vì (6). Trong các từ 'progress', 'failure', 'improvement', 'victory': từ nào là trái nghĩa với 'success'?"
    },
    "explanation": "Đáp án B ('failure'): 'instead of failure' (thay vì thất bại) là trái nghĩa trực tiếp với 'success'. 'Progress' (tiến bộ), 'improvement' (cải thiện) và 'victory' (chiến thắng) đều mang nghĩa tích cực, không đối lập với thành công.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 4 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-19",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (1):\n\nYour history of surfing the Internet can matter to companies because they want to send you (1) ______ for things they want you to buy. But apart from businesses, there are other (2) ______ why your digital footprint should",
    "options": [
      {
        "id": "A",
        "content": "letters"
      },
      {
        "id": "B",
        "content": "adverts"
      },
      {
        "id": "C",
        "content": "packages"
      },
      {
        "id": "D",
        "content": "vouchers"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Cần một danh từ chỉ quảng cáo mà các công ty gửi cho bạn về những thứ họ muốn bạn mua.",
      "level2_formula": "Xét nghĩa từng từ: 'letters' (thư), 'adverts' (quảng cáo), 'packages' (gói hàng), 'vouchers' (phiếu giảm giá).",
      "level3_steps": "Câu nói các công ty muốn gửi cho bạn (1) về những thứ họ muốn bạn mua. Trong các từ 'letters', 'adverts', 'packages', 'vouchers': từ nào chỉ quảng cáo giới thiệu sản phẩm để bạn mua?"
    },
    "explanation": "Đáp án B ('adverts'): công ty gửi quảng cáo (adverts) để giới thiệu thứ họ muốn bạn mua. 'Letters' là thư nói chung, 'packages' là gói hàng, 'vouchers' là phiếu giảm giá — đều không phải quảng cáo giới thiệu sản phẩm.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 5 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-20",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (2):\n\nYour history of surfing the Internet can matter to companies because they want to send you (1) ______ for things they want you to buy. But apart from businesses, there are other (2) ______ why your digital footprint should",
    "options": [
      {
        "id": "A",
        "content": "excuses"
      },
      {
        "id": "B",
        "content": "motives"
      },
      {
        "id": "C",
        "content": "pretexts"
      },
      {
        "id": "D",
        "content": "reasons"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Cụm từ cố định: 'reasons why ...' (những lý do vì sao ...).",
      "level2_formula": "Xét nghĩa từng từ sau 'other': 'excuses' (lời bào chữa), 'motives' (động cơ), 'pretexts' (cớ), 'reasons' (lý do).",
      "level3_steps": "Câu nói ngoài các công ty, còn có những (2) khác vì sao dấu chân số của bạn cần được quan tâm. Trong các từ 'excuses', 'motives', 'pretexts', 'reasons': từ nào kết hợp với 'why' thành cụm chỉ lý do?"
    },
    "explanation": "Đáp án D ('reasons'): 'other reasons why ...' (những lý do khác vì sao ...) là cụm cố định. 'Excuses' (bào chữa), 'motives' (động cơ), 'pretexts' (cái cớ) đều không đi với 'why' trong ngữ cảnh này.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 5 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-21",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (3):\n\nIf people get information about you, they might pick bits and then (3) ______ you are good - or bad. For example, one day you write something silly online. Years later, it's found by the university you're applying to, and they don't think it's funny. Consequently, they may decide you're not the 'right' kind of person for them.",
    "options": [
      {
        "id": "A",
        "content": "pretend"
      },
      {
        "id": "B",
        "content": "assure"
      },
      {
        "id": "C",
        "content": "assume"
      },
      {
        "id": "D",
        "content": "relate"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Cần một động từ chỉ người khác suy đoán/cho rằng bạn tốt hay xấu dựa trên vài mẩu thông tin về bạn.",
      "level2_formula": "Xét nghĩa từng động từ: 'pretend' (giả vờ), 'assure' (đảm bảo), 'assume' (cho rằng/giả định), 'relate' (liên hệ/kể lại).",
      "level3_steps": "Câu nói người ta có thể lấy vài mẩu thông tin rồi (3) bạn tốt hay xấu, ví dụ trường đại học đọc được điều bạn viết ngớ ngẩn và đánh giá bạn. Trong các từ 'pretend', 'assure', 'assume', 'relate': động từ nào chỉ việc suy đoán về một người từ ít thông tin?"
    },
    "explanation": "Đáp án C ('assume'): 'assume you are good – or bad' (cho rằng bạn tốt hay xấu) đúng với việc suy đoán từ vài mẩu thông tin. 'Pretend' (giả vờ), 'assure' (đảm bảo), 'relate' (liên hệ) đều không chỉ hành động suy đoán.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 5 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-22",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (4):\n\nEveryone has information about themselves that they don't want everyone to know, but the Internet doesn't make the same (4) ______ that you would.",
    "options": [
      {
        "id": "A",
        "content": "decisions"
      },
      {
        "id": "B",
        "content": "efforts"
      },
      {
        "id": "C",
        "content": "mistakes"
      },
      {
        "id": "D",
        "content": "profits"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Cụm từ cố định: 'make decisions' (đưa ra quyết định).",
      "level2_formula": "Xét nghĩa từng từ sau 'the same': 'decisions' (quyết định), 'efforts' (nỗ lực), 'mistakes' (lỗi lầm), 'profits' (lợi nhuận).",
      "level3_steps": "Câu nói Internet không đưa ra (4) giống như bạn sẽ đưa ra về thông tin nào nên giữ riêng. Trong các từ 'decisions', 'efforts', 'mistakes', 'profits': từ nào kết hợp với động từ 'make' thành cụm 'đưa ra quyết định'?"
    },
    "explanation": "Đáp án A ('decisions'): 'make the same decisions' (đưa ra những quyết định giống nhau) về việc giữ thông tin riêng tư. 'Efforts' (nỗ lực), 'mistakes' (lỗi lầm), 'profits' (lợi nhuận) không tạo cụm với 'make' trong ngữ cảnh quyết định giữ gì riêng tư.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 5 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-23",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (5):\n\nThere are plenty of people looking at information about you. Some of them want to (5) ______ from you, but the less information you put out, the harder it is for them. Bank (6) ______, card numbers, passwords, ... none of them should be written in emails or text messages.",
    "options": [
      {
        "id": "A",
        "content": "rob"
      },
      {
        "id": "B",
        "content": "steal"
      },
      {
        "id": "C",
        "content": "mug"
      },
      {
        "id": "D",
        "content": "snatch"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Cụm động từ: 'steal from somebody' (ăn cắp của ai đó); 'rob' đi trực tiếp với tân ngữ người, không dùng 'from'.",
      "level2_formula": "Xét nghĩa và cấu trúc từng động từ với 'from you': 'rob' (cướp, rob somebody), 'steal' (ăn cắp, steal from somebody), 'mug' (trấn lột ngoài đường), 'snatch' (giật lấy).",
      "level3_steps": "Câu nói có người muốn (5) của bạn, và ngay sau chỗ trống là giới từ 'from you'. Trong các từ 'rob', 'steal', 'mug', 'snatch': động từ nào kết hợp với 'from' để chỉ lấy cắp tiền/tài sản của ai đó?"
    },
    "explanation": "Đáp án B ('steal'): 'steal from you' (ăn cắp của bạn) là cụm đúng. 'Rob' đi trực tiếp với người bị cướp ('rob you', không dùng 'from'), 'mug' chỉ trấn lột ngoài đường, 'snatch' chỉ giật lấy đồ vật — đều không đi với 'from you' trong nghĩa này.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 5 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-24",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (6):\n\nThere are plenty of people looking at information about you. Some of them want to (5) ______ from you, but the less information you put out, the harder it is for them. Bank (6) ______, card numbers, passwords, ... none of them should be written in emails or text messages.",
    "options": [
      {
        "id": "A",
        "content": "accounts"
      },
      {
        "id": "B",
        "content": "receipts"
      },
      {
        "id": "C",
        "content": "details"
      },
      {
        "id": "D",
        "content": "assets"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Cụm từ cố định: 'bank details' (thông tin tài khoản ngân hàng).",
      "level2_formula": "Xét nghĩa từng từ đi với 'Bank': 'accounts' (tài khoản), 'receipts' (biên lai), 'details' (thông tin chi tiết), 'assets' (tài sản).",
      "level3_steps": "Câu liệt kê những thứ không nên viết trong email hay tin nhắn: số tài khoản ngân hàng (6), số thẻ, mật khẩu. Trong các từ 'accounts', 'receipts', 'details', 'assets': từ nào kết hợp với 'Bank' thành cụm chỉ thông tin tài khoản ngân hàng?"
    },
    "explanation": "Đáp án C ('details'): 'bank details' là cụm cố định chỉ thông tin tài khoản ngân hàng (số tài khoản, mã...). 'Accounts' thì cụm sẽ là 'bank accounts' nhưng câu đã có 'card numbers' liệt kê riêng; 'receipts' (biên lai) và 'assets' (tài sản) không hợp ngữ cảnh thông tin không nên chia sẻ.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 5 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-25",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (1):\n\nWhenever you face a stressful situation, your brain sends alarm (1) ______ to your body and causes your heart to beat faster and your muscles to tense in (2) ______ for immediate action. However, this reaction can often prevent us from thinking clearly about the best thing to do.",
    "options": [
      {
        "id": "A",
        "content": "symptoms"
      },
      {
        "id": "B",
        "content": "signals"
      },
      {
        "id": "C",
        "content": "symbols"
      },
      {
        "id": "D",
        "content": "gestures"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Cụm từ cố định: 'alarm signals' (tín hiệu báo động) mà não gửi đến cơ thể khi căng thẳng.",
      "level2_formula": "Xét nghĩa từng từ: 'symptoms' (triệu chứng bệnh), 'signals' (tín hiệu), 'symbols' (biểu tượng), 'gestures' (cử chỉ).",
      "level3_steps": "Câu nói khi căng thẳng, não gửi (1) báo động đến cơ thể khiến tim đập nhanh và cơ bắp căng lên. Trong các từ 'symptoms', 'signals', 'symbols', 'gestures': từ nào chỉ tín hiệu mà não truyền đi trong cơ thể?"
    },
    "explanation": "Đáp án B ('signals'): 'alarm signals' là tín hiệu báo động não gửi đến cơ thể. 'Symptoms' là triệu chứng bệnh, 'symbols' là biểu tượng, 'gestures' là cử chỉ tay — đều không phải tín hiệu thần kinh.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 6 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-26",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (2):\n\nWhenever you face a stressful situation, your brain sends alarm (1) ______ to your body and causes your heart to beat faster and your muscles to tense in (2) ______ for immediate action. However, this reaction can often prevent us from thinking clearly about the best thing to do.",
    "options": [
      {
        "id": "A",
        "content": "preparation"
      },
      {
        "id": "B",
        "content": "agreement"
      },
      {
        "id": "C",
        "content": "prediction"
      },
      {
        "id": "D",
        "content": "achievement"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Cụm giới từ cố định: 'in preparation for' (để chuẩn bị cho ...).",
      "level2_formula": "Xét nghĩa từng từ sau 'in': 'preparation' (sự chuẩn bị), 'agreement' (sự đồng ý), 'prediction' (sự dự đoán), 'achievement' (thành tựu).",
      "level3_steps": "Câu nói cơ bắp căng lên (2) hành động ngay lập tức, và sau chỗ trống là 'for immediate action'. Trong các từ 'preparation', 'agreement', 'prediction', 'achievement': từ nào kết hợp với 'in ... for' thành cụm chỉ sự chuẩn bị?"
    },
    "explanation": "Đáp án A ('preparation'): 'in preparation for immediate action' (để chuẩn bị cho hành động ngay lập tức) là cụm cố định. 'Agreement' (đồng ý), 'prediction' (dự đoán), 'achievement' (thành tựu) không tạo cụm 'in ... for immediate action'.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 6 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-27",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (3):\n\nA good skill you can develop is the (3) ______ to react calmly in a crisis. By being aware of your body's stress response and training yourself to ignore that initial flood of emotions, you can make decisions based on clear-headed analysis.",
    "options": [
      {
        "id": "A",
        "content": "likelihood"
      },
      {
        "id": "B",
        "content": "possibility"
      },
      {
        "id": "C",
        "content": "probability"
      },
      {
        "id": "D",
        "content": "ability"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Cụm từ cố định: 'the ability to do something' (khả năng làm việc gì).",
      "level2_formula": "Xét nghĩa từng từ: 'likelihood' (khả năng xảy ra), 'possibility' (khả năng có thể), 'probability' (xác suất), 'ability' (khả năng/năng lực của con người).",
      "level3_steps": "Câu nói một kỹ năng tốt bạn có thể rèn luyện là (3) phản ứng bình tĩnh trong khủng hoảng. Trong các từ 'likelihood', 'possibility', 'probability', 'ability': từ nào chỉ năng lực của con người có thể rèn luyện được?"
    },
    "explanation": "Đáp án D ('ability'): 'the ability to react calmly' (khả năng phản ứng bình tĩnh) là năng lực con người có thể rèn luyện. 'Likelihood'/'possibility'/'probability' chỉ khả năng một sự việc xảy ra, không phải năng lực rèn luyện được.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 6 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-28",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (4):\n\n• Remember to breathe – this is easy to forget when you are (4) ______ or enraged. And breathe deeply! A calmer body helps create a calmer mind.",
    "options": [
      {
        "id": "A",
        "content": "relaxed"
      },
      {
        "id": "B",
        "content": "relieved"
      },
      {
        "id": "C",
        "content": "alarmed"
      },
      {
        "id": "D",
        "content": "amused"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Cần một tính từ chỉ trạng thái cảm xúc tiêu cực song song với 'enraged' (giận dữ) khiến ta quên thở.",
      "level2_formula": "Xét nghĩa từng tính từ: 'relaxed' (thư giãn), 'relieved' (nhẹ nhõm), 'alarmed' (hốt hoảng), 'amused' (thích thú).",
      "level3_steps": "Câu nhắc hãy nhớ thở vì điều này dễ quên khi bạn (4) hoặc giận dữ. Trong các từ 'relaxed', 'relieved', 'alarmed', 'amused': tính từ nào chỉ trạng thái căng thẳng, hốt hoảng, hợp với 'enraged'?"
    },
    "explanation": "Đáp án C ('alarmed'): 'alarmed or enraged' (hốt hoảng hoặc giận dữ) đều là trạng thái căng thẳng khiến ta quên thở. 'Relaxed' (thư giãn) và 'relieved' (nhẹ nhõm) trái nghĩa, 'amused' (thích thú) là cảm xúc tích cực — đều không hợp.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 6 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-29",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (5):\n\n• Focus on the (5) ______ – don't think about what should have been done differently. Concentrate on solving the immediate problem.",
    "options": [
      {
        "id": "A",
        "content": "location"
      },
      {
        "id": "B",
        "content": "period"
      },
      {
        "id": "C",
        "content": "moment"
      },
      {
        "id": "D",
        "content": "result"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Cụm từ cố định: 'focus on the moment' (tập trung vào hiện tại/khoảnh khắc hiện tại).",
      "level2_formula": "Xét nghĩa từng từ: 'location' (địa điểm), 'period' (giai đoạn), 'moment' (khoảnh khắc/hiện tại), 'result' (kết quả).",
      "level3_steps": "Câu khuyên hãy tập trung vào (5), đừng nghĩ về những gì lẽ ra nên làm khác đi, mà tập trung giải quyết vấn đề trước mắt. Trong các từ 'location', 'period', 'moment', 'result': từ nào chỉ khoảnh khắc hiện tại cần tập trung vào?"
    },
    "explanation": "Đáp án C ('moment'): 'focus on the moment' (tập trung vào hiện tại) đúng với lời khuyên không nghĩ về quá khứ. 'Location' (địa điểm), 'period' (giai đoạn), 'result' (kết quả) đều không hợp ý tập trung vào hiện tại.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 6 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-30",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (6):\n\n• Think positively – positive self-talk in a crisis is often helpful. For example, telling yourself how brave you are can help you (6) ______ your fear.",
    "options": [
      {
        "id": "A",
        "content": "overuse"
      },
      {
        "id": "B",
        "content": "overcome"
      },
      {
        "id": "C",
        "content": "overwhelm"
      },
      {
        "id": "D",
        "content": "overtake"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Cụm động từ: 'overcome fear' (vượt qua nỗi sợ).",
      "level2_formula": "Xét nghĩa từng động từ với 'your fear': 'overuse' (lạm dụng), 'overcome' (vượt qua), 'overwhelm' (áp đảo), 'overtake' (vượt qua về tốc độ/vượt mặt).",
      "level3_steps": "Câu nói tự nhủ mình dũng cảm có thể giúp bạn (6) nỗi sợ của mình. Trong các từ 'overuse', 'overcome', 'overwhelm', 'overtake': động từ nào chỉ vượt qua/chiến thắng nỗi sợ?"
    },
    "explanation": "Đáp án B ('overcome'): 'overcome your fear' (vượt qua nỗi sợ của bạn) là cụm cố định. 'Overuse' (lạm dụng), 'overwhelm' (áp đảo, thường nỗi sợ áp đảo bạn chứ không phải bạn áp đảo nỗi sợ), 'overtake' (vượt mặt) đều không hợp nghĩa.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 6 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-31",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (1):\n\nYou will need to learn (1) ______ skills. Your parents won’t be there to cook for you or wash your clothes. No one will fix the broken light for you. You’ll need to learn how to do all these things.",
    "options": [
      {
        "id": "A",
        "content": "protective"
      },
      {
        "id": "B",
        "content": "internal"
      },
      {
        "id": "C",
        "content": "domestic"
      },
      {
        "id": "D",
        "content": "industrial"
      }
    ],
    "correctAnswer": "C",
    "hints": {
      "level1_concept": "Cần một tính từ chỉ kỹ năng việc nhà (nấu ăn, giặt giũ, sửa đèn) mà cha mẹ không còn ở bên làm giúp.",
      "level2_formula": "Xét nghĩa từng tính từ: 'protective' (bảo vệ), 'internal' (bên trong/nội bộ), 'domestic' (thuộc gia đình/việc nhà), 'industrial' (thuộc công nghiệp).",
      "level3_steps": "Câu nói bạn cần học các kỹ năng (1), vì cha mẹ không ở đó nấu ăn hay giặt giũ cho bạn, không ai sửa bóng đèn hỏng giúp bạn. Trong các từ 'protective', 'internal', 'domestic', 'industrial': tính từ nào chỉ kỹ năng việc nhà?"
    },
    "explanation": "Đáp án C ('domestic'): 'domestic skills' là kỹ năng việc nhà (nấu ăn, giặt giũ, sửa chữa lặt vặt). 'Protective' (bảo vệ), 'internal' (bên trong), 'industrial' (công nghiệp) đều không chỉ việc nhà.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 7 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-32",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (2):\n\n• At university, you’ll probably have (2) ______ to complete your essays and assignments so time management is also important. Plan ahead and (3) ______ yourself about tasks that need to be finished.",
    "options": [
      {
        "id": "A",
        "content": "deadlines"
      },
      {
        "id": "B",
        "content": "reports"
      },
      {
        "id": "C",
        "content": "events"
      },
      {
        "id": "D",
        "content": "schedules"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Cần một danh từ chỉ hạn chót nộp bài luận và bài tập ở đại học, liên quan đến quản lý thời gian.",
      "level2_formula": "Xét nghĩa từng từ: 'deadlines' (hạn chót), 'reports' (báo cáo), 'events' (sự kiện), 'schedules' (lịch trình).",
      "level3_steps": "Câu nói ở đại học bạn có thể sẽ có (2) để hoàn thành bài luận và bài tập nên quản lý thời gian rất quan trọng. Trong các từ 'deadlines', 'reports', 'events', 'schedules': từ nào chỉ hạn chót phải nộp bài?"
    },
    "explanation": "Đáp án A ('deadlines'): 'have deadlines to complete your essays' (có hạn chót để hoàn thành bài luận) đúng ngữ cảnh quản lý thời gian. 'Reports' (báo cáo), 'events' (sự kiện), 'schedules' (lịch trình) không phải thứ 'để hoàn thành bài luận'.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 7 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-33",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (3):\n\n• At university, you’ll probably have (2) ______ to complete your essays and assignments so time management is also important. Plan ahead and (3) ______ yourself about tasks that need to be finished.",
    "options": [
      {
        "id": "A",
        "content": "reminisce"
      },
      {
        "id": "B",
        "content": "remember"
      },
      {
        "id": "C",
        "content": "evoke"
      },
      {
        "id": "D",
        "content": "remind"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Cấu trúc 'remind somebody about/of something' (nhắc ai về việc gì); 'remember' không đi với tân ngữ phản thân + 'about' trong nghĩa này.",
      "level2_formula": "Xét nghĩa và cấu trúc từng động từ với 'yourself about tasks': 'reminisce' (hồi tưởng, đi với 'about' nhưng không có tân ngữ), 'remember' (nhớ, nhớ cái gì chứ không 'nhớ bản thân về...'), 'evoke' (gợi lên), 'remind' (nhắc nhở ai, remind somebody about something).",
      "level3_steps": "Câu khuyên hãy lên kế hoạch trước và (3) bản thân về các nhiệm vụ cần hoàn thành, và sau chỗ trống là 'yourself about tasks'. Trong các từ 'reminisce', 'remember', 'evoke', 'remind': động từ nào đi với cấu trúc '... yourself about ...' để chỉ tự nhắc mình?"
    },
    "explanation": "Đáp án D ('remind'): 'remind yourself about tasks' (tự nhắc mình về các nhiệm vụ) đúng cấu trúc 'remind somebody about something'. 'Remember yourself about' sai cấu trúc; 'reminisce' (hồi tưởng) không có tân ngữ; 'evoke' (gợi lên) không hợp nghĩa nhắc nhở.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 7 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-34",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (4):\n\n• Another skill students need to learn is (4) ______ to make sure to have enough money to pay for important things like food and study books. Think carefully before you buy anything and try to save money.",
    "options": [
      {
        "id": "A",
        "content": "marketing"
      },
      {
        "id": "B",
        "content": "budgeting"
      },
      {
        "id": "C",
        "content": "computing"
      },
      {
        "id": "D",
        "content": "accounting"
      }
    ],
    "correctAnswer": "B",
    "hints": {
      "level1_concept": "Cần một danh từ (dạng V-ing) chỉ kỹ năng quản lý tiền để đủ trả những thứ quan trọng như thức ăn và sách học.",
      "level2_formula": "Xét nghĩa từng từ: 'marketing' (tiếp thị), 'budgeting' (lập ngân sách/quản lý chi tiêu), 'computing' (tin học), 'accounting' (kế toán).",
      "level3_steps": "Câu nói một kỹ năng khác sinh viên cần học là (4) để chắc chắn có đủ tiền trả những thứ quan trọng như thức ăn và sách học, hãy cân nhắc trước khi mua và cố tiết kiệm. Trong các từ 'marketing', 'budgeting', 'computing', 'accounting': từ nào chỉ việc lập kế hoạch chi tiêu?"
    },
    "explanation": "Đáp án B ('budgeting'): 'budgeting' là lập ngân sách/quản lý chi tiêu, đúng với việc cân nhắc trước khi mua và tiết kiệm. 'Marketing' (tiếp thị), 'computing' (tin học), 'accounting' (kế toán chuyên nghiệp) đều không phải kỹ năng chi tiêu cá nhân hằng ngày.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 7 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-35",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (5):\n\n• At university, you’ll meet lots of new people and building (5) ______ is another important life skill. Joining a society where you can share an (6) ______ such as sport or drama with other students can help you make friends easier.",
    "options": [
      {
        "id": "A",
        "content": "relatives"
      },
      {
        "id": "B",
        "content": "siblings"
      },
      {
        "id": "C",
        "content": "acquaintances"
      },
      {
        "id": "D",
        "content": "relationships"
      }
    ],
    "correctAnswer": "D",
    "hints": {
      "level1_concept": "Cụm từ cố định: 'building relationships' (xây dựng các mối quan hệ).",
      "level2_formula": "Xét nghĩa từng từ sau 'building': 'relatives' (họ hàng), 'siblings' (anh chị em ruột), 'acquaintances' (người quen), 'relationships' (mối quan hệ).",
      "level3_steps": "Câu nói ở đại học bạn sẽ gặp nhiều người mới và xây dựng (5) là một kỹ năng sống quan trọng khác. Trong các từ 'relatives', 'siblings', 'acquaintances', 'relationships': từ nào kết hợp với 'building' thành cụm chỉ xây dựng mối quan hệ?"
    },
    "explanation": "Đáp án D ('relationships'): 'building relationships' (xây dựng các mối quan hệ) là cụm cố định, đúng với việc gặp gỡ người mới ở đại học. 'Relatives' (họ hàng) và 'siblings' (anh chị em ruột) là quan hệ huyết thống có sẵn, không phải thứ 'xây dựng' với người mới gặp; 'acquaintances' chỉ người quen, không tạo cụm với 'building'.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 7 — Đục lỗ tổng hợp)"
  },
  {
    "id": "Q-ENG-T16-36",
    "subjectId": "tieng-anh-12",
    "topicId": "anh-tuan-16-on-tap-tong-hop-hk1",
    "topicName": "Tuần 16: Ôn tập kiến thức tổng hợp HK1 (Revision)",
    "chapterName": "Chủ đề 4: Cấu trúc câu & Kỹ năng sắp xếp văn bản (Tuần 13 – 20)",
    "difficulty": "ThongHieu",
    "type": "multiple_choice",
    "content": "Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits blank (6):\n\n• At university, you’ll meet lots of new people and building (5) ______ is another important life skill. Joining a society where you can share an (6) ______ such as sport or drama with other students can help you make friends easier.",
    "options": [
      {
        "id": "A",
        "content": "interest"
      },
      {
        "id": "B",
        "content": "excitement"
      },
      {
        "id": "C",
        "content": "approval"
      },
      {
        "id": "D",
        "content": "opinion"
      }
    ],
    "correctAnswer": "A",
    "hints": {
      "level1_concept": "Cụm từ cố định: 'share an interest' (có chung một sở thích).",
      "level2_formula": "Xét nghĩa từng từ: 'interest' (sở thích), 'excitement' (sự hào hứng), 'approval' (sự chấp thuận), 'opinion' (ý kiến).",
      "level3_steps": "Câu nói tham gia một câu lạc bộ nơi bạn có thể chia sẻ (6) như thể thao hay kịch với các sinh viên khác sẽ giúp kết bạn dễ hơn. Trong các từ 'interest', 'excitement', 'approval', 'opinion': từ nào kết hợp với 'share an ...' và ví dụ 'sport or drama' để chỉ sở thích chung?"
    },
    "explanation": "Đáp án A ('interest'): 'share an interest such as sport or drama' (có chung sở thích như thể thao hay kịch) là cụm cố định. 'Excitement' (hào hứng), 'approval' (chấp thuận), 'opinion' (ý kiến) không tạo cụm 'share an ...' với ví dụ thể thao/kịch.",
    "sourceDocTitle": "Nguồn: week-16.docx (Exercise 7 — Đục lỗ tổng hợp)"
  },

];
