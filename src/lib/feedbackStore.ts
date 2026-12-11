import { GoogleDriveStorage } from "@/lib/db/googleDriveStorage";

// Góp ý / báo lỗi câu hỏi (phương án D mốc 2, thầy chốt 11/12/2026):
// học sinh bấm 🚩 trên thanh mỏng màn luyện để báo sai đáp án / sai đề /
// hình lỗi / khác. Lưu bền vào file ontn_feedback.json trong thư mục Drive
// SINO bằng Service Account sẵn có (không cần sửa Apps Script); trang quản
// trị xem + đánh dấu đã xử lý ở mốc 3. Chỉ lưu mã HS + tên đăng nhập + nội
// dung góp ý — không CCCD, ngày sinh, SĐT, email.

export type FeedbackType = "wrong_answer" | "wrong_question" | "image_error" | "other";

export interface FeedbackEntry {
  id: string;
  createdAt: number;
  type: FeedbackType;
  note: string;
  questionId: string;
  topicId?: string;
  topicName?: string;
  subjectName?: string;
  studentId: string;
  username: string;
  role: string;
  handled: boolean;
  handledAt?: number;
  /** Ghi chú cách xử lý khi rà soát tự động hoặc thầy xử lý tay. */
  resolution?: string;
}

const FEEDBACK_FILE_NAME = "ontn_feedback.json";

// Hàng đợi ghi trong cùng instance: đọc-sửa-ghi nối tiếp nhau để hai góp ý
// gửi cùng lúc không ghi đè mất nhau (quy mô lớp học, đủ an toàn).
let writeQueue: Promise<unknown> = Promise.resolve();

function enqueue<T>(job: () => Promise<T>): Promise<T> {
  const result = writeQueue.then(job, job);
  writeQueue = result.catch(() => undefined);
  return result;
}

export async function loadFeedback(): Promise<FeedbackEntry[]> {
  const token = await GoogleDriveStorage.getAccessToken();
  if (!token) throw new Error("Drive storage not configured");
  const data = await GoogleDriveStorage.readJsonFileStrict<FeedbackEntry[]>(
    token,
    FEEDBACK_FILE_NAME
  );
  return Array.isArray(data) ? data : [];
}

export async function appendFeedback(
  entry: Omit<FeedbackEntry, "id" | "createdAt" | "handled">
): Promise<FeedbackEntry> {
  return enqueue(async () => {
    const token = await GoogleDriveStorage.getAccessToken();
    if (!token) throw new Error("Drive storage not configured");
    const current =
      (await GoogleDriveStorage.readJsonFileStrict<FeedbackEntry[]>(
        token,
        FEEDBACK_FILE_NAME
      )) || [];
    const full: FeedbackEntry = {
      ...entry,
      id: `fb-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      createdAt: Date.now(),
      handled: false,
    };
    const next = [...current, full].slice(-2000);
    await GoogleDriveStorage.writeJsonFile(token, FEEDBACK_FILE_NAME, next);
    return full;
  });
}

export async function setFeedbackHandled(
  id: string,
  handled: boolean
): Promise<boolean> {
  return enqueue(async () => {
    const token = await GoogleDriveStorage.getAccessToken();
    if (!token) return false;
    const current =
      (await GoogleDriveStorage.readJsonFileStrict<FeedbackEntry[]>(
        token,
        FEEDBACK_FILE_NAME
      )) || [];
    let found = false;
    const next = current.map((e) => {
      if (e.id !== id) return e;
      found = true;
      return { ...e, handled, handledAt: handled ? Date.now() : undefined, resolution: handled ? e.resolution : undefined };
    });
    if (!found) return false;
    await GoogleDriveStorage.writeJsonFile(token, FEEDBACK_FILE_NAME, next);
    return true;
  });
}
