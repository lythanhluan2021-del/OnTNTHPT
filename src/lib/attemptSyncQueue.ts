/**
 * Hàng đợi đồng bộ lượt làm bài từ máy học sinh lên máy chủ.
 * Vấn đề cũ (src/app/page.tsx): mỗi câu trả lời fetch 1 lần, `.catch(console.warn)`
 * rồi bỏ — rớt mạng / máy chủ chậm là mất luôn bản server, dashboard thiếu số liệu.
 * Hàng đợi này: lưu vào localStorage (sống qua reload), gửi gộp 1 request,
 * thất bại thì retry tối đa 3 lần với backoff, giao diện hiển thị "chưa đồng bộ".
 * Server đã chống trùng theo attempt.id nên gửi lại là an toàn.
 */
import type { StudentAttempt } from "@/types";

const QUEUE_KEY = "thpt_attempts_sync_queue";
const MAX_RETRIES = 3;
const RETRY_DELAYS_MS = [1000, 3000, 8000];

export type SyncQueueStatus = "idle" | "syncing" | "pending" | "failed";

interface QueuedItem {
  attempt: StudentAttempt;
  retries: number;
  nextRetryAt: number;
}

interface QueueState {
  pending: number;
  status: SyncQueueStatus;
}

type Listener = (state: QueueState) => void;

const listeners = new Set<Listener>();
let queue: QueuedItem[] = [];
let flushTimer: ReturnType<typeof setTimeout> | null = null;
let flushing = false;
let failedOnce = false;

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof localStorage !== "undefined";
}

function loadQueue(): void {
  if (!isBrowser()) return;
  try {
    const raw = localStorage.getItem(QUEUE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        queue = parsed.filter(
          (it) => it && it.attempt && typeof it.attempt.id === "string"
        );
      }
    }
  } catch {
    queue = [];
  }
}

function persistQueue(): void {
  if (!isBrowser()) return;
  try {
    if (queue.length === 0) localStorage.removeItem(QUEUE_KEY);
    else localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
  } catch {
    // Bộ nhớ trình duyệt đầy: vẫn giữ hàng đợi trong RAM để retry
  }
}

function currentState(): QueueState {
  if (queue.length === 0) return { pending: 0, status: "idle" };
  if (flushing) return { pending: queue.length, status: "syncing" };
  if (failedOnce) return { pending: queue.length, status: "failed" };
  return { pending: queue.length, status: "pending" };
}

function emit(): void {
  const state = currentState();
  listeners.forEach((fn) => {
    try {
      fn(state);
    } catch {
      // Bỏ qua lỗi listener
    }
  });
}

function scheduleFlush(delayMs: number): void {
  if (!isBrowser() || flushTimer) return;
  flushTimer = setTimeout(() => {
    flushTimer = null;
    void flushQueue();
  }, delayMs);
}

export async function flushQueue(): Promise<void> {
  if (!isBrowser() || flushing || queue.length === 0) return;
  const now = Date.now();
  const due = queue.filter((it) => it.nextRetryAt <= now);
  if (due.length === 0) {
    const nextIn = Math.min(...queue.map((it) => it.nextRetryAt)) - now;
    scheduleFlush(Math.max(0, nextIn));
    return;
  }

  flushing = true;
  emit();
  try {
    const res = await fetch("/api/student/attempts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ attempts: due.map((it) => it.attempt) }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.success) {
      throw new Error(data?.message || `Máy chủ trả mã ${res.status}`);
    }
    // Gửi thành công: bỏ các mục đã gửi khỏi hàng đợi
    const sentIds = new Set(due.map((it) => it.attempt.id));
    queue = queue.filter((it) => !sentIds.has(it.attempt.id));
    failedOnce = false;
    persistQueue();
    emit();
  } catch {
    // Thất bại: tăng số lần thử, hẹn gửi lại; quá 3 lần thì giữ lại chờ mạng
    // (không vứt bài làm của học sinh) và báo trạng thái "failed" cho UI.
    const now2 = Date.now();
    queue = queue.map((it) => {
      if (it.nextRetryAt > now) return it;
      const retries = it.retries + 1;
      if (retries >= MAX_RETRIES) {
        failedOnce = true;
        return { ...it, retries, nextRetryAt: now2 + 60_000 };
      }
      return {
        ...it,
        retries,
        nextRetryAt: now2 + RETRY_DELAYS_MS[Math.min(retries - 1, RETRY_DELAYS_MS.length - 1)],
      };
    });
    persistQueue();
    emit();
    scheduleFlush(1000);
  } finally {
    flushing = false;
    if (queue.length > 0) {
      const nextIn = Math.min(...queue.map((it) => it.nextRetryAt)) - Date.now();
      scheduleFlush(Math.max(0, nextIn));
    } else {
      emit();
    }
  }
}

export function enqueueAttempts(attempts: StudentAttempt[]): void {
  if (!isBrowser() || attempts.length === 0) return;
  const existingIds = new Set(queue.map((it) => it.attempt.id));
  const now = Date.now();
  let added = false;
  for (const attempt of attempts) {
    if (!attempt || !attempt.id || existingIds.has(attempt.id)) continue;
    existingIds.add(attempt.id);
    queue.push({ attempt, retries: 0, nextRetryAt: now });
    added = true;
  }
  if (added) {
    persistQueue();
    emit();
    void flushQueue();
  }
}

export function getSyncQueueState(): QueueState {
  return currentState();
}

export function subscribeSyncQueue(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

// Nạp hàng đợi còn dở từ lần trước + tự gửi lại khi có mạng trở lại
if (isBrowser()) {
  loadQueue();
  if (queue.length > 0) scheduleFlush(1500);
  window.addEventListener("online", () => {
    failedOnce = false;
    queue = queue.map((it) => ({ ...it, nextRetryAt: 0 }));
    void flushQueue();
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && queue.length > 0) void flushQueue();
  });
}
