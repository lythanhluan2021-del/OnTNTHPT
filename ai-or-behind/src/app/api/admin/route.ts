import { NextResponse } from "next/server";
import { loadDb, saveDb, verifyPin, hashPin, isDefaultPin, storageInfo, type Db } from "@/lib/store";
import { compareStudentsByClass } from "@/lib/data";
import { computePlan } from "@/lib/plan";

// BẮT BUỘC dynamic: dashboard đọc DB hiện tại, không được cache.
export const dynamic = "force-dynamic";

function needPin(db: Db, pin: unknown): boolean {
  return typeof pin === "string" && verifyPin(db, pin);
}

function csvCell(v: string | number): string {
  const s = String(v ?? "");
  return `"${s.replace(/"/g, '""')}"`;
}

// Xuất toàn bộ dữ liệu (câu hỏi, học sinh, kết quả, workshop) dạng JSON/CSV để thầy tải lên Drive sao lưu.
export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const action = sp.get("action") || "";
  const db = await loadDb();
  if (!needPin(db, sp.get("pin"))) return NextResponse.json({ error: "Sai mã PIN quản trị." }, { status: 401 });

  if (action === "dashboard") {
    const byStudent = db.students.map((s) => {
      const atts = db.attempts.filter((a) => a.studentId === s.id);
      const totalQ = atts.reduce((n, a) => n + a.total, 0);
      const totalC = atts.reduce((n, a) => n + a.score, 0);
      const wrongOd: Record<string, number> = {};
      for (const a of atts) for (const ans of a.answers) if (!ans.correct) wrongOd[ans.odCode] = (wrongOd[ans.odCode] || 0) + 1;
      const weakest = Object.entries(wrongOd).sort((x, y) => y[1] - x[1])[0]?.[0] || "";
      const plan = computePlan(db, s.id);
      return { id: s.id, name: s.name, className: s.className, attempts: atts.length, avgPct: totalQ ? Math.round((totalC / totalQ) * 100) : null, weakestOd: weakest, lastAt: atts[atts.length - 1]?.createdAt || "", masteredOd: plan.odStats.filter((o) => o.mastered).length, streak: plan.streak, stillWrong: plan.stillWrongCount, hasDiagnostic: plan.hasDiagnostic };
    }).sort(compareStudentsByClass);
    const allWrong: Record<string, number> = {};
    for (const a of db.attempts) for (const ans of a.answers) if (!ans.correct) allWrong[ans.odCode] = (allWrong[ans.odCode] || 0) + 1;
    const weakestClass = Object.entries(allWrong).sort((x, y) => y[1] - x[1]).slice(0, 5);
    // Bản đồ cả lớp theo Lĩnh vực (chỉ Lĩnh vực 1–3 có câu trắc nghiệm;
    // Lĩnh vực 4 là đạo đức/pháp luật, ôn qua bài học và workshop).
    const domainWeak = [1, 2, 3].map((d) => {
      let correct = 0;
      let wrong = 0;
      for (const a of db.attempts) for (const ans of a.answers) {
        if (/OD\s*(\d)/i.exec(ans.odCode || "")?.[1] === String(d)) { if (ans.correct) correct += 1; else wrong += 1; }
      }
      const total = correct + wrong;
      return { domain: d, correct, wrong, mastery: total ? Math.round((correct / total) * 100) : null };
    });
    const notStarted = byStudent.filter((s) => s.attempts === 0).map((s) => `${s.name} (${s.className})`);
    const info = await storageInfo();
    return NextResponse.json({
      students: byStudent, weakestClass, totalAttempts: db.attempts.length,
      totalWorkshops: db.workshops.length, storageKind: info.kind, storageBackend: info.backend, storageOk: info.ok, storageError: info.error, isDefaultPin: isDefaultPin(db),
      driveFolderUrl: db.driveFolderUrl, questionCount: db.questions.length,
      domainWeak, notStarted,
      recent: db.attempts.slice(-10).reverse(), workshops: db.workshops.slice(-10).reverse(),
    });
  }

  if (action === "questions") {
    return NextResponse.json({ questions: db.questions });
  }

  if (action === "export") {
    const format = sp.get("format") || "json";
    if (format === "csv") {
      const rows: (string | number)[][] = [["student", "class", "mode", "score", "total", "pct", "createdAt"]];
      for (const a of db.attempts) {
        const s = db.students.find((x) => x.id === a.studentId);
        rows.push([s?.name || "", s?.className || "", a.mode, a.score, a.total, Math.round((a.score / Math.max(a.total, 1)) * 100), a.createdAt]);
      }
      const csv = rows.map((r) => r.map(csvCell).join(",")).join("\n");
      return new NextResponse(csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="ai-or-behind-ket-qua.csv"' } });
    }
    const payload = { exportedAt: new Date().toISOString(), students: db.students, questions: db.questions, attempts: db.attempts, workshops: db.workshops, driveFolderUrl: db.driveFolderUrl };
    return new NextResponse(JSON.stringify(payload, null, 2), { headers: { "Content-Type": "application/json; charset=utf-8", "Content-Disposition": 'attachment; filename="ai-or-behind-du-lieu.json"' } });
  }

  return NextResponse.json({ error: "Không rõ yêu cầu." }, { status: 400 });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body.action !== "string") return NextResponse.json({ error: "Thiếu action." }, { status: 400 });
  const db = await loadDb();
  const action = body.action as string;

  if (action === "verify") {
    return NextResponse.json({ ok: needPin(db, body.pin), isDefaultPin: isDefaultPin(db) });
  }
  if (!needPin(db, body.pin)) return NextResponse.json({ error: "Sai mã PIN quản trị." }, { status: 401 });

  if (action === "setPin") {
    if (typeof body.newPin !== "string" || body.newPin.length < 4) return NextResponse.json({ error: "Mã PIN mới phải có ít nhất 4 ký tự." }, { status: 400 });
    db.adminPinHash = hashPin(body.newPin);
    await saveDb(db);
    return NextResponse.json({ ok: true });
  }
  if (action === "updateSettings") {
    if (typeof body.driveFolderUrl === "string" && body.driveFolderUrl.startsWith("http")) db.driveFolderUrl = body.driveFolderUrl;
    await saveDb(db);
    return NextResponse.json({ ok: true, driveFolderUrl: db.driveFolderUrl });
  }
  if (action === "addStudent") {
    const name = String(body.name || "").trim();
    const className = String(body.className || "").trim();
    if (!name) return NextResponse.json({ error: "Thiếu họ tên." }, { status: 400 });
    if (db.students.some((s) => s.name.toLowerCase() === name.toLowerCase())) return NextResponse.json({ error: "Học sinh này đã có trong danh sách." }, { status: 400 });
    const st = { id: db.nextId++, name, className };
    db.students.push(st);
    await saveDb(db);
    return NextResponse.json({ ok: true, student: st, total: db.students.length });
  }
  if (action === "importStudents") {
    const lines = String(body.text || "").split("\n").map((l) => l.trim()).filter(Boolean);
    let added = 0;
    for (const line of lines) {
      const [name, className] = line.split(/[-–—]/).map((x) => x.trim());
      if (!name) continue;
      if (db.students.some((s) => s.name.toLowerCase() === name.toLowerCase())) continue;
      db.students.push({ id: db.nextId++, name, className: className || "" });
      added += 1;
    }
    await saveDb(db);
    return NextResponse.json({ ok: true, added, total: db.students.length });
  }
  if (action === "deleteStudent") {
    db.students = db.students.filter((s) => s.id !== body.studentId);
    await saveDb(db);
    return NextResponse.json({ ok: true, total: db.students.length });
  }
  if (action === "createQuestion" || action === "updateQuestion") {
    const q = body.question as { id?: number; domain: number; odCode: string; stem: string; options: string[]; correctIndex: number; explanation: string };
    if (!q || !q.stem || !Array.isArray(q.options) || q.options.length < 2) return NextResponse.json({ error: "Câu hỏi thiếu đề bài hoặc phương án." }, { status: 400 });
    if (action === "createQuestion") {
      const nq = { ...q, id: db.nextId++, domain: (q.domain === 2 || q.domain === 3 ? q.domain : 1) as 1 | 2 | 3 };
      db.questions.push(nq);
    } else {
      const i = db.questions.findIndex((x) => x.id === q.id);
      if (i < 0) return NextResponse.json({ error: "Không tìm thấy câu hỏi." }, { status: 404 });
      db.questions[i] = { ...db.questions[i], ...q, id: q.id as number, domain: (q.domain === 2 || q.domain === 3 ? q.domain : 1) as 1 | 2 | 3 };
    }
    await saveDb(db);
    return NextResponse.json({ ok: true, total: db.questions.length });
  }
  if (action === "deleteQuestion") {
    db.questions = db.questions.filter((q) => q.id !== body.questionId);
    await saveDb(db);
    return NextResponse.json({ ok: true, total: db.questions.length });
  }
  if (action === "toggleQuestion") {
    const q = db.questions.find((x) => x.id === body.questionId) as unknown as { isActive?: boolean } | undefined;
    if (q) q.isActive = q.isActive === false ? true : false;
    await saveDb(db);
    return NextResponse.json({ ok: true });
  }
  if (action === "importQuestions") {
    const arr = body.questions as unknown[];
    if (!Array.isArray(arr)) return NextResponse.json({ error: "File JSON phải là một mảng câu hỏi." }, { status: 400 });
    let added = 0;
    for (const raw of arr) {
      const q = raw as { domain?: number; odCode?: string; stem?: string; options?: string[]; correctIndex?: number; explanation?: string };
      if (!q?.stem || !Array.isArray(q.options) || typeof q.correctIndex !== "number") continue;
      db.questions.push({ id: db.nextId++, domain: (q.domain === 2 || q.domain === 3 ? q.domain : 1) as 1 | 2 | 3, odCode: q.odCode || "", stem: q.stem, options: q.options, correctIndex: q.correctIndex, explanation: q.explanation || "" });
      added += 1;
    }
    await saveDb(db);
    return NextResponse.json({ ok: true, added, total: db.questions.length });
  }
  return NextResponse.json({ error: "Không rõ yêu cầu." }, { status: 400 });
}
