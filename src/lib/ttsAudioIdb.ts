/**
 * Cache âm thanh giọng đọc BỀN VỮNG trên thiết bị (IndexedDB) — kế hoạch
 * "Thanh Âm Studio" §3.4.
 *
 * Vì sao cần: cache âm thanh hiện tại chỉ có 2 tầng, cả 2 đều mất khi
 * máy chủ khởi động lạnh — Map RAM theo instance Vercel serverless, và
 * cache bền vững Redis (đang BỊ TẠM NGƯNG vì vượt băng thông tháng). Hậu
 * quả: đọc lại câu đã nghe vẫn tốn 1 lượt Gemini mới, và lần đọc đầu câu
 * mới hay thua cầu chì 6–10 giây (mạng chậm + cold start) nên giọng máy
 * đọc thay. Lưu file MP3 (~8 KB/câu) vào IndexedDB trên máy học sinh thì
 * câu nào nghe rồi, đọc lại phát ngay, 0 lượt, kể cả sau khi tắt app.
 *
 * Khóa: dùng đúng cacheKey của ttsManager (ngôn ngữ + giọng thực sự đã
 * yêu cầu + tốc độ + style vùng miền/nhịp độ + toàn bộ đề bài) nên 1 khóa
 * chỉ trỏ đúng 1 file âm thanh, không cần hạn dùng (TTL).
 *
 * An toàn: mọi thao tác đều tự nuốt lỗi và trả null/void khi thất bại
 * (chế độ ẩn danh, hết quota, trình duyệt không hỗ trợ) — cache hỏng
 * không bao giờ được làm hỏng việc đọc đề. Không chạy gì ở phía máy chủ.
 */

const DB_NAME = "sino-tts-cache";
const DB_VERSION = 1;
const STORE_NAME = "audio";
const INDEX_SAVED_AT = "bySavedAt";
// Giới hạn LRU: 400 mục ≈ 400 câu × ~8 KB ≈ 3,2 MB — đủ cho nhiều buổi
// ôn mà vẫn nhỏ so với dung lượng IndexedDB cho phép (hàng trăm MB).
const MAX_ENTRIES = 400;

export interface TtsAudioRecord {
  key: string;
  blob: Blob;
  mimeType: string;
  savedAt: number;
}

let dbPromise: Promise<IDBDatabase | null> | null = null;

function isIdbAvailable(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return typeof window.indexedDB !== "undefined";
  } catch {
    return false;
  }
}

function openDb(): Promise<IDBDatabase | null> {
  if (!isIdbAvailable()) return Promise.resolve(null);
  if (dbPromise) return dbPromise;
  dbPromise = new Promise<IDBDatabase | null>((resolve) => {
    let req: IDBOpenDBRequest;
    try {
      req = window.indexedDB.open(DB_NAME, DB_VERSION);
    } catch {
      resolve(null);
      return;
    }
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: "key" });
        store.createIndex(INDEX_SAVED_AT, "savedAt");
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => resolve(null);
    req.onblocked = () => resolve(null);
  });
  return dbPromise;
}

function requestToPromise<T>(req: IDBRequest<T>): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

/** Đọc 1 file âm thanh đã lưu theo khóa cache. Lỗi -> null (coi như trượt). */
export async function getAudio(
  key: string
): Promise<{ blob: Blob; mimeType: string } | null> {
  try {
    const db = await openDb();
    if (!db) return null;
    const rec = await requestToPromise<TtsAudioRecord | undefined>(
      db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).get(key)
    );
    if (!rec || !rec.blob) return null;
    return { blob: rec.blob, mimeType: rec.mimeType || "audio/mpeg" };
  } catch {
    return null;
  }
}

/** Lưu 1 file âm thanh theo khóa cache (ghi đè khóa cũ nếu có). Lỗi -> no-op. */
export async function putAudio(
  key: string,
  blob: Blob,
  mimeType: string
): Promise<void> {
  try {
    const db = await openDb();
    if (!db || !blob || blob.size === 0) return;
    const record: TtsAudioRecord = {
      key,
      blob,
      mimeType: mimeType || blob.type || "audio/mpeg",
      savedAt: Date.now(),
    };
    await new Promise<void>((resolve) => {
      let tx: IDBTransaction;
      try {
        tx = db.transaction(STORE_NAME, "readwrite");
      } catch {
        resolve();
        return;
      }
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(record);
      // resolve ở cả 3 đường để không kẹt khi 1 đường không bắn (vd put
      // xong nhưng tx.oncomplete không chạy trên 1 số trình duyệt cũ).
      req.onsuccess = () => resolve();
      req.onerror = () => resolve();
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
      tx.onabort = () => resolve();
    });
    // Dọn LRU: quá giới hạn thì xóa mục cũ nhất (theo savedAt).
    await evictOldest(db).catch(() => {});
  } catch {
    // Cache lỗi không được làm hỏng việc đọc đề.
  }
}

async function evictOldest(db: IDBDatabase): Promise<void> {
  const count = await requestToPromise<number>(
    db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).count()
  ).catch(() => 0);
  if (count <= MAX_ENTRIES) return;
  const excess = count - MAX_ENTRIES;
  await new Promise<void>((resolve) => {
    let tx: IDBTransaction;
    try {
      tx = db.transaction(STORE_NAME, "readwrite");
    } catch {
      resolve();
      return;
    }
    const index = tx.objectStore(STORE_NAME).index(INDEX_SAVED_AT);
    let deleted = 0;
    const cursorReq = index.openCursor();
    cursorReq.onsuccess = () => {
      const cursor = cursorReq.result;
      if (!cursor || deleted >= excess) {
        resolve();
        return;
      }
      cursor.delete();
      deleted += 1;
      cursor.continue();
    };
    cursorReq.onerror = () => resolve();
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
    tx.onabort = () => resolve();
  });
}
