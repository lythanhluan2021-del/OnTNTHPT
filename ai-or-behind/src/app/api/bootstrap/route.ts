import { NextResponse } from "next/server";
import { loadDb, storageKind } from "@/lib/store";
import { LESSONS, WORKSHOP_TOPICS, RUBRIC, compareStudentsByClass } from "@/lib/data";

// Dữ liệu khởi tạo cho học sinh: danh sách học sinh + câu hỏi KHÔNG kèm đáp án đúng.
export async function GET() {
  const db = await loadDb();
  const questions = db.questions
    .filter((q) => (q as unknown as { isActive?: boolean }).isActive !== false)
    .map((q) => ({ id: q.id, domain: q.domain, odCode: q.odCode, stem: q.stem, options: q.options }));
  return NextResponse.json({
    students: [...db.students].sort(compareStudentsByClass),
    questions,
    lessons: LESSONS,
    workshopTopics: WORKSHOP_TOPICS,
    rubric: RUBRIC,
    driveFolderUrl: db.driveFolderUrl,
    storageKind: storageKind(),
    totalStudents: db.students.length,
  });
}
