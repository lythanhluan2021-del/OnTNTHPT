import { NextResponse } from "next/server";
import { loadDb } from "@/lib/store";
import { computePlan } from "@/lib/plan";

// BẮT BUỘC dynamic: lộ trình tính từ dữ liệu làm bài hiện tại của học sinh.
export const dynamic = "force-dynamic";

// Lộ trình thông minh của một học sinh: tính từ lượt làm bài + câu sai đã lưu.
export async function GET(req: Request) {
  const id = Number(new URL(req.url).searchParams.get("studentId"));
  if (!id) return NextResponse.json({ error: "Thiếu studentId." }, { status: 400 });
  const db = await loadDb();
  const student = db.students.find((s) => s.id === id);
  if (!student) return NextResponse.json({ error: "Không tìm thấy học sinh." }, { status: 404 });
  return NextResponse.json(computePlan(db, id));
}
