export interface SqlColumn {
  name: string;
  type: string;
  isPrimary?: boolean;
  isForeign?: boolean;
  refTable?: string;
  refColumn?: string;
  description?: string;
}

export interface SqlTable {
  name: string;
  description: string;
  columns: SqlColumn[];
  sampleData: Record<string, any>[];
}

export interface SqlSampleQuery {
  name: string;
  description: string;
  query: string;
  targetQuestionId?: string;
}

export interface SqlDataset {
  id: string;
  name: string;
  icon: string;
  description: string;
  tables: SqlTable[];
  initSql: string;
  sampleQueries: SqlSampleQuery[];
}

export interface SqlQuestionExercise {
  questionId: string;
  datasetId: string;
  title: string;
  runnableQuery: string;
  targetAnswer?: string;
  questionNumber?: number | string;
}

export const SQL_DATASETS: SqlDataset[] = [
  // 1. Quản lý Thư viện trường học
  {
    id: "db-thu-vien",
    name: "📚 Quản lý Thư viện trường học",
    icon: "BookOpen",
    description: "CSDL phục vụ việc mượn trả sách, tra cứu độc giả và danh mục sách trong thư viện.",
    tables: [
      {
        name: "NGUOIDOC",
        description: "Bảng lưu thông tin độc giả (học sinh, giáo viên mượn sách)",
        columns: [
          { name: "SoTheTV", type: "VARCHAR(10)", isPrimary: true, description: "Số thẻ thư viện (Khóa chính)" },
          { name: "HoTen", type: "VARCHAR(50)", description: "Họ và tên độc giả" },
          { name: "NgaySinh", type: "DATE", description: "Ngày sinh" },
          { name: "Lop", type: "VARCHAR(10)", description: "Lớp học" }
        ],
        sampleData: [
          { SoTheTV: "TV01", HoTen: "Nguyễn Văn An", NgaySinh: "2008-03-15", Lop: "11A1" },
          { SoTheTV: "TV02", HoTen: "Trần Thị Bình", NgaySinh: "2008-07-22", Lop: "11A2" },
          { SoTheTV: "TV03", HoTen: "Lê Hoàng Cường", NgaySinh: "2008-01-10", Lop: "11A1" },
          { SoTheTV: "TV04", HoTen: "Phạm Thúy Dung", NgaySinh: "2008-11-05", Lop: "11A3" },
          { SoTheTV: "TV05", HoTen: "Đỗ Quốc Đạt", NgaySinh: "2008-09-18", Lop: "11A2" }
        ]
      },
      {
        name: "SACH",
        description: "Bảng danh mục sách hiện có trong thư viện",
        columns: [
          { name: "MaSach", type: "VARCHAR(10)", isPrimary: true, description: "Mã cuốn sách (Khóa chính)" },
          { name: "TenSach", type: "VARCHAR(100)", description: "Tên sách giáo khoa / tham khảo" },
          { name: "SoTrang", type: "INT", description: "Số trang" },
          { name: "TacGia", type: "VARCHAR(50)", description: "Tác giả" },
          { name: "SoLuong", type: "INT", description: "Số lượng trong kho" }
        ],
        sampleData: [
          { MaSach: "AN-01", TenSach: "Tin học 11 - Định hướng Tin học ứng dụng", SoTrang: 180, TacGia: "Hồ Sĩ Đàm", SoLuong: 45 },
          { MaSach: "TO-02", TenSach: "Toán học 12 - Giải tích nâng cao", SoTrang: 220, TacGia: "Trần Văn Hạo", SoLuong: 30 },
          { MaSach: "LI-03", TenSach: "Vật lí 12 - Dao động và Sóng điện từ", SoTrang: 195, TacGia: "Nguyễn Thế Khôi", SoLuong: 25 },
          { MaSach: "HO-04", TenSach: "Hóa học 11 - Hóa hữu cơ căn bản", SoTrang: 160, TacGia: "Nguyễn Xuân Trường", SoLuong: 35 },
          { MaSach: "CS-05", TenSach: "Cơ sở dữ liệu quan hệ và SQL ứng dụng", SoTrang: 240, TacGia: "Đoàn Văn Ban", SoLuong: 20 }
        ]
      },
      {
        name: "MUONTRA",
        description: "Bảng theo dõi các lượt mượn trả sách",
        columns: [
          { name: "MaMuon", type: "INT", isPrimary: true, description: "Mã lượt mượn (Khóa chính)" },
          { name: "SoTheTV", type: "VARCHAR(10)", isForeign: true, refTable: "NGUOIDOC", refColumn: "SoTheTV", description: "Số thẻ độc giả (Khóa ngoài)" },
          { name: "MaSach", type: "VARCHAR(10)", isForeign: true, refTable: "SACH", refColumn: "MaSach", description: "Mã sách mượn (Khóa ngoài)" },
          { name: "NgayMuon", type: "DATE", description: "Ngày mượn sách" },
          { name: "NgayTra", type: "DATE", description: "Ngày trả sách (null nếu chưa trả)" }
        ],
        sampleData: [
          { MaMuon: 1, SoTheTV: "TV01", MaSach: "AN-01", NgayMuon: "2026-09-01", NgayTra: "2026-09-10" },
          { MaMuon: 2, SoTheTV: "TV02", MaSach: "TO-02", NgayMuon: "2026-09-05", NgayTra: "2026-09-12" },
          { MaMuon: 3, SoTheTV: "TV03", MaSach: "AN-01", NgayMuon: "2026-09-15", NgayTra: null },
          { MaMuon: 4, SoTheTV: "TV01", MaSach: "CS-05", NgayMuon: "2026-09-20", NgayTra: null },
          { MaMuon: 5, SoTheTV: "TV04", MaSach: "LI-03", NgayMuon: "2026-09-22", NgayTra: null }
        ]
      }
    ],
    initSql: `
DROP TABLE IF EXISTS MUONTRA;
DROP TABLE IF EXISTS NGUOIDOC;
DROP TABLE IF EXISTS SACH;

CREATE TABLE NGUOIDOC (
  SoTheTV STRING PRIMARY KEY,
  HoTen STRING,
  NgaySinh DATE,
  Lop STRING
);

INSERT INTO NGUOIDOC VALUES
  ('TV01', 'Nguyễn Văn An', '2008-03-15', '11A1'),
  ('TV02', 'Trần Thị Bình', '2008-07-22', '11A2'),
  ('TV03', 'Lê Hoàng Cường', '2008-01-10', '11A1'),
  ('TV04', 'Phạm Thúy Dung', '2008-11-05', '11A3'),
  ('TV05', 'Đỗ Quốc Đạt', '2008-09-18', '11A2');

CREATE TABLE SACH (
  MaSach STRING PRIMARY KEY,
  TenSach STRING,
  SoTrang INT,
  TacGia STRING,
  SoLuong INT
);

INSERT INTO SACH VALUES
  ('AN-01', 'Tin học 11 - Định hướng Tin học ứng dụng', 180, 'Hồ Sĩ Đàm', 45),
  ('TO-02', 'Toán học 12 - Giải tích nâng cao', 220, 'Trần Văn Hạo', 30),
  ('LI-03', 'Vật lí 12 - Dao động và Sóng điện từ', 195, 'Nguyễn Thế Khôi', 25),
  ('HO-04', 'Hóa học 11 - Hóa hữu cơ căn bản', 160, 'Nguyễn Xuân Trường', 35),
  ('CS-05', 'Cơ sở dữ liệu quan hệ và SQL ứng dụng', 240, 'Đoàn Văn Ban', 20);

CREATE TABLE MUONTRA (
  MaMuon INT PRIMARY KEY,
  SoTheTV STRING,
  MaSach STRING,
  NgayMuon DATE,
  NgayTra DATE
);

INSERT INTO MUONTRA VALUES
  (1, 'TV01', 'AN-01', '2026-09-01', '2026-09-10'),
  (2, 'TV02', 'TO-02', '2026-09-05', '2026-09-12'),
  (3, 'TV03', 'AN-01', '2026-09-15', NULL),
  (4, 'TV01', 'CS-05', '2026-09-20', NULL),
  (5, 'TV04', 'LI-03', '2026-09-22', NULL);
`,
    sampleQueries: [
      {
        name: "🎯 Đề thi Câu 7 (TF): Truy vấn độc giả mượn sách AN-01",
        description: "Truy vấn hiển thị thông tin học sinh mượn cuốn sách có mã AN-01 dùng phép ghép nối INNER JOIN.",
        targetQuestionId: "Q-TIN-11F-TF-08",
        query: `SELECT DISTINCT NGUOIDOC.HoTen, NGUOIDOC.SoTheTV, MUONTRA.MaSach
FROM NGUOIDOC INNER JOIN MUONTRA ON NGUOIDOC.SoTheTV = MUONTRA.SoTheTV
WHERE MUONTRA.MaSach = 'AN-01'`
      },
      {
        name: "📖 Danh sách học sinh chưa trả sách",
        description: "Tìm tất cả độc giả đang mượn sách mà chưa hoàn trả (NgayTra IS NULL).",
        query: `SELECT NGUOIDOC.HoTen, NGUOIDOC.Lop, SACH.TenSach, MUONTRA.NgayMuon
FROM NGUOIDOC
INNER JOIN MUONTRA ON NGUOIDOC.SoTheTV = MUONTRA.SoTheTV
INNER JOIN SACH ON MUONTRA.MaSach = SACH.MaSach
WHERE MUONTRA.NgayTra IS NULL`
      },
      {
        name: "📊 Đếm số lượng đầu sách trong thư viện",
        description: "Tính tổng số cuốn sách hiện có và số trang sách trung bình.",
        query: `SELECT COUNT(*) AS TongSoDauSach, SUM(SoLuong) AS TongBanSach, AVG(SoTrang) AS SoTrangTB
FROM SACH`
      }
    ]
  },

  // 2. Quản lý Học sinh & Tuyển sinh THPT
  {
    id: "db-hoc-sinh",
    name: "🎓 Quản lý Tuyển sinh & Điểm THPT",
    icon: "GraduationCap",
    description: "CSDL tuyển sinh vào lớp 10 hoặc tốt nghiệp THPT với bảng điểm và kết quả xét tuyển.",
    tables: [
      {
        name: "DiemTHPT",
        description: "Bảng điểm thi và kết quả tốt nghiệp của các thí sinh",
        columns: [
          { name: "SoBaoDanh", type: "VARCHAR(20)", isPrimary: true, description: "Số báo danh của thí sinh (Khóa chính)" },
          { name: "HoTen", type: "VARCHAR(50)", description: "Họ và tên thí sinh" },
          { name: "DiemToan", type: "FLOAT", description: "Điểm môn Toán" },
          { name: "DiemLi", type: "FLOAT", description: "Điểm môn Vật lí" },
          { name: "DiemHoa", type: "FLOAT", description: "Điểm môn Hóa học" },
          { name: "TongDiem", type: "FLOAT", description: "Tổng điểm xét tuyển" },
          { name: "KetQua", type: "VARCHAR(10)", description: "Kết quả: 'Đỗ' hoặc 'TRƯỢT'" }
        ],
        sampleData: [
          { SoBaoDanh: "260001", HoTen: "Phan Thúy Anh", DiemToan: 8.5, DiemLi: 7.5, DiemHoa: 8.0, TongDiem: 24.0, KetQua: "Đỗ" },
          { SoBaoDanh: "260002", HoTen: "Nguyễn Hải Đăng", DiemToan: 9.0, DiemLi: 8.5, DiemHoa: 9.0, TongDiem: 26.5, KetQua: "Đỗ" },
          { SoBaoDanh: "260003", HoTen: "Lê Minh Khôi", DiemToan: 4.5, DiemLi: 4.0, DiemHoa: 5.0, TongDiem: 13.5, KetQua: "TRƯỢT" },
          { SoBaoDanh: "260004", HoTen: "Vũ Mai Phương", DiemToan: 7.0, DiemLi: 7.5, DiemHoa: 6.5, TongDiem: 21.0, KetQua: "Đỗ" },
          { SoBaoDanh: "260005", HoTen: "Đặng Gia Huy", DiemToan: 3.5, DiemLi: 4.5, DiemHoa: 4.0, TongDiem: 12.0, KetQua: "TRƯỢT" },
          { SoBaoDanh: "260006", HoTen: "Trần Bảo Ngọc", DiemToan: 8.0, DiemLi: 8.0, DiemHoa: 8.5, TongDiem: 24.5, KetQua: "Đỗ" }
        ]
      }
    ],
    initSql: `
DROP TABLE IF EXISTS DiemTHPT;

CREATE TABLE DiemTHPT (
  SoBaoDanh STRING PRIMARY KEY,
  HoTen STRING,
  DiemToan FLOAT,
  DiemLi FLOAT,
  DiemHoa FLOAT,
  TongDiem FLOAT,
  KetQua STRING
);

INSERT INTO DiemTHPT VALUES
  ('260001', 'Phan Thúy Anh', 8.5, 7.5, 8.0, 24.0, 'Đỗ'),
  ('260002', 'Nguyễn Hải Đăng', 9.0, 8.5, 9.0, 26.5, 'Đỗ'),
  ('260003', 'Lê Minh Khôi', 4.5, 4.0, 5.0, 13.5, 'TRƯỢT'),
  ('260004', 'Vũ Mai Phương', 7.0, 7.5, 6.5, 21.0, 'Đỗ'),
  ('260005', 'Đặng Gia Huy', 3.5, 4.5, 4.0, 12.0, 'TRƯỢT'),
  ('260006', 'Trần Bảo Ngọc', 8.0, 8.0, 8.5, 24.5, 'Đỗ');
`,
    sampleQueries: [
      {
        name: "🎯 Đề thi Câu 66 (MC): Đếm số thí sinh có kết quả 'Đỗ'",
        description: "Sử dụng hàm COUNT() kết hợp mệnh đề WHERE để đếm số lượng thí sinh trúng tuyển.",
        targetQuestionId: "Q-TIN-11F-MC-66",
        query: `SELECT count(KetQua) AS SoLuongThiSinhDo
FROM DiemTHPT
WHERE KetQua = 'Đỗ'`
      },
      {
        name: "🌟 Thí sinh xuất sắc (Tổng điểm >= 24.0)",
        description: "Lọc danh sách các bạn đạt loại Giỏi được sắp xếp theo tổng điểm giảm dần.",
        query: `SELECT SoBaoDanh, HoTen, DiemToan, DiemLi, DiemHoa, TongDiem
FROM DiemTHPT
WHERE TongDiem >= 24.0
ORDER BY TongDiem DESC`
      }
    ]
  },

  // 3. Quản lý Nhân sự & Dự án
  {
    id: "db-nhan-su",
    name: "💼 Quản lý Nhân sự & Dự án",
    icon: "Briefcase",
    description: "CSDL công ty công nghệ quản lý thông tin nhân viên, dự án và sự phân công công việc.",
    tables: [
      {
        name: "NHANVIEN",
        description: "Bảng lưu trữ hồ sơ nhân viên trong công ty",
        columns: [
          { name: "MaNV", type: "INT", isPrimary: true, description: "Mã nhân viên (Khóa chính)" },
          { name: "HoTen", type: "VARCHAR(50)", description: "Họ và tên nhân viên" },
          { name: "GioiTinh", type: "VARCHAR(10)", description: "Giới tính" },
          { name: "NgaySinh", type: "DATE", description: "Ngày sinh" },
          { name: "Luong", type: "INT", description: "Mức lương cơ bản (VNĐ)" }
        ],
        sampleData: [
          { MaNV: 101, HoTen: "Lê Quốc Bảo", GioiTinh: "Nam", NgaySinh: "1995-04-12", Luong: 18000000 },
          { MaNV: 102, HoTen: "Ngô Thanh Thảo", GioiTinh: "Nữ", NgaySinh: "1998-08-25", Luong: 15000000 },
          { MaNV: 103, HoTen: "Trịnh Hoài Nam", GioiTinh: "Nam", NgaySinh: "1992-12-03", Luong: 22000000 },
          { MaNV: 104, HoTen: "Hoàng Yến Nhi", GioiTinh: "Nữ", NgaySinh: "2000-02-14", Luong: 12000000 }
        ]
      },
      {
        name: "DUAN",
        description: "Bảng danh mục các dự án đang triển khai",
        columns: [
          { name: "MaDA", type: "INT", isPrimary: true, description: "Mã dự án (Khóa chính)" },
          { name: "TenDA", type: "VARCHAR(100)", description: "Tên dự án phần mềm / chuyển đổi số" },
          { name: "BatDau", type: "DATE", description: "Ngày bắt đầu" },
          { name: "KetThuc", type: "DATE", description: "Ngày dự kiến hoàn thành" }
        ],
        sampleData: [
          { MaDA: 1, TenDA: "Chuyển đổi số hồ sơ y tế bệnh viện", BatDau: "2026-01-01", KetThuc: "2026-12-31" },
          { MaDA: 2, TenDA: "Hệ thống quản lý học tập trực tuyến LMS", BatDau: "2026-03-15", KetThuc: "2026-09-30" },
          { MaDA: 3, TenDA: "Ứng dụng di động tra cứu xe buýt thông minh", BatDau: "2026-06-01", KetThuc: "2026-11-30" }
        ]
      },
      {
        name: "THAMGIA",
        description: "Bảng liên kết phân công nhân sự vào các dự án",
        columns: [
          { name: "MaDA", type: "INT", isForeign: true, refTable: "DUAN", refColumn: "MaDA", description: "Mã dự án" },
          { name: "MaNV", type: "INT", isForeign: true, refTable: "NHANVIEN", refColumn: "MaNV", description: "Mã nhân viên" },
          { name: "ViTri", type: "VARCHAR(50)", description: "Vị trí phụ trách trong dự án" }
        ],
        sampleData: [
          { MaDA: 1, MaNV: 101, ViTri: "Trưởng nhóm kỹ thuật (Tech Lead)" },
          { MaDA: 1, MaNV: 102, ViTri: "Lập trình viên giao diện (Frontend)" },
          { MaDA: 2, MaNV: 103, ViTri: "Quản trị cơ sở dữ liệu (DBA)" },
          { MaDA: 2, MaNV: 101, ViTri: "Cố vấn kiến trúc hệ thống" },
          { MaDA: 3, MaNV: 104, ViTri: "Kiểm thử viên phần mềm (QA/Tester)" }
        ]
      }
    ],
    initSql: `
DROP TABLE IF EXISTS THAMGIA;
DROP TABLE IF EXISTS NHANVIEN;
DROP TABLE IF EXISTS DUAN;

CREATE TABLE NHANVIEN (
  MaNV INT PRIMARY KEY,
  HoTen STRING,
  GioiTinh STRING,
  NgaySinh DATE,
  Luong INT
);

INSERT INTO NHANVIEN VALUES
  (101, 'Lê Quốc Bảo', 'Nam', '1995-04-12', 18000000),
  (102, 'Ngô Thanh Thảo', 'Nữ', '1998-08-25', 15000000),
  (103, 'Trịnh Hoài Nam', 'Nam', '1992-12-03', 22000000),
  (104, 'Hoàng Yến Nhi', 'Nữ', '2000-02-14', 12000000);

CREATE TABLE DUAN (
  MaDA INT PRIMARY KEY,
  TenDA STRING,
  BatDau DATE,
  KetThuc DATE
);

INSERT INTO DUAN VALUES
  (1, 'Chuyển đổi số hồ sơ y tế bệnh viện', '2026-01-01', '2026-12-31'),
  (2, 'Hệ thống quản lý học tập trực tuyến LMS', '2026-03-15', '2026-09-30'),
  (3, 'Ứng dụng di động tra cứu xe buýt thông minh', '2026-06-01', '2026-11-30');

CREATE TABLE THAMGIA (
  MaDA INT,
  MaNV INT,
  ViTri STRING
);

INSERT INTO THAMGIA VALUES
  (1, 101, 'Trưởng nhóm kỹ thuật (Tech Lead)'),
  (1, 102, 'Lập trình viên giao diện (Frontend)'),
  (2, 103, 'Quản trị cơ sở dữ liệu (DBA)'),
  (2, 101, 'Cố vấn kiến trúc hệ thống'),
  (3, 104, 'Kiểm thử viên phần mềm (QA/Tester)');
`,
    sampleQueries: [
      {
        name: "🎯 Đề thi Câu 11 (TF): Nhân viên trong dự án có mã số 1",
        description: "Truy vấn liệt kê họ tên các nhân viên và vị trí của họ trong dự án số 1 bằng INNER JOIN.",
        targetQuestionId: "Q-TIN-11F-TF-12",
        query: `SELECT NHANVIEN.HoTen, THAMGIA.ViTri
FROM NHANVIEN INNER JOIN THAMGIA ON NHANVIEN.MaNV = THAMGIA.MaNV
WHERE THAMGIA.MaDA = 1`
      },
      {
        name: "👥 Đếm số nhân sự tham gia từng dự án",
        description: "Sử dụng GROUP BY và COUNT() để xem mỗi dự án có bao nhiêu nhân viên phụ trách.",
        query: `SELECT DUAN.TenDA, COUNT(THAMGIA.MaNV) AS SoNhanVien
FROM DUAN INNER JOIN THAMGIA ON DUAN.MaDA = THAMGIA.MaDA
GROUP BY DUAN.TenDA`
      }
    ]
  },

  // 4. Quản lý Hiệu thuốc
  {
    id: "db-hieu-thuoc",
    name: "💊 Quản lý Hiệu thuốc & Bệnh nhân",
    icon: "Pill",
    description: "CSDL bán thuốc lưu thông tin bệnh nhân, đơn thuốc và các loại thuốc bán ra.",
    tables: [
      {
        name: "BENHNHAN",
        description: "Bảng lưu thông tin bệnh nhân",
        columns: [
          { name: "MaBN", type: "VARCHAR(10)", isPrimary: true, description: "Mã bệnh nhân (Khóa chính)" },
          { name: "TenBN", type: "VARCHAR(50)", description: "Tên bệnh nhân" },
          { name: "DiaChi", type: "VARCHAR(100)", description: "Địa chỉ" }
        ],
        sampleData: [
          { MaBN: "BN01", TenBN: "Nguyễn Văn Hùng", DiaChi: "Quận 1, TP.HCM" },
          { MaBN: "BN02", TenBN: "Trần Minh Tâm", DiaChi: "TP. Cao Lãnh, Đồng Tháp" },
          { MaBN: "BN03", TenBN: "Lê Tuyết Mai", DiaChi: "Quận Hoàn Kiếm, Hà Nội" }
        ]
      },
      {
        name: "HOADON",
        description: "Bảng lưu thông tin hóa đơn bán thuốc",
        columns: [
          { name: "MaHD", type: "VARCHAR(10)", isPrimary: true, description: "Mã hóa đơn" },
          { name: "MaBN", type: "VARCHAR(10)", isForeign: true, refTable: "BENHNHAN", refColumn: "MaBN", description: "Mã bệnh nhân" },
          { name: "NgayBan", type: "DATE", description: "Ngày bán thuốc" }
        ],
        sampleData: [
          { MaHD: "HD01", MaBN: "BN01", NgayBan: "2026-09-20" },
          { MaHD: "HD02", MaBN: "BN02", NgayBan: "2026-09-21" },
          { MaHD: "HD03", MaBN: "BN01", NgayBan: "2026-09-22" }
        ]
      },
      {
        name: "THUOCBAN",
        description: "Bảng chi tiết các loại thuốc trong hóa đơn",
        columns: [
          { name: "MaHD", type: "VARCHAR(10)", isForeign: true, refTable: "HOADON", refColumn: "MaHD", description: "Mã hóa đơn" },
          { name: "TenThuoc", type: "VARCHAR(50)", description: "Tên thuốc" },
          { name: "SoLuong", type: "INT", description: "Số lượng bán" },
          { name: "DonGia", type: "INT", description: "Đơn giá (VNĐ)" },
          { name: "ThanhTien", type: "INT", description: "Thành tiền (VNĐ)" }
        ],
        sampleData: [
          { MaHD: "HD01", TenThuoc: "Paracetamol 500mg", SoLuong: 20, DonGia: 2000, ThanhTien: 40000 },
          { MaHD: "HD01", TenThuoc: "Vitamin C 1000mg", SoLuong: 10, DonGia: 5000, ThanhTien: 50000 },
          { MaHD: "HD02", TenThuoc: "Amoxicillin 500mg", SoLuong: 14, DonGia: 6000, ThanhTien: 84000 },
          { MaHD: "HD03", TenThuoc: "Panadol Extra", SoLuong: 10, DonGia: 3500, ThanhTien: 35000 }
        ]
      }
    ],
    initSql: `
DROP TABLE IF EXISTS THUOCBAN;
DROP TABLE IF EXISTS HOADON;
DROP TABLE IF EXISTS BENHNHAN;

CREATE TABLE BENHNHAN (
  MaBN STRING PRIMARY KEY,
  TenBN STRING,
  DiaChi STRING
);

INSERT INTO BENHNHAN VALUES
  ('BN01', 'Nguyễn Văn Hùng', 'Quận 1, TP.HCM'),
  ('BN02', 'Trần Minh Tâm', 'TP. Cao Lãnh, Đồng Tháp'),
  ('BN03', 'Lê Tuyết Mai', 'Quận Hoàn Kiếm, Hà Nội');

CREATE TABLE HOADON (
  MaHD STRING PRIMARY KEY,
  MaBN STRING,
  NgayBan DATE
);

INSERT INTO HOADON VALUES
  ('HD01', 'BN01', '2026-09-20'),
  ('HD02', 'BN02', '2026-09-21'),
  ('HD03', 'BN01', '2026-09-22');

CREATE TABLE THUOCBAN (
  MaHD STRING,
  TenThuoc STRING,
  SoLuong INT,
  DonGia INT,
  ThanhTien INT
);

INSERT INTO THUOCBAN VALUES
  ('HD01', 'Paracetamol 500mg', 20, 2000, 40000),
  ('HD01', 'Vitamin C 1000mg', 10, 5000, 50000),
  ('HD02', 'Amoxicillin 500mg', 14, 6000, 84000),
  ('HD03', 'Panadol Extra', 10, 3500, 35000);
`,
    sampleQueries: [
      {
        name: "🎯 Đề thi Câu 12 (TF): Danh sách thuốc bệnh nhân BN01 đã mua",
        description: "Truy vấn kết nối 3 bảng BENHNHAN, HOADON, THUOCBAN để tìm thuốc của bệnh nhân BN01.",
        targetQuestionId: "Q-TIN-11F-TF-13",
        query: `SELECT BENHNHAN.TenBN, HOADON.NgayBan, THUOCBAN.TenThuoc, THUOCBAN.SoLuong, THUOCBAN.ThanhTien
FROM BENHNHAN
INNER JOIN HOADON ON BENHNHAN.MaBN = HOADON.MaBN
INNER JOIN THUOCBAN ON HOADON.MaHD = THUOCBAN.MaHD
WHERE BENHNHAN.MaBN = 'BN01'`
      },
      {
        name: "💰 Doanh thu bán hàng theo từng ngày",
        description: "Tính tổng doanh thu bán thuốc theo từng ngày hóa đơn.",
        query: `SELECT HOADON.NgayBan, SUM(THUOCBAN.ThanhTien) AS DoanhThu
FROM HOADON INNER JOIN THUOCBAN ON HOADON.MaHD = THUOCBAN.MaHD
GROUP BY HOADON.NgayBan`
      }
    ]
  },

  // 5. Quản lý Bán hàng & Siêu thị mini
  {
    id: "db-ban-hang",
    name: "🛒 Quản lý Bán hàng & Siêu thị",
    icon: "ShoppingCart",
    description: "CSDL bán lẻ quản lý danh mục sản phẩm, khách hàng, hóa đơn thanh toán và doanh thu.",
    tables: [
      {
        name: "KHACHHANG",
        description: "Bảng lưu trữ thông tin khách hàng thân thiết",
        columns: [
          { name: "MaKH", type: "VARCHAR(10)", isPrimary: true, description: "Mã khách hàng (Khóa chính)" },
          { name: "TenKH", type: "VARCHAR(50)", description: "Họ và tên khách hàng" },
          { name: "DiaChi", type: "VARCHAR(100)", description: "Địa chỉ cư trú" },
          { name: "DienThoai", type: "VARCHAR(15)", description: "Số điện thoại liên hệ" }
        ],
        sampleData: [
          { MaKH: "KH01", TenKH: "Trần Anh Tuấn", DiaChi: "Lấp Vò, Đồng Tháp", DienThoai: "0912345678" },
          { MaKH: "KH02", TenKH: "Lê Thị Hồng", DiaChi: "Sa Đéc, Đồng Tháp", DienThoai: "0987654321" },
          { MaKH: "KH03", TenKH: "Nguyễn Văn Hậu", DiaChi: "TP. Cao Lãnh, Đồng Tháp", DienThoai: "0909123456" },
          { MaKH: "KH04", TenKH: "Võ Minh Trí", DiaChi: "Lai Vung, Đồng Tháp", DienThoai: "0933987654" }
        ]
      },
      {
        name: "MATHANG",
        description: "Bảng danh mục các mặt hàng trong siêu thị",
        columns: [
          { name: "MaMH", type: "VARCHAR(10)", isPrimary: true, description: "Mã mặt hàng (Khóa chính)" },
          { name: "TenMH", type: "VARCHAR(100)", description: "Tên mặt hàng / sản phẩm" },
          { name: "DonViTinh", type: "VARCHAR(20)", description: "Đơn vị tính (Hộp, Chai, Gói, Túi)" },
          { name: "DonGia", type: "INT", description: "Đơn giá niêm yết (VNĐ)" }
        ],
        sampleData: [
          { MaMH: "MH01", TenMH: "Sữa tươi tiệt trùng Vinamilk 1L", DonViTinh: "Hộp", DonGia: 36000 },
          { MaMH: "MH02", TenMH: "Gạo thơm ST25 Thượng hạng", DonViTinh: "Túi 5Kg", DonGia: 185000 },
          { MaMH: "MH03", TenMH: "Dầu ăn thực vật Neptune Gold 2L", DonViTinh: "Chai", DonGia: 130000 },
          { MaMH: "MH04", TenMH: "Bánh quy bơ Danisa 454g", DonViTinh: "Hộp", DonGia: 145000 },
          { MaMH: "MH05", TenMH: "Nước mắm Phú Quốc truyền thống", DonViTinh: "Chai", DonGia: 65000 }
        ]
      },
      {
        name: "HOADON",
        description: "Bảng lưu thông tin các hóa đơn mua hàng",
        columns: [
          { name: "SoHD", type: "INT", isPrimary: true, description: "Số hóa đơn (Khóa chính)" },
          { name: "MaKH", type: "VARCHAR(10)", isForeign: true, refTable: "KHACHHANG", refColumn: "MaKH", description: "Mã khách hàng mua" },
          { name: "NgayLap", type: "DATE", description: "Ngày lập hóa đơn" },
          { name: "TongTien", type: "INT", description: "Tổng tiền hóa đơn (VNĐ)" }
        ],
        sampleData: [
          { SoHD: 1001, MaKH: "KH01", NgayLap: "2026-09-10", TongTien: 221000 },
          { SoHD: 1002, MaKH: "KH02", NgayLap: "2026-09-12", TongTien: 315000 },
          { SoHD: 1003, MaKH: "KH01", NgayLap: "2026-09-15", TongTien: 185000 },
          { SoHD: 1004, MaKH: "KH03", NgayLap: "2026-09-18", TongTien: 355000 },
          { SoHD: 1005, MaKH: "KH04", NgayLap: "2026-09-20", TongTien: 145000 }
        ]
      },
      {
        name: "CHITIET_HD",
        description: "Bảng chi tiết các mặt hàng trong từng hóa đơn",
        columns: [
          { name: "SoHD", type: "INT", isForeign: true, refTable: "HOADON", refColumn: "SoHD", description: "Số hóa đơn" },
          { name: "MaMH", type: "VARCHAR(10)", isForeign: true, refTable: "MATHANG", refColumn: "MaMH", description: "Mã mặt hàng" },
          { name: "SoLuong", type: "INT", description: "Số lượng mua" },
          { name: "ThanhTien", type: "INT", description: "Thành tiền (Số lượng * Đơn giá)" }
        ],
        sampleData: [
          { SoHD: 1001, MaMH: "MH01", SoLuong: 1, ThanhTien: 36000 },
          { SoHD: 1001, MaMH: "MH02", SoLuong: 1, ThanhTien: 185000 },
          { SoHD: 1002, MaMH: "MH03", SoLuong: 1, ThanhTien: 130000 },
          { SoHD: 1002, MaMH: "MH02", SoLuong: 1, ThanhTien: 185000 },
          { SoHD: 1003, MaMH: "MH02", SoLuong: 1, ThanhTien: 185000 },
          { SoHD: 1004, MaMH: "MH04", SoLuong: 2, ThanhTien: 290000 },
          { SoHD: 1004, MaMH: "MH05", SoLuong: 1, ThanhTien: 65000 },
          { SoHD: 1005, MaMH: "MH04", SoLuong: 1, ThanhTien: 145000 }
        ]
      }
    ],
    initSql: `
DROP TABLE IF EXISTS CHITIET_HD;
DROP TABLE IF EXISTS HOADON;
DROP TABLE IF EXISTS MATHANG;
DROP TABLE IF EXISTS KHACHHANG;

CREATE TABLE KHACHHANG (
  MaKH STRING PRIMARY KEY,
  TenKH STRING,
  DiaChi STRING,
  DienThoai STRING
);

INSERT INTO KHACHHANG VALUES
  ('KH01', 'Trần Anh Tuấn', 'Lấp Vò, Đồng Tháp', '0912345678'),
  ('KH02', 'Lê Thị Hồng', 'Sa Đéc, Đồng Tháp', '0987654321'),
  ('KH03', 'Nguyễn Văn Hậu', 'TP. Cao Lãnh, Đồng Tháp', '0909123456'),
  ('KH04', 'Võ Minh Trí', 'Lai Vung, Đồng Tháp', '0933987654');

CREATE TABLE MATHANG (
  MaMH STRING PRIMARY KEY,
  TenMH STRING,
  DonViTinh STRING,
  DonGia INT
);

INSERT INTO MATHANG VALUES
  ('MH01', 'Sữa tươi tiệt trùng Vinamilk 1L', 'Hộp', 36000),
  ('MH02', 'Gạo thơm ST25 Thượng hạng', 'Túi 5Kg', 185000),
  ('MH03', 'Dầu ăn thực vật Neptune Gold 2L', 'Chai', 130000),
  ('MH04', 'Bánh quy bơ Danisa 454g', 'Hộp', 145000),
  ('MH05', 'Nước mắm Phú Quốc truyền thống', 'Chai', 65000);

CREATE TABLE HOADON (
  SoHD INT PRIMARY KEY,
  MaKH STRING,
  NgayLap DATE,
  TongTien INT
);

INSERT INTO HOADON VALUES
  (1001, 'KH01', '2026-09-10', 221000),
  (1002, 'KH02', '2026-09-12', 315000),
  (1003, 'KH01', '2026-09-15', 185000),
  (1004, 'KH03', '2026-09-18', 355000),
  (1005, 'KH04', '2026-09-20', 145000);

CREATE TABLE CHITIET_HD (
  SoHD INT,
  MaMH STRING,
  SoLuong INT,
  ThanhTien INT
);

INSERT INTO CHITIET_HD VALUES
  (1001, 'MH01', 1, 36000),
  (1001, 'MH02', 1, 185000),
  (1002, 'MH03', 1, 130000),
  (1002, 'MH02', 1, 185000),
  (1003, 'MH02', 1, 185000),
  (1004, 'MH04', 2, 290000),
  (1004, 'MH05', 1, 65000),
  (1005, 'MH04', 1, 145000);
`,
    sampleQueries: [
      {
        name: "🏷️ Mặt hàng có giá trên 100,000đ",
        description: "Truy vấn danh mục các mặt hàng có đơn giá từ 100,000đ trở lên sắp xếp giảm dần.",
        query: `SELECT MaMH, TenMH, DonGia, DonViTinh
FROM MATHANG
WHERE DonGia >= 100000
ORDER BY DonGia DESC`
      },
      {
        name: "🛍️ Danh sách khách hàng kèm tổng tiền mua sắm",
        description: "Kết nối 2 bảng KHACHHANG và HOADON để tra cứu lịch sử mua hàng của khách.",
        query: `SELECT KHACHHANG.TenKH, KHACHHANG.DienThoai, HOADON.SoHD, HOADON.NgayLap, HOADON.TongTien
FROM KHACHHANG
INNER JOIN HOADON ON KHACHHANG.MaKH = HOADON.MaKH
ORDER BY HOADON.NgayLap DESC`
      },
      {
        name: "📊 Doanh thu và số lượng bán theo từng mặt hàng",
        description: "Sử dụng hàm SUM() và GROUP BY kết hợp INNER JOIN để tính tổng doanh thu từng sản phẩm.",
        query: `SELECT MATHANG.TenMH, SUM(CHITIET_HD.SoLuong) AS TongSoLuongBan, SUM(CHITIET_HD.ThanhTien) AS TongDoanhThu
FROM MATHANG
INNER JOIN CHITIET_HD ON MATHANG.MaMH = CHITIET_HD.MaMH
GROUP BY MATHANG.TenMH
ORDER BY TongDoanhThu DESC`
      }
    ]
  },

  // 6. Quản lý Học sinh — dataset riêng cho đề thi thử 2025 (07/12/2026, việc 11).
  // Bảng HọcSinh trong Bộ 20 đề thi thử TN THPT 2025 — Đề 6 — Phần II Câu 2.
  // Lưu ý: tên bảng/cột trong đề có dấu tiếng Việt (HọcSinh, MãSố, Tuổi,
  // GiớiTính) nên câu lệnh phải đặt tên trong ngoặc vuông [ ] thì alasql
  // mới phân tích được (đã kiểm chứng bằng chạy thật: truy vấn trả về 6 dòng,
  // sắp xếp giảm dần theo tuổi 19, 18, 17, 16, 15, 14).
  {
    id: "db-hoc-sinh-thi-thu",
    name: "🎓 Quản lý Học sinh (Đề thi thử 2025)",
    icon: "GraduationCap",
    description: "Bảng HọcSinh trong đề thi thử TN THPT 2025 (Đề 6, Bộ 20) — dùng để chạy câu lệnh SELECT với điều kiện tuổi và giới tính.",
    tables: [
      {
        name: "HọcSinh",
        description: "Bảng học sinh trong đề thi thử: mã số, họ tên, tuổi, giới tính",
        columns: [
          { name: "MãSố", type: "VARCHAR(10)", isPrimary: true, description: "Mã số học sinh (Khóa chính)" },
          { name: "HọTên", type: "VARCHAR(50)", description: "Họ và tên học sinh" },
          { name: "Tuổi", type: "INT", description: "Tuổi của học sinh" },
          { name: "GiớiTính", type: "VARCHAR(10)", description: "Giới tính: 'Nam' hoặc 'Nữ'" }
        ],
        sampleData: [
          { "MãSố": "HS01", "HọTên": "Nguyễn Văn An", "Tuổi": 16, "GiớiTính": "Nam" },
          { "MãSố": "HS02", "HọTên": "Trần Thị Bình", "Tuổi": 17, "GiớiTính": "Nữ" },
          { "MãSố": "HS03", "HọTên": "Lê Hoàng Cường", "Tuổi": 14, "GiớiTính": "Nam" },
          { "MãSố": "HS04", "HọTên": "Phạm Thúy Dung", "Tuổi": 18, "GiớiTính": "Nữ" },
          { "MãSố": "HS05", "HọTên": "Đỗ Quốc Đạt", "Tuổi": 15, "GiớiTính": "Nam" },
          { "MãSố": "HS06", "HọTên": "Vũ Thu Hằng", "Tuổi": 19, "GiớiTính": "Nữ" },
          { "MãSố": "HS07", "HọTên": "Hoàng Minh Đức", "Tuổi": 18, "GiớiTính": "Nam" },
          { "MãSố": "HS08", "HọTên": "Đặng Ngọc Lan", "Tuổi": 14, "GiớiTính": "Nữ" }
        ]
      }
    ],
    initSql: `
DROP TABLE IF EXISTS [HọcSinh];

CREATE TABLE [HọcSinh] (
  [MãSố] STRING PRIMARY KEY,
  [HọTên] STRING,
  [Tuổi] INT,
  [GiớiTính] STRING
);

INSERT INTO [HọcSinh] VALUES
  ('HS01', 'Nguyễn Văn An', 16, 'Nam'),
  ('HS02', 'Trần Thị Bình', 17, 'Nữ'),
  ('HS03', 'Lê Hoàng Cường', 14, 'Nam'),
  ('HS04', 'Phạm Thúy Dung', 18, 'Nữ'),
  ('HS05', 'Đỗ Quốc Đạt', 15, 'Nam'),
  ('HS06', 'Vũ Thu Hằng', 19, 'Nữ'),
  ('HS07', 'Hoàng Minh Đức', 18, 'Nam'),
  ('HS08', 'Đặng Ngọc Lan', 14, 'Nữ');
`,
    sampleQueries: [
      {
        name: "🎯 Đề thi Câu 2 (TF): Học sinh tuổi 15–17 hoặc là nữ, xếp theo tuổi giảm dần",
        description: "Câu lệnh gốc trong đề (tên có dấu đặt trong ngoặc vuông để chạy được): chọn tất cả các cột, lọc tuổi từ 15 đến dưới 18 hoặc là nữ, sắp xếp giảm dần theo tuổi.",
        targetQuestionId: "Q-TIN-TS25-B20-D06-TF-02",
        query: `SELECT * FROM [HọcSinh] WHERE ([Tuổi] >= 15 AND [Tuổi] < 18) OR [GiớiTính] = "Nữ" ORDER BY [Tuổi] DESC`
      },
      {
        name: "👩 Danh sách nữ sinh trong bảng",
        description: "Lọc riêng các bạn nữ để đối chiếu với ý d) của câu hỏi (tất cả nữ sinh đều có trong kết quả).",
        query: `SELECT [MãSố], [HọTên], [Tuổi] FROM [HọcSinh] WHERE [GiớiTính] = 'Nữ' ORDER BY [Tuổi] DESC`
      }
    ]
  },

  // 7. Quản lý Đăng ký Khóa học Đại học — dataset riêng cho đề thi thử 2025
  // (07/12/2026, việc 11). 3 bảng SINHVIEN – KHOAHOC – DANGKY trong Bộ 10 đề
  // thi thử TN THPT 2025 — Đề 5 — Phần II Câu 2 và Đề 6 — Phần II Câu 1
  // (cùng một câu lệnh INNER JOIN, lọc điểm trên 7; đã kiểm chứng bằng chạy
  // thật: truy vấn trả về 6 dòng; điểm đúng 7.0 bị loại vì điều kiện là > 7).
  {
    id: "db-dang-ky-khoa-hoc",
    name: "🎓 Quản lý Đăng ký Khóa học Đại học",
    icon: "GraduationCap",
    description: "3 bảng SINHVIEN – KHOAHOC – DANGKY trong đề thi thử TN THPT 2025 (Đề 5 Bộ 10, Đề 6 Bộ 10) — dùng để chạy câu lệnh INNER JOIN lọc điểm trên 7.",
    tables: [
      {
        name: "SINHVIEN",
        description: "Bảng sinh viên: mã sinh viên, họ tên, giới tính, ngày sinh",
        columns: [
          { name: "MaSV", type: "VARCHAR(10)", isPrimary: true, description: "Mã sinh viên (Khóa chính)" },
          { name: "HoTen", type: "VARCHAR(50)", description: "Họ và tên sinh viên" },
          { name: "GioiTinh", type: "VARCHAR(10)", description: "Giới tính" },
          { name: "NgaySinh", type: "DATE", description: "Ngày sinh" }
        ],
        sampleData: [
          { MaSV: "SV01", HoTen: "Nguyễn Văn An", GioiTinh: "Nam", NgaySinh: "2008-03-15" },
          { MaSV: "SV02", HoTen: "Trần Thị Bình", GioiTinh: "Nữ", NgaySinh: "2008-07-22" },
          { MaSV: "SV03", HoTen: "Lê Hoàng Cường", GioiTinh: "Nam", NgaySinh: "2008-01-10" },
          { MaSV: "SV04", HoTen: "Phạm Thúy Dung", GioiTinh: "Nữ", NgaySinh: "2008-11-05" },
          { MaSV: "SV05", HoTen: "Đỗ Quốc Đạt", GioiTinh: "Nam", NgaySinh: "2008-09-18" },
          { MaSV: "SV06", HoTen: "Vũ Thu Hằng", GioiTinh: "Nữ", NgaySinh: "2008-05-30" }
        ]
      },
      {
        name: "KHOAHOC",
        description: "Bảng khóa học: mã khóa học, tên khóa học, ngày bắt đầu, ngày kết thúc",
        columns: [
          { name: "MaKH", type: "VARCHAR(10)", isPrimary: true, description: "Mã khóa học (Khóa chính)" },
          { name: "TenKH", type: "VARCHAR(100)", description: "Tên khóa học" },
          { name: "NgayBD", type: "DATE", description: "Ngày bắt đầu" },
          { name: "NgayKT", type: "DATE", description: "Ngày kết thúc" }
        ],
        sampleData: [
          { MaKH: "KH01", TenKH: "Tin học đại cương", NgayBD: "2026-09-01", NgayKT: "2026-12-15" },
          { MaKH: "KH02", TenKH: "Cơ sở dữ liệu", NgayBD: "2026-09-01", NgayKT: "2026-12-20" },
          { MaKH: "KH03", TenKH: "Lập trình Python", NgayBD: "2026-10-01", NgayKT: "2027-01-15" },
          { MaKH: "KH04", TenKH: "Mạng máy tính", NgayBD: "2026-09-15", NgayKT: "2026-12-30" }
        ]
      },
      {
        name: "DANGKY",
        description: "Bảng đăng ký (liên kết nhiều-nhiều): mã khóa học, mã sinh viên, điểm số",
        columns: [
          { name: "MaKH", type: "VARCHAR(10)", isPrimary: true, isForeign: true, refTable: "KHOAHOC", refColumn: "MaKH", description: "Mã khóa học (Khóa chính cùng MaSV)" },
          { name: "MaSV", type: "VARCHAR(10)", isPrimary: true, isForeign: true, refTable: "SINHVIEN", refColumn: "MaSV", description: "Mã sinh viên (Khóa chính cùng MaKH)" },
          { name: "Diem", type: "FLOAT", description: "Điểm số của sinh viên trong khóa học" }
        ],
        sampleData: [
          { MaKH: "KH01", MaSV: "SV01", Diem: 8.5 },
          { MaKH: "KH01", MaSV: "SV02", Diem: 9.0 },
          { MaKH: "KH02", MaSV: "SV01", Diem: 6.5 },
          { MaKH: "KH02", MaSV: "SV03", Diem: 7.5 },
          { MaKH: "KH03", MaSV: "SV02", Diem: 8.0 },
          { MaKH: "KH03", MaSV: "SV04", Diem: 5.5 },
          { MaKH: "KH04", MaSV: "SV05", Diem: 9.5 },
          { MaKH: "KH04", MaSV: "SV06", Diem: 7.0 },
          { MaKH: "KH02", MaSV: "SV06", Diem: 8.5 },
          { MaKH: "KH03", MaSV: "SV05", Diem: 6.0 }
        ]
      }
    ],
    initSql: `
DROP TABLE IF EXISTS DANGKY;
DROP TABLE IF EXISTS SINHVIEN;
DROP TABLE IF EXISTS KHOAHOC;

CREATE TABLE SINHVIEN (
  MaSV STRING PRIMARY KEY,
  HoTen STRING,
  GioiTinh STRING,
  NgaySinh DATE
);

INSERT INTO SINHVIEN VALUES
  ('SV01', 'Nguyễn Văn An', 'Nam', '2008-03-15'),
  ('SV02', 'Trần Thị Bình', 'Nữ', '2008-07-22'),
  ('SV03', 'Lê Hoàng Cường', 'Nam', '2008-01-10'),
  ('SV04', 'Phạm Thúy Dung', 'Nữ', '2008-11-05'),
  ('SV05', 'Đỗ Quốc Đạt', 'Nam', '2008-09-18'),
  ('SV06', 'Vũ Thu Hằng', 'Nữ', '2008-05-30');

CREATE TABLE KHOAHOC (
  MaKH STRING PRIMARY KEY,
  TenKH STRING,
  NgayBD DATE,
  NgayKT DATE
);

INSERT INTO KHOAHOC VALUES
  ('KH01', 'Tin học đại cương', '2026-09-01', '2026-12-15'),
  ('KH02', 'Cơ sở dữ liệu', '2026-09-01', '2026-12-20'),
  ('KH03', 'Lập trình Python', '2026-10-01', '2027-01-15'),
  ('KH04', 'Mạng máy tính', '2026-09-15', '2026-12-30');

CREATE TABLE DANGKY (
  MaKH STRING,
  MaSV STRING,
  Diem FLOAT,
  PRIMARY KEY (MaKH, MaSV)
);

INSERT INTO DANGKY VALUES
  ('KH01', 'SV01', 8.5),
  ('KH01', 'SV02', 9.0),
  ('KH02', 'SV01', 6.5),
  ('KH02', 'SV03', 7.5),
  ('KH03', 'SV02', 8.0),
  ('KH03', 'SV04', 5.5),
  ('KH04', 'SV05', 9.5),
  ('KH04', 'SV06', 7.0),
  ('KH02', 'SV06', 8.5),
  ('KH03', 'SV05', 6.0);
`,
    sampleQueries: [
      {
        name: "🎯 Đề thi Câu 2/1 (TF): Sinh viên có điểm trên 7 (INNER JOIN 3 bảng)",
        description: "Câu lệnh gốc trong đề: nối SINHVIEN – DANGKY – KHOAHOC, lọc Diem > 7, liệt kê họ tên sinh viên và tên khóa học.",
        targetQuestionId: "Q-TIN-TS25-B10-D05-TF-02",
        query: `SELECT SINHVIEN.HoTen, KHOAHOC.TenKH
FROM SINHVIEN
INNER JOIN DANGKY ON SINHVIEN.MaSV = DANGKY.MaSV
INNER JOIN KHOAHOC ON DANGKY.MaKH = KHOAHOC.MaKH
WHERE DANGKY.Diem > 7`
      },
      {
        name: "📋 Tất cả lượt đăng ký kèm điểm",
        description: "Liệt kê toàn bộ bảng đăng ký để đối chiếu: điểm đúng 7.0 bị loại vì điều kiện là lớn hơn 7.",
        query: `SELECT SINHVIEN.HoTen, KHOAHOC.TenKH, DANGKY.Diem
FROM SINHVIEN
INNER JOIN DANGKY ON SINHVIEN.MaSV = DANGKY.MaSV
INNER JOIN KHOAHOC ON DANGKY.MaKH = KHOAHOC.MaKH
ORDER BY DANGKY.Diem DESC`
      }
    ]
  }
];

export const SQL_QUESTION_EXERCISES: Record<string, SqlQuestionExercise> = {
  "Q-TIN-11F-TF-08": {
    questionId: "Q-TIN-11F-TF-08",
    datasetId: "db-thu-vien",
    title: "Câu 7 (TF): Truy vấn độc giả mượn sách AN-01",
    questionNumber: 7,
    runnableQuery: `SELECT DISTINCT NGUOIDOC.HoTen, NGUOIDOC.SoTheTV, MUONTRA.MaSach
FROM NGUOIDOC INNER JOIN MUONTRA ON NGUOIDOC.SoTheTV = MUONTRA.SoTheTV
WHERE MUONTRA.MaSach = 'AN-01'`
  },
  "Q-TIN-11F-MC-66": {
    questionId: "Q-TIN-11F-MC-66",
    datasetId: "db-hoc-sinh",
    title: "Câu 66 (MC): Đếm số thí sinh có kết quả 'Đỗ'",
    questionNumber: 66,
    runnableQuery: `SELECT count(KetQua) AS SoThiSinhDo
FROM DiemTHPT
WHERE KetQua = 'Đỗ'`
  },
  "Q-TIN-11F-TF-12": {
    questionId: "Q-TIN-11F-TF-12",
    datasetId: "db-nhan-su",
    title: "Câu 11 (TF): Nhân viên trong dự án 1",
    questionNumber: 11,
    runnableQuery: `SELECT NHANVIEN.HoTen, THAMGIA.ViTri
FROM NHANVIEN INNER JOIN THAMGIA ON NHANVIEN.MaNV = THAMGIA.MaNV
WHERE THAMGIA.MaDA = 1`
  },
  "Q-TIN-11F-TF-13": {
    questionId: "Q-TIN-11F-TF-13",
    datasetId: "db-hieu-thuoc",
    title: "Câu 12 (TF): Danh sách thuốc bệnh nhân BN01 đã mua",
    questionNumber: 12,
    runnableQuery: `SELECT BENHNHAN.TenBN, HOADON.NgayBan, THUOCBAN.TenThuoc, THUOCBAN.SoLuong, THUOCBAN.ThanhTien
FROM BENHNHAN
INNER JOIN HOADON ON BENHNHAN.MaBN = HOADON.MaBN
INNER JOIN THUOCBAN ON HOADON.MaHD = THUOCBAN.MaHD
WHERE BENHNHAN.MaBN = 'BN01'`
  },
  "Q-TIN-11F-MC-108": {
    questionId: "Q-TIN-11F-MC-108",
    datasetId: "db-hoc-sinh",
    title: "Câu 109 (MC): Chỉ định điều kiện truy vấn với WHERE",
    questionNumber: 109,
    runnableQuery: `SELECT SoBaoDanh, HoTen, DiemToan
FROM DiemTHPT
WHERE DiemToan >= 8.0`
  },
  "Q-TIN-11F-MC-109": {
    questionId: "Q-TIN-11F-MC-109",
    datasetId: "db-hieu-thuoc",
    title: "Câu 110 (MC): Tính tổng giá trị cột bằng hàm SUM()",
    questionNumber: 110,
    runnableQuery: `SELECT SUM(ThanhTien) AS TongDoanhThu
FROM THUOCBAN`
  },
  "Q-TIN-11F-MC-110": {
    questionId: "Q-TIN-11F-MC-110",
    datasetId: "db-hoc-sinh",
    title: "Câu 111 (MC): Kết hợp kết quả truy vấn với UNION",
    questionNumber: 111,
    runnableQuery: `SELECT HoTen, 'Điểm Toán cao' AS NhanXet FROM DiemTHPT WHERE DiemToan >= 8.5
UNION
SELECT HoTen, 'Điểm Hóa cao' AS NhanXet FROM DiemTHPT WHERE DiemHoa >= 8.5`
  },
  "Q-TIN-11F-MC-122": {
    questionId: "Q-TIN-11F-MC-122",
    datasetId: "db-thu-vien",
    title: "Câu 122 (MC): Nối hai bảng trong SQL bằng JOIN",
    questionNumber: 122,
    runnableQuery: `SELECT NGUOIDOC.HoTen, MUONTRA.MaSach, MUONTRA.NgayMuon
FROM NGUOIDOC
INNER JOIN MUONTRA ON NGUOIDOC.SoTheTV = MUONTRA.SoTheTV`
  },
  // Việc (11) 07/12/2026 — dataset riêng cho 3 câu thi thử 2025 (trước đây
  // chỉ trích được câu lệnh nhưng không chạy được vì CSDL mẫu thiếu bảng).
  // D06-TF-02: câu lệnh gốc trong đề dùng tên có dấu (HọcSinh, MãSố, Tuổi,
  // GiớiTính) nên runnableQuery đặt tên trong [ ] để alasql chạy được.
  "Q-TIN-TS25-B20-D06-TF-02": {
    questionId: "Q-TIN-TS25-B20-D06-TF-02",
    datasetId: "db-hoc-sinh-thi-thu",
    title: "Câu 2 (TF): Truy vấn bảng HọcSinh — tên có dấu đặt trong [ ] để SQL Studio chạy được",
    questionNumber: 2,
    runnableQuery: `SELECT * FROM [HọcSinh] WHERE ([Tuổi] >= 15 AND [Tuổi] < 18) OR [GiớiTính] = "Nữ" ORDER BY [Tuổi] DESC`
  },
  "Q-TIN-TS25-B10-D05-TF-02": {
    questionId: "Q-TIN-TS25-B10-D05-TF-02",
    datasetId: "db-dang-ky-khoa-hoc",
    title: "Câu 2 (TF): Liệt kê sinh viên có điểm trên 7 (INNER JOIN 3 bảng)",
    questionNumber: 2,
    runnableQuery: `SELECT SINHVIEN.HoTen, KHOAHOC.TenKH
FROM SINHVIEN
INNER JOIN DANGKY ON SINHVIEN.MaSV = DANGKY.MaSV
INNER JOIN KHOAHOC ON DANGKY.MaKH = KHOAHOC.MaKH
WHERE DANGKY.Diem > 7`
  },
  "Q-TIN-TS25-B10-D06-TF-01": {
    questionId: "Q-TIN-TS25-B10-D06-TF-01",
    datasetId: "db-dang-ky-khoa-hoc",
    title: "Câu 1 (TF): Liệt kê sinh viên có điểm trên 7 (INNER JOIN 3 bảng)",
    questionNumber: 1,
    runnableQuery: `SELECT SINHVIEN.HoTen, KHOAHOC.TenKH
FROM SINHVIEN
INNER JOIN DANGKY ON SINHVIEN.MaSV = DANGKY.MaSV
INNER JOIN KHOAHOC ON DANGKY.MaKH = KHOAHOC.MaKH
WHERE DANGKY.Diem > 7`
  }
};

export function getDatasetById(id: string): SqlDataset {
  return SQL_DATASETS.find((ds) => ds.id === id) || SQL_DATASETS[0];
}
