import { NextResponse } from "next/server";
import { areAllServerGeminiKeysBlocked, getServerGeminiKeys } from "@/lib/geminiTts";
import {
  TTS_QUOTA_PER_KEY_PER_DAY,
  readGeminiTtsDailyCount,
} from "@/lib/ttsAudioCache";

export const dynamic = "force-dynamic";

export async function GET() {
  const hasServerFptKey = Boolean(process.env.FPT_AI_API_KEY && process.env.FPT_AI_API_KEY.trim());
  const hasServerOpenaiKey = Boolean(process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.trim());
  // Chỉ trả boolean (có/không có key máy chủ) — không bao giờ lộ giá trị key.
  // 07/12/2026: dùng getServerGeminiKeys() (gồm cả danh sách GEMINI_API_KEYS)
  // thay vì chỉ 2 biến đơn — trước đây 5 key trong danh sách vẫn báo false.
  const serverGeminiKeys = getServerGeminiKeys();
  const hasServerGeminiKey = serverGeminiKeys.length > 0;

  // 07/12/2026 — Sửa giọng đọc: báo rõ trạng thái hết lượt để client hiện
  // rõ thay vì im lặng.
  // - serverGeminiTemporarilyBlocked: true khi MỌI key máy chủ đang bị chặn
  //   60s vì hết lượt (429) — chỉ dùng dữ liệu chặn key đã có trong bộ nhớ,
  //   không đếm lượt. false khi còn key dùng được hoặc khi không có key nào.
  // - serverGeminiDailyRemaining: số lượt Gemini chung còn lại hôm nay
  //   (số key máy chủ × 10 − số lượt đã dùng theo bộ đếm Redis); null khi
  //   không có Redis / không đếm được (client khi đó chỉ dùng cờ blocked).
  //   Bộ đếm lỗi thì no-op, KHÔNG BAO GIỜ chặn TTS — đây chỉ là số hiển thị.
  const serverGeminiTemporarilyBlocked = areAllServerGeminiKeysBlocked();
  let serverGeminiDailyRemaining: number | null = null;
  if (hasServerGeminiKey) {
    const usedToday = await readGeminiTtsDailyCount();
    if (usedToday !== null) {
      serverGeminiDailyRemaining = Math.max(
        0,
        serverGeminiKeys.length * TTS_QUOTA_PER_KEY_PER_DAY - usedToday
      );
    }
  }

  return NextResponse.json({
    hasServerFptKey,
    hasServerOpenaiKey,
    hasServerGeminiKey,
    serverGeminiTemporarilyBlocked,
    serverGeminiDailyRemaining,
  });
}
