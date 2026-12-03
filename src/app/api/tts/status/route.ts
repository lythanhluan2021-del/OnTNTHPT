import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const hasServerFptKey = Boolean(process.env.FPT_AI_API_KEY && process.env.FPT_AI_API_KEY.trim());
  const hasServerOpenaiKey = Boolean(process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.trim());
  // Chỉ trả boolean (có/không có key máy chủ) — không bao giờ lộ giá trị key.
  const hasServerGeminiKey = Boolean(
    (process.env.GEMINI_API_KEY || process.env.GOOGLE_TTS_API_KEY || "").trim()
  );

  return NextResponse.json({
    hasServerFptKey,
    hasServerOpenaiKey,
    hasServerGeminiKey,
  });
}
