import { Question, Subject, Topic } from "../types";

/**
 * Tự động chuẩn hóa đường dẫn Google Sheets
 * Chuyển đổi link chia sẻ / xem thông thường thành link xuất CSV trực tiếp.
 *
 * CHỐNG SSRF (M17, 06/12/2026): chỉ chấp nhận link Google Sheets thật trên
 * 2 host `docs.google.com` / `drive.google.com`, bắt buộc https. Mọi URL
 * khác (kể cả URL nội bộ/metadata như 169.254.169.254, localhost, file://)
 * trả về null để route từ chối — KHÔNG bao giờ fetch nguyên trạng URL lạ
 * phía máy chủ như trước đây.
 */
const ALLOWED_SHEET_HOSTS = new Set(["docs.google.com", "drive.google.com"]);

export function normalizeGoogleSheetUrl(url: string): string | null {
  const trimmed = url.trim();
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }
  if (parsed.protocol !== "https:" || !ALLOWED_SHEET_HOSTS.has(parsed.hostname)) {
    return null;
  }

  // Trường hợp 1: Link xem/sửa thông thường: https://docs.google.com/spreadsheets/d/<ID>/edit...
  const match = parsed.pathname.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (match && !parsed.pathname.includes("/d/e/")) {
    const sheetId = match[1];
    const gid = parsed.searchParams.get("gid") || parsed.hash.match(/gid=([0-9]+)/)?.[1] || "";
    return `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv${gid ? `&gid=${gid}` : ""}`;
  }

  // Trường hợp 2: Link xuất bản: https://docs.google.com/spreadsheets/d/e/<ID>/pubhtml
  // hoặc /pub?output=csv — chuẩn hóa về /pub?output=csv (giữ gid nếu có).
  const pubMatch = parsed.pathname.match(/\/spreadsheets\/d\/e\/([a-zA-Z0-9-_]+)\/pub(html)?$/);
  if (pubMatch) {
    const gid = parsed.searchParams.get("gid") || "";
    return `https://docs.google.com/spreadsheets/d/e/${pubMatch[1]}/pub?output=csv${gid ? `&gid=${gid}` : ""}`;
  }

  // Mọi dạng link khác (kể cả link drive.google.com/file/d/... — không phải
  // Sheets CSV) đều từ chối thay vì fetch nguyên trạng.
  return null;
}

/**
 * Phân tích dòng CSV xử lý được dấu ngoặc kép và dấu phẩy bên trong dữ liệu
 */
function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let insideQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (insideQuotes && line[i + 1] === '"') {
        current += '"';
        i++; // Bỏ qua escape double quotes
      } else {
        insideQuotes = !insideQuotes;
      }
    } else if (char === "," && !insideQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

/**
 * Xử lý dữ liệu CSV từ Google Sheets của giáo viên
 */
export function parseGoogleSheetData(csvContent: string): {
  questions: Question[];
  topics: Topic[];
  subjects: Subject[];
} {
  const lines = csvContent.trim().split(/\r?\n/);
  if (lines.length <= 1) {
    throw new Error("Tệp Google Sheets trống hoặc không đúng định dạng!");
  }

  const questions: Question[] = [];
  const topicMap = new Map<string, Topic>();
  const subjectMap = new Map<string, Subject>();

  // Bỏ qua dòng tiêu đề (Header)
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    const cols = line.includes("\t")
      ? line.split("\t").map((c) => c.replace(/^["']|["']$/g, "").trim())
      : parseCsvLine(line).map((c) => c.replace(/^["']|["']$/g, "").trim());

    if (cols.length < 8) continue;

    const [
      id,
      subjectId,
      subjectName,
      chapterName,
      topicId,
      topicName,
      difficulty,
      content,
      optA,
      optB,
      optC,
      optD,
      correctAnswer,
      hint1,
      hint2,
      hint3,
      explanation,
    ] = cols;

    if (!id || !content || !optA || !optB || !correctAnswer) continue;

    const sId = subjectId || "tin-hoc-12";
    const sName = subjectName || "Tin học 12";
    const tId = topicId || "chu-de-tong-hop";
    const tName = topicName || "Chuyên đề tổng hợp";
    const cName = chapterName || "Chương ôn tập chung";

    // Lưu subject
    if (!subjectMap.has(sId)) {
      subjectMap.set(sId, {
        id: sId,
        name: sName,
        icon: sId.includes("tin") ? "Laptop" : sId.includes("toan") ? "Calculator" : "BookOpen",
        topics: [],
      });
    }

    // Lưu topic
    if (!topicMap.has(tId)) {
      const newTopic: Topic = {
        id: tId,
        name: tName,
        subjectId: sId,
        chapter: cName,
        totalQuestions: 0,
      };
      topicMap.set(tId, newTopic);
    }
    const topic = topicMap.get(tId)!;
    topic.totalQuestions += 1;

    questions.push({
      id,
      subjectId: sId,
      topicId: tId,
      topicName: tName,
      chapterName: cName,
      difficulty: (difficulty as any) || "ThongHieu",
      content,
      options: [
        { id: "A", content: optA },
        { id: "B", content: optB },
        { id: "C", content: optC || "" },
        { id: "D", content: optD || "" },
      ],
      correctAnswer: (correctAnswer.toUpperCase() as any) || "A",
      hints: {
        level1_concept: hint1 || "Đọc kỹ giả thiết đề bài và định lý cốt lõi.",
        level2_formula: hint2 || "Áp dụng công thức và phương pháp trong bài học.",
        level3_steps: hint3 || "Thực hiện phép tính theo các dữ kiện đã cho.",
      },
      explanation: explanation || "",
      sourceDocTitle: "Đồng bộ từ Google Drive / Sheets của Thầy/Cô",
    });
  }

  // Gắn topics vào subjects
  const subjects = Array.from(subjectMap.values()).map((subj) => ({
    ...subj,
    topics: Array.from(topicMap.values()).filter((t) => t.subjectId === subj.id),
  }));

  if (questions.length === 0) {
    throw new Error(
      "Không tìm thấy câu hỏi hợp lệ trong bảng tính. Vui lòng kiểm tra lại cấu trúc các cột."
    );
  }

  return {
    questions,
    topics: Array.from(topicMap.values()),
    subjects,
  };
}
