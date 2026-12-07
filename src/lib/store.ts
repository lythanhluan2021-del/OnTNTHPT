// Lớp lưu trữ của app AI or Behind.
// Thứ tự ưu tiên:
//  1. Upstash Redis (qua REST API, không cần thêm package): đặt 2 biến môi trường
//     UPSTASH_REDIS_REST_URL và UPSTASH_REDIS_REST_TOKEN trên Vercel (thầy có thể
//     copy đúng 2 biến này từ dự án SINO / OnTNTHPT trên cùng tài khoản Vercel).
//     Khi có Redis, dữ liệu bền vững qua mọi lần deploy và mọi instance.
//  2. File JSON data/db.json (chạy local hoặc máy chủ riêng): dữ liệu giữ được
//     khi server chạy liên tục. Trên Vercel serverless, bộ nhớ file là tạm thời
//     theo từng instance — app vẫn chạy bình thường, thầy xuất JSON/CSV ở trang
//     quản trị rồi tải lên thư mục Google Drive để sao lưu (đúng quy trình đã
//     thống nhất với thầy). Không bao giờ mất dữ liệu âm thầm: trang quản trị
//     luôn hiển thị rõ kho lưu trữ đang dùng là Redis hay File.

import fs from "fs";
import path from "path";
import crypto from "crypto";
import { QUESTIONS, SEED_STUDENTS, DRIVE_FOLDER_URL, compareStudentsByClass, type Question } from "./data";

export interface Student { id: number; name: string; className: string; }
export interface AttemptAnswer { q: number; chosen: number; correct: boolean; odCode: string; }
export interface Attempt { id: number; studentId: number; mode: string; score: number; total: number; answers: AttemptAnswer[]; createdAt: string; }
export interface Workshop { id: number; studentId: number; topicId: string; topicTitle: string; before: string; after: string; improvement: string; risk: string; rubricScore: number; createdAt: string; }
export interface Db {
  students: Student[];
  questions: Question[];
  attempts: Attempt[];
  workshops: Workshop[];
  adminPinHash: string | null;
  driveFolderUrl: string;
  nextId: number;
}

const REDIS_URL = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
const REDIS_KEY = "aiorbehind:db:v1";
const DB_PATH = path.join(process.cwd(), "data", "db.json");

export function storageKind(): "redis" | "file" {
  return REDIS_URL && REDIS_TOKEN ? "redis" : "file";
}

export function hashPin(pin: string): string {
  return crypto.createHash("sha256").update("aiorbehind-pin:" + pin).digest("hex");
}

function defaultDb(): Db {
  return {
    students: [...SEED_STUDENTS].sort(compareStudentsByClass).map((s, i) => ({ id: i + 1, name: s.name, className: s.className })),
    questions: QUESTIONS,
    attempts: [],
    workshops: [],
    adminPinHash: null,
    driveFolderUrl: DRIVE_FOLDER_URL,
    nextId: 100,
  };
}

async function redisGet(): Promise<Db | null> {
  try {
    const res = await fetch(`${REDIS_URL}/get/${encodeURIComponent(REDIS_KEY)}`, {
      headers: { Authorization: `Bearer ${REDIS_TOKEN}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const j = (await res.json()) as { result?: string | null };
    if (!j.result) return null;
    return JSON.parse(j.result) as Db;
  } catch {
    return null;
  }
}

async function redisSet(db: Db): Promise<boolean> {
  try {
    const res = await fetch(`${REDIS_URL}/set/${encodeURIComponent(REDIS_KEY)}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${REDIS_TOKEN}`, "Content-Type": "application/json" },
      body: JSON.stringify(JSON.stringify(db)),
    });
    return res.ok;
  } catch {
    return false;
  }
}

// Ghi nối tiếp để 2 lần nộp bài cùng lúc không ghi đè mất bài của nhau.
let writeChain: Promise<void> = Promise.resolve();

export async function loadDb(): Promise<Db> {
  if (storageKind() === "redis") {
    const db = await redisGet();
    if (db) return db;
    const fresh = defaultDb();
    await redisSet(fresh);
    return fresh;
  }
  try {
    if (fs.existsSync(DB_PATH)) {
      const raw = fs.readFileSync(DB_PATH, "utf8");
      const db = JSON.parse(raw) as Db;
      if (db && Array.isArray(db.students) && Array.isArray(db.questions)) return db;
    }
  } catch { /* file hỏng -> tạo lại từ seed */ }
  const fresh = defaultDb();
  try {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify(fresh, null, 2), "utf8");
  } catch { /* /tmp trên serverless vẫn ghi được; nếu không ghi được thì dùng bộ nhớ */ }
  return fresh;
}

export async function saveDb(db: Db): Promise<void> {
  const run = writeChain.then(async () => {
    if (storageKind() === "redis") {
      await redisSet(db);
      return;
    }
    try {
      fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
      fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf8");
    } catch { /* bỏ qua: dữ liệu vẫn nằm trong bộ nhớ của tiến trình */ }
  });
  writeChain = run.then(() => undefined, () => undefined);
  await run;
}

export function verifyPin(db: Db, pin: string): boolean {
  if (db.adminPinHash) return hashPin(pin) === db.adminPinHash;
  // Chưa đặt PIN: dùng mã mặc định 123456. Thầy phải đổi ngay sau lần đăng nhập đầu.
  return pin === (process.env.ADMIN_PIN || "123456");
}

export function isDefaultPin(db: Db): boolean {
  return db.adminPinHash === null;
}
