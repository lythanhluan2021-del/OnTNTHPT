/**
 * Pyodide Python Runner Service
 * Manages the background Web Worker lifecycle, non-blocking code execution,
 * timeout management, and interrupt handling.
 */

export interface PythonRunResult {
  success: boolean;
  stdout: string;
  stderr: string;
  error?: string;
  errorAdvice?: string | null;
  executionTimeMs: number;
}

export type PyodideStatus = "idle" | "loading" | "ready" | "running" | "error";

type StdoutListener = (text: string) => void;
type StatusListener = (status: PyodideStatus, message?: string) => void;

class PythonRunnerService {
  private worker: Worker | null = null;
  private currentRequestId = 0;
  private status: PyodideStatus = "idle";
  private statusMessage = "";
  private stdoutListeners: Set<StdoutListener> = new Set();
  private statusListeners: Set<StatusListener> = new Set();
  private activeResolve: ((result: PythonRunResult) => void) | null = null;
  private timeoutTimer: NodeJS.Timeout | null = null;
  // Cờ riêng vì worker báo status "loading"/"ready" ghi đè "running":
  // không dựa vào this.status để biết đang chạy hay đang tải Pyodide.
  private isRunning = false;
  private engineReady = false;

  public getStatus(): { status: PyodideStatus; message: string } {
    return { status: this.status, message: this.statusMessage };
  }

  public addStdoutListener(listener: StdoutListener): () => void {
    this.stdoutListeners.add(listener);
    return () => this.stdoutListeners.delete(listener);
  }

  public addStatusListener(listener: StatusListener): () => void {
    this.statusListeners.add(listener);
    listener(this.status, this.statusMessage);
    return () => this.statusListeners.delete(listener);
  }

  private setStatus(status: PyodideStatus, message = "") {
    this.status = status;
    this.statusMessage = message;
    this.statusListeners.forEach((l) => l(status, message));
  }

  private initWorker(): Worker {
    if (this.worker) return this.worker;

    if (typeof window === "undefined" || typeof Worker === "undefined") {
      throw new Error("Trình duyệt không hỗ trợ Web Worker");
    }

    const worker = new Worker("/workers/pythonWorker.js");

    worker.onmessage = (e) => {
      const data = e.data;
      if (data.type === "status") {
        if (data.status === "ready") this.engineReady = true;
        if (data.status === "loading") this.engineReady = false;
        // Đang chạy thì giữ nhãn "running" cho giao diện, trừ khi đang tải.
        if (this.isRunning && data.status === "ready") return;
        this.setStatus(data.status, data.message);
      } else if (data.type === "stdout" || data.type === "stderr") {
        this.stdoutListeners.forEach((l) => l(data.text));
      }
    };

    worker.onerror = (err) => {
      console.error("Pyodide Worker Error:", err);
      this.setStatus("error", "Lỗi Web Worker Python: " + (err.message || "Unknown error"));
    };

    // Yêu cầu nạp Pyodide sẵn sàng
    worker.postMessage({ type: "init" });

    this.worker = worker;
    return worker;
  }

  public preload(): void {
    try {
      this.initWorker();
    } catch {
      // Ignored during SSR or unsupported
    }
  }

  // Dừng cưỡng bức worker (vòng lặp vô tận / người dùng bấm Dừng) và trả kết
  // quả thân thiện qua resolve — KHÔNG reject, vì reject làm giao diện hiện
  // "Lỗi thực thi: Chương trình đã bị người dùng dừng lại" kể cả khi nguyên
  // nhân thật là timeout (thầy gặp 14/12/2026 ở câu An Giang MC-03: code
  // đúng, kết thúc nhanh, nhưng hết giờ chờ tải/chạy lại báo như người dùng
  // tự dừng).
  private forceStop(result: PythonRunResult): void {
    if (this.timeoutTimer) {
      clearTimeout(this.timeoutTimer);
      this.timeoutTimer = null;
    }
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
    this.isRunning = false;
    this.engineReady = false;
    this.setStatus("ready", "Chương trình đã dừng.");
    const resolve = this.activeResolve;
    this.activeResolve = null;
    if (resolve) resolve(result);
    // Khởi tạo lại worker mới chạy ngầm sẵn sàng cho lần thực thi kế tiếp
    try {
      this.initWorker();
    } catch {
      // Trình duyệt không hỗ trợ Worker: lần chạy sau sẽ báo lỗi rõ ràng.
    }
  }

  public stopExecution(): void {
    if (!this.isRunning) return;
    this.forceStop({
      success: false,
      stdout: "",
      stderr: "Đã dừng chương trình theo yêu cầu của bạn.",
      errorAdvice:
        "💡 Bạn vừa bấm Dừng. Bấm Chạy code để chạy lại từ đầu.",
      executionTimeMs: 0,
    });
  }

  public async run(
    code: string,
    stdin = "",
    timeoutMs = 15000
  ): Promise<PythonRunResult> {
    const worker = this.initWorker();
    const requestId = ++this.currentRequestId;
    this.isRunning = true;
    this.setStatus(
      this.engineReady ? "running" : "loading",
      this.engineReady
        ? "Đang chạy mã Python..."
        : "Đang tải môi trường Python, chờ sẵn sàng rồi chạy..."
    );

    return new Promise<PythonRunResult>((resolve) => {
      this.activeResolve = resolve;
      const startedAt = Date.now();

      // Hết giờ: phân biệt đang tải Pyodide (mạng chậm, CDN vài MB — không
      // tính vào giờ chạy, gia hạn thêm tối đa 60 giây) với đang chạy thật
      // (vòng lặp vô tận). Trước đây timeout gọi stopExecution() reject
      // trước nên thông báo timeout không bao giờ hiện, chỉ hiện "người
      // dùng dừng lại (ngắt cưỡng bức)".
      const armTimeout = () => {
        this.timeoutTimer = setTimeout(() => {
          if (!this.engineReady && Date.now() - startedAt < 60000) {
            armTimeout();
            return;
          }
          const loading = !this.engineReady;
          this.forceStop({
            success: false,
            stdout: "",
            stderr: loading
              ? "Mạng quá chậm, chưa tải xong môi trường Python sau 60 giây. Hãy kiểm tra kết nối rồi bấm Chạy lại."
              : "Thời gian thực thi vượt quá giới hạn (15s). Có thể mã nguồn chứa vòng lặp vô tận!",
            error: loading
              ? "Timeout: Pyodide loading exceeded 60 seconds."
              : "Timeout: Execution exceeded 15 seconds.",
            errorAdvice: loading
              ? "💡 Gợi ý: Lần chạy đầu cần tải môi trường Python. Mạng yếu sẽ lâu; đợi biểu tượng báo Sẵn sàng rồi bấm Chạy code."
              : "💡 Gợi ý: Chương trình của bạn chạy quá 15 giây. Hãy kiểm tra lại các vòng lặp while hoặc for xem đã có điều kiện dừng và bước tăng biến đếm chưa.",
            executionTimeMs: Date.now() - startedAt,
          });
        }, timeoutMs);
      };
      armTimeout();

      const messageHandler = (e: MessageEvent) => {
        const data = e.data;
        if (data.type === "done" && data.id === requestId) {
          if (this.timeoutTimer) {
            clearTimeout(this.timeoutTimer);
            this.timeoutTimer = null;
          }
          this.activeResolve = null;
          this.isRunning = false;
          worker.removeEventListener("message", messageHandler);
          this.setStatus("ready", "Thực thi hoàn tất.");

          resolve({
            success: data.success,
            stdout: data.stdout || "",
            stderr: data.stderr || "",
            error: data.error,
            errorAdvice: data.errorAdvice,
            executionTimeMs: data.executionTimeMs || 0,
          });
        }
      };

      worker.addEventListener("message", messageHandler);

      worker.postMessage({
        type: "run",
        id: requestId,
        code,
        stdin,
      });
    });
  }
}

// Singleton instance
export const pythonRunner = new PythonRunnerService();
