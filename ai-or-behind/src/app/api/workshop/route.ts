import { NextResponse } from "next/server";
import { loadDb, saveDb, logResultRow } from "@/lib/store";

// Nộp bài workshop cải tiến prompt 2 vòng.
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body.studentId !== "number" || !body.before || !body.after) {
    return NextResponse.json({ error: "Thiếu prompt trước/sau." }, { status: 400 });
  }
  const db = await loadDb();
  const student = db.students.find((s) => s.id === body.studentId);
  if (!student) return NextResponse.json({ error: "Không tìm thấy học sinh." }, { status: 404 });
  const ws = {
    id: db.nextId++, studentId: student.id,
    topicId: String(body.topicId || ""), topicTitle: String(body.topicTitle || ""),
    before: String(body.before).slice(0, 5000), after: String(body.after).slice(0, 5000),
    improvement: String(body.improvement || "").slice(0, 2000),
    risk: String(body.risk || "").slice(0, 2000),
    rubricScore: Number(body.rubricScore) || 0,
    createdAt: new Date().toISOString(),
  };
  db.workshops.push(ws);
  const saved = await saveDb(db);
  if (!saved) return NextResponse.json({ error: "Không lưu được bài workshop — kho dữ liệu đang lỗi." }, { status: 503 });
  void logResultRow(student, "workshop", ws.rubricScore, 10, ws.topicTitle);
  return NextResponse.json({ ok: true, id: ws.id });
}
