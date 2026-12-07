import { NextResponse } from "next/server";
import { loadDb, saveDb, logResultRow } from "@/lib/store";

// BẮT BUỘC dynamic: đọc/ghi DB theo từng request, không được cache.
export const dynamic = "force-dynamic";

// Nộp một lượt làm bài trắc nghiệm: chấm điểm phía server, lưu kết quả.
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body.studentId !== "number" || !Array.isArray(body.answers)) {
    return NextResponse.json({ error: "Dữ liệu không hợp lệ." }, { status: 400 });
  }
  const db = await loadDb();
  const student = db.students.find((s) => s.id === body.studentId);
  if (!student) return NextResponse.json({ error: "Không tìm thấy học sinh." }, { status: 404 });
  const byId = new Map(db.questions.map((q) => [q.id, q]));
  const answers: { q: number; chosen: number; correct: boolean; odCode: string }[] = body.answers
    .filter((a: { q: number; chosen: number }) => byId.has(a.q) && typeof a.chosen === "number")
    .map((a: { q: number; chosen: number }) => {
      const q = byId.get(a.q)!;
      return { q: a.q, chosen: a.chosen, correct: a.chosen === q.correctIndex, odCode: q.odCode };
    });
  if (answers.length === 0) return NextResponse.json({ error: "Chưa có câu trả lời nào." }, { status: 400 });
  const score = answers.filter((a) => a.correct).length;
  const attempt = {
    id: db.nextId++, studentId: student.id, mode: String(body.mode || "luyen-tap"),
    score, total: answers.length, answers, createdAt: new Date().toISOString(),
  };
  db.attempts.push(attempt);
  const saved = await saveDb(db);
  if (!saved) {
    // Kho dữ liệu không ghi được (thường do token Redis sai): không được
    // giả vờ là đã lưu xong, vì thầy sẽ không thấy lượt làm này.
    return NextResponse.json({ error: "Không lưu được kết quả — kho dữ liệu đang lỗi. Em thử lại sau và báo thầy kiểm tra trang quản trị." }, { status: 503 });
  }
  const wrong = answers.filter((a) => !a.correct).map((a) => {
    const q = byId.get(a.q)!;
    return { q: a.q, odCode: a.odCode, stem: q.stem, correctIndex: q.correctIndex, options: q.options, explanation: q.explanation };
  });
  const wrongOd: Record<string, number> = {};
  for (const a of answers) if (!a.correct) wrongOd[a.odCode] = (wrongOd[a.odCode] || 0) + 1;
  const weakest = Object.entries(wrongOd).sort((x, y) => y[1] - x[1])[0]?.[0] || "";
  // Ghi 1 dòng vào Google Sheet qua Apps Script (phụ, không chặn trả kết quả).
  void logResultRow(student, attempt.mode, score, answers.length, weakest || "Không còn câu sai");
  return NextResponse.json({ attemptId: attempt.id, score, total: answers.length, wrong });
}

// Lấy tiến độ + sổ câu sai của một học sinh.
export async function GET(req: Request) {
  const id = Number(new URL(req.url).searchParams.get("studentId"));
  const db = await loadDb();
  const attempts = db.attempts.filter((a) => a.studentId === id).slice(-20).reverse();
  const byId = new Map(db.questions.map((q) => [q.id, q]));
  const wrongMap = new Map<number, { q: number; odCode: string; stem: string; correctIndex: number; options: string[]; explanation: string; count: number }>();
  for (const a of db.attempts.filter((x) => x.studentId === id)) {
    for (const ans of a.answers) {
      if (ans.correct) continue;
      const q = byId.get(ans.q);
      if (!q) continue;
      const cur = wrongMap.get(ans.q);
      if (cur) cur.count += 1;
      else wrongMap.set(ans.q, { q: ans.q, odCode: ans.odCode, stem: q.stem, correctIndex: q.correctIndex, options: q.options, explanation: q.explanation, count: 1 });
    }
  }
  const workshops = db.workshops.filter((w) => w.studentId === id).slice(-10).reverse();
  return NextResponse.json({ attempts, wrong: [...wrongMap.values()], workshops });
}
