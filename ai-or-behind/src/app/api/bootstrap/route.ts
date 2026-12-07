import { NextResponse } from "next/server";
import { loadDb, storageInfo } from "@/lib/store";
import { LESSONS, WORKSHOP_TOPICS, RUBRIC, PLACES, PHASES_700, DOMAIN_TIPS, GMETRIX_CHECKLIST, SAMPLE_GROUPS, SAMPLE_TEST_NOTE, DRILLS, PRACTICE_TESTS, PRACTICE_TESTS_NOTE, CONFUSABLES, TRAP_FORMS, compareStudentsByClass } from "@/lib/data";

// BẮT BUỘC dynamic: route này đọc DB (danh sách học sinh, câu hỏi, trạng
// thái kho lưu trữ) nên không được để Next.js prerender tĩnh lúc build —
// nếu tĩnh, học sinh thầy thêm qua /admin sẽ không hiện cho tới lần
// deploy sau, và trạng thái Redis sẽ là ảnh chụp lúc build.
export const dynamic = "force-dynamic";

// Dữ liệu khởi tạo cho học sinh: danh sách học sinh + câu hỏi KHÔNG kèm đáp án đúng.
export async function GET() {
  const db = await loadDb();
  const info = await storageInfo();
  const questions = db.questions
    .filter((q) => (q as unknown as { isActive?: boolean }).isActive !== false)
    .map((q) => ({ id: q.id, domain: q.domain, odCode: q.odCode, stem: q.stem, options: q.options }));
  return NextResponse.json({
    students: [...db.students].sort(compareStudentsByClass),
    questions,
    lessons: LESSONS,
    workshopTopics: WORKSHOP_TOPICS,
    rubric: RUBRIC,
    strategy: { places: PLACES, phases: PHASES_700, domainTips: DOMAIN_TIPS, gmetrixChecklist: GMETRIX_CHECKLIST, sampleGroups: SAMPLE_GROUPS, sampleTestNote: SAMPLE_TEST_NOTE, drills: DRILLS, practiceTests: PRACTICE_TESTS, practiceTestsNote: PRACTICE_TESTS_NOTE, confusables: CONFUSABLES, trapForms: TRAP_FORMS },
    driveFolderUrl: db.driveFolderUrl,
    storageKind: info.kind,
    storageBackend: info.backend,
    storageOk: info.ok,
    storageError: info.error,
    totalStudents: db.students.length,
  });
}
