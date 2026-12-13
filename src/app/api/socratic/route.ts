import { NextRequest, NextResponse } from "next/server";
import { generateSocraticGuidance, sanitizeTutorResponse } from "@/lib/socraticEngine";
import { resolveSocraticKeys, noteSocraticServerKeyQuotaExhausted, isQuotaOrAuthError, getServerGeminiKeys } from "@/lib/geminiTts";
import { Question } from "@/types";
import { checkRateLimit } from "@/lib/rateLimit";
import { requireAuth } from "@/lib/serverAuth";

// Trả lời stream (SSE) có thể chạy tới ~1 phút (tạo câu trả lời dài).
export const maxDuration = 60;

// Model text của Google — ĐÃ KIỂM CHỨNG 2026-12-03 (Google Cloud lifecycle +
// Gemini API release notes + kiểm thử thực tế với key miễn phí mới):
// - gemini-2.5-flash / gemini-2.5-pro: NGỪNG PHỤC VỤ 2026-12-01 (key mới gọi
//   vào chỉ nhận 404 "no longer available to new users").
// - gemini-2.0-flash / gemini-2.0-flash-lite: nghỉ hưu 2026-06-01.
// - gemini-1.5-flash / gemini-1.5-pro: nghỉ hưu 2025-09-24.
// - Model hiện hành (key miễn phí mới dùng được): gemini-3.5-flash-lite
//   (rẻ/nhanh nhất, mặc định), gemini-3.8-flash. LƯU Ý: "gemini-3.5-flash"
//   (không có -lite) KHÔNG TỒN TẠI — đừng dùng làm mặc định.
// - gemini-2.5-flash-lite chỉ còn phục vụ key/project đã dùng nó trước đây
//   (giữ ở cuối cascade cho key cũ của thầy).
// LƯU Ý: "gemini-3.8-flash" và "gemini-3.5-flash-lite" TỒN TẠI (ra mắt
// 2026-09-02 và 2026-07-21) — chẩn đoán cũ nói chúng "không tồn tại" đã lỗi thời.
const CURRENT_TEXT_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-3.8-flash",
  "gemini-2.5-flash-lite",
  "gemini-2.5-flash",
] as const;

// Ánh xạ tên model cũ (học sinh đã lưu từ trước) sang model hiện hành,
// để key/model đã lưu không bị 404 ngay lần gọi đầu.
const LEGACY_MODEL_ALIASES: Record<string, string> = {
  "gemini-2.5-flash": "gemini-3.5-flash-lite",
  "gemini-2.5-pro": "gemini-3.8-flash",
  "gemini-2.0-flash": "gemini-3.8-flash",
  "gemini-2.0-flash-lite": "gemini-3.5-flash-lite",
  "gemini-1.5-flash": "gemini-3.5-flash-lite",
  "gemini-1.5-flash-8b": "gemini-3.5-flash-lite",
  "gemini-1.5-pro": "gemini-3.8-flash",
};

const DEFAULT_TEXT_MODEL = "gemini-3.5-flash-lite";

/**
 * Gọi REST API tới Google Gemini với cấu hình tương thích mọi phiên bản.
 * Timeout 25 giây/lần gọi; thử lại 1 lần khi gặp 429 hoặc lỗi 5xx.
 */
async function callGeminiApi(
  model: string,
  apiKey: string,
  systemInstruction: string,
  userMessage: string,
  // Độ dài tối thiểu của phản hồi (mặc định 25 ký tự để bắt câu trả lời cụt).
  // Chế độ kiểm tra kết nối truyền 0 để miễn kiểm tra (model có thể chỉ trả "OK").
  minLength: number = 25
): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  // Ghép nối system instruction vào nội dung để đảm bảo tương thích 100% với mọi model
  const promptText = `HƯỚNG DẪN HỆ THỐNG:\n${systemInstruction}\n\n---\n\n${userMessage}`;

  const payload = {
    contents: [
      {
        role: "user",
        parts: [{ text: promptText }],
      },
    ],
    generationConfig: {
      temperature: 0.4,
      maxOutputTokens: 1500, // Đảm bảo đủ token cho cả chuỗi suy luận (thinking) và câu trả lời hoàn chỉnh
    },
  };

  let lastError: (Error & { status?: number }) | null = null;

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(25_000),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        const errorMsg =
          errorData?.error?.message ||
          `Lỗi từ Gemini API (Mã: ${response.status})`;
        const err = new Error(errorMsg) as Error & { status?: number };
        err.status = response.status;
        throw err;
      }

      const data = await response.json();
      const candidate = data?.candidates?.[0];
      const parts = candidate?.content?.parts || [];
      const text = parts
        .map((p: any) => p.text || "")
        .filter(Boolean)
        .join("\n")
        .trim();

      // Đảm bảo không trả về mẩu câu cụt ngắn bất thường
      // (minLength = 0 nghĩa là miễn kiểm tra — dùng cho chế độ kiểm tra kết nối).
      if (!text || text.length < minLength) {
        throw new Error("Gemini trả về phản hồi chưa hoàn chỉnh hoặc bị ngắt quãng.");
      }

      return text;
    } catch (err: any) {
      lastError = err as Error & { status?: number };
      const status = lastError.status;
      const isTimeout = err?.name === "TimeoutError";
      const isRetryable = status === 429 || (typeof status === "number" && status >= 500);
      // Chỉ thử lại 1 lần khi lỗi do nghẽn/quá tải hoặc hết thời gian chờ
      if (attempt === 0 && (isRetryable || isTimeout)) {
        await new Promise((r) => setTimeout(r, 1200));
        continue;
      }
      throw lastError;
    }
  }

  throw lastError || new Error("Không thể kết nối với mô hình Gemini khả dụng.");
}

/**
 * Thử gọi theo chuỗi mô hình dự phòng (Cascade Fallback).
 * Chỉ gồm model thật đã kiểm chứng còn phục vụ (xem CURRENT_TEXT_MODELS).
 * Model cũ học sinh đã lưu được ánh xạ sang model hiện hành trước khi thử.
 */
async function callGeminiWithFallback(
  preferredModel: string,
  apiKey: string,
  systemInstruction: string,
  userMessage: string,
  minLength: number = 25
): Promise<{ text: string; modelUsed: string }> {
  const normalizedPreferred =
    LEGACY_MODEL_ALIASES[preferredModel?.trim()] || preferredModel?.trim() || DEFAULT_TEXT_MODEL;

  const candidateModels = Array.from(
    new Set([normalizedPreferred, ...CURRENT_TEXT_MODELS])
  ).filter(Boolean);

  let lastError: any = null;

  for (const model of candidateModels) {
    try {
      const text = await callGeminiApi(model, apiKey, systemInstruction, userMessage, minLength);
      return { text, modelUsed: model };
    } catch (err: any) {
      lastError = err;
      // Nếu API key sai định dạng hoặc bị từ chối, dừng cascade model của key này
      // (gắn mã GEMINI_AUTH để vòng key bên ngoài thử key tiếp theo).
      if (
        err.message?.includes("API_KEY_INVALID") ||
        err.message?.includes("API key not valid") ||
        err.message?.includes("PERMISSION_DENIED")
      ) {
        const authErr = new Error(
          "Khóa API không hợp lệ. Vui lòng kiểm tra lại mã API Key đã sao chép từ Google AI Studio."
        ) as Error & { code?: string };
        authErr.code = "GEMINI_AUTH";
        throw authErr;
      }
    }
  }

  throw lastError || new Error("Không thể kết nối với mô hình Gemini khả dụng.");
}

// ---- TRẢ LỜI THEO LUỒNG (SSE) ----
// Chữ hiện dần từng đoạn để học sinh đọc được ngay vài giây đầu thay vì đợi
// cả câu trả lời (nhất là khi mạng chậm hoặc hàm máy chủ vừa ngủ dậy).
// - Mỗi đoạn đã qua lọc an toàn (sanitizeTutorResponse) với 300 ký tự giữ lại
//   cuối để mẫu lọc không bị cắt đôi; khi xong, sự kiện done mang toàn bộ bản
//   đã lọc đầy đủ để client thay thế — bản hiển thị cuối luôn đúng.
// - Hết key/model mà chưa có chữ nào thì gửi phân tích ngoại tuyến qua SSE;
//   lỗi giữa chừng thì kết thúc với phần chữ đã có (partial: true).
const STREAM_HOLDBACK = 300;

function sseEncode(obj: unknown): string {
  return `data: ${JSON.stringify(obj)}\n\n`;
}

/**
 * Gọi Gemini ở chế độ stream (streamGenerateContent?alt=sse), đẩy từng đoạn
 * text qua onDelta. Ném lỗi nếu stream lỗi trước khi có đoạn text đầu tiên
 * (để vòng cascade thử model/key tiếp theo); lỗi sau khi đã có text thì
 * dừng êm — caller kết thúc với phần đã nhận được.
 */
async function streamGeminiOnce(
  model: string,
  apiKey: string,
  systemInstruction: string,
  userMessage: string,
  question: Question,
  onDelta: (text: string) => void,
  // Chế độ giải thích trực tiếp: được nêu thẳng đáp án nên lọc an toàn bỏ qua
  // quy tắc chặn tiết lộ đáp án (xem sanitizeTutorResponse).
  allowRevealAnswer: boolean = false
): Promise<{ modelUsed: string; raw: string }> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse&key=${apiKey}`;
  const promptText = `HƯỚNG DẪN HỆ THỐNG:\n${systemInstruction}\n\n---\n\n${userMessage}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: promptText }] }],
      generationConfig: { temperature: 0.4, maxOutputTokens: 1500 },
    }),
    signal: AbortSignal.timeout(60_000),
  });
  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    const err = new Error(
      errorData?.error?.message || `Lỗi từ Gemini API (Mã: ${res.status})`
    ) as Error & { status?: number };
    err.status = res.status;
    throw err;
  }
  if (!res.body) throw new Error("Gemini không trả về luồng dữ liệu.");
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buf = "";
  let raw = "";
  let emitted = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += decoder.decode(value, { stream: true });
      const lines = buf.split("\n");
      buf = lines.pop() || "";
      for (const line of lines) {
        const t = line.trim();
        if (!t.startsWith("data:")) continue;
        const payload = t.slice(5).trim();
        if (!payload) continue;
        let data: any;
        try {
          data = JSON.parse(payload);
        } catch {
          continue;
        }
        const parts = data?.candidates?.[0]?.content?.parts || [];
        const delta = parts
          .map((p: any) => p.text || "")
          .filter(Boolean)
          .join("");
        if (!delta) continue;
        raw += delta;
        const safe = sanitizeTutorResponse(raw, question, { allowRevealAnswer });
        const emitUpTo = Math.max(emitted.length, safe.length - STREAM_HOLDBACK);
        if (emitUpTo > emitted.length) {
          onDelta(safe.slice(emitted.length, emitUpTo));
          emitted = safe.slice(0, emitUpTo);
        }
      }
    }
  } finally {
    reader.releaseLock();
  }
  // Đẩy nốt phần còn lại sau khi lọc toàn bộ.
  const finalSafe = sanitizeTutorResponse(raw, question, { allowRevealAnswer });
  if (finalSafe.length > emitted.length) {
    onDelta(finalSafe.slice(emitted.length));
  }
  if (!raw.trim()) throw new Error("Gemini trả về phản hồi trống.");
  return { modelUsed: model, raw };
}

function streamSocraticResponse(args: {
  question: Question;
  prompt: string;
  selectedOption?: "A" | "B" | "C" | "D" | null;
  isCorrect?: boolean;
  effectiveHistoryCount: number;
  apiKeys: string[];
  // Key riêng của học sinh (dự phòng khi key máy chủ hết quota): chỉ dùng
  // trong request này, không lưu máy chủ, không ghi log.
  studentApiKey?: string;
  model: string;
  systemInstruction: string;
  userMessage: string;
  allowRevealAnswer: boolean;
}): Response {
  const {
    question,
    prompt,
    selectedOption,
    isCorrect,
    effectiveHistoryCount,
    apiKeys,
    studentApiKey,
    model,
    systemInstruction,
    userMessage,
    allowRevealAnswer,
  } = args;
  const stream = new ReadableStream({
    async start(controller) {
      const send = (obj: unknown) =>
        controller.enqueue(new TextEncoder().encode(sseEncode(obj)));
      try {
        // Thứ tự: key máy chủ trước, key học sinh cuối cùng (chỉ khi máy chủ hết quota/lỗi).
        const keyEntries: Array<{ key: string; source: "server" | "student" }> = [
          ...apiKeys.map((key) => ({ key, source: "server" as const })),
          ...(studentApiKey && !apiKeys.includes(studentApiKey)
            ? [{ key: studentApiKey, source: "student" as const }]
            : []),
        ];
        if (keyEntries.length === 0) throw new Error("NO_KEYS");
        const normalizedPreferred =
          LEGACY_MODEL_ALIASES[model?.trim()] || model?.trim() || DEFAULT_TEXT_MODEL;
        const candidateModels = Array.from(
          new Set([normalizedPreferred, ...CURRENT_TEXT_MODELS])
        ).filter(Boolean);
        let lastError: any = null;
        let done = false;
        for (let keyIdx = 0; keyIdx < keyEntries.length && !done; keyIdx++) {
          for (const m of candidateModels) {
            let emittedAny = false;
            try {
              const result = await streamGeminiOnce(
                m,
                keyEntries[keyIdx].key,
                systemInstruction,
                userMessage,
                question,
                (d) => {
                  emittedAny = true;
                  send({ delta: d });
                },
                allowRevealAnswer
              );
              send({
                done: true,
                modelUsed: result.modelUsed,
                engine: "gemini",
                keySource: keyEntries[keyIdx].source,
                fullText: sanitizeTutorResponse(result.raw, question, { allowRevealAnswer }),
              });
              done = true;
              break;
            } catch (err: any) {
              lastError = err;
              if (emittedAny) {
                // Đã gửi chữ rồi thì không đổi model/key nữa: kết thúc với phần đã có.
                send({ done: true, engine: "gemini", partial: true });
                done = true;
                break;
              }
              if (
                err.message?.includes("API_KEY_INVALID") ||
                err.message?.includes("API key not valid") ||
                err.message?.includes("PERMISSION_DENIED")
              ) {
                break; // Key lỗi: thử key tiếp theo.
              }
              if (err.status === 429 || (typeof err.status === "number" && err.status >= 500)) {
                await new Promise((r) => setTimeout(r, 1200));
              }
            }
          }
          if (!done && lastError && isQuotaOrAuthError(lastError)) {
            const failedKey = keyEntries[keyIdx]?.source === "server" ? keyEntries[keyIdx].key : "";
            if (
              failedKey !== "" &&
              (lastError.status === 429 || (lastError.message || "").includes("429"))
            ) {
              noteSocraticServerKeyQuotaExhausted(failedKey);
            }
          }
        }
        if (!done) {
          // Hết key/model mà chưa có chữ nào: phân tích ngoại tuyến qua SSE.
          const fallbackText = generateSocraticGuidance(
            question,
            prompt,
            effectiveHistoryCount,
            selectedOption,
            isCorrect
          );
          const safeFallback = sanitizeTutorResponse(fallbackText, question, { allowRevealAnswer });
          send({ delta: safeFallback });
          send({
            done: true,
            engine: "offline_fallback",
            offline: true,
            offlineNote: OFFLINE_NOTE,
            // Máy chủ hết quota/lỗi: client hiện hướng dẫn nhập API key riêng.
            needsStudentKey: !studentApiKey,
            studentKeyFailed: !!studentApiKey,
            fullText: safeFallback,
          });
        }
      } catch (err: any) {
        try {
          send({ error: err?.message || "Lỗi luồng phản hồi." });
        } catch {}
      } finally {
        controller.close();
      }
    },
  });
  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}

// Thứ tự thử key cho mỗi yêu cầu phân tích: key máy chủ -> key học sinh.
// Giới hạn miễn phí tính theo DỰ ÁN Google (model chữ 3.8-flash: 5 lượt/phút,
// 20 lượt/ngày; model nhẹ 3.5-flash-lite: 15 lượt/phút, 500 lượt/ngày theo số
// liệu AI Studio 10-11/2026) nên 1 key chung KHÔNG đủ cho cả lớp — hết lượt
// thì dùng phân tích ngoại tuyến, không chặn học sinh.
// Thứ tự thử key (key máy chủ → key học sinh) + chặn key máy chủ 60 giây sau
// khi 429 nằm trong @/lib/geminiTts — file route Next.js không được export helper.



const OFFLINE_NOTE =
  "Đang dùng gợi ý sẵn trong ngân hàng vì AI tạm thời hết lượt hoặc không phản hồi. Em vẫn học tiếp được, thử hỏi lại sau ít phút.";

export async function POST(req: NextRequest) {
  // M18: yêu cầu đăng nhập — người lạ không dùng được quota/key của thầy
  // (trước đây mở hoàn toàn, key máy chủ đứng đầu danh sách thử).
  const auth = await requireAuth(req);
  if (!auth.ok) {
    return NextResponse.json(
      { error: auth.message },
      { status: auth.status }
    );
  }

  // Giới hạn theo user trước (30/phút/user), IP nới 120/phút với bucket
  // riêng: cả trường chung IP NAT không khóa chéo nhau (cùng mẫu /api/tts).
  const userRlFirst = checkRateLimit(req, 30, 60_000, `socratic-user:${auth.user.id}`);
  if (!userRlFirst.allowed) {
    return NextResponse.json(
      {
        error: `Bạn đã gửi quá nhiều yêu cầu. Vui lòng đợi ${userRlFirst.retryAfterSeconds} giây rồi thử lại.`,
        retryAfterSeconds: userRlFirst.retryAfterSeconds,
      },
      { status: 429, headers: { "Retry-After": String(userRlFirst.retryAfterSeconds) } }
    );
  }
  const rl = checkRateLimit(req, 120, 60_000, "socratic-ip");
  if (!rl.allowed) {
    return NextResponse.json(
      {
        error: `Bạn đã gửi quá nhiều yêu cầu. Vui lòng đợi ${rl.retryAfterSeconds} giây rồi thử lại.`,
        retryAfterSeconds: rl.retryAfterSeconds,
      },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSeconds) } }
    );
  }

  try {
    const body = await req.json();

    // 1. CHẾ ĐỘ KIỂM TRA KẾT NỐI (TEST CONNECTION)
    if (body.testConnection) {
      // M18: chỉ kiểm tra bằng key RIÊNG của HS — không dùng key máy chủ
      // để test (trước đây không có key riêng thì rơi sang key env của thầy).
      const apiKey = body.customApiKey?.trim() || "";
      const model = body.model?.trim() || DEFAULT_TEXT_MODEL;

      if (!apiKey) {
        return NextResponse.json(
          { error: "Vui lòng nhập API Key để kiểm tra." },
          { status: 400 }
        );
      }

      try {
        const result = await callGeminiWithFallback(
          model,
          apiKey,
          "Bạn là trợ lý kiểm tra kết nối API.",
          // Yêu cầu câu trả lời đủ dài để xác nhận rõ ràng; đồng thời miễn kiểm tra
          // độ dài tối thiểu (minLength = 0) vì model có thể chỉ trả "OK" hoặc câu rất ngắn.
          "Hãy phản hồi bằng tiếng Việt một câu đầy đủ xác nhận kết nối thành công, nêu rõ bạn là trợ lý AI và đã sẵn sàng hỗ trợ học sinh ôn thi.",
          0
        );
        return NextResponse.json({
          success: true,
          message: `Kết nối thành công! Đã xác thực với mô hình ${result.modelUsed}.`,
          modelUsed: result.modelUsed,
        });
      } catch (testErr: any) {
        return NextResponse.json(
          { error: testErr.message || "Lỗi kiểm tra API Key." },
          { status: 400 }
        );
      }
    }

    // 2. CHẾ ĐỘ GIA SƯ SOCRATIC TƯ DUY
    const {
      question,
      prompt,
      historyCount,
      history,
      selectedOption,
      isCorrect,
      model = DEFAULT_TEXT_MODEL,
    }: {
      question: Question;
      prompt: string;
      historyCount?: number;
      history?: Array<{ role: "student" | "tutor"; text: string }>;
      selectedOption?: "A" | "B" | "C" | "D" | null;
      isCorrect?: boolean;
      model?: string;
    } = body;

    if (!question || !prompt) {
      return NextResponse.json(
        { error: "Thiếu dữ liệu câu hỏi hoặc nội dung trò chuyện." },
        { status: 400 }
      );
    }

    // Mặc định key máy chủ. Key riêng của học sinh chỉ là dự phòng khi máy
    // chủ hết quota/lỗi (client chỉ gửi sau khi nhận tín hiệu needsStudentKey);
    // key học sinh không lưu máy chủ, không ghi log.
    const apiKeys = resolveSocraticKeys();
    const rawStudentKey = typeof body.customApiKey === "string" ? body.customApiKey.trim() : "";
    const studentApiKey = rawStudentKey.length >= 10 && rawStudentKey.length <= 200 ? rawStudentKey : "";

    // Lịch sử trao đổi thật (tối đa 6 lượt gần nhất) để tutor nhớ ngữ cảnh.
    const recentHistory = Array.isArray(history)
      ? history
          .filter((h) => h && typeof h.text === "string" && h.text.trim())
          .slice(-6)
      : [];
    const historyText =
      recentHistory.length > 0
        ? recentHistory
            .map((h) => `${h.role === "student" ? "Học sinh" : "Gia sư"}: ${h.text}`)
            .join("\n")
        : "";
    const effectiveHistoryCount = recentHistory.length > 0 ? recentHistory.length : historyCount || 0;

    // Nếu không có API Key (cả máy chủ lẫn học sinh), chạy bộ máy Offline nội bộ.
    // Chế độ stream tự gửi phân tích ngoại tuyến qua SSE nên bỏ qua nhánh JSON này.
    if (apiKeys.length === 0 && !studentApiKey && body.stream !== true) {
      const rawFallback = generateSocraticGuidance(
        question,
        prompt,
        effectiveHistoryCount,
        selectedOption,
        isCorrect
      );
      // Chế độ giải thích trực tiếp (trắc nghiệm trả lời sai): được nêu thẳng đáp án.
      const allowRevealAnswer =
        question.type !== "true_false" && isCorrect === false && !!selectedOption;
      const safeFallback = sanitizeTutorResponse(rawFallback, question, { allowRevealAnswer });
      return NextResponse.json({
        success: true,
        response: safeFallback,
        engine: "offline",
        offline: true,
        offlineNote: OFFLINE_NOTE,
        needsStudentKey: true,
        studentKeyFailed: false,
      });
    }

    // XÂY DỰNG SOCRATIC SYSTEM PROMPT CHUẨN SƯ PHẠM GDPT 2018
    // - Câu MC: liệt kê 4 phương án như trước.
    // - Câu Đúng/Sai: liệt kê từng ý a–f để tutor phân tích được từng ý
    //   (trước đây chỉ ghi chung "Dạng câu hỏi Đúng / Sai" nên tutor mù nội dung).
    const isTF = question.type === "true_false" && Array.isArray(question.tfItems);
    const optionsText = question.options
      ? question.options.map((opt) => `${opt.id}. ${opt.content}`).join("\n")
      : isTF
        ? question.tfItems!.map((it) => `${it.id}. ${it.content}`).join("\n")
        : "Dạng câu hỏi thực hành";

    // Đáp án tham khảo CHỈ cho tutor (tuyệt đối không tiết lộ cho học sinh):
    // MC dùng correctAnswer; TF dùng đáp án từng ý.
    const referenceAnswer = isTF
      ? question.tfItems!
          .map((it) => `${it.id}) ${it.correctAnswer ? "Đúng" : "Sai"}`)
          .join("; ")
      : question.correctAnswer || "Chưa cung cấp";

    // CHẾ ĐỘ GIẢI THÍCH TRỰC TIẾP (thầy chốt 22:24 ngày 03/12/2026): học sinh
    // vừa trả lời SAI một câu trắc nghiệm — màn hình đã hiện rõ phương án đúng
    // (xanh) và phương án em chọn (đỏ) nên được phép nêu thẳng đáp án; trả lời
    // tối đa 2–3 dòng để em biết ngay chỗ sai khi bấm "Vì sao sai?". Không áp
    // dụng cho câu Đúng/Sai (phân tích từng ý vẫn theo lối gợi mở cũ).
    const isDirectExplanation = !isTF && isCorrect === false && !!selectedOption;

    const systemInstruction = isDirectExplanation
      ? `Bạn là Trợ lý Sino AI đồng hành ôn thi Tốt nghiệp THPT môn Tin học (Chương trình GDPT 2018).

CHẾ ĐỘ GIẢI THÍCH TRỰC TIẾP (học sinh VỪA TRẢ LỜI SAI — màn hình đã hiện rõ phương án đúng màu xanh và phương án em chọn màu đỏ, nên được phép nêu thẳng đáp án):
1. Trả lời CỰC KỲ NGẮN GỌN: tối đa 2–3 dòng, mỗi dòng 1 câu ngắn.
2. Dòng 1: nêu thẳng vì sao phương án em chọn SAI (chỉ ra đúng điểm sai trong phát biểu đó).
3. Dòng 2: nêu phương án đúng là gì và vì sao đúng (1 câu ngắn).
4. Không hỏi ngược, không gợi mở 3 ý, không chào hỏi rườm rà. Định dạng Markdown in đậm (**từ khóa**).`
      : `Bạn là Trợ lý Sino AI đồng hành ôn thi Tốt nghiệp THPT môn Tin học (Chương trình GDPT 2018).

NGUYÊN TẮC SƯ PHẠM CỐT LÕI (BẮT BUỘC TUÂN THỦ):
1. TUYỆT ĐỐI KHÔNG TIẾT LỘ ĐÁP ÁN ĐÚNG TRỰC TIẾP (không nói "hãy chọn C", "đáp án là C").
2. TRẢ LỜI CỰC KỲ NGẮN GỌN & SÚC TÍCH: Chỉ từ 3 đến tối đa 5 dòng.
3. ĐI THẲNG VÀO TRỌNG TÂM CÂU HỎI VÀ HOÀN THÀNH ĐẦY ĐỦ CẢ 3 Ý:
   • **Bản chất kiến thức:** 1 câu ngắn nêu nguyên lý cốt lõi câu hỏi đề cập.
   • **Bẫy cần lưu ý:** 1 câu phân tích bẫy tư duy hoặc lý do phương án chọn bị sai/loại trừ.
   • **Gợi mở suy luận:** 1 câu hỏi định hướng để học sinh tự đối chiếu từ khóa và tìm ra đáp án.
4. Định dạng Markdown in đậm (**từ khóa**). Tuyệt đối không dừng giữa chừng, không chào hỏi rườm rà.`;

    const userMessage = `NGỮ CẢNH CÂU HỎI THI THPT:
- Đề bài: ${question.content}
- Chuyên đề: ${question.chapterName || question.topicName}
- ${isTF ? "Các ý Đúng/Sai:" : "Các phương án:"}
${optionsText}
- Đáp án tham khảo: ${referenceAnswer} ${isDirectExplanation ? "(Học sinh đã trả lời sai và màn hình đã hiện đáp án đúng — được phép nêu thẳng phương án đúng.)" : "(ĐÂY LÀ CHÂN LÝ THAM KHẢO, BẠN TUYỆT ĐỐI KHÔNG ĐƯỢC TIẾT LỘ CHO HỌC SINH BIẾT — với câu Đúng/Sai, không được nói trực tiếp ý nào Đúng hay Sai)"}
- Phương án học sinh đã chọn: ${selectedOption || "Chưa chọn"} (Kết quả: ${isCorrect ? "Đúng" : isCorrect === false ? "Sai" : "Chưa chấm"})
- Lý thuyết sách giáo khoa tham khảo (gợi ý 3 tầng trong ngân hàng — NGUỒN CHÍNH, Gemini chỉ diễn giải thêm, không bịa kiến thức ngoài 3 tầng này):
  • Tầng 1 (khái niệm cốt lõi): ${question.hints?.level1_concept || ""}
  • Tầng 2 (công thức/cách tiếp cận): ${question.hints?.level2_formula || ""}
  • Tầng 3 (dẫn dắt từng bước, không nêu kết quả): ${question.hints?.level3_steps || ""}
- Lời giải chi tiết trong ngân hàng (chỉ để tutor tham khảo cách lập luận${isDirectExplanation ? "; được phép nêu đáp án đúng vì học sinh đã trả lời sai" : ", TUYỆT ĐỐI không đọc nguyên văn hay tiết lộ đáp án cho học sinh"}): ${question.explanation || ""}
${historyText ? `\nLỊCH SỬ TRAO ĐỔI GẦN ĐÂY (để nhớ ngữ cảnh, đừng lặp lại câu đã nói):\n${historyText}` : ""}

YÊU CẦU CỦA HỌC SINH:
"${prompt}"

${isDirectExplanation ? "Hãy trả lời trực tiếp, tối đa 2–3 dòng: vì sao phương án em chọn sai, và phương án đúng là gì." : "Hãy hoàn thiện câu trả lời đầy đủ 3 ý trên theo phương pháp Socratic ngắn gọn và chuẩn xác!"}`;

    // 2b. CHẾ ĐỘ STREAM (SSE): chữ hiện dần từng đoạn — học sinh đọc được ngay
    // vài giây đầu thay vì đợi cả câu trả lời.
    if (body.stream === true) {
      return streamSocraticResponse({
        question,
        prompt,
        selectedOption,
        isCorrect,
        effectiveHistoryCount,
        apiKeys,
        studentApiKey,
        model,
        systemInstruction,
        userMessage,
        allowRevealAnswer: isDirectExplanation,
      });
    }

    // Thử từng key theo thứ tự máy chủ -> học sinh; key hết lượt (429) hoặc
    // key lỗi thì thử key tiếp theo (có log để thầy kiểm tra).
    let aiResult: { text: string; modelUsed: string } | null = null;
    let aiKeySource: "server" | "student" = "server";
    let aiErr: any = null;
    const keyEntries: Array<{ key: string; source: "server" | "student" }> = [
      ...apiKeys.map((key) => ({ key, source: "server" as const })),
      ...(studentApiKey && !apiKeys.includes(studentApiKey)
        ? [{ key: studentApiKey, source: "student" as const }]
        : []),
    ];
    for (let keyIdx = 0; keyIdx < keyEntries.length; keyIdx++) {
      try {
        aiResult = await callGeminiWithFallback(
          model,
          keyEntries[keyIdx].key,
          systemInstruction,
          userMessage
        );
        aiKeySource = keyEntries[keyIdx].source;
        break;
      } catch (err: any) {
        aiErr = err;
        if (isQuotaOrAuthError(err)) {
          const failedKey = keyEntries[keyIdx].key;
          const isServerKey = keyEntries[keyIdx].source === "server";
          const isQuota =
            err.status === 429 ||
            (err.message || "").includes("429") ||
            (err.message || "").includes("RESOURCE_EXHAUSTED");
          if (failedKey !== "" && isQuota && isServerKey) {
            noteSocraticServerKeyQuotaExhausted(failedKey);
            console.warn("[Socratic] Key máy chủ hết lượt miễn phí (429) — tạm bỏ qua key này trong 60 giây.");
          }
          if (keyIdx < keyEntries.length - 1) {
            console.warn(
              `[Socratic] ${isServerKey ? "Key máy chủ" : "Key học sinh"} ${
                isQuota ? "hết lượt miễn phí (429)" : "không hợp lệ"
              } — thử key tiếp theo.`
            );
            continue;
          }
        }
        break;
      }
    }

    if (aiResult) {
      // Chạy qua Guardrail bảo vệ đáp án 2 lớp (chế độ giải thích trực tiếp
      // được nêu thẳng đáp án nên bỏ qua quy tắc chặn tiết lộ).
      const safeAI = sanitizeTutorResponse(aiResult.text, question, {
        allowRevealAnswer: isDirectExplanation,
      });

      return NextResponse.json({
        success: true,
        response: safeAI,
        engine: "gemini",
        modelUsed: aiResult.modelUsed,
        keySource: aiKeySource,
      });
    } else {
      console.warn(
        "[Socratic] Hết key khả dụng hoặc Gemini lỗi, chuyển sang phân tích ngoại tuyến:",
        aiErr?.message
      );
      // Fallback êm ái sang bộ máy nội bộ nếu mất mạng hoặc key lỗi
      const fallbackText = generateSocraticGuidance(
        question,
        prompt,
        effectiveHistoryCount,
        selectedOption,
        isCorrect
      );
      const safeFallback = sanitizeTutorResponse(fallbackText, question, {
        allowRevealAnswer: isDirectExplanation,
      });
      return NextResponse.json({
        success: true,
        response: safeFallback,
        engine: "offline_fallback",
        offline: true,
        offlineNote: OFFLINE_NOTE,
        needsStudentKey: !studentApiKey,
        studentKeyFailed: !!studentApiKey,
      });
    }
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Lỗi xử lý yêu cầu Socratic" },
      { status: 500 }
    );
  }
}
