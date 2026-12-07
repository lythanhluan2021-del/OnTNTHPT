// Lớp lưu trữ của app AI or Behind.
//
// Thứ tự ưu tiên (ĐÃ ĐỔI 07/12/2026 — sang Google Apps Script, miễn phí):
//  1. Google Apps Script (biến APPS_SCRIPT_URL + APPS_SCRIPT_SECRET):
//     script chạy bằng tài khoản Google của thầy, ghi cơ sở dữ liệu thành
//     file JSON "aiorbehind_db.json" trong thư mục Drive AI or Behind và
//     ghi thêm 1 dòng mỗi lượt làm bài vào Google Sheet "Ket qua AI or
//     Behind". Không cần Service Account, không cần khóa, không tốn phí
//     Vercel KV. Code script ở apps-script/Code.gs, hướng dẫn ở
//     apps-script/HUONG-DAN.md. Đây là kho chính.
//  2. Upstash Redis / Vercel KV qua REST API — chỉ là dự phòng khi chưa
//     có Apps Script. Code THỬ TỪNG cặp biến và chỉ dùng cặp nào PING được.
//  3. File JSON data/db.json — chỉ khi không có kho nào, chạy local.
//     Trên Vercel serverless file là tạm thời theo từng instance.
//  Không bao giờ mất dữ liệu âm thầm: saveDb trả về true/false, các API nộp
//  bài trả lỗi 503 khi không lưu được, và trang quản trị luôn hiển thị trạng
//  thái kho lưu trữ thật (đang dùng backend nào, có ghi được không).

import fs from "fs";
import path from "path";
import crypto from "crypto";
import { QUESTIONS, SEED_STUDENTS, DRIVE_FOLDER_URL, compareStudentsByClass, type Question } from "./data";
import { appsScriptConfigured, loadDbFromScript, saveDbToScript, logRowToSheet, pingScript } from "./appsScript";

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

interface RedisClient { name: "upstash" | "kv"; url: string; token: string; }

function redisCandidates(): RedisClient[] {
  const out: RedisClient[] = [];
  const upUrl = process.env.UPSTASH_REDIS_REST_URL || "";
  const upTok = process.env.UPSTASH_REDIS_REST_TOKEN || "";
  if (upUrl && upTok) out.push({ name: "upstash", url: upUrl.replace(/\/$/, ""), token: upTok });
  const kvUrl = process.env.KV_REST_API_URL || "";
  const kvTok = process.env.KV_REST_API_TOKEN || "";
  if (kvUrl && kvTok && (kvUrl !== upUrl || kvTok !== upTok)) out.push({ name: "kv", url: kvUrl.replace(/\/$/, ""), token: kvTok });
  return out;
}

export function redisConfigured(): boolean {
  return redisCandidates().length > 0;
}

const REDIS_KEY = "aiorbehind:db:v1";
const DB_PATH = path.join(process.cwd(), "data", "db.json");

export function storageKind(): "apps-script" | "redis" | "file" {
  if (appsScriptConfigured()) return "apps-script";
  return redisConfigured() ? "redis" : "file";
}

let lastStorageError = "";
let lastScriptError = "";
// Cache DB đọc từ Apps Script 15 giây để 1 lượt tải trang không gọi
// script nhiều lần; saveDb luôn xóa cache này.
let scriptDbCache: { db: Db; at: number } | null = null;

function validDb(db: unknown): db is Db {
  return Boolean(
    db && typeof db === "object" &&
    Array.isArray((db as Db).students) && Array.isArray((db as Db).questions)
  );
}

async function loadDbFromAppsScript(): Promise<Db | null> {
  const now = Date.now();
  if (scriptDbCache && now - scriptDbCache.at < 15_000) return scriptDbCache.db;
  const raw = await loadDbFromScript();
  if (validDb(raw)) {
    scriptDbCache = { db: raw, at: now };
    lastScriptError = "";
    return raw;
  }
  if (raw === null) {
    // Script trả db null = chưa có file trên Drive: DB mới, sẽ ghi ở saveDb.
    lastScriptError = "";
    return null;
  }
  lastScriptError = "Apps Script trả dữ liệu không đúng định dạng.";
  return null;
}
let healthyCache: { client: RedisClient | null; at: number } | null = null;

async function pingRedis(c: RedisClient): Promise<boolean> {
  try {
    const res = await fetch(`${c.url}/ping`, {
      headers: { Authorization: `Bearer ${c.token}` },
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return false;
    const j = (await res.json()) as { result?: string };
    return j?.result === "PONG";
  } catch {
    return false;
  }
}

// Tìm cặp Redis còn sống. Kết quả được cache 60 giây để mỗi request không
// phải PING lại nhiều lần; nếu ghi thất bại thì cache sẽ bị xóa để lần sau
// thử lại từ đầu.
export async function getRedisClient(): Promise<RedisClient | null> {
  const now = Date.now();
  if (healthyCache && now - healthyCache.at < 60_000) return healthyCache.client;
  let found: RedisClient | null = null;
  for (const c of redisCandidates()) {
    if (await pingRedis(c)) { found = c; break; }
  }
  if (!found && redisCandidates().length > 0) {
    lastStorageError = "Đã cấu hình Redis nhưng không kết nối được (token/URL có thể sai). Thầy vào Vercel → Storage → Connect Store để nối kho KV thật, rồi xóa biến UPSTASH đang sai.";
  } else {
    lastStorageError = "";
  }
  healthyCache = { client: found, at: now };
  return found;
}

export interface StorageInfo { kind: "apps-script" | "redis" | "file"; backend: "apps-script" | "upstash" | "kv" | "file"; ok: boolean; error: string; }

export async function storageInfo(): Promise<StorageInfo> {
  if (appsScriptConfigured()) {
    const alive = await pingScript();
    if (alive) return { kind: "apps-script", backend: "apps-script", ok: true, error: "" };
    return { kind: "apps-script", backend: "apps-script", ok: false, error: "Apps Script không trả lời. Thầy kiểm tra lại APPS_SCRIPT_URL / APPS_SCRIPT_SECRET trên Vercel và Deploy lại Web App (xem apps-script/HUONG-DAN.md)." };
  }
  const client = await getRedisClient();
  if (client) return { kind: "redis", backend: client.name, ok: true, error: "" };
  if (redisConfigured()) return { kind: "file", backend: "file", ok: false, error: lastStorageError || "Redis đã cấu hình nhưng không kết nối được." };
  return { kind: "file", backend: "file", ok: true, error: "" };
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

async function redisGet(c: RedisClient): Promise<Db | null> {
  try {
    const res = await fetch(`${c.url}/get/${encodeURIComponent(REDIS_KEY)}`, {
      headers: { Authorization: `Bearer ${c.token}` },
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const j = (await res.json()) as { result?: string | null };
    if (!j.result) return null;
    return JSON.parse(j.result) as Db;
  } catch {
    return null;
  }
}

async function redisSet(c: RedisClient, db: Db): Promise<boolean> {
  try {
    const res = await fetch(`${c.url}/set/${encodeURIComponent(REDIS_KEY)}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${c.token}`, "Content-Type": "application/json" },
      body: JSON.stringify(JSON.stringify(db)),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) { healthyCache = null; return false; }
    return true;
  } catch {
    healthyCache = null;
    return false;
  }
}

function readFileDb(): Db | null {
  try {
    if (fs.existsSync(DB_PATH)) {
      const raw = fs.readFileSync(DB_PATH, "utf8");
      const db = JSON.parse(raw) as Db;
      if (db && Array.isArray(db.students) && Array.isArray(db.questions)) return db;
    }
  } catch { /* file hỏng -> tạo lại từ seed */ }
  return null;
}

function writeFileDb(db: Db): boolean {
  try {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf8");
    return true;
  } catch {
    return false;
  }
}

export async function loadDb(): Promise<Db> {
  if (appsScriptConfigured()) {
    const db = await loadDbFromAppsScript();
    if (db) return db;
    // Chưa có file trên Drive, hoặc script tạm không trả lời: dùng DB
    // mặc định; saveDb sẽ ghi lên Drive và báo lỗi nếu ghi không được.
    const fresh = defaultDb();
    writeFileDb(fresh);
    return fresh;
  }
  const client = await getRedisClient();
  if (client) {
    const db = await redisGet(client);
    if (db) return db;
    const fresh = defaultDb();
    const ok = await redisSet(client, fresh);
    if (ok) return fresh;
    // Redis vừa PING được nhưng ghi không được: rơi xuống file để bài làm
    // trong phiên này không mất hẳn, và saveDb sẽ báo lỗi cho người dùng.
    const fileDb = readFileDb();
    if (fileDb) return fileDb;
    writeFileDb(fresh);
    return fresh;
  }
  const fileDb = readFileDb();
  if (fileDb) return fileDb;
  const fresh = defaultDb();
  writeFileDb(fresh);
  return fresh;
}

// Ghi nối tiếp để 2 lần nộp bài cùng lúc không ghi đè mất bài của nhau.
// Trả về true khi dữ liệu đã vào kho bền vững (Apps Script khi đã cấu hình,
// Redis khi đã cấu hình, file khi chạy local không có kho nào). Trả về false
// khi kho đã cấu hình nhưng ghi không được — lúc đó caller phải báo lỗi,
// không được giả vờ là đã lưu xong.
let writeChain: Promise<boolean> = Promise.resolve(true);

export async function saveDb(db: Db): Promise<boolean> {
  const run = writeChain.then(async (): Promise<boolean> => {
    scriptDbCache = { db, at: Date.now() };
    if (appsScriptConfigured()) {
      const ok = await saveDbToScript(db);
      if (ok) return true;
      writeFileDb(db); // giữ bản sao tạm trong instance
      return false;
    }
    const client = await getRedisClient();
    if (client) {
      const ok = await redisSet(client, db);
      if (ok) return true;
      writeFileDb(db); // giữ bản sao tạm trong instance
      return false;
    }
    if (redisConfigured()) {
      writeFileDb(db);
      return false;
    }
    return writeFileDb(db);
  });
  writeChain = run.then((v) => v, () => false);
  return run;
}

export function verifyPin(db: Db, pin: string): boolean {
  if (db.adminPinHash) return hashPin(pin) === db.adminPinHash;
  // Chưa đặt PIN: dùng mã mặc định 123456. Thầy phải đổi ngay sau lần đăng nhập đầu.
  return pin === (process.env.ADMIN_PIN || "123456");
}

export function isDefaultPin(db: Db): boolean {
  return db.adminPinHash === null;
}

// Ghi 1 dòng nhật ký vào Google Sheet qua Apps Script (không chặn, không
// làm hỏng lần lưu chính). Dòng: Ngày | Họ tên | Lớp | Loại bài | Điểm |
// Tổng | % | OD yếu / Ghi chú. Chỉ họ tên + lớp + kết quả.
export async function logResultRow(
  student: Student,
  mode: string,
  score: number,
  total: number,
  note: string
): Promise<void> {
  if (!appsScriptConfigured()) return;
  const pct = total ? Math.round((score / total) * 100) : 0;
  const day = new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
  try {
    await logRowToSheet([day, student.name, student.className, mode, score, total, pct, note]);
  } catch {
    /* nhật ký Sheet là phụ, bỏ qua lỗi */
  }
}
