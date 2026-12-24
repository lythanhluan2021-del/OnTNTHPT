"use client";

import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import { Question, StudentAttempt, Subject, Topic, MockExam, ExamResult } from "@/types";
import { INITIAL_QUESTIONS, INITIAL_SUBJECTS } from "@/data/sampleBank";
import { Sidebar } from "@/components/Layout/Sidebar";
import { CamNangView } from "@/components/Theory/CamNangView";
import { BottomNav } from "@/components/Layout/BottomNav";
import { Header } from "@/components/Layout/Header";
import { FixedBottomBar } from "@/components/Layout/FixedBottomBar";
import { QuestionCard } from "@/components/Practice/QuestionCard";
import { StepHintPanel } from "@/components/Practice/StepHintPanel";
import { SocraticTutorDrawer } from "@/components/Practice/SocraticTutorDrawer";
import { StatsDashboard } from "@/components/Analytics/StatsDashboard";
import { SubjectSwitchModal } from "@/components/Layout/SubjectSwitchModal";
import { TheoryViewer } from "@/components/Theory/TheoryViewer";
import { soundManager } from "@/lib/audioEffects";
import { ttsManager } from "@/lib/ttsManager";
import { buildQuestionSpeechText } from "@/lib/questionSpeech";
import {
  BookOpen,
  ListOrdered,
  CheckCheck,
  PenLine,
  Terminal,
  Globe,
  Database,
  Shuffle,
  RotateCcw,
  Sparkles,
  ShieldAlert,
  ArrowRight,
  Award,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { LoginModal } from "@/components/Auth/LoginModal";
import { StudentLoginGate } from "@/components/Auth/StudentLoginGate";
import { ExamResultModal } from "@/components/Exam/ExamResultModal";
import { stripExamForStudent, stripQuestionForStudent } from "@/lib/examStrip";

// M21 (06/12/2026): tách bundle — các component nặng chỉ hiện theo điều kiện
// (IDE, drawer IDE, màn thi) được tải lười bằng next/dynamic, KHÔNG nằm trong
// chunk trang chủ nữa. Tất cả đều dùng browser API (localStorage/window) nên
// ssr: false; mỗi cái có fallback "Đang tải…" để không trắng màn hình.
function LazyLoading({ label }: { label: string }) {
  return (
    <div className="flex min-h-[40vh] items-center justify-center py-16">
      <div className="animate-pulse text-sm font-semibold text-slate-500">{label}</div>
    </div>
  );
}

function LazyExamLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#e6ecf5]">
      <div className="animate-pulse text-sm font-semibold text-slate-500">Đang tải bài thi…</div>
    </div>
  );
}

function LazyDrawerLoading({ label }: { label: string }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40">
      <div className="rounded-lg bg-white px-4 py-3 text-sm font-semibold text-slate-600 shadow-lg">
        {label}
      </div>
    </div>
  );
}

const PythonIde = dynamic(
  () => import("@/components/PythonIde/PythonIde").then((m) => m.PythonIde),
  { ssr: false, loading: () => <LazyLoading label="Đang tải Python IDE…" /> }
);
const PythonIdeDrawer = dynamic(
  () => import("@/components/PythonIde/PythonIdeDrawer").then((m) => m.PythonIdeDrawer),
  { ssr: false, loading: () => <LazyDrawerLoading label="Đang tải Python IDE…" /> }
);
const HtmlCssIde = dynamic(
  () => import("@/components/HtmlCssIde/HtmlCssIde").then((m) => m.HtmlCssIde),
  { ssr: false, loading: () => <LazyLoading label="Đang tải Web IDE…" /> }
);
const HtmlCssIdeDrawer = dynamic(
  () => import("@/components/HtmlCssIde/HtmlCssIdeDrawer").then((m) => m.HtmlCssIdeDrawer),
  { ssr: false, loading: () => <LazyDrawerLoading label="Đang tải Web IDE…" /> }
);
const SqlIde = dynamic(
  () => import("@/components/SqlStudio/SqlIde").then((m) => m.SqlIde),
  { ssr: false, loading: () => <LazyLoading label="Đang tải SQL Studio…" /> }
);
const SqlIdeDrawer = dynamic(
  () => import("@/components/SqlStudio/SqlIdeDrawer").then((m) => m.SqlIdeDrawer),
  { ssr: false, loading: () => <LazyDrawerLoading label="Đang tải SQL Studio…" /> }
);
const MockExamView = dynamic(
  () => import("@/components/Exam/MockExamView").then((m) => m.MockExamView),
  { ssr: false, loading: () => <LazyExamLoading /> }
);
import { QuestionPalette } from "@/components/Practice/QuestionPalette";
import { WeeklyGoalCard } from "@/components/Practice/WeeklyGoalCard";
import { PracticeSlimBar } from "@/components/Practice/PracticeSlimBar";
import { getQuestionLanguage } from "@/lib/ttsManager";
import { StageCompletionModal } from "@/components/Practice/StageCompletionModal";
import { generateMockExamForSubject } from "@/lib/matrixExamGenerator";
import { checkShortAnswer } from "@/data/mockExamGenerator";
import { shuffleTopicQuestions } from "@/lib/questionShuffler";
import { filterSubjectsForStudent } from "@/lib/studentVisibleSubjects";
import { TodayView } from "@/components/Coach/TodayView";
import { CoachPaper, CoachState, CoachTargetLevel, CoachTaskId, emptyCoachState } from "@/types/coach";
import {
  RoadmapStage,
  applyCheckpointResult,
  applyCoachAnswer,
  buildDailyPlan,
  buildPaperExam,
  buildRoadmap,
  buildWeek24ExamFromResult,
  listWeek24Papers,
  markTaskDone,
  recomputeMasteredTopics,
  roadmapOf,
  selectCheckpointQuestions,
  selectDiagnostic28,
  todayDateString,
} from "@/lib/coachEngine";
import { WEEK24_PAPERS, WEEK24_TOPIC_ID, isWeek24PaperId } from "@/lib/week24Papers";
import {
  Week24TopicView,
  type Week24PaperBoard,
} from "@/components/Coach/Week24TopicView";
import {
  enqueueAttempts,
  subscribeSyncQueue,
  getSyncQueueState,
  type SyncQueueStatus,
} from "@/lib/attemptSyncQueue";
import { ExamDefinition, ExamSubmission } from "@/types/examManagement";
const StrictExamRunner = dynamic(
  () => import("@/components/Exam/StrictExamRunner").then((m) => m.StrictExamRunner),
  { ssr: false, loading: () => <LazyExamLoading /> }
);

export default function AppHome() {
  const { user, isLoggedIn, isAuthLoading, isAdmin } = useAuth();

  // 1. Data States
  const [subjects, setSubjects] = useState<Subject[]>(INITIAL_SUBJECTS);
  const [questions, setQuestions] = useState<Question[]>(INITIAL_QUESTIONS);
  const [attempts, setAttempts] = useState<StudentAttempt[]>([]);

  // M8 (06/12/2026): cây bài học HS thấy — ẩn môn/chủ đề mẫu hoặc chưa có
  // câu hỏi thật (đếm từ bank); admin/giáo viên vẫn thấy toàn bộ để kiểm tra.
  // Tuần 24–25: topic có 0 câu lẻ nhưng có 2 đề đăng ký nên vẫn hiện với HS.
  // Tuần 30–35 (11/12/2026, theo ý thầy): topic chưa có câu/đề nhưng vẫn hiện
  // để HS thấy đủ lộ trình tới tuần 35; bấm vào chưa có nội dung để làm.
  const visibleSubjects = useMemo(
    () =>
      isAdmin
        ? subjects
        : filterSubjectsForStudent(
            subjects,
            questions,
            new Set([WEEK24_TOPIC_ID, "tin-giai-de-mau"])
          ),
    [subjects, questions, isAdmin]
  );

  // Thi thử Tuần 24–25 (08/12/2026): trạng thái đề đã làm + đáp án thầy đã
  // mở + điểm trung bình lớp từng đề + bảng xếp hạng công khai.
  const [week24Status, setWeek24Status] = useState<{
    attempted: Record<string, { score: number; submitTime: number; tabSwitchCount: number }>;
    revealedPaperIds: string[];
    classAverage: Record<string, number | null>;
  } | null>(null);
  const [week24Leaderboard, setWeek24Leaderboard] = useState<
    Record<string, Week24PaperBoard>
  >({});
  const [week24History, setWeek24History] = useState<ExamResult[]>([]);
  const week24Papers = useMemo(() => listWeek24Papers(questions), [questions]);
  const week24StatusByPaper = useMemo(() => {
    const out: Record<string, { attempted: boolean; score?: number }> = {};
    for (const [paperId, a] of Object.entries(week24Status?.attempted || {})) {
      out[paperId] = { attempted: true, score: a.score };
    }
    return out;
  }, [week24Status]);
  const week24RevealedByPaper = useMemo(() => {
    const out: Record<string, boolean> = {};
    for (const id of week24Status?.revealedPaperIds || []) out[id] = true;
    return out;
  }, [week24Status]);

  const refreshWeek24Status = useCallback(async () => {
    try {
      const res = await fetch("/api/exams/week24?view=status", {
        credentials: "same-origin",
      });
      const data = await res.json().catch(() => null);
      if (data?.success) {
        setWeek24Status({
          attempted: data.attempted || {},
          revealedPaperIds: data.revealedPaperIds || [],
          classAverage: data.classAverage || {},
        });
        // Lịch sử bài làm từ máy chủ là chuẩn (đổi máy vẫn xem lại được);
        // gộp với bản local, bản server thắng khi trùng đề.
        if (Array.isArray(data.myHistory)) {
          setWeek24History((prev) => {
            const server = data.myHistory as ExamResult[];
            const serverPapers = new Set(server.map((r) => r.paperId));
            const localOnly = prev.filter((r) => !serverPapers.has(r.paperId));
            return [...server, ...localOnly].sort((a, b) => b.endTime - a.endTime);
          });
        }
      }
      const boards: Record<string, Week24PaperBoard> = {};
      await Promise.all(
        WEEK24_PAPERS.map(async (p) => {
          try {
            const r = await fetch(
              `/api/exams/week24?view=leaderboard&paperId=${p.id}`,
              { credentials: "same-origin" }
            );
            const d = await r.json().catch(() => null);
            if (d?.success) {
              boards[p.id] = {
                average: d.average ?? null,
                participants: d.participants ?? 0,
                top: (d.rows || []).map((row: { studentName: string; score: number }) => ({
                  studentName: row.studentName,
                  score: row.score,
                })),
              };
            }
          } catch {
            // Bỏ qua từng đề: bảng của đề đó chỉ trống.
          }
        })
      );
      setWeek24Leaderboard(boards);
    } catch {
      // Bỏ qua: màn Tuần 24–25 vẫn mở được, chỉ thiếu trạng thái.
    }
  }, []);

  const loadWeek24History = useCallback(() => {
    try {
      const raw = localStorage.getItem("thpt_mock_exam_results");
      const list: ExamResult[] = raw ? JSON.parse(raw) : [];
      setWeek24History(
        list.filter(
          (r) => r.paperId && isWeek24PaperId(r.paperId) && r.isPracticeRetake !== true
        )
      );
    } catch {
      setWeek24History([]);
    }
  }, []);

  useEffect(() => {
    if (!user) {
      setWeek24Status(null);
      setWeek24Leaderboard({});
      setWeek24History([]);
      return;
    }
    refreshWeek24Status();
    loadWeek24History();
  }, [user, refreshWeek24Status, loadWeek24History]);

  // Trạng thái đồng bộ bài làm lên máy chủ (hàng đợi có retry, xem attemptSyncQueue.ts)
  const [syncQueue, setSyncQueue] = useState<{ pending: number; status: SyncQueueStatus }>(
    () => getSyncQueueState()
  );

  useEffect(() => {
    const unsubscribe = subscribeSyncQueue(setSyncQueue);
    return unsubscribe;
  }, []);

  // 2. Navigation States
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>("tin-hoc-12");
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    INITIAL_SUBJECTS[0].topics[0].id
  );
  const [activeTab, setActiveTab] = useState<"practice" | "analytics" | "theory" | "ide" | "web-ide" | "sql-ide" | "today">("practice");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [camNangTopicId, setCamNangTopicId] = useState<string | null>(null);
  // Màn luyện tối giản (phương án D mốc 1): bảng điều hướng câu + nhiệm vụ
  // tuần thu gọn sau thanh mỏng, bấm vào tiến độ mới mở.
  const [isPracticePanelExpanded, setIsPracticePanelExpanded] = useState(false);
  // Sidebar thu gọn thành thanh icon (nhớ theo máy, chỉ áp dụng trên máy tính)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => {
    try {
      return localStorage.getItem("sino_sidebar_collapsed") === "1";
    } catch {
      return false;
    }
  });
  const toggleSidebarCollapsed = () => {
    setIsSidebarCollapsed((prev) => {
      try {
        localStorage.setItem("sino_sidebar_collapsed", prev ? "0" : "1");
      } catch {
        // Bỏ qua lỗi ghi localStorage
      }
      return !prev;
    });
  };
  const [ideCodeToRun, setIdeCodeToRun] = useState<string | undefined>(undefined);
  const [isIdeDrawerOpen, setIsIdeDrawerOpen] = useState(false);
  const [ideDrawerCode, setIdeDrawerCode] = useState<string | undefined>(undefined);
  const [ideDrawerStdin, setIdeDrawerStdin] = useState<string | undefined>(undefined);
  const [ideDrawerTitle, setIdeDrawerTitle] = useState<string | undefined>(undefined);
  const [ideDrawerTargetAnswer, setIdeDrawerTargetAnswer] = useState<string | undefined>(undefined);
  const [ideDrawerQuestionNumber, setIdeDrawerQuestionNumber] = useState<number | string | undefined>(undefined);

  // Web IDE (HTML & CSS) States
  const [webIdeCodeToRun, setWebIdeCodeToRun] = useState<{ html?: string; css?: string } | undefined>(undefined);
  const [isWebIdeDrawerOpen, setIsWebIdeDrawerOpen] = useState(false);
  const [webIdeDrawerHtml, setWebIdeDrawerHtml] = useState<string | undefined>(undefined);
  const [webIdeDrawerCss, setWebIdeDrawerCss] = useState<string | undefined>(undefined);
  const [webIdeDrawerTitle, setWebIdeDrawerTitle] = useState<string | undefined>(undefined);
  const [webIdeDrawerTargetAnswer, setWebIdeDrawerTargetAnswer] = useState<string | undefined>(undefined);
  const [webIdeDrawerQuestionNumber, setWebIdeDrawerQuestionNumber] = useState<number | string | undefined>(undefined);

  // SQL Studio (CSDL & Truy vấn SQL) States
  const [sqlCodeToRun, setSqlCodeToRun] = useState<string | undefined>(undefined);
  const [sqlDatasetIdToRun, setSqlDatasetIdToRun] = useState<string | undefined>(undefined);
  const [isSqlDrawerOpen, setIsSqlDrawerOpen] = useState(false);
  const [sqlDrawerQuery, setSqlDrawerQuery] = useState<string | undefined>(undefined);
  const [sqlDrawerDatasetId, setSqlDrawerDatasetId] = useState<string | undefined>(undefined);
  const [sqlDrawerTitle, setSqlDrawerTitle] = useState<string | undefined>(undefined);
  const [sqlDrawerTargetQuestionId, setSqlDrawerTargetQuestionId] = useState<string | undefined>(undefined);

  // Mặc định mở sidebar trên màn hình máy tính (>= 768px)
  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth >= 768) {
      setIsSidebarOpen(true);
    }
  }, []);
  const [isSubjectModalOpen, setIsSubjectModalOpen] = useState(false);

  // 3. Question Practice States
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<"A" | "B" | "C" | "D" | null>(
    null
  );
  const [selectedTF, setSelectedTF] = useState<Record<string, boolean | null>>({});
  const [shortAnswerInput, setShortAnswerInput] = useState<string>("");
  const [hasAnswered, setHasAnswered] = useState(false);
  const [hintLevel, setHintLevel] = useState(0);
  const [isHintOpen, setIsHintOpen] = useState(false);
  const [isSocraticOpen, setIsSocraticOpen] = useState(false);
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());
  const [activeQuestionFormat, setActiveQuestionFormat] = useState<"all" | "mc" | "tf" | "sa">("mc");

  // Tab nguồn câu hỏi trong topic: "Luyện tập" (câu ôn tập cũ) | "Thử sức" (chỉ câu đề thi thật)
  const [activePracticeSource, setActivePracticeSource] = useState<"practice" | "exam">("practice");

  // Nguồn muốn mở khi chọn topic từ dòng con "Thử sức" trong sidebar — effect đổi
  // chủ đề sẽ dùng giá trị này thay vì mặc định về "practice" (xem useEffect bên dưới).
  const pendingPracticeSourceRef = useRef<"practice" | "exam" | null>(null);

  // Đảo ngẫu nhiên câu hỏi & đáp án (Tránh học thuộc lòng theo vị trí)
  const [isShuffleEnabled, setIsShuffleEnabled] = useState<boolean>(true);
  const [shuffleSeed, setShuffleSeed] = useState<number>(0);
  const [sessionAnswers, setSessionAnswers] = useState<
    Record<
      string,
      {
        answered: boolean;
        isCorrect: boolean;
        selectedOption?: "A" | "B" | "C" | "D" | null;
        selectedTF?: Record<string, boolean>;
        shortAnswer?: string;
      }
    >
  >({});
  const [shuffleToastMessage, setShuffleToastMessage] = useState<string | null>(null);

  // 4. Mock Exam (Thi thử 50 phút chuẩn Bộ GD&ĐT) States
  const [activeMockExam, setActiveMockExam] = useState<MockExam | null>(null);
  const [examResult, setExamResult] = useState<ExamResult | null>(null);
  const [isExamResultModalOpen, setIsExamResultModalOpen] = useState(false);
  const [reviewModeResult, setReviewModeResult] = useState<ExamResult | null>(null);

  // 5. Formal Teacher-Published Proctored Exams (Khảo thí & Kiểm tra trực tuyến)
  const [activeStrictExam, setActiveStrictExam] = useState<ExamDefinition | null>(null);
  const [strictExamResult, setStrictExamResult] = useState<ExamSubmission | null>(null);
  const [isStrictResultModalOpen, setIsStrictResultModalOpen] = useState(false);
  const [publishedExams, setPublishedExams] = useState<ExamDefinition[]>([]);

  // 6. Gamification & Bite-Sized Stage States
  const [comboStreak, setComboStreak] = useState<number>(0);
  const [maxComboInSession, setMaxComboInSession] = useState<number>(0);
  const [practiceFilterMode, setPracticeFilterMode] = useState<"all" | "quick10" | "cam15" | "mistakes" | "coach">("all");

  // ===== "HÔM NAY" — HUẤN LUYỆN VIÊN CÁ NHÂN (07/12/2026) =====
  // Phiên luyện của huấn luyện viên chạy trên đúng luồng luyện tập hiện có
  // (QuestionCard + gợi ý Socratic + TTS + IDE + handleCheckAnswer + attempts
  // đồng bộ server): chỉ khác ở nguồn câu hỏi (kế hoạch máy soạn / hàng đợi
  // ôn / bài chẩn đoán) + lý do chọn từng câu. Cây bài học + tab Luyện tập
  // cũ không đổi gì.
  const [coachState, setCoachState] = useState<CoachState | null>(null);
  const [coachSession, setCoachSession] = useState<{
    kind: "weak" | "review" | "diagnostic" | "checkpoint";
    questions: Question[];
    reasons: Record<string, { reason: string; sourceLabel: string }>;
  } | null>(null);
  const [coachNotice, setCoachNotice] = useState<string | null>(null);
  // Câu nào đã áp dụng vào hàng đợi ôn/tốt nghiệp (tránh tính trùng khi
  // effect chạy lại do coachState/attempts đổi).
  const coachProcessedRef = useRef<Set<string>>(new Set());
  // Phiên đã kết thúc (đánh dấu việc xong + lưu chẩn đoán) — chạy 1 lần.
  const coachFinishedRef = useRef(false);
  const [stageModalInfo, setStageModalInfo] = useState<{
    isOpen: boolean;
    stageIndex: number;
    stageName: string;
    totalQuestions: number;
    correctCount: number;
    maxCombo: number;
    hasNextStage: boolean;
    nextStageStartIndex: number;
    stageStartIndex: number;
  } | null>(null);

  // Nạp danh sách đề thi chính thức do Giáo viên xuất bản từ Server và Local
  useEffect(() => {
    let isMounted = true;

    const loadPublishedExams = async () => {
      try {
        const res = await fetch("/api/exams?published=true");
        if (res.ok) {
          const data = await res.json();
          if (data.success && Array.isArray(data.exams)) {
            const filtered = data.exams.filter(
              (ex: ExamDefinition) =>
                ex.status === "published" &&
                (ex.targetClasses.includes("all") || (!!user?.className && ex.targetClasses.includes(user.className)) || !user?.className)
            );
            if (isMounted) setPublishedExams(filtered);
            return;
          }
        }
      } catch (err) {
        console.warn("Lỗi tải đề thi từ máy chủ, chuyển sang kiểm tra bộ nhớ đệm:", err);
      }

      // Dự phòng từ localStorage nếu offline.
      // Việc (19): bản dự phòng này là đề ĐẦY ĐỦ do admin lưu (kèm đáp án
      // + mật khẩu) nên phải lược như server lược trước khi đưa cho HS —
      // nếu không, mất mạng là HS lại thấy đáp án. Gán mã đề bằng cùng
      // công thức băm server dùng (stripExamForStudent).
      try {
        const raw = localStorage.getItem("thpt_admin_exams");
        if (raw) {
          const list: ExamDefinition[] = JSON.parse(raw);
          const filtered = list.filter(
            (ex) =>
              ex.status === "published" &&
              (ex.targetClasses.includes("all") || (!!user?.className && ex.targetClasses.includes(user.className)) || !user?.className)
          );
          const studentId = user?.id || user?.username || "hs-01";
          if (isMounted) setPublishedExams(filtered.map((ex) => stripExamForStudent(ex, studentId)));
        }
      } catch {
        // Ignored
      }
    };

    loadPublishedExams();
    const interval = setInterval(loadPublishedExams, 6000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, [user]);

  // Khôi phục bài thi đang làm dở nếu học sinh tải lại trang giữa giờ thi
  // (MockExamView / StrictExamRunner đã lưu deadline + đáp án vào localStorage).
  useEffect(() => {
    if (activeMockExam || activeStrictExam) return;
    try {
      const rawMock = localStorage.getItem("thpt_mock_exam_active");
      if (rawMock) {
        const savedExam: MockExam = JSON.parse(rawMock);
        const dl = JSON.parse(
          localStorage.getItem(`thpt_mock_exam_deadline_${savedExam.id}`) || "null"
        );
        if (dl && dl.deadline > Date.now()) {
          // Đề Tuần 24–25 lưu từ bản cũ có thể còn đáp án trong localStorage:
          // lược lại trước khi khôi phục (bản mới vốn đã sạch).
          setActiveMockExam(
            savedExam.paperId && isWeek24PaperId(savedExam.paperId)
              ? {
                  ...savedExam,
                  questions: savedExam.questions.map((q) =>
                    stripQuestionForStudent(q, { keepShuffleMap: true })
                  ),
                }
              : savedExam
          );
        } else {
          localStorage.removeItem("thpt_mock_exam_active");
          localStorage.removeItem(`thpt_mock_exam_deadline_${savedExam.id}`);
          localStorage.removeItem(`thpt_mock_exam_answers_${savedExam.id}`);
          localStorage.removeItem(`thpt_mock_exam_tabswitches_${savedExam.id}`);
        }
      }
    } catch { /* ignore */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (activeStrictExam || publishedExams.length === 0) return;
    try {
      const raw = localStorage.getItem("thpt_strict_exam_active");
      if (!raw) return;
      const { examId } = JSON.parse(raw);
      const exam = publishedExams.find((e) => e.id === examId);
      if (exam) setActiveStrictExam(exam);
      else localStorage.removeItem("thpt_strict_exam_active");
    } catch { /* ignore */ }
  }, [publishedExams, activeStrictExam]);

  const handleStartMockExam = () => {
    soundManager.playClick();
    const subjectName =
      subjects.find((s) => s.id === selectedSubjectId)?.name || "Tin học";
    const { exam: newExam, warnings } = generateMockExamForSubject(
      questions,
      selectedSubjectId,
      subjectName,
      `Đề thi thử Tốt nghiệp THPT 2027 - Môn ${subjectName} (${new Date().toLocaleDateString("vi-VN")})`
    );
    if (warnings.length > 0) console.warn("[Thi thử]", warnings);
    setActiveMockExam(newExam);
    setReviewModeResult(null);
    setExamResult(null);
    setIsExamResultModalOpen(false);
  };

  const handleFinishMockExam = (result: ExamResult) => {
    const isPracticeRetake = result.isPracticeRetake === true;
    // Thi thử Tuần 24–25: đề đã lược đáp án nên điểm client chỉ là tạm
    // (0) — chờ máy chủ chấm xong mới hiện kết quả/lưu lịch sử/cập nhật
    // lộ trình bằng điểm máy chủ.
    const isWeek24Result = !!result.paperId && isWeek24PaperId(result.paperId);
    if (!isWeek24Result) {
      setExamResult(result);
      setIsExamResultModalOpen(true);
    }
    // "Hôm nay" việc 3: nộp bài thi thử đúng chuẩn (đề thật) thì đánh dấu
    // xong việc thi thử trong ngày.
    if (!isWeek24Result && !isPracticeRetake && result.examId.startsWith("coach-paper-") && coachState) {
      persistCoachState(markTaskDone(coachState, "mock", todayDateString()));
      setCoachNotice("Đã xong bài thi thử hôm nay — điểm đã chấm phía máy chủ.");
    }
    // Điểm thi thử cập nhật thang điểm lộ trình (mọi đề thi thử có điểm).
    if (!isWeek24Result && !isPracticeRetake && coachState && typeof result.totalScore === "number") {
      const rm = roadmapOf(coachState);
      persistCoachState({
        ...coachState,
        roadmap: {
          ...rm,
          lastMockAt: result.endTime || Date.now(),
          lastMockScore: result.totalScore,
          bestScore: Math.max(rm.bestScore ?? 0, result.totalScore),
        },
        updatedAt: Date.now(),
      });
      loadWeek24History();
    }
    // Lưu lịch sử thi thử (bài luyện lại không lưu vào lịch sử chính thức;
    // Tuần 24–25 lưu sau khi máy chủ chấm, ở dưới)
    if (!isWeek24Result && !isPracticeRetake) try {
      const savedExams = localStorage.getItem("thpt_mock_exam_results");
      const list = savedExams ? JSON.parse(savedExams) : [];
      list.unshift(result);
      localStorage.setItem("thpt_mock_exam_results", JSON.stringify(list.slice(0, 50)));
    } catch {
      // Ignored
    }

    // M11: lưu bài thi thử lên máy chủ để giáo viên xem được số lần rời màn
    // hình (trước đây chỉ lưu localStorage trên máy học sinh nên admin không
    // bao giờ thấy). Thi thử tự luyện: KHÔNG trừ điểm, KHÔNG đình chỉ —
    // chỉ ghi nhận số lần rời màn hình vào bài nộp, giống bài thi nghiêm ngặt
    // (isDisqualified: false, isAutoSubmitted: false). Admin xem ở
    // ExamManagementView (poll /api/exams/submissions 3 giây/lần, cột
    // tabSwitchCount). Lưu ý: examId thi thử là id duy nhất theo lần làm
    // ("exam-<ts>-...") nên bài này chỉ hiện trong danh sách "tất cả bài nộp",
    // không gắn vào một kỳ thi đã phát hành nào.
    const submission: ExamSubmission = {
      id: `sub-mock-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      examId: result.examId,
      examTitle: result.examTitle,
      // Tuần 24–25: gắn mã đề để server kiểm tra 1 lần làm/đề + thống kê theo đề.
      paperId: result.paperId,
      examKind: "mock",
      isPracticeRetake: isPracticeRetake ? true : undefined,
      candidateNumber: user?.id || user?.username || "hs-01",
      studentId: user?.id || user?.username || "hs-01",
      studentName: result.studentName,
      className: result.className || user?.className || "",
      startTime: result.startTime,
      submitTime: result.endTime,
      timeSpentSeconds: result.timeSpentSeconds,
      tabSwitchCount: result.tabSwitchCount,
      violations: [],
      isDisqualified: false,
      // Nộp tự động (hết giờ / rời màn hình quá 3 lần) thì ghi lại lý do.
      isAutoSubmitted: result.autoSubmittedReason !== undefined,
      mcScore: result.mcScore,
      tfScore: result.tfScore,
      saScore: result.saScore,
      totalScore: result.totalScore,
      totalCorrectMc: result.totalCorrectMc,
      totalCorrectTfStatements: result.totalCorrectTfStatements,
      totalCorrectSa: result.totalCorrectSa,
      details: result.details,
    };
    if (!isWeek24Result && !isPracticeRetake) try {
      const raw =
        localStorage.getItem("thpt_exam_submissions") ||
        localStorage.getItem("thpt_admin_exam_submissions");
      const list = raw ? JSON.parse(raw) : [];
      list.unshift(submission);
      localStorage.setItem("thpt_exam_submissions", JSON.stringify(list));
      localStorage.setItem("thpt_admin_exam_submissions", JSON.stringify(list));
    } catch {
      // Ignored
    }
    fetch("/api/exams/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(submission),
    })
      .then(async (res) => {
        // Việc (18): điểm server chấm lại mới là chuẩn. Nếu lệch với điểm
        // client đã hiện, đổi sang điểm server (kèm log warn để theo dõi).
        try {
          const data = await res.json();
          if (isWeek24Result) {
            if (!data?.success || typeof data.totalScore !== "number") {
              alert(data?.message || "Máy chủ chưa chấm được bài. Vui lòng báo giáo viên.");
              return;
            }
            const serverResult: ExamResult = {
              ...result,
              isPracticeRetake: data.isPracticeRetake === true ? true : undefined,
              mcScore: typeof data.mcScore === "number" ? data.mcScore : 0,
              tfScore: typeof data.tfScore === "number" ? data.tfScore : 0,
              saScore: typeof data.saScore === "number" ? data.saScore : 0,
              totalScore: data.totalScore,
              totalCorrectMc: typeof data.totalCorrectMc === "number" ? data.totalCorrectMc : 0,
              totalCorrectTfStatements:
                typeof data.totalCorrectTfStatements === "number" ? data.totalCorrectTfStatements : 0,
              totalCorrectSa: typeof data.totalCorrectSa === "number" ? data.totalCorrectSa : 0,
              details: Array.isArray(data.details) ? data.details : result.details,
            };
            setExamResult(serverResult);
            setIsExamResultModalOpen(true);
            if (serverResult.isPracticeRetake !== true) {
              if (coachState) {
                const rm = roadmapOf(coachState);
                persistCoachState({
                  ...markTaskDone(coachState, "mock", todayDateString()),
                  roadmap: {
                    ...rm,
                    lastMockAt: serverResult.endTime || Date.now(),
                    lastMockScore: serverResult.totalScore,
                    bestScore: Math.max(rm.bestScore ?? 0, serverResult.totalScore),
                  },
                  updatedAt: Date.now(),
                });
              }
              try {
                const savedExams = localStorage.getItem("thpt_mock_exam_results");
                const list = savedExams ? JSON.parse(savedExams) : [];
                list.unshift(serverResult);
                localStorage.setItem("thpt_mock_exam_results", JSON.stringify(list.slice(0, 50)));
              } catch {
                // Ignored
              }
              refreshWeek24Status();
              loadWeek24History();
            }
            return;
          }
          // Máy chủ quyết định chính thức/luyện lại: nếu máy chủ xếp bài này
          // là luyện lại (đã có điểm chính thức) thì nhãn kết quả phải theo.
          if (data?.success && data.isPracticeRetake === true && !isPracticeRetake) {
            setExamResult((prev) =>
              prev && prev.examId === result.examId
                ? { ...prev, isPracticeRetake: true }
                : prev
            );
          }
          if (
            data?.success &&
            typeof data.totalScore === "number" &&
            Math.abs(data.totalScore - result.totalScore) > 0.001
          ) {
            console.warn(
              `[Thi thử] Điểm server (${data.totalScore}) lệch điểm máy (${result.totalScore}) — hiện điểm server.`
            );
            setExamResult({
              ...result,
              mcScore: typeof data.mcScore === "number" ? data.mcScore : result.mcScore,
              tfScore: typeof data.tfScore === "number" ? data.tfScore : result.tfScore,
              saScore: typeof data.saScore === "number" ? data.saScore : result.saScore,
              totalScore: data.totalScore,
              totalCorrectMc:
                typeof data.totalCorrectMc === "number"
                  ? data.totalCorrectMc
                  : result.totalCorrectMc,
              totalCorrectTfStatements:
                typeof data.totalCorrectTfStatements === "number"
                  ? data.totalCorrectTfStatements
                  : result.totalCorrectTfStatements,
              totalCorrectSa:
                typeof data.totalCorrectSa === "number"
                  ? data.totalCorrectSa
                  : result.totalCorrectSa,
            });
          }
        } catch {
          // Bỏ qua: giữ điểm client đã hiện.
        }
      })
      .catch((err) => {
        console.error("Lỗi gửi bài thi thử lên máy chủ:", err);
        if (isWeek24Result) {
          alert("Chưa gửi được bài lên máy chủ chấm điểm. Vui lòng kiểm tra mạng và báo giáo viên.");
        }
      });
  };

  const handleReviewExam = () => {
    setReviewModeResult(examResult);
    setIsExamResultModalOpen(false);
  };

  const handleRetakeExam = () => {
    setIsExamResultModalOpen(false);
    // Đề Tuần 24–25: thi lại cùng đề để luyện, điểm chính thức giữ lần đầu.
    if (examResult?.paperId && isWeek24PaperId(examResult.paperId)) {
      const paper = week24Papers.find((p) => p.id === examResult.paperId);
      if (paper) handleStartPracticeRetake(paper);
      return;
    }
    handleStartMockExam();
  };

  // Đề thi thử Tuần 24–25 cấp từ máy chủ đã lược đáp án/lời giải/gợi ý
  // (13/12/2026) — client không tự dựng đề từ ngân hàng nữa.
  const fetchWeek24Exam = async (
    paper: CoachPaper,
    practiceRetake: boolean
  ): Promise<MockExam | null> => {
    try {
      const res = await fetch(
        `/api/exams/week24?view=paper&paperId=${encodeURIComponent(paper.id)}${practiceRetake ? "&practice=1" : ""}`
      );
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success || !data.exam?.questions?.length) {
        alert(data?.message || "Chưa tải được đề thi từ máy chủ. Vui lòng thử lại.");
        return null;
      }
      return data.exam as MockExam;
    } catch {
      alert("Chưa tải được đề thi từ máy chủ. Vui lòng kiểm tra mạng rồi thử lại.");
      return null;
    }
  };

  // Thi lại để luyện đề Tuần 24–25 đã làm chính thức (12/12/2026): trộn lại
  // thứ tự câu/phương án như lần đầu, nhãn luyện lại trong phòng thi, máy
  // chủ chỉ chấm trả kết quả — không lưu, không ghi đè điểm chính thức.
  const handleStartPracticeRetake = async (paper: CoachPaper) => {
    if (!isWeek24PaperId(paper.id)) return;
    if (!week24Status?.attempted[paper.id]) {
      alert("Em chưa làm chính thức đề này. Hãy làm chính thức trước, sau đó mới thi lại để luyện.");
      return;
    }
    const exam24 = await fetchWeek24Exam(paper, true);
    if (!exam24) return;
    soundManager.playClick();
    setActiveMockExam(exam24);
    setReviewModeResult(null);
    setExamResult(null);
    setIsExamResultModalOpen(false);
  };

  // Xem lại bài Tuần 24–25 từ lịch sử: dựng lại đúng đề như lúc thi
  // (thứ tự câu gốc + phương án khôi phục từ shuffleMap đã lưu).
  const handleReviewWeek24History = (result: ExamResult) => {
    if (!result.paperId) return;
    const paper = week24Papers.find((p) => p.id === result.paperId);
    if (!paper) return;
    const exam = buildWeek24ExamFromResult(
      questions,
      paper,
      currentSubject?.name || "Tin học",
      result
    );
    if (!exam) {
      alert("Không dựng lại được đề này để xem lại.");
      return;
    }
    soundManager.playClick();
    // Xem lại cũng không đưa đáp án/lời giải từ ngân hàng client vào state:
    // đáp án đúng + lời giải lấy từ details máy chủ trả khi đã mở đáp án.
    setActiveMockExam({
      ...exam,
      questions: exam.questions.map((q) =>
        stripQuestionForStudent(q, { keepShuffleMap: true })
      ),
    });
    setReviewModeResult(result);
    setExamResult(result);
    setIsExamResultModalOpen(false);
  };

  const handleExitExam = () => {
    setActiveMockExam(null);
    setReviewModeResult(null);
    setIsExamResultModalOpen(false);
  };

  // ===== "HÔM NAY" — nạp + lưu trạng thái huấn luyện viên =====
  // Nạp trạng thái khi đăng nhập (lưu phía server /api/coach/state).
  useEffect(() => {
    if (!user) {
      setCoachState(null);
      return;
    }
    let cancelled = false;
    fetch("/api/coach/state")
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled && data?.success && data.state) setCoachState(data.state);
      })
      .catch(() => {
        // Lỗi mạng: vẫn dùng được bản đồ tính từ attempts (coachState null
        // → TodayView tự dùng trạng thái rỗng).
      });
    return () => {
      cancelled = true;
    };
  }, [user]);

  // Lưu trạng thái lên server (fire-and-forget; server tiết chế sync Drive
  // 60s nên lưu mỗi câu trả lời vẫn nhẹ — 1 key Redis nhỏ mỗi lần).
  const persistCoachState = (next: CoachState) => {
    setCoachState(next);
    fetch("/api/coach/state", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(next),
    }).catch(() => {
      // Lỗi mạng: trạng thái còn trong bộ nhớ + lần lưu sau sẽ ghi đè.
    });
  };

  // Mở 1 phiên luyện của huấn luyện viên trên luồng luyện tập hiện có.
  const startCoachSession = (
    kind: "weak" | "review" | "diagnostic" | "checkpoint",
    sessionQuestions: Question[],
    reasons: Record<string, { reason: string; sourceLabel: string }>
  ) => {
    if (sessionQuestions.length === 0) return;
    soundManager.playClick();
    coachProcessedRef.current = new Set();
    coachFinishedRef.current = false;
    setCoachSession({ kind, questions: sessionQuestions, reasons });
    setSessionAnswers({});
    setCurrentQuestionIndex(0);
    setComboStreak(0);
    setMaxComboInSession(0);
    setPracticeFilterMode("coach");
    setActiveTab("practice");
  };

  // Chọn/đổi mức điểm mục tiêu (5–6 / 7–8 / 9–10) — lưu bền theo tài khoản
  // qua coach state, kế hoạch ngày đổi theo mức ngay.
  const handleSelectTargetLevel = (level: CoachTargetLevel) => {
    const state = coachState || emptyCoachState(user?.id || "");
    if (state.targetLevel === level) return;
    persistCoachState({ ...state, targetLevel: level, updatedAt: Date.now() });
  };

  // Việc hôm nay theo lộ trình điểm mục tiêu: câu ôn đến hạn trước, rồi câu
  // mới phân tầng theo mức — tổng 15/25/40 câu tùy mức đã chọn.
  const handleStartWeakPractice = () => {
    const state = coachState || emptyCoachState(user?.id || "");
    const plan = buildDailyPlan(questions, attempts, state, selectedSubjectId, todayDateString());
    const byId = new Map(questions.map((q) => [q.id, q]));
    const reviewQuestions = plan.dueReviewItems
      .map((item) => byId.get(item.questionId))
      .filter((q): q is Question => !!q);
    const newQuestions = plan.weakItems
      .map((item) => byId.get(item.questionId))
      .filter((q): q is Question => !!q);
    const reasons: Record<string, { reason: string; sourceLabel: string }> = {};
    plan.dueReviewItems.forEach((item) => {
      reasons[item.questionId] = {
        reason: "Câu này đến hạn ôn hôm nay (lịch ôn 1–3–7 ngày).",
        sourceLabel: "Ôn lại theo lịch 1–3–7 ngày",
      };
    });
    plan.weakItems.forEach((item) => {
      reasons[item.questionId] = { reason: item.reason, sourceLabel: item.sourceLabel };
    });
    startCoachSession("weak", [...reviewQuestions, ...newQuestions], reasons);
  };

  // Việc 2: ôn lại câu đến hạn (hoặc chỉ 1 câu khi bấm "Ôn ngay" từng thẻ).
  const handleStartReview = (questionIds?: string[]) => {
    const state = coachState || emptyCoachState(user?.id || "");
    const plan = buildDailyPlan(questions, attempts, state, selectedSubjectId, todayDateString());
    const targetIds =
      questionIds && questionIds.length > 0
        ? questionIds
        : plan.dueReviewItems.map((r) => r.questionId);
    const byId = new Map(questions.map((q) => [q.id, q]));
    const sessionQuestions = targetIds
      .map((id) => byId.get(id))
      .filter((q): q is Question => !!q);
    const reasons: Record<string, { reason: string; sourceLabel: string }> = {};
    sessionQuestions.forEach((q) => {
      const item = state.reviewQueue.find((r) => r.questionId === q.id);
      reasons[q.id] = {
        reason: item
          ? `Câu này đến hạn ôn hôm nay (sai lần đầu ${new Date(item.firstWrongAt).toLocaleDateString("vi-VN")}, đã ôn đúng ${item.correctStreak} lần).`
          : "Câu này đến hạn ôn hôm nay.",
        sourceLabel: "Ôn lại theo lịch 1–3–7 ngày",
      };
    });
    startCoachSession("review", sessionQuestions, reasons);
  };

  // Chẩn đoán đầu vào đúng cấu trúc Bộ: 24 MC + 4 TF, đều các chuyên đề.
  const handleStartDiagnostic = () => {
    const sessionQuestions = selectDiagnostic28(questions, selectedSubjectId);
    const reasons: Record<string, { reason: string; sourceLabel: string }> = {};
    sessionQuestions.forEach((q) => {
      reasons[q.id] = {
        reason: `Câu chẩn đoán — phần ${q.topicName}.`,
        sourceLabel: "Bài chẩn đoán đầu khóa",
      };
    });
    startCoachSession("diagnostic", sessionQuestions, reasons);
  };

  // Mốc kiểm tra cuối chặng: đề mini 14 câu từ chuyên đề của chặng.
  const handleStartCheckpoint = (stage: RoadmapStage) => {
    const state = coachState || emptyCoachState(user?.id || "");
    const sessionQuestions = selectCheckpointQuestions(
      questions,
      state,
      stage,
      selectedSubjectId,
      14
    );
    const reasons: Record<string, { reason: string; sourceLabel: string }> = {};
    sessionQuestions.forEach((q) => {
      reasons[q.id] = {
        reason: `Mốc kiểm tra chặng ${stage.index + 1} — phần ${q.topicName}.`,
        sourceLabel: "Mốc kiểm tra cuối chặng",
      };
    });
    startCoachSession("checkpoint", sessionQuestions, reasons);
  };

  // Chạm vào 1 dòng trong bản đồ điểm yếu → luyện ngay phần đó (tối đa 10
  // câu: câu từng sai trước, rồi câu đề thi thật, rồi câu luyện tập).
  const handlePracticeTopicFromMap = (topicId: string) => {
    const topicQuestions = questions.filter(
      (q) => q.subjectId === selectedSubjectId && q.topicId === topicId
    );
    if (topicQuestions.length === 0) return;
    const wrongIds = new Set(
      attempts.filter((a) => a.topicId === topicId && !a.isCorrect).map((a) => a.questionId)
    );
    const sorted = [
      ...topicQuestions.filter((q) => wrongIds.has(q.id)),
      ...topicQuestions.filter((q) => !wrongIds.has(q.id) && q.isExamQuestion),
      ...topicQuestions.filter((q) => !wrongIds.has(q.id) && !q.isExamQuestion),
    ];
    const picked = sorted.slice(0, 10);
    const topicName = picked[0]?.topicName || topicId;
    const reasons: Record<string, { reason: string; sourceLabel: string }> = {};
    picked.forEach((q) => {
      reasons[q.id] = {
        reason: wrongIds.has(q.id)
          ? `Vì em từng sai câu này ở phần ${topicName}.`
          : `Luyện phần ${topicName} từ bản đồ điểm yếu.`,
        sourceLabel: q.isExamQuestion ? "Nguồn: Đề thi thật" : "Câu luyện tập",
      };
    });
    startCoachSession("weak", picked, reasons);
  };

  // Việc 3: thi thử đúng chuẩn — nguyên 1 đề thi thật (50 phút, chấm server).
  const handleStartCoachMock = async (paper: CoachPaper) => {
    // Tuần 24–25: mỗi đề chỉ làm 1 lần; trộn thứ tự câu trong từng phần +
    // trộn phương án (mỗi HS một thứ tự khác nhau).
    if (isWeek24PaperId(paper.id)) {
      if (week24Status?.attempted[paper.id]) {
        alert("Đề này em đã làm chính thức rồi. Bấm \"Thi lại để luyện\" nếu muốn làm lại — điểm chính thức giữ nguyên lần đầu.");
        return;
      }
      const exam24 = await fetchWeek24Exam(paper, false);
      if (!exam24) return;
      soundManager.playClick();
      setActiveMockExam(exam24);
      setReviewModeResult(null);
      setExamResult(null);
      setIsExamResultModalOpen(false);
      return;
    }
    const exam = buildPaperExam(questions, paper, currentSubject?.name || "Tin học");
    if (!exam) {
      alert("Chưa dựng được đề thi này. Vui lòng thử đề khác.");
      return;
    }
    soundManager.playClick();
    setActiveMockExam(exam);
    setReviewModeResult(null);
    setExamResult(null);
    setIsExamResultModalOpen(false);
  };

  const isPracticeQuestionAnswered = (idx: number) => {
    const q = activePracticeQuestions[idx];
    if (!q) return false;
    return Boolean(sessionAnswers[q.id]?.answered);
  };

  const isPracticeQuestionCorrect = (idx: number): boolean | null => {
    const q = activePracticeQuestions[idx];
    if (!q) return null;
    const sessionItem = sessionAnswers[q.id];
    if (!sessionItem || !sessionItem.answered) return null;
    return sessionItem.isCorrect;
  };

  // Nạp lịch sử và dữ liệu đã đồng bộ từ localStorage với cơ chế kiểm soát phiên bản chuẩn KH GD1
  useEffect(() => {
    try {
      const STRUCTURE_VERSION = "2026_GD2_BO20_20261212";
      const currentVer = localStorage.getItem("thpt_structure_version");

      if (currentVer !== STRUCTURE_VERSION) {
        // Tự động dọn sạch cache cũ chứa các câu hỏi bị lỗi bóc tách để nạp ngân hàng câu hỏi chuẩn xác 100%
        localStorage.removeItem("thpt_custom_subjects");
        localStorage.removeItem("thpt_custom_questions");
        localStorage.setItem("thpt_structure_version", STRUCTURE_VERSION);
        setSubjects(INITIAL_SUBJECTS);
        setQuestions(INITIAL_QUESTIONS);
      } else {
        const savedSubjects = localStorage.getItem("thpt_custom_subjects");
        if (savedSubjects) {
          const parsedS = JSON.parse(savedSubjects);
          if (Array.isArray(parsedS) && parsedS.length > 0) {
            // Chỉ cập nhật số lượng câu hỏi nếu có file mới từ Drive, KHÔNG BAO GIỜ append các topic lạ/cũ
            const merged = INITIAL_SUBJECTS.map((initSubj) => {
              const found = parsedS.find((s: any) => s.id === initSubj.id);
              if (found && found.topics && found.topics.length > 0) {
                const updatedTopics = initSubj.topics.map((initTop) => {
                  const foundTop = found.topics.find((t: any) => t.id === initTop.id);
                  if (foundTop && (foundTop.totalQuestions || 0) > initTop.totalQuestions) {
                    return { ...initTop, totalQuestions: foundTop.totalQuestions };
                  }
                  return initTop;
                });
                return { ...initSubj, topics: updatedTopics };
              }
              return initSubj;
            });
            setSubjects(merged);
          }
        }
      }

      // Nạp lịch sử làm bài và tự động map các topicId cũ nếu có
      const savedAttempts = localStorage.getItem("thpt_attempts");
      if (savedAttempts) {
        const parsedAttempts = JSON.parse(savedAttempts);
        if (Array.isArray(parsedAttempts)) {
          const normalizedAttempts = parsedAttempts.map((att: any) => {
            if (att.topicId === "tin-ai-dung-sai") return { ...att, topicId: "tin-ai-tri-tue-nhan-tao" };
            if (att.topicId === "tin-python-dung-sai") return { ...att, topicId: "tin-lap-trinh-python" };
            if (att.topicId === "tin-mang-dung-sai" || att.topicId === "tin-thiet-bi-giao-thuc-mang") {
              return { ...att, topicId: "tin-cd3-thiet-bi-mang" };
            }
            return att;
          });
          setAttempts(normalizedAttempts);
        }
      }

      // Nạp câu hỏi tùy chỉnh (loại trừ ID trùng và map ID chuẩn)
      const savedQuestions = localStorage.getItem("thpt_custom_questions");
      if (savedQuestions) {
        const parsedQ = JSON.parse(savedQuestions);
        if (Array.isArray(parsedQ) && parsedQ.length > 0) {
          const initIds = new Set(INITIAL_QUESTIONS.map((q) => q.id));
          const normalizedQ = parsedQ.map((q: any) => {
            if (q.topicId === "tin-ai-dung-sai") return { ...q, topicId: "tin-ai-tri-tue-nhan-tao" };
            if (q.topicId === "tin-python-dung-sai") return { ...q, topicId: "tin-lap-trinh-python" };
            if (q.topicId === "tin-mang-dung-sai" || q.topicId === "tin-thiet-bi-giao-thuc-mang") {
              return { ...q, topicId: "tin-cd3-thiet-bi-mang" };
            }
            return q;
          }).filter((q: any) => !initIds.has(q.id));

          setQuestions([...INITIAL_QUESTIONS, ...normalizedQ]);
          localStorage.setItem("thpt_custom_questions", JSON.stringify(normalizedQ));
        }
      }
    } catch {
      // Ignored
    }
  }, []);

  // Tự động đồng bộ các lượt làm bài từ localStorage lên máy chủ khi học sinh đăng nhập
  useEffect(() => {
    if (!user) return;
    try {
      const raw = localStorage.getItem("thpt_attempts");
      if (!raw) return;
      const localAttempts: StudentAttempt[] = JSON.parse(raw);
      if (Array.isArray(localAttempts) && localAttempts.length > 0) {
        const enriched = localAttempts.map((att) => ({
          ...att,
          studentId: att.studentId || user.id || user.username,
          studentName: att.studentName || user.fullName,
          className: att.className || user.className,
        }));
        localStorage.setItem("thpt_attempts", JSON.stringify(enriched));
        setAttempts(enriched);

        // Gửi qua hàng đợi có retry: rớt mạng thì giữ lại gửi sau, không mất bài
        enqueueAttempts(enriched);
      }
    } catch {
      // Ignored
    }
  }, [user]);

  // Thông tin tiêu đề hiển thị trên Header và trạng thái Lý thuyết
  const currentSubject = subjects.find((s) => s.id === selectedSubjectId);
  const currentTopic = currentSubject?.topics.find((t) => t.id === selectedTopicId);
  const currentHasTheory = Boolean(
    currentTopic?.hasTheory ||
    selectedTopicId === "tin-ai-tri-tue-nhan-tao" ||
    selectedTopicId === "tin-lap-trinh-python" ||
    selectedTopicId === "tin-cd3-thiet-bi-mang" ||
    selectedTopicId === "tin-thiet-bi-giao-thuc-mang"
  );
  const isPythonTopic = Boolean(
    selectedTopicId === "tin-lap-trinh-python" ||
    selectedTopicId === "tin-python-dung-sai" ||
    currentTopic?.name?.toLowerCase().includes("python")
  );
  const isWebTopic = Boolean(
    selectedTopicId === "tin-chuyen-de-12f-web" ||
    selectedTopicId === "tin-12f" ||
    selectedTopicId === "tin-chuyen-de-12e-web" ||
    selectedTopicId === "tin-12e" ||
    selectedTopicId === "tin-tao-trang-web-html-css" ||
    currentTopic?.name?.toLowerCase().includes("html") ||
    currentTopic?.name?.toLowerCase().includes("trang web")
  );
  const isSqlTopic = Boolean(
    selectedTopicId === "tin-co-so-du-lieu-sql" ||
    selectedTopicId === "tin-chuyen-de-11f" ||
    selectedTopicId === "tin-11f" ||
    selectedTopicId === "tin-csdl-quan-he" ||
    currentTopic?.name?.toLowerCase().includes("csdl") ||
    currentTopic?.name?.toLowerCase().includes("cơ sở dữ liệu") ||
    currentTopic?.name?.toLowerCase().includes("sql")
  );

  // Lọc toàn bộ câu hỏi theo chủ đề (hỗ trợ cả alias cũ nếu có trong bộ nhớ tạm)
  const allTopicQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (selectedTopicId === "tin-ai-tri-tue-nhan-tao") {
        return q.topicId === "tin-ai-tri-tue-nhan-tao" || q.topicId === "tin-ai-dung-sai";
      }
      if (selectedTopicId === "tin-lap-trinh-python") {
        return q.topicId === "tin-lap-trinh-python" || q.topicId === "tin-python-dung-sai";
      }
      if (selectedTopicId === "tin-cd3-thiet-bi-mang" || selectedTopicId === "tin-thiet-bi-giao-thuc-mang") {
        return (
          q.topicId === "tin-cd3-thiet-bi-mang" ||
          q.topicId === "tin-thiet-bi-giao-thuc-mang" ||
          q.topicId === "tin-mang-dung-sai"
        );
      }
      return q.topicId === selectedTopicId;
    });
  }, [questions, selectedTopicId]);

  // Tách câu hỏi của topic theo nguồn: câu ôn tập cũ vs câu đề thi thật ("Thử sức")
  const examQuestionsCount = useMemo(() => {
    return allTopicQuestions.filter((q) => q.isExamQuestion === true).length;
  }, [allTopicQuestions]);

  // Số câu thật theo từng topic, đếm trực tiếp từ ngân hàng đang nạp
  // (gộp alias cũ như allTopicQuestions) — nguồn số duy nhất cho cây bài
  // học, tránh số tĩnh trong metadata lệch với số câu bấm vào thấy
  // (thầy phản hồi báo ảo 12/12/2026: 12F hiện 1.113 + Thử sức 985 nhưng
  // vào Luyện tập chỉ 128, vào Thử sức Phần 1 chỉ 904).
  const topicCountsById = useMemo(() => {
    const aliasToCanonical: Record<string, string> = {
      "tin-ai-dung-sai": "tin-ai-tri-tue-nhan-tao",
      "tin-python-dung-sai": "tin-lap-trinh-python",
      "tin-thiet-bi-giao-thuc-mang": "tin-cd3-thiet-bi-mang",
      "tin-mang-dung-sai": "tin-cd3-thiet-bi-mang",
    };
    const counts: Record<
      string,
      { total: number; mc: number; tf: number; sa: number; practice: number; exam: number }
    > = {};
    questions.forEach((q) => {
      const id = aliasToCanonical[q.topicId] || q.topicId;
      const c =
        counts[id] ||
        (counts[id] = { total: 0, mc: 0, tf: 0, sa: 0, practice: 0, exam: 0 });
      c.total++;
      if (q.type === "true_false") c.tf++;
      else if (q.type === "short_answer") c.sa++;
      else c.mc++;
      if (q.isExamQuestion === true) c.exam++;
      else c.practice++;
    });
    // Tuần 24–25: topic không chứa câu lẻ, câu nằm trong các đề đăng ký —
    // số hiện ở cây bài học là tổng câu của các đề thi thử.
    counts[WEEK24_TOPIC_ID] = {
      total: WEEK24_PAPERS.length * 28,
      mc: WEEK24_PAPERS.length * 24,
      tf: WEEK24_PAPERS.length * 4,
      sa: 0,
      practice: WEEK24_PAPERS.length * 28,
      exam: 0,
    };
    return counts;
  }, [questions]);

  // Số câu "Thử sức" (đề thi thật) theo từng topic — sidebar vẽ dòng con "Thử sức (N câu)"
  const examCountByTopic = useMemo(() => {
    const counts: Record<string, number> = {};
    Object.entries(topicCountsById).forEach(([id, c]) => {
      if (c.exam > 0) counts[id] = c.exam;
    });
    return counts;
  }, [topicCountsById]);

  const practiceQuestionsCount = useMemo(() => {
    return allTopicQuestions.length - examQuestionsCount;
  }, [allTopicQuestions, examQuestionsCount]);

  // Danh sách câu hỏi theo tab nguồn đang chọn (mặc định: Luyện tập)
  const activeSourceQuestions = useMemo(() => {
    if (activePracticeSource === "exam") {
      return allTopicQuestions.filter((q) => q.isExamQuestion === true);
    }
    return allTopicQuestions.filter((q) => q.isExamQuestion !== true);
  }, [allTopicQuestions, activePracticeSource]);

  // Đếm số lượng câu hỏi trắc nghiệm 4 lựa chọn và Đúng / Sai (trong tab nguồn đang chọn)
  const mcQuestionsCount = useMemo(() => {
    // Câu trả lời ngắn không tính vào Phần 1 (có định dạng riêng "sa")
    return activeSourceQuestions.filter((q) => q.type !== "true_false" && q.type !== "short_answer").length;
  }, [activeSourceQuestions]);

  const tfQuestionsCount = useMemo(() => {
    return activeSourceQuestions.filter((q) => q.type === "true_false").length;
  }, [activeSourceQuestions]);

  const saQuestionsCount = useMemo(() => {
    return activeSourceQuestions.filter((q) => q.type === "short_answer").length;
  }, [activeSourceQuestions]);

  // Tự động điều chỉnh định dạng nếu chủ đề không có dạng câu hỏi đang chọn
  // ("Hôm nay": phiên huấn luyện trộn nhiều dạng nên KHÔNG tự đổi định dạng
  // giữa chừng — đổi định dạng sẽ kích hoạt reset session và thoát phiên.)
  useEffect(() => {
    if (practiceFilterMode === "coach") return;
    if (activeQuestionFormat === "tf" && tfQuestionsCount === 0 && mcQuestionsCount > 0) {
      setActiveQuestionFormat("mc");
    } else if (activeQuestionFormat === "mc" && mcQuestionsCount === 0 && tfQuestionsCount > 0) {
      setActiveQuestionFormat("tf");
    } else if (activeQuestionFormat === "sa" && saQuestionsCount === 0 && mcQuestionsCount > 0) {
      setActiveQuestionFormat("mc");
    } else if (activeQuestionFormat === "mc" && mcQuestionsCount === 0 && tfQuestionsCount === 0 && saQuestionsCount > 0) {
      setActiveQuestionFormat("sa");
    }
  }, [selectedTopicId, mcQuestionsCount, tfQuestionsCount, saQuestionsCount, activeQuestionFormat, practiceFilterMode]);

  // Danh sách câu hỏi hiển thị theo định dạng đang chọn (MC, TF hoặc trả lời ngắn), hỗ trợ đảo câu hỏi & đáp án
  const topicQuestions = useMemo(() => {
    let baseList: Question[] = [];
    if (activeQuestionFormat === "mc") {
      const mcList = activeSourceQuestions.filter((q) => q.type !== "true_false" && q.type !== "short_answer");
      baseList = mcList.length > 0 ? mcList : activeSourceQuestions;
    } else if (activeQuestionFormat === "tf") {
      const tfList = activeSourceQuestions.filter((q) => q.type === "true_false");
      baseList = tfList.length > 0 ? tfList : activeSourceQuestions;
    } else if (activeQuestionFormat === "sa") {
      const saList = activeSourceQuestions.filter((q) => q.type === "short_answer");
      baseList = saList.length > 0 ? saList : activeSourceQuestions;
    } else {
      baseList = activeSourceQuestions;
    }

    if (!isShuffleEnabled) {
      return baseList;
    }

    // Đảo ngẫu nhiên cả thứ tự câu hỏi và các phương án A, B, C, D (hoặc a, b, c, d)
    return shuffleTopicQuestions(baseList, {
      shuffleQuestions: isShuffleEnabled,
      shuffleOptions: isShuffleEnabled,
    });
  }, [activeSourceQuestions, activeQuestionFormat, isShuffleEnabled, shuffleSeed]);

  // Danh sách ID các câu hỏi học sinh từng trả lời sai trong chủ đề này (trong tab nguồn đang chọn)
  const wrongQuestionIds = useMemo(() => {
    const wrongIds = new Set<string>();
    attempts.forEach((att) => {
      if (activeSourceQuestions.some((q) => q.id === att.questionId)) {
        if (!att.isCorrect) wrongIds.add(att.questionId);
      }
    });
    Object.entries(sessionAnswers).forEach(([qId, s]) => {
      if (s.answered && !s.isCorrect) wrongIds.add(qId);
    });
    return wrongIds;
  }, [attempts, sessionAnswers, activeSourceQuestions]);

  // Bộ câu hỏi đang luyện tập (áp dụng bộ lọc Quick 10 hoặc Sổ tay câu sai nếu có)
  const activePracticeQuestions = useMemo(() => {
    // "Hôm nay": phiên huấn luyện dùng đúng danh sách máy soạn (không qua
    // lọc định dạng MC/TF/SA của chuyên đề — phiên trộn nhiều dạng).
    if (practiceFilterMode === "coach" && coachSession) {
      return coachSession.questions;
    }
    if (practiceFilterMode === "quick10") {
      return topicQuestions.slice(0, 10);
    }
    if (practiceFilterMode === "cam15") {
      return topicQuestions.slice(0, 15);
    }
    if (practiceFilterMode === "mistakes") {
      const mistakeList = topicQuestions.filter((q) => wrongQuestionIds.has(q.id));
      return mistakeList.length > 0 ? mistakeList : topicQuestions;
    }
    return topicQuestions;
  }, [topicQuestions, practiceFilterMode, wrongQuestionIds, coachSession]);

  // Reset session answers khi đổi chủ đề hoặc đổi dạng bài
  useEffect(() => {
    setSessionAnswers({});
    setCurrentQuestionIndex(0);
    setPracticeFilterMode("all");
    setComboStreak(0);
    setMaxComboInSession(0);
  }, [selectedTopicId, activeQuestionFormat]);

  // Về tab "Luyện tập" khi đổi chủ đề — trừ khi vừa bấm dòng con "Thử sức" trong sidebar.
  // Topic chỉ có câu Thử sức (0 câu luyện tập, vd: Bài 1 lớp 10) thì mở thẳng tab Thử sức.
  useEffect(() => {
    if (pendingPracticeSourceRef.current) {
      setActivePracticeSource(pendingPracticeSourceRef.current);
    } else if (
      allTopicQuestions.length > 0 &&
      allTopicQuestions.every((q) => q.isExamQuestion === true)
    ) {
      setActivePracticeSource("exam");
    } else {
      setActivePracticeSource("practice");
    }
    pendingPracticeSourceRef.current = null;
  }, [selectedTopicId]);

  // Câu hỏi hiện tại
  const currentQuestion = activePracticeQuestions[currentQuestionIndex] || activePracticeQuestions[0];

  // Đồng bộ trạng thái câu hỏi khi chuyển câu, chuyển chủ đề hoặc đổi dạng bài
  useEffect(() => {
    const q = activePracticeQuestions[currentQuestionIndex];
    if (q && sessionAnswers[q.id]?.answered) {
      const state = sessionAnswers[q.id];
      setSelectedOption(state.selectedOption || null);
      setSelectedTF(state.selectedTF || {});
      setShortAnswerInput(state.shortAnswer || "");
      setHasAnswered(true);
    } else {
      setSelectedOption(null);
      setSelectedTF({});
      setShortAnswerInput("");
      setHasAnswered(false);
    }
    setHintLevel(0);
    setIsHintOpen(false);
    setQuestionStartTime(Date.now());
  }, [currentQuestionIndex, selectedTopicId, activeQuestionFormat, activePracticeQuestions, sessionAnswers]);

  // Chọn Đúng / Sai cho từng ý câu hỏi Phần 2
  const handleSelectTF = (itemId: string, value: boolean) => {
    setSelectedTF((prev) => ({ ...prev, [itemId]: value }));
  };

  // ===== "HÔM NAY" — áp dụng kết quả từng câu trong phiên huấn luyện =====
  // Mỗi câu vừa trả lời trong phiên coach: cập nhật hàng đợi ôn (sai → hẹn
  // 1 ngày; ôn đúng → 3 rồi 7 ngày; đúng 3 lần liên tiếp → tốt nghiệp câu)
  // + tính lại topic đã tốt nghiệp từ toàn bộ attempts. Khi trả lời xong mọi
  // câu trong phiên: đánh dấu xong việc trong ngày (luyện yếu điểm / ôn lại),
  // lưu kết quả chẩn đoán nếu là bài chẩn đoán, hiện thông báo trên tab Hôm
  // nay (không tự chuyển tab để em còn xem lời giải câu cuối).
  useEffect(() => {
    if (practiceFilterMode !== "coach" || !coachSession || !coachState) return;
    const sessionQIds = coachSession.questions.map((q) => q.id);
    let next = coachState;
    let changed = false;
    sessionQIds.forEach((qid) => {
      const s = sessionAnswers[qid];
      if (!s?.answered || coachProcessedRef.current.has(qid)) return;
      const q = coachSession.questions.find((qq) => qq.id === qid);
      if (!q) return;
      coachProcessedRef.current.add(qid);
      next = applyCoachAnswer(next, q, s.isCorrect);
      changed = true;
    });
    if (changed) {
      next = recomputeMasteredTopics(next, questions, attempts, selectedSubjectId);
      persistCoachState(next);
    }
    const allAnswered = sessionQIds.every((qid) => sessionAnswers[qid]?.answered);
    if (allAnswered && !coachFinishedRef.current) {
      coachFinishedRef.current = true;
      const dateStr = todayDateString();
      let finalState = next;
      if (coachSession.kind === "diagnostic") {
        const perTopic: Record<string, { answered: number; correct: number }> = {};
        sessionQIds.forEach((qid) => {
          const s = sessionAnswers[qid];
          const q = coachSession.questions.find((qq) => qq.id === qid);
          if (!s || !q) return;
          const slot = perTopic[q.topicId] || { answered: 0, correct: 0 };
          slot.answered += 1;
          if (s.isCorrect) slot.correct += 1;
          perTopic[q.topicId] = slot;
        });
        finalState = {
          ...finalState,
          diagnostic: { completedAt: Date.now(), questionIds: sessionQIds, perTopic },
        };
        persistCoachState(finalState);
        setCoachNotice(
          "Đã lưu kết quả chẩn đoán 28 câu — thang điểm và bản đồ điểm yếu đã cập nhật."
        );
      } else if (coachSession.kind === "checkpoint") {
        const correct = sessionQIds.filter((qid) => sessionAnswers[qid]?.isCorrect).length;
        const scorePct = sessionQIds.length
          ? (correct / sessionQIds.length) * 100
          : 0;
        const roadmap = buildRoadmap(questions, attempts, finalState, selectedSubjectId);
        const result = applyCheckpointResult(finalState, scorePct, roadmap.totalStages);
        finalState = result.state;
        persistCoachState(finalState);
        setCoachNotice(
          result.advanced
            ? `Đạt mốc ${Math.round(scorePct)}% lần 2 liên tiếp — em đã qua chặng ${roadmap.currentStageIndex + 1}, bắt đầu chặng mới.`
            : result.passed
              ? `Đạt mốc ${Math.round(scorePct)}% — đạt thêm 1 lần nữa là qua chặng.`
              : `Chưa đạt mốc (${Math.round(scorePct)}%) — máy giảm độ khó 3 ngày và quay lại chuyên đề yếu nhất để em chắc nền.`
        );
      } else {
        const task: CoachTaskId = coachSession.kind === "weak" ? "weak" : "review";
        finalState = markTaskDone(finalState, task, dateStr);
        // Phiên "Việc hôm nay" gồm cả câu ôn đến hạn nên tính xong cả hai.
        if (coachSession.kind === "weak") {
          finalState = markTaskDone(finalState, "review", dateStr);
        }
        persistCoachState(finalState);
        setCoachNotice(
          coachSession.kind === "weak"
            ? "Đã xong phiên luyện yếu điểm hôm nay — bản đồ điểm yếu đã cập nhật."
            : "Đã ôn xong các câu đến hạn hôm nay."
        );
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionAnswers, practiceFilterMode, coachSession, coachState, attempts, questions, selectedSubjectId]);

  // Xử lý kiểm tra đáp án
  const handleCheckAnswer = () => {
    if (!currentQuestion || hasAnswered) return;

    const timeSpent = Math.max(
      1,
      Math.round((Date.now() - questionStartTime) / 1000)
    );

    // 1. Kiểm tra cho dạng câu hỏi Đúng / Sai (Phần 2)
    if (currentQuestion.type === "true_false") {
      const items = currentQuestion.tfItems || [];
      // Phải chọn đủ mọi ý mới kiểm tra: nộp thiếu ý sẽ lộ đáp án cả câu
      // và ghi attempt sai không sửa lại được trong phiên.
      if (items.some((item) => selectedTF[item.id] === undefined)) return;

      let correctCount = 0;
      items.forEach((item) => {
        if (selectedTF[item.id] === item.correctAnswer) {
          correctCount++;
        }
      });

      const isAllCorrect = correctCount === items.length;
      if (correctCount >= 3) {
        setComboStreak((prev) => {
          const next = prev + 1;
          if (next >= 3) {
            soundManager.playCombo(next);
          } else {
            soundManager.playCorrect();
          }
          setMaxComboInSession((m) => Math.max(m, next));
          return next;
        });
      } else {
        setComboStreak(0);
        soundManager.playIncorrect();
      }

      const newAttempt: StudentAttempt = {
        id: "att-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
        studentId: user?.id || user?.username,
        studentName: user?.fullName,
        className: user?.className,
        questionId: currentQuestion.id,
        subjectId: currentQuestion.subjectId,
        topicId: currentQuestion.topicId,
        selectedOption: null,
        selectedTF: selectedTF as any,
        // Việc (18): gửi kèm bản đồ đảo để server gỡ đảo rồi chấm lại.
        shuffleMap: currentQuestion.shuffleMap,
        isCorrect: isAllCorrect,
        hintsViewed: hintLevel,
        socraticQuestionsAsked: 0,
        timeSpentSeconds: timeSpent,
        timestamp: Date.now(),
      };

      const updatedAttempts = [...attempts, newAttempt];
      setAttempts(updatedAttempts);
      setHasAnswered(true);

      // Lưu kết quả vào phiên làm bài hiện tại
      setSessionAnswers((prev) => ({
        ...prev,
        [currentQuestion.id]: {
          answered: true,
          isCorrect: isAllCorrect,
          selectedOption: null,
          selectedTF: { ...(selectedTF as Record<string, boolean>) },
        },
      }));

      try {
        localStorage.setItem("thpt_attempts", JSON.stringify(updatedAttempts));
      } catch {
        // Storage error handled
      }

      // Tự động đồng bộ kết quả lên máy chủ nếu học sinh đã đăng nhập
      // (qua hàng đợi có retry: rớt mạng thì giữ lại gửi sau, không mất bài)
      if (user) {
        enqueueAttempts([newAttempt]);
      }
      return;
    }

    // 2. Kiểm tra cho dạng câu hỏi Trả lời ngắn (Phần 3: Toán/Lí/Hóa/Sinh)
    if (currentQuestion.type === "short_answer") {
      if (!shortAnswerInput.trim()) return;

      // Quy tắc chấm dùng chung (mockExamGenerator.checkShortAnswer):
      // chuẩn hóa dấu phẩy thập phân, số thì chấp nhận sai số ≤ 0.01
      const isCorrect = checkShortAnswer(currentQuestion.shortAnswer, shortAnswerInput);
      if (isCorrect) {
        setComboStreak((prev) => {
          const next = prev + 1;
          if (next >= 3) {
            soundManager.playCombo(next);
          } else {
            soundManager.playCorrect();
          }
          setMaxComboInSession((m) => Math.max(m, next));
          return next;
        });
      } else {
        setComboStreak(0);
        soundManager.playIncorrect();
      }

      const newAttempt: StudentAttempt = {
        id: "att-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
        studentId: user?.id || user?.username,
        studentName: user?.fullName,
        className: user?.className,
        questionId: currentQuestion.id,
        subjectId: currentQuestion.subjectId,
        topicId: currentQuestion.topicId,
        selectedOption: null,
        shortAnswer: shortAnswerInput.trim(),
        // Việc (18): câu trả lời ngắn không đảo được nên không có map;
        // server chấm lại thẳng bằng checkShortAnswer.
        shuffleMap: currentQuestion.shuffleMap,
        isCorrect,
        hintsViewed: hintLevel,
        socraticQuestionsAsked: 0,
        timeSpentSeconds: timeSpent,
        timestamp: Date.now(),
      };

      const updatedAttempts = [...attempts, newAttempt];
      setAttempts(updatedAttempts);
      setHasAnswered(true);

      // Lưu kết quả vào phiên làm bài hiện tại
      setSessionAnswers((prev) => ({
        ...prev,
        [currentQuestion.id]: {
          answered: true,
          isCorrect,
          selectedOption: null,
          selectedTF: {},
          shortAnswer: shortAnswerInput.trim(),
        },
      }));

      try {
        localStorage.setItem("thpt_attempts", JSON.stringify(updatedAttempts));
      } catch {
        // Storage error handled
      }

      // Tự động đồng bộ kết quả lên máy chủ nếu học sinh đã đăng nhập
      // (qua hàng đợi có retry: rớt mạng thì giữ lại gửi sau, không mất bài)
      if (user) {
        enqueueAttempts([newAttempt]);
      }
      return;
    }

    // 3. Kiểm tra cho dạng câu hỏi Trắc nghiệm 4 lựa chọn (Phần 1)
    if (!selectedOption) return;

    const isCorrect = selectedOption === currentQuestion.correctAnswer;
    if (isCorrect) {
      setComboStreak((prev) => {
        const next = prev + 1;
        if (next >= 3) {
          soundManager.playCombo(next);
        } else {
          soundManager.playCorrect();
        }
        setMaxComboInSession((m) => Math.max(m, next));
        return next;
      });
    } else {
      setComboStreak(0);
      soundManager.playIncorrect();
    }

    const newAttempt: StudentAttempt = {
      id: "att-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      studentId: user?.id || user?.username,
      studentName: user?.fullName,
      className: user?.className,
      questionId: currentQuestion.id,
      subjectId: currentQuestion.subjectId,
      topicId: currentQuestion.topicId,
      selectedOption,
      // Việc (18): gửi kèm bản đồ đảo để server gỡ đảo rồi chấm lại.
      shuffleMap: currentQuestion.shuffleMap,
      isCorrect,
      hintsViewed: hintLevel,
      socraticQuestionsAsked: 0,
      timeSpentSeconds: timeSpent,
      timestamp: Date.now(),
    };

    const updatedAttempts = [...attempts, newAttempt];
    setAttempts(updatedAttempts);
    setHasAnswered(true);

    // Lưu kết quả vào phiên làm bài hiện tại
    setSessionAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        answered: true,
        isCorrect,
        selectedOption,
        selectedTF: {},
      },
    }));

    try {
      localStorage.setItem("thpt_attempts", JSON.stringify(updatedAttempts));
    } catch {
      // Storage error handled
    }

    // Tự động đồng bộ kết quả lên máy chủ nếu học sinh đã đăng nhập
    // (qua hàng đợi có retry: rớt mạng thì giữ lại gửi sau, không mất bài)
    if (user) {
      enqueueAttempts([newAttempt]);
    }
  };

  // Chuyển sang câu tiếp theo (với cơ chế kiểm tra hoàn thành chặng 10 câu)
  const handleNextQuestion = () => {
    soundManager.playClick();
    ttsManager.stop();

    const STAGE_SIZE = 10;
    const isMultiStage = activePracticeQuestions.length > 12;
    const currentStageIdx = Math.floor(currentQuestionIndex / STAGE_SIZE);
    const stageStart = currentStageIdx * STAGE_SIZE;
    const stageEnd = Math.min((currentStageIdx + 1) * STAGE_SIZE, activePracticeQuestions.length);

    // Nếu vừa hoàn thành câu cuối của chặng (ví dụ câu 10, 20...)
    if (isMultiStage && currentQuestionIndex === stageEnd - 1) {
      let correctInStage = 0;
      for (let i = stageStart; i < stageEnd; i++) {
        const qId = activePracticeQuestions[i]?.id;
        if (sessionAnswers[qId]?.isCorrect) correctInStage++;
      }
      setStageModalInfo({
        isOpen: true,
        stageIndex: currentStageIdx,
        stageName: `Chặng ${currentStageIdx + 1}`,
        totalQuestions: stageEnd - stageStart,
        correctCount: correctInStage,
        maxCombo: maxComboInSession,
        hasNextStage: stageEnd < activePracticeQuestions.length,
        nextStageStartIndex: stageEnd,
        stageStartIndex: stageStart,
      });
      return;
    }

    if (currentQuestionIndex < activePracticeQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      // Đã hết câu trong chủ đề -> chuyển sang tab Phân tích kết quả
      setActiveTab("analytics");
    }
  };

  // Bật / Tắt chế độ đảo câu hỏi & đáp án
  const handleToggleShuffle = () => {
    soundManager.playClick();
    const nextState = !isShuffleEnabled;
    setIsShuffleEnabled(nextState);
    setShuffleSeed(Date.now());
    setSessionAnswers({});
    setCurrentQuestionIndex(0);
    setComboStreak(0);
    setMaxComboInSession(0);
    setShuffleToastMessage(
      nextState
        ? "🔀 Đã BẬT xáo trộn câu hỏi & đáp án! Thứ tự câu và các phương án A,B,C,D đã được làm mới."
        : "📋 Đã TẮT xáo trộn. Câu hỏi hiển thị theo thứ tự mặc định của tài liệu."
    );
    setTimeout(() => setShuffleToastMessage(null), 3500);
  };

  // Làm lại chủ đề với bộ câu hỏi & đáp án đảo hoàn toàn mới
  const handleRetakeAndShuffleTopic = (targetTopicId?: string) => {
    soundManager.playClick();
    if (targetTopicId && targetTopicId !== selectedTopicId) {
      setSelectedTopicId(targetTopicId);
    }
    setShuffleSeed(Date.now());
    setSessionAnswers({});
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setSelectedTF({});
    setHasAnswered(false);
    setHintLevel(0);
    setIsHintOpen(false);
    setPracticeFilterMode("all");
    setComboStreak(0);
    setMaxComboInSession(0);
    setActiveTab("practice");
    setShuffleToastMessage("✨ Đã xáo trộn mới toàn bộ câu hỏi và đáp án! Bắt đầu lượt làm bài mới.");
    setTimeout(() => setShuffleToastMessage(null), 3500);
  };

  // Bật chế độ luyện nhanh 10 câu ngẫu nhiên (5 phút)
  const handleQuickSprint = () => {
    soundManager.playClick();
    setPracticeFilterMode("quick10");
    setShuffleSeed(Date.now());
    setSessionAnswers({});
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setSelectedTF({});
    setHasAnswered(false);
    setComboStreak(0);
    setMaxComboInSession(0);
    setActiveTab("practice");
    setShuffleToastMessage("⚡ Đã kích hoạt gói Luyện Nhanh 10 câu ngẫu nhiên! Chúc em đạt 3 Sao ⭐⭐⭐");
    setTimeout(() => setShuffleToastMessage(null), 3500);
  };

  // Bật chế độ sổ tay phục thù (chữa các câu sai)
  const handleReviewMistakes = () => {
    soundManager.playClick();
    if (wrongQuestionIds.size === 0) {
      setShuffleToastMessage("🎉 Tuyệt vời! Em chưa làm sai câu nào trong phần này.");
      setTimeout(() => setShuffleToastMessage(null), 3000);
      return;
    }
    setPracticeFilterMode("mistakes");
    setSessionAnswers({});
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setSelectedTF({});
    setHasAnswered(false);
    setComboStreak(0);
    setMaxComboInSession(0);
    setActiveTab("practice");
    setShuffleToastMessage(`🎯 Sổ tay phục thù: Tập trung luyện lại ${wrongQuestionIds.size} câu em từng làm sai!`);
    setTimeout(() => setShuffleToastMessage(null), 3500);
  };

  // Tăng bậc gợi ý
  const handleAdvanceHint = () => {
    soundManager.playHint();
    setHintLevel((prev) => Math.min(prev + 1, 3));
    setIsHintOpen(true);
  };

  const handleToggleHint = () => {
    soundManager.playHint();
    if (hintLevel === 0) {
      setHintLevel(1);
      setIsHintOpen(true);
    } else {
      setIsHintOpen((prev) => !prev);
    }
  };

  // Chọn môn học — mở bài đầu tiên HS được thấy (không phải bài mẫu/trống)
  const handleSelectSubject = (subjId: string) => {
    setSelectedSubjectId(subjId);
    const subj = visibleSubjects.find((s) => s.id === subjId);
    if (subj && subj.topics.length > 0) {
      setSelectedTopicId(subj.topics[0].id);
      setCurrentQuestionIndex(0);
    }
  };

  const handleOpenCamNang = (topicId: string) => { setSelectedTopicId(topicId); setCamNangTopicId(topicId); setActiveTab("practice"); };
  const handleCamNangPractice15 = () => { setCamNangTopicId(null); setActiveTab("practice"); setCurrentQuestionIndex(0); setPracticeFilterMode("cam15"); };
  // Chọn chủ đề để ôn luyện; source "exam" = mở thẳng tab Thử sức (bấm dòng con trong sidebar)
  const handleSelectTopic = (topicId: string, source?: "practice" | "exam") => {
    if (source) {
      if (topicId === selectedTopicId) {
        // Đang ở đúng topic rồi: effect đổi chủ đề không chạy nên đặt thẳng tab nguồn
        setActivePracticeSource(source);
      } else {
        pendingPracticeSourceRef.current = source;
      }
    }
    setSelectedTopicId(topicId);
    setCamNangTopicId(null);
    setCurrentQuestionIndex(0);
    setActiveTab("practice");
  };

  // M8: nếu môn/chủ đề đang chọn bị ẩn với HS (vd: phiên cũ, đổi vai trò),
  // chuyển về bài đầu tiên còn hiện — tránh kẹt ở chủ đề 0 câu.
  useEffect(() => {
    if (isAdmin) return;
    const subj = visibleSubjects.find((s) => s.id === selectedSubjectId);
    const topicOk = subj?.topics.some((t) => t.id === selectedTopicId);
    if (!subj || !topicOk) {
      const first = visibleSubjects[0];
      if (first && first.topics.length > 0) {
        setSelectedSubjectId(first.id);
        setSelectedTopicId(first.topics[0].id);
        setCurrentQuestionIndex(0);
      }
    }
  }, [isAdmin, visibleSubjects, selectedSubjectId, selectedTopicId]);

  // 1. Chờ khôi phục phiên đăng nhập từ trình duyệt (tránh chớp nháy giao diện)
  if (isAuthLoading) {
    return (
      <div className="min-h-screen bg-[#e6ecf5] flex flex-col items-center justify-center p-4 antialiased">
        <div className="p-6 rounded-neu bg-[#e6ecf5] shadow-neu-flat border border-white/80 flex flex-col items-center space-y-3 max-w-xs w-full text-center animate-pulse">
          <div className="w-12 h-12 rounded-neu-sm bg-blue-100 flex items-center justify-center text-blue-600 shadow-neu-flat-xs">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-sm font-black text-slate-800">Đang Tải Dữ Liệu Ôn Tập...</h2>
            <p className="text-[11px] text-slate-500 font-medium pt-0.5">Trường THPT Nguyễn Sinh Sắc</p>
          </div>
        </div>
      </div>
    );
  }

  // 2. Bắt buộc học sinh phải đăng nhập mới được xem câu hỏi và làm bài
  if (!isLoggedIn) {
    return <StudentLoginGate />;
  }

  // 3. Chế độ Phòng thi Kiểm tra Trực tuyến Chống Gian Lận Nghiêm Ngặt
  if (activeStrictExam) {
    return (
      <StrictExamRunner
        exam={activeStrictExam}
        studentName={user?.fullName || "Học sinh THPT"}
        studentId={user?.id || user?.username || "hs-01"}
        className={user?.className || "12A1"}
        onFinishExam={(submission) => {
          setActiveStrictExam(null);
          setStrictExamResult(submission);
          setIsStrictResultModalOpen(true);
          try {
            const raw = localStorage.getItem("thpt_exam_submissions") || localStorage.getItem("thpt_admin_exam_submissions");
            const list = raw ? JSON.parse(raw) : [];
            list.unshift(submission);
            localStorage.setItem("thpt_exam_submissions", JSON.stringify(list));
            localStorage.setItem("thpt_admin_exam_submissions", JSON.stringify(list));
          } catch {
            // Ignored
          }

          // Đồng bộ bài nộp lên Server để máy giáo viên nhận được tức thì
          fetch("/api/exams/submissions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(submission),
          })
            .then(async (res) => {
              // Việc (18) + (19): điểm server chấm lại mới là chuẩn — client
              // chỉ gửi đáp án HS (điểm tạm 0 vì đề đã lược đáp án nên
              // client không chấm được). Khi server trả về thì đổi toàn bộ
              // điểm + details sang bản server (details kèm đáp án đúng để
              // review sau nộp — hợp lệ vì đã nộp bài), lệch điểm thì warn.
              try {
                const data = await res.json();
                if (data?.success && typeof data.totalScore === "number") {
                  if (Math.abs(data.totalScore - submission.totalScore) > 0.001) {
                    console.warn(
                      `[Thi nghiêm ngặt] Điểm server (${data.totalScore}) lệch điểm máy (${submission.totalScore}) — hiện điểm server.`
                    );
                  }
                  setStrictExamResult({
                    ...submission,
                    mcScore: typeof data.mcScore === "number" ? data.mcScore : submission.mcScore,
                    tfScore: typeof data.tfScore === "number" ? data.tfScore : submission.tfScore,
                    saScore:
                      typeof data.saScore === "number" ? data.saScore : submission.saScore,
                    totalScore: data.totalScore,
                    totalCorrectMc:
                      typeof data.totalCorrectMc === "number"
                        ? data.totalCorrectMc
                        : submission.totalCorrectMc,
                    totalCorrectTfStatements:
                      typeof data.totalCorrectTfStatements === "number"
                        ? data.totalCorrectTfStatements
                        : submission.totalCorrectTfStatements,
                    totalCorrectSa:
                      typeof data.totalCorrectSa === "number"
                        ? data.totalCorrectSa
                        : submission.totalCorrectSa,
                    details: Array.isArray(data.details) ? data.details : submission.details,
                  });
                }
              } catch {
                // Bỏ qua: giữ điểm tạm đã hiện (0) cho tới khi nộp lại được.
              }
            })
            .catch((err) => console.error("Lỗi gửi bài thi lên máy chủ:", err));
        }}
        onCancelExam={() => setActiveStrictExam(null)}
      />
    );
  }

  // 4. Chế độ Thi thử Tốt nghiệp THPT 50 phút chuẩn Bộ GD&ĐT
  // Tuần 24–25: đề đang mở / đang xem lại có phải đề Tuần 24–25 không, và
  // thầy đã mở đáp án đề đó chưa (mặc định khóa).
  const week24ActivePaperId = reviewModeResult?.paperId || activeMockExam?.paperId;
  const week24ActiveAnswersRevealed =
    !week24ActivePaperId ||
    !isWeek24PaperId(week24ActivePaperId) ||
    (week24Status?.revealedPaperIds.includes(week24ActivePaperId) ?? false);
  const week24ActiveClassAverage =
    week24ActivePaperId && week24Status
      ? week24Status.classAverage[week24ActivePaperId] ?? null
      : null;

  if (activeMockExam) {
    return (
      <>
        <MockExamView
          exam={activeMockExam}
          studentName={user?.fullName || "Học sinh THPT"}
          className={user?.className}
          initialReviewResult={reviewModeResult}
          onFinishExam={handleFinishMockExam}
          onExitExam={handleExitExam}
          // Đề Tuần 24–25: rời màn hình quá 3 lần thì tự nộp bài.
          strictLeaveLimit={
            activeMockExam.paperId && isWeek24PaperId(activeMockExam.paperId)
              ? 3
              : undefined
          }
          answersRevealed={week24ActiveAnswersRevealed}
        />
        <ExamResultModal
          isOpen={isExamResultModalOpen}
          result={examResult}
          onReviewExam={handleReviewExam}
          onRetakeExam={handleRetakeExam}
          onClose={handleExitExam}
          // Đề Tuần 24–25: nút làm lại là thi lại để luyện cùng đề.
          allowRetake
          answersRevealed={week24ActiveAnswersRevealed}
          classAverage={week24ActiveClassAverage}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#e6ecf5] flex flex-col antialiased">
      {/* Sidebar bên trái chứa toàn bộ cấu trúc bài học */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        subjects={visibleSubjects}
        selectedSubjectId={selectedSubjectId}
        onSelectSubject={handleSelectSubject}
        selectedTopicId={selectedTopicId}
        onSelectTopic={handleSelectTopic}
        examCountByTopic={examCountByTopic}
        topicCountsById={topicCountsById}
        activePracticeSource={activePracticeSource}
        onOpenCamNang={handleOpenCamNang}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapsed={toggleSidebarCollapsed}
      />

      {/* Main Content Area */}
      <div
        className={`flex-1 flex flex-col transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isSidebarOpen
            ? isSidebarCollapsed
              ? "md:pl-24"
              : "md:pl-[21rem]"
            : "md:pl-0"
        }`}
      >
        {/* Header cho mobile & desktop */}
        <Header
          activeTab={activeTab}
          onChangeTab={setActiveTab}
          subjectTitle={currentSubject?.name || "Môn học"}
          topicTitle={currentTopic?.name || "Chủ đề"}
          onOpenSubjectModal={() => setIsSubjectModalOpen(true)}
          onOpenSidebar={() => setIsSidebarOpen(true)}
          isPythonTopic={isPythonTopic}
          isWebTopic={isWebTopic}
          isSqlTopic={isSqlTopic}
          onStartMockExam={handleStartMockExam}
        />

        {/* Khung nội dung chính */}
        <main
          className={`flex-1 w-full mx-auto p-3 sm:p-4 space-y-4 ${
            activeTab === "ide" || activeTab === "web-ide" || activeTab === "sql-ide" ? "max-w-5xl" : activeTab === "today" ? "max-w-2xl" : "max-w-md"
          }`}
        >
          {/* Tab nguồn câu hỏi trong chuyên đề: Luyện tập (câu ôn tập) | Thử sức (chỉ câu đề thi thật) — chỉ hiện khi topic có câu Thử sức */}
          {activeTab !== "analytics" && activeTab !== "today" && examQuestionsCount > 0 && (
            <div className="flex items-center gap-1.5 sm:gap-2 p-1.5 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#181d24] shadow-neu-inset-sm dark:shadow-none border border-transparent dark:border-slate-800">
              <button
                onClick={() => {
                  soundManager.playClick();
                  setActivePracticeSource("practice");
                  setActiveTab("practice");
                  setCurrentQuestionIndex(0);
                }}
                className={`flex-1 flex flex-col items-center justify-center gap-1 py-2 px-1.5 rounded-neu-sm text-[11px] font-semibold transition-all ${
                  activePracticeSource === "practice"
                    ? "bg-[#e6ecf5] dark:bg-[#202734] text-blue-600 dark:text-blue-400 shadow-neu-inset dark:shadow-none font-bold border border-transparent dark:border-blue-600/50"
                    : "bg-[#e6ecf5] dark:bg-[#181d24] text-slate-600 dark:text-slate-400 shadow-neu-flat-sm dark:shadow-none active:shadow-neu-inset hover:text-blue-600 dark:hover:text-blue-300"
                }`}
                title="Luyện tập với câu hỏi ôn tập của chuyên đề"
              >
                <BookOpen
                  className={`w-4 h-4 ${
                    activePracticeSource === "practice" ? "text-blue-600 dark:text-blue-400" : "text-blue-500 dark:text-slate-400"
                  }`}
                />
                <div className="flex items-center justify-center gap-1 w-full leading-tight">
                  <span className="truncate">Luyện tập</span>
                  <span
                    className={`text-[9px] px-1.5 py-0.2 rounded-full font-bold ${
                      activePracticeSource === "practice"
                        ? "bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300"
                        : "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    {practiceQuestionsCount}
                  </span>
                </div>
              </button>

              <button
                onClick={() => {
                  soundManager.playClick();
                  setActivePracticeSource("exam");
                  setActiveTab("practice");
                  setCurrentQuestionIndex(0);
                }}
                className={`flex-1 flex flex-col items-center justify-center gap-1 py-2 px-1.5 rounded-neu-sm text-[11px] font-semibold transition-all ${
                  activePracticeSource === "exam"
                    ? "bg-[#e6ecf5] dark:bg-[#202734] text-amber-600 dark:text-amber-400 shadow-neu-inset dark:shadow-none font-bold border border-transparent dark:border-amber-600/50"
                    : "bg-[#e6ecf5] dark:bg-[#181d24] text-slate-600 dark:text-slate-400 shadow-neu-flat-sm dark:shadow-none active:shadow-neu-inset hover:text-amber-600 dark:hover:text-amber-300"
                }`}
                title="Thử sức với câu hỏi đề thi chính thức tốt nghiệp THPT"
              >
                <Award
                  className={`w-4 h-4 ${
                    activePracticeSource === "exam" ? "text-amber-600 dark:text-amber-400" : "text-amber-500 dark:text-slate-400"
                  }`}
                />
                <div className="flex items-center justify-center gap-1 w-full leading-tight">
                  <span className="truncate">Thử sức</span>
                  <span
                    className={`text-[9px] px-1.5 py-0.2 rounded-full font-bold ${
                      activePracticeSource === "exam"
                        ? "bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300"
                        : "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    {examQuestionsCount}
                  </span>
                </div>
              </button>
            </div>
          )}

          {/* Bộ chuyển đổi nhanh 1-chạm giữa Lý thuyết, Phần 1 (4 lựa chọn), Phần 2 (Đúng / Sai), Chạy Code Python, Web IDE & SQL Studio */}
          {activeTab !== "analytics" && activeTab !== "today" && (currentHasTheory || tfQuestionsCount > 0 || saQuestionsCount > 0 || isPythonTopic || isWebTopic || isSqlTopic) && (
            <div className="flex items-center gap-1.5 sm:gap-2 p-1.5 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#181d24] shadow-neu-inset-sm dark:shadow-none border border-transparent dark:border-slate-800">
              {currentHasTheory && (
                <button
                  onClick={() => {
                    soundManager.playClick();
                    setActiveTab("theory");
                  }}
                  className={`flex-1 flex flex-col items-center justify-center gap-1 py-2 px-1.5 rounded-neu-sm text-[11px] font-semibold transition-all ${
                    activeTab === "theory"
                      ? "bg-[#e6ecf5] dark:bg-[#202734] text-blue-600 dark:text-blue-400 shadow-neu-inset dark:shadow-none font-bold border border-transparent dark:border-blue-600/50"
                      : "bg-[#e6ecf5] dark:bg-[#181d24] text-slate-600 dark:text-slate-400 shadow-neu-flat-sm dark:shadow-none active:shadow-neu-inset hover:text-blue-600 dark:hover:text-blue-300"
                  }`}
                  title="Xem tóm tắt lý thuyết trọng tâm"
                >
                  <BookOpen className={`w-4 h-4 ${activeTab === "theory" ? "text-blue-600 dark:text-blue-400" : "text-blue-500 dark:text-slate-400"}`} />
                  <span className="truncate w-full text-center leading-tight">
                    Lý thuyết
                  </span>
                </button>
              )}

              {mcQuestionsCount > 0 && (
                <button
                  onClick={() => {
                    soundManager.playClick();
                    setActiveTab("practice");
                    setActiveQuestionFormat("mc");
                    setCurrentQuestionIndex(0);
                  }}
                  className={`flex-1 flex flex-col items-center justify-center gap-1 py-2 px-1.5 rounded-neu-sm text-[11px] font-semibold transition-all ${
                    activeTab === "practice" && activeQuestionFormat === "mc"
                      ? "bg-[#e6ecf5] dark:bg-[#202734] text-blue-600 dark:text-blue-400 shadow-neu-inset dark:shadow-none font-bold border border-transparent dark:border-blue-600/50"
                      : "bg-[#e6ecf5] dark:bg-[#181d24] text-slate-600 dark:text-slate-400 shadow-neu-flat-sm dark:shadow-none active:shadow-neu-inset hover:text-blue-600 dark:hover:text-blue-300"
                  }`}
                  title="Phần 1: Trắc nghiệm 4 lựa chọn"
                >
                  <ListOrdered
                    className={`w-4 h-4 ${
                      activeTab === "practice" && activeQuestionFormat === "mc"
                        ? "text-blue-600 dark:text-blue-400"
                        : "text-indigo-600 dark:text-slate-400"
                    }`}
                  />
                  <div className="flex items-center justify-center gap-1 w-full leading-tight">
                    <span className="truncate">Phần 1</span>
                    <span
                      className={`text-[9px] px-1.5 py-0.2 rounded-full font-bold ${
                        activeTab === "practice" && activeQuestionFormat === "mc"
                          ? "bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300"
                          : "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                      }`}
                    >
                      {mcQuestionsCount}
                    </span>
                  </div>
                </button>
              )}

              {tfQuestionsCount > 0 && (
                <button
                  onClick={() => {
                    soundManager.playClick();
                    setActiveTab("practice");
                    setActiveQuestionFormat("tf");
                    setCurrentQuestionIndex(0);
                  }}
                  className={`flex-1 flex flex-col items-center justify-center gap-1 py-2 px-1.5 rounded-neu-sm text-[11px] font-semibold transition-all ${
                    activeTab === "practice" && activeQuestionFormat === "tf"
                      ? "bg-[#e6ecf5] dark:bg-[#202734] text-blue-600 dark:text-blue-400 shadow-neu-inset dark:shadow-none font-bold border border-transparent dark:border-blue-600/50"
                      : "bg-[#e6ecf5] dark:bg-[#181d24] text-slate-600 dark:text-slate-400 shadow-neu-flat-sm dark:shadow-none active:shadow-neu-inset hover:text-blue-600 dark:hover:text-blue-300"
                  }`}
                  title="Phần 2: Trắc nghiệm Đúng / Sai"
                >
                  <CheckCheck
                    className={`w-4 h-4 ${
                      activeTab === "practice" && activeQuestionFormat === "tf"
                        ? "text-blue-600 dark:text-blue-400"
                        : "text-cyan-600 dark:text-slate-400"
                    }`}
                  />
                  <div className="flex items-center justify-center gap-1 w-full leading-tight">
                    <span className="truncate">Phần 2</span>
                    <span
                      className={`text-[9px] px-1.5 py-0.2 rounded-full font-bold ${
                        activeTab === "practice" && activeQuestionFormat === "tf"
                          ? "bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300"
                          : "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                      }`}
                    >
                      {tfQuestionsCount}
                    </span>
                  </div>
                </button>
              )}

              {saQuestionsCount > 0 && (
                <button
                  onClick={() => {
                    soundManager.playClick();
                    setActiveTab("practice");
                    setActiveQuestionFormat("sa");
                    setCurrentQuestionIndex(0);
                  }}
                  className={`flex-1 flex flex-col items-center justify-center gap-1 py-2 px-1.5 rounded-neu-sm text-[11px] font-semibold transition-all ${
                    activeTab === "practice" && activeQuestionFormat === "sa"
                      ? "bg-[#e6ecf5] dark:bg-[#202734] text-blue-600 dark:text-blue-400 shadow-neu-inset dark:shadow-none font-bold border border-transparent dark:border-blue-600/50"
                      : "bg-[#e6ecf5] dark:bg-[#181d24] text-slate-600 dark:text-slate-400 shadow-neu-flat-sm dark:shadow-none active:shadow-neu-inset hover:text-blue-600 dark:hover:text-blue-300"
                  }`}
                  title="Phần 3: Trả lời ngắn"
                >
                  <PenLine
                    className={`w-4 h-4 ${
                      activeTab === "practice" && activeQuestionFormat === "sa"
                        ? "text-blue-600 dark:text-blue-400"
                        : "text-violet-600 dark:text-slate-400"
                    }`}
                  />
                  <div className="flex items-center justify-center gap-1 w-full leading-tight">
                    <span className="truncate">Phần 3</span>
                    <span
                      className={`text-[9px] px-1.5 py-0.2 rounded-full font-bold ${
                        activeTab === "practice" && activeQuestionFormat === "sa"
                          ? "bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300"
                          : "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                      }`}
                    >
                      {saQuestionsCount}
                    </span>
                  </div>
                </button>
              )}

              {isPythonTopic && (
                <button
                  onClick={() => {
                    soundManager.playClick();
                    setActiveTab("ide");
                  }}
                  className={`flex-1 flex flex-col items-center justify-center gap-1 py-2 px-1.5 rounded-neu-sm text-[11px] font-semibold transition-all ${
                    activeTab === "ide"
                      ? "bg-[#e6ecf5] dark:bg-[#202734] text-blue-600 dark:text-blue-400 shadow-neu-inset dark:shadow-none font-bold border border-transparent dark:border-blue-600/50"
                      : "bg-[#e6ecf5] dark:bg-[#181d24] text-slate-600 dark:text-slate-400 shadow-neu-flat-sm dark:shadow-none active:shadow-neu-inset hover:text-blue-600 dark:hover:text-blue-300"
                  }`}
                  title="Mở trình soạn thảo & Chạy code Python"
                >
                  <Terminal
                    className={`w-4 h-4 ${
                      activeTab === "ide" ? "text-blue-600 dark:text-blue-400" : "text-emerald-600 dark:text-slate-400"
                    }`}
                  />
                  <span className="truncate w-full text-center leading-tight">
                    Chạy Code
                  </span>
                </button>
              )}

              {isWebTopic && (
                <button
                  onClick={() => {
                    soundManager.playClick();
                    setActiveTab("web-ide");
                  }}
                  className={`flex-1 flex flex-col items-center justify-center gap-1 py-2 px-1.5 rounded-neu-sm text-[11px] font-semibold transition-all ${
                    activeTab === "web-ide"
                      ? "bg-[#e6ecf5] dark:bg-[#202734] text-blue-600 dark:text-blue-400 shadow-neu-inset dark:shadow-none font-bold border border-transparent dark:border-blue-600/50"
                      : "bg-[#e6ecf5] dark:bg-[#181d24] text-slate-600 dark:text-slate-400 shadow-neu-flat-sm dark:shadow-none active:shadow-neu-inset hover:text-blue-600 dark:hover:text-blue-300"
                  }`}
                  title="Mở trình soạn thảo & Xem trước HTML & CSS (Web IDE)"
                >
                  <Globe
                    className={`w-4 h-4 ${
                      activeTab === "web-ide" ? "text-blue-600 dark:text-blue-400" : "text-blue-500 dark:text-slate-400"
                    }`}
                  />
                  <span className="truncate w-full text-center leading-tight">
                    Web IDE
                  </span>
                </button>
              )}

              {isSqlTopic && (
                <button
                  onClick={() => {
                    soundManager.playClick();
                    setActiveTab("sql-ide");
                  }}
                  className={`flex-1 flex flex-col items-center justify-center gap-1 py-2 px-1.5 rounded-neu-sm text-[11px] font-semibold transition-all ${
                    activeTab === "sql-ide"
                      ? "bg-[#e6ecf5] dark:bg-[#202734] text-emerald-700 dark:text-emerald-400 shadow-neu-inset dark:shadow-none font-bold border border-transparent dark:border-emerald-600/50"
                      : "bg-[#e6ecf5] dark:bg-[#181d24] text-slate-600 dark:text-slate-400 shadow-neu-flat-sm dark:shadow-none active:shadow-neu-inset hover:text-emerald-700 dark:hover:text-emerald-300"
                  }`}
                  title="Mở SQL Studio & Truy vấn Cơ sở dữ liệu mẫu"
                >
                  <Database
                    className={`w-4 h-4 ${
                      activeTab === "sql-ide" ? "text-emerald-600 dark:text-emerald-400" : "text-emerald-600 dark:text-slate-400"
                    }`}
                  />
                  <span className="truncate w-full text-center leading-tight">
                    SQL Studio
                  </span>
                </button>
              )}
            </div>
          )}

          {activeTab === "ide" ? (
            /* Tab Trình soạn thảo & Chạy Code Python */
            <div className="w-full pb-20 animate-fade-in">
              <PythonIde initialCode={ideCodeToRun} />
            </div>
          ) : activeTab === "web-ide" ? (
            /* Tab Trình soạn thảo & Xem trước HTML & CSS Web IDE */
            <div className="w-full pb-20 animate-fade-in">
              <HtmlCssIde
                initialHtml={webIdeCodeToRun?.html}
                initialCss={webIdeCodeToRun?.css}
              />
            </div>
          ) : activeTab === "sql-ide" ? (
            /* Tab Trực quan hóa & Truy vấn CSDL SQL Studio */
            <div className="w-full pb-20 animate-fade-in">
              <SqlIde
                initialQuery={sqlCodeToRun}
                initialDatasetId={sqlDatasetIdToRun}
              />
            </div>
          ) : activeTab === "theory" ? (
            /* Tab Tóm Tắt & Tra Cứu Lý Thuyết Trọng Tâm */
            <TheoryViewer
              topicId={selectedTopicId}
              onStartPractice={(part) => {
                setActiveTab("practice");
                if (part === "tf" && tfQuestionsCount > 0) {
                  setActiveQuestionFormat("tf");
                } else {
                  setActiveQuestionFormat("mc");
                }
                setCurrentQuestionIndex(0);
              }}
              onOpenIdeWithCode={(codeSnippet) => {
                setIdeCodeToRun(codeSnippet);
                setActiveTab("ide");
              }}
              onOpenWebIdeWithCode={(codeSnippet) => {
                if (codeSnippet.includes("<") || codeSnippet.includes("<!DOCTYPE")) {
                  setWebIdeCodeToRun({ html: codeSnippet, css: "" });
                } else {
                  setWebIdeCodeToRun({
                    html: `<div class="box">\n  <h3>Ví dụ thực hành</h3>\n  <p>Đoạn văn được áp dụng kiểu CSS.</p>\n</div>`,
                    css: codeSnippet,
                  });
                }
                setActiveTab("web-ide");
              }}
              onOpenSqlIdeWithCode={(codeSnippet) => {
                setSqlCodeToRun(codeSnippet);
                setActiveTab("sql-ide");
              }}
            />
          ) : activeTab === "today" ? (
            /* Tab "Hôm nay" — huấn luyện viên cá nhân (tab thêm; cây Bài học
               vẫn là trang chính, luồng học cũ không đổi) */
            <div className="animate-fade-in">
              <TodayView
                user={user}
                questions={questions}
                attempts={attempts}
                coachState={coachState}
                subjectId={selectedSubjectId}
                subjectName={currentSubject?.name || "Tin học"}
                isAdmin={isAdmin}
                notice={coachNotice}
                onStartWeakPractice={handleStartWeakPractice}
                onStartReview={handleStartReview}
                onStartDiagnostic={handleStartDiagnostic}
                onPracticeTopic={handlePracticeTopicFromMap}
                onStartMock={handleStartCoachMock}
                onSelectTargetLevel={handleSelectTargetLevel}
                mockHistory={week24History}
                onStartCheckpoint={handleStartCheckpoint}
              />
            </div>
          ) : camNangTopicId ? (
            <CamNangView topicId={camNangTopicId} topicName={currentTopic?.name} onPractice15={handleCamNangPractice15} onClose={() => setCamNangTopicId(null)} />
          ) : activeTab === "practice" ? (
            selectedTopicId === WEEK24_TOPIC_ID ? (
              /* Tuần 24–25: màn thi thử 2 đề 2026 thay cho luyện câu lẻ
                 (topic này có 0 câu lẻ — đề đăng ký trong week24Papers). */
              <div className="animate-fade-in">
                <Week24TopicView
                  papers={week24Papers}
                  statusByPaper={week24StatusByPaper}
                  revealedByPaper={week24RevealedByPaper}
                  leaderboardByPaper={week24Leaderboard}
                  history={week24History}
                  onPickPaper={handleStartCoachMock}
                  onReviewResult={handleReviewWeek24History}
                  onPracticeRetakePaper={handleStartPracticeRetake}
                />
              </div>
            ) : (
              <>
              {/* Banner / Thẻ kỳ thi kiểm tra trực tuyến đang mở do Giáo viên xuất bản (Luôn nổi bật trên điện thoại) */}
              {publishedExams.length > 0 && (
                <div className="space-y-3 animate-fade-in mb-4">
                  {publishedExams.map((exam) => (
                    <div
                      key={exam.id}
                      className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white shadow-neu-blue space-y-3 border-2 border-amber-400/80"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500 text-white text-[11px] font-black tracking-wide uppercase shadow">
                          <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
                          <span>KỲ THI TRỰC TUYẾN ĐANG MỞ</span>
                        </div>
                        <span className="text-xs text-amber-300 font-bold">
                          ⏳ {exam.durationMinutes} phút • 📝 {exam.totalQuestions} câu
                        </span>
                      </div>

                      <div>
                        <h3 className="text-sm sm:text-base font-black text-white">{exam.title}</h3>
                        <p className="text-xs text-blue-200 pt-0.5">
                          Lớp được giao: <strong>{exam.targetClasses.includes("all") ? "Toàn khối 12" : exam.targetClasses.join(", ")}</strong> • Chế độ giám sát chống gian lận đa tầng
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={async () => {
                          soundManager.playClick();
                          // Việc (19, M15): mật khẩu phòng thi kiểm tra phía
                          // server qua POST /api/exams/unlock — client KHÔNG
                          // còn đọc `exam.examPassword` (đề HS nhận đã lược
                          // mật khẩu nên cũng không biết trước đề có mật khẩu
                          // hay không). Luồng: gọi unlock không mật khẩu →
                          // server trả 401 + requiresPassword thì hỏi mật khẩu
                          // rồi gọi lại; sai mật khẩu → báo sai, không mở đề.
                          const tryUnlock = async (password?: string) => {
                            const res = await fetch("/api/exams/unlock", {
                              method: "POST",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({
                                examId: exam.id,
                                ...(password !== undefined ? { password } : {}),
                              }),
                            });
                            const data = await res.json().catch(() => null);
                            return { res, data };
                          };
                          try {
                            const first = await tryUnlock();
                            if (first.res.ok && first.data?.success && first.data.exam) {
                              setActiveStrictExam(first.data.exam);
                              return;
                            }
                            if (first.res.status === 401 && first.data?.requiresPassword) {
                              const pass = prompt("Bài kiểm tra này có mật khẩu. Vui lòng nhập mật khẩu phòng thi do Thầy/Cô cung cấp:");
                              if (pass === null) return;
                              const second = await tryUnlock(pass);
                              if (second.res.ok && second.data?.success && second.data.exam) {
                                setActiveStrictExam(second.data.exam);
                                return;
                              }
                              alert("Mật khẩu phòng thi không chính xác!");
                              return;
                            }
                            alert(first.data?.message || "Không mở được phòng thi. Vui lòng thử lại.");
                          } catch {
                            alert("Không kết nối được máy chủ. Vui lòng thử lại.");
                          }
                        }}
                        className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 text-slate-950 font-black text-xs sm:text-sm active:scale-98 transition flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                      >
                        <ShieldAlert className="w-4 h-4 text-slate-950" />
                        <span>VÀO PHÒNG THI NGAY ({exam.title})</span>
                        <ArrowRight className="w-4 h-4 text-slate-950" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {currentQuestion ? (
                <>

                  {/* Thanh mỏng màn luyện tối giản (phương án D mốc 1):
                      ✕ | tiến độ | 🔊 — bấm tiến độ mở bảng điều hướng +
                      nhiệm vụ tuần thu gọn bên dưới. */}
                  <PracticeSlimBar
                    currentIndex={currentQuestionIndex}
                    total={activePracticeQuestions.length}
                    currentQuestionText={buildQuestionSpeechText(currentQuestion)}
                    currentQuestionLang={getQuestionLanguage(
                      currentQuestion.subjectId,
                      currentQuestion.topicId
                    )}
                    questionId={currentQuestion.id}
                    topicId={currentQuestion.topicId}
                    topicName={currentQuestion.topicName}
                    subjectName={currentSubject?.name}
                    onExit={() => setIsSidebarOpen(true)}
                    expanded={isPracticePanelExpanded}
                    onToggleExpanded={() =>
                      setIsPracticePanelExpanded((prev) => !prev)
                    }
                  />

                  {isPracticePanelExpanded && (
                    <>
                      {/* Nhiệm vụ học tập theo tuần chuẩn Kế hoạch GD1 */}
                      <WeeklyGoalCard
                        selectedTopicId={selectedTopicId}
                        attempts={attempts}
                        onSelectTopic={handleSelectTopic}
                      />

                      {/* Bảng ma trận điều hướng câu hỏi nhanh 1-chạm chia chặng */}
                      {activePracticeQuestions.length > 1 && (
                        <QuestionPalette
                          totalQuestions={activePracticeQuestions.length}
                          currentIndex={currentQuestionIndex}
                          onSelectIndex={(idx) => {
                            setCurrentQuestionIndex(idx);
                          }}
                          isAnswered={isPracticeQuestionAnswered}
                          isCorrect={isPracticeQuestionCorrect}
                          isShuffled={isShuffleEnabled}
                          // "Hôm nay": phiên huấn luyện có danh sách riêng — ẩn các
                          // nút đảo/làm lại/luyện nhanh/luyện câu sai của chuyên
                          // đề (bấm vào sẽ thoát phiên giữa chừng).
                          onToggleShuffle={practiceFilterMode === "coach" ? undefined : handleToggleShuffle}
                          onRetakeTopic={practiceFilterMode === "coach" ? undefined : () => handleRetakeAndShuffleTopic()}
                          onQuickSprint={practiceFilterMode === "coach" ? undefined : handleQuickSprint}
                          wrongQuestionsCount={wrongQuestionIds.size}
                          onReviewMistakes={practiceFilterMode === "coach" ? undefined : handleReviewMistakes}
                        />
                      )}
                    </>
                  )}

                  {/* Toast thông báo xáo trộn thành công */}
                  {shuffleToastMessage && (
                    <div className="p-2.5 rounded-neu-sm bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold text-center shadow-lg animate-fade-in flex items-center justify-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-300 animate-pulse flex-shrink-0" />
                      <span>{shuffleToastMessage}</span>
                    </div>
                  )}

                  {/* Banner "Vì sao máy chọn câu này" — chỉ trong phiên huấn luyện */}
                  {practiceFilterMode === "coach" && coachSession && currentQuestion && (
                    <div className="rounded-2xl border border-violet-200/80 bg-violet-50/80 p-3 shadow-sm dark:border-violet-400/30 dark:bg-violet-950/40">
                      <p className="text-[11px] font-bold uppercase tracking-wide text-violet-600 dark:text-violet-300">
                        {coachSession.kind === "diagnostic"
                          ? "Bài chẩn đoán đầu khóa"
                          : coachSession.kind === "review"
                            ? "Ôn lại theo lịch 1–3–7 ngày"
                            : "Phiên luyện yếu điểm"}{" "}
                        · Câu {currentQuestionIndex + 1}/{activePracticeQuestions.length}
                      </p>
                      <p className="mt-1 text-xs font-semibold leading-relaxed text-slate-700 dark:text-slate-200">
                        {coachSession.reasons[currentQuestion.id]?.reason || ""}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                        {coachSession.reasons[currentQuestion.id]?.sourceLabel || ""}
                      </p>
                    </div>
                  )}

                  {/* Thẻ câu hỏi và các phương án */}
                  <QuestionCard
                    question={currentQuestion}
                    currentIndex={currentQuestionIndex}
                    totalInTopic={activePracticeQuestions.length}
                    selectedOption={selectedOption}
                    onSelectOption={setSelectedOption}
                    selectedTF={selectedTF}
                    onSelectTF={handleSelectTF}
                    shortAnswer={shortAnswerInput}
                    onShortAnswerChange={setShortAnswerInput}
                    shortAnswerCorrect={
                      hasAnswered && currentQuestion.type === "short_answer"
                        ? sessionAnswers[currentQuestion.id]?.isCorrect ?? null
                        : null
                    }
                    hasAnswered={hasAnswered}
                    comboStreak={comboStreak}
                    nextQuestionContent={buildQuestionSpeechText(
                      activePracticeQuestions[currentQuestionIndex + 1]
                    )}
                    onOpenIde={(codeSnippet, title, defaultInput, targetAnswer, questionNumber) => {
                      // Luôn gán lại code (kể cả undefined): nếu giữ code cũ
                      // thì câu không có mã nguồn sẽ mở nhầm code của câu
                      // trước đó (lỗi thầy báo 07/12/2026).
                      setIdeDrawerCode(codeSnippet);
                      setIdeDrawerTitle(title);
                      setIdeDrawerStdin(defaultInput);
                      setIdeDrawerTargetAnswer(targetAnswer);
                      setIdeDrawerQuestionNumber(questionNumber);
                      setIsIdeDrawerOpen(true);
                    }}
                    onOpenWebIde={(htmlSnippet, cssSnippet, title, targetAnswer, questionNumber) => {
                      // Luôn gán lại (kể cả undefined) — như onOpenIde: tránh
                      // mở nhầm mã HTML/CSS của câu trước đó.
                      setWebIdeDrawerHtml(htmlSnippet);
                      setWebIdeDrawerCss(cssSnippet);
                      setWebIdeDrawerTitle(title);
                      setWebIdeDrawerTargetAnswer(targetAnswer);
                      setWebIdeDrawerQuestionNumber(questionNumber);
                      setIsWebIdeDrawerOpen(true);
                    }}
                    onOpenSqlIde={(query, datasetId, title, targetQuestionId) => {
                      setSqlDrawerQuery(query);
                      setSqlDrawerDatasetId(datasetId);
                      setSqlDrawerTitle(title);
                      setSqlDrawerTargetQuestionId(targetQuestionId);
                      setIsSqlDrawerOpen(true);
                    }}
                    onAskAiTutor={() => setIsSocraticOpen(true)}
                  />

                  {/* Bảng Gợi ý Socratic theo từng bậc */}
                  <StepHintPanel
                    question={currentQuestion}
                    hintLevel={hintLevel}
                    onAdvanceHint={handleAdvanceHint}
                    isOpen={isHintOpen}
                    onClose={() => setIsHintOpen(false)}
                  />

                  {/* Thông báo khi hoàn thành câu hỏi cuối cùng của chủ đề */}
                  {currentQuestionIndex === activePracticeQuestions.length - 1 && hasAnswered && (
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/40 dark:to-indigo-950/40 border border-blue-200 dark:border-blue-800 shadow-neu-flat text-center space-y-3 animate-fade-in">
                      {practiceFilterMode === "coach" && coachSession ? (
                        <>
                          <div className="flex items-center justify-center gap-2 text-blue-700 dark:text-blue-300 font-bold text-sm">
                            <Sparkles className="w-5 h-5 text-amber-500 animate-bounce" />
                            <span>
                              Xong phiên luyện! —{" "}
                              {
                                coachSession.questions.filter(
                                  (q) => sessionAnswers[q.id]?.isCorrect
                                ).length
                              }
                              /{coachSession.questions.length} câu đúng
                              {coachSession.kind === "diagnostic"
                                ? " (bản đồ điểm yếu đã cập nhật theo kết quả này)"
                                : " (bản đồ điểm yếu đã cập nhật)"}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-400">
                            {coachSession.kind === "diagnostic"
                              ? "Bài chẩn đoán đã lưu. Về trang Hôm nay để xem bản đồ điểm yếu mới của em."
                              : "Câu nào sai sẽ quay lại ôn sau 1 ngày; câu nào đúng liên tục sẽ dần “tốt nghiệp”."}
                          </p>
                          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => {
                                startCoachSession(
                                  coachSession.kind,
                                  coachSession.questions,
                                  coachSession.reasons
                                );
                              }}
                              className="px-4 py-2 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#202734] text-slate-700 dark:text-slate-300 text-xs font-bold shadow-neu-flat-xs active:shadow-neu-inset border border-slate-300/60 dark:border-slate-700 transition cursor-pointer"
                            >
                              <span>Luyện lại phiên này</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setActiveTab("today")}
                              className="px-4 py-2 rounded-neu-sm bg-gradient-to-r from-violet-600 to-violet-500 text-white text-xs font-bold shadow-neu-flat-xs active:shadow-neu-inset flex items-center gap-2 hover:opacity-95 transition cursor-pointer"
                            >
                              <span>Về trang Hôm nay</span>
                            </button>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="flex items-center justify-center gap-2 text-blue-700 dark:text-blue-300 font-bold text-sm">
                            <Sparkles className="w-5 h-5 text-amber-500 animate-bounce" />
                            <span>Chúc mừng! Bạn đã hoàn thành tất cả câu hỏi của chủ đề này!</span>
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-400">
                            Hãy làm lại với đề và đáp án đảo ngẫu nhiên mới để kiểm tra sự vững vàng của kiến thức.
                          </p>
                          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => handleRetakeAndShuffleTopic()}
                              className="px-4 py-2 rounded-neu-sm bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold shadow-neu-flat-xs active:shadow-neu-inset flex items-center gap-2 hover:opacity-95 transition cursor-pointer"
                            >
                              <RotateCcw className="w-4 h-4" />
                              <span>Làm lại chủ đề (Đảo mới)</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setActiveTab("analytics")}
                              className="px-4 py-2 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#202734] text-slate-700 dark:text-slate-300 text-xs font-bold shadow-neu-flat-xs active:shadow-neu-inset border border-slate-300/60 dark:border-slate-700 transition cursor-pointer"
                            >
                              <span>Xem phân tích điểm yếu</span>
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  )}

                  {/* Khoảng đệm để không bị che bởi Fixed Bottom Bar */}
                  <div className="h-20" />
                </>
              ) : (
                <div className="p-6 rounded-neu bg-[#e6ecf5] shadow-neu-flat text-center space-y-2">
                  <p className="text-sm font-bold text-slate-700">
                    Chủ đề này hiện chưa có câu hỏi ôn tập
                  </p>
                  <p className="text-xs text-slate-500">
                    Thầy cô quản trị viên sẽ sớm cập nhật ngân hàng câu hỏi mới từ Google Drive.
                  </p>
                </div>
              )}
              </>
            )
          ) : (
            /* Tab Thống Kê & Phân Tích Điểm Yếu */
            <StatsDashboard
              topics={currentSubject?.topics || []}
              questions={questions}
              attempts={attempts}
              onSelectTopicToPractice={(topicId) => {
                handleRetakeAndShuffleTopic(topicId);
              }}
            />
          )}
        </main>

        {/* Khoảng trống cuối trang để nội dung không bị thanh điều hướng dưới chân che (cả điện thoại và máy tính) */}
        {!(activeTab === "practice" && currentQuestion) && (
          <div className="h-20 md:h-24" aria-hidden="true" />
        )}
      </div>

      {/* Thanh nút bấm luôn cố định ở mép dưới, màu xanh dương (khi ở tab Luyện tập) */}
      {activeTab === "practice" && currentQuestion && (
        <FixedBottomBar
          hasAnswered={hasAnswered}
          selectedOption={selectedOption}
          canSubmit={
            currentQuestion.type === "true_false"
              ? (currentQuestion.tfItems || []).every(
                  (item) => selectedTF[item.id] !== undefined
                )
              : currentQuestion.type === "short_answer"
              ? shortAnswerInput.trim().length > 0
              : !!selectedOption
          }
          isLastQuestion={currentQuestionIndex === activePracticeQuestions.length - 1}
          onCheckAnswer={handleCheckAnswer}
          onNextQuestion={handleNextQuestion}
          // "Hôm nay": ẩn nút "Làm lại (Đảo mới)" trong phiên huấn luyện
          // (bấm vào sẽ thoát phiên giữa chừng).
          onRetakeTopic={practiceFilterMode === "coach" ? undefined : () => handleRetakeAndShuffleTopic()}
          onToggleHint={handleToggleHint}
          onOpenSocraticTutor={() => setIsSocraticOpen(true)}
          hintLevel={hintLevel}
        />
      )}

      {/* Trạng thái đồng bộ bài làm: hiện khi còn bài chưa gửi được lên máy chủ.
          Đặt ở đầu màn hình (toast chuẩn) để không che đáp án — bản cũ để
          bottom-28 nên che mất phương án D khi làm bài (thầy báo 11/12). */}
      {user && syncQueue.pending > 0 && (
        <div
          className={`fixed left-1/2 -translate-x-1/2 top-3 z-50 px-3 py-1.5 rounded-full text-[11px] font-bold shadow-lg flex items-center gap-1.5 whitespace-nowrap max-w-[calc(100vw-1.5rem)] overflow-hidden ${
            syncQueue.status === "failed"
              ? "bg-rose-100 text-rose-800 border border-rose-300"
              : "bg-amber-100 text-amber-800 border border-amber-300"
          }`}
          role="status"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
          </span>
          {syncQueue.status === "syncing"
            ? "Đang đồng bộ bài làm…"
            : `Chưa đồng bộ (${syncQueue.pending}) — sẽ tự gửi lại`}
        </div>
      )}

      {/* Thanh điều hướng dưới chân — chỉ trên điện thoại, ẩn khi đang làm bài (thanh Kiểm Tra Đáp Án hiện thay) */}
      {!(activeTab === "practice" && currentQuestion) && (
        <BottomNav
          activeTab={activeTab}
          onChangeTab={setActiveTab}
          isSidebarOpen={isSidebarOpen}
          onOpenSidebar={() => setIsSidebarOpen(true)}
          onStartMockExam={handleStartMockExam}
        />
      )}

      {/* Cửa sổ Gia sư Socratic tương tác động (Không lộ đáp án) */}
      {currentQuestion && (
        <SocraticTutorDrawer
          isOpen={isSocraticOpen}
          onClose={() => setIsSocraticOpen(false)}
          question={currentQuestion}
          selectedOption={selectedOption}
          hasAnswered={hasAnswered}
          isCorrect={
            hasAnswered
              ? currentQuestion.type === "true_false"
                ? sessionAnswers[currentQuestion.id]?.isCorrect
                : currentQuestion.type === "short_answer"
                ? sessionAnswers[currentQuestion.id]?.isCorrect
                : selectedOption === currentQuestion.correctAnswer
              : undefined
          }
        />
      )}

      {/* Hộp thoại chuyển đổi môn ôn tập thông minh */}
      <SubjectSwitchModal
        isOpen={isSubjectModalOpen}
        onClose={() => setIsSubjectModalOpen(false)}
        subjects={visibleSubjects}
        selectedSubjectId={selectedSubjectId}
        onSelectSubject={handleSelectSubject}
      />

      {/* Cửa sổ Python IDE Drawer nổi để học sinh thử nghiệm code khi đang làm bài */}
      <PythonIdeDrawer
        isOpen={isIdeDrawerOpen}
        onClose={() => setIsIdeDrawerOpen(false)}
        initialCode={ideDrawerCode}
        initialStdin={ideDrawerStdin}
        exerciseTitle={ideDrawerTitle}
        exerciseTargetAnswer={ideDrawerTargetAnswer}
        exerciseQuestionNumber={ideDrawerQuestionNumber}
      />

      {/* Cửa sổ Web IDE (HTML & CSS) Drawer nổi để học sinh xem trước trang web khi đang làm bài */}
      <HtmlCssIdeDrawer
        isOpen={isWebIdeDrawerOpen}
        onClose={() => setIsWebIdeDrawerOpen(false)}
        initialHtml={webIdeDrawerHtml}
        initialCss={webIdeDrawerCss}
        exerciseTitle={webIdeDrawerTitle}
        exerciseTargetAnswer={webIdeDrawerTargetAnswer}
        exerciseQuestionNumber={webIdeDrawerQuestionNumber}
      />

      {/* Cửa sổ SQL Studio Drawer nổi để học sinh truy vấn CSDL khi đang làm bài */}
      <SqlIdeDrawer
        isOpen={isSqlDrawerOpen}
        onClose={() => setIsSqlDrawerOpen(false)}
        initialQuery={sqlDrawerQuery}
        initialDatasetId={sqlDrawerDatasetId}
        exerciseTitle={sqlDrawerTitle}
        exerciseTargetQuestionId={sqlDrawerTargetQuestionId}
      />

      {/* Cổng đăng nhập cho Học sinh & Giáo viên */}
      <LoginModal />

      {/* Modal hiển thị kết quả chấm điểm bài thi trực tuyến */}
      {isStrictResultModalOpen && strictExamResult && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
          <div className="max-w-md w-full p-6 rounded-2xl bg-[#e6ecf5] dark:bg-[#1a1f26] shadow-2xl border border-white/60 space-y-4 text-center">
            <div
              className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center shadow-lg ${
                strictExamResult.isDisqualified
                  ? "bg-rose-100 text-rose-600 animate-bounce"
                  : strictExamResult.totalScore >= 5.0
                  ? "bg-emerald-100 text-emerald-600"
                  : "bg-amber-100 text-amber-600"
              }`}
            >
              {strictExamResult.isDisqualified ? (
                <ShieldAlert className="w-8 h-8" />
              ) : (
                <Award className="w-8 h-8" />
              )}
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                Kết Quả Khảo Thí Trực Tuyến
              </span>
              <h2 className="text-base sm:text-lg font-black text-slate-800 dark:text-slate-100">
                {strictExamResult.examTitle}
              </h2>
              <p className="text-xs text-slate-500">
                Thí sinh: <strong>{strictExamResult.studentName}</strong> • Lớp: <strong>{strictExamResult.className}</strong>
              </p>
            </div>

            {strictExamResult.isDisqualified ? (
              <div className="p-3.5 rounded-neu-sm bg-rose-50 dark:bg-rose-950/60 border border-rose-300 text-rose-800 dark:text-rose-200 text-xs font-bold space-y-1">
                <p>BÀI THI BỊ ĐÌNH CHỈ DO VI PHẠM QUY CHẾ</p>
                <p className="text-[11px] font-normal text-rose-700 dark:text-rose-300">
                  {strictExamResult.disqualifiedReason}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="p-4 rounded-neu-sm bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 space-y-1">
                  <span className="text-xs text-blue-700 dark:text-blue-300 font-bold">Tổng điểm đạt được</span>
                  <div className="text-4xl font-black text-blue-700 dark:text-blue-400">
                    {strictExamResult.totalScore} <span className="text-sm font-normal text-slate-500">/ 10.0</span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    {strictExamResult.totalScore >= 8.0
                      ? "Xếp loại: Giỏi 🎉"
                      : strictExamResult.totalScore >= 6.5
                      ? "Xếp loại: Khá 💪"
                      : strictExamResult.totalScore >= 5.0
                      ? "Xếp loại: Đạt yêu cầu 📚"
                      : "Xếp loại: Cần cố gắng ôn luyện thêm ⚠️"}
                  </p>
                </div>

                <div className={`grid gap-2 text-xs ${strictExamResult.details.some((d) => d.type === "short_answer") ? "grid-cols-3" : "grid-cols-2"}`}>
                  <div className="p-2.5 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#202734] shadow-neu-inset-sm">
                    <span className="text-[10px] text-slate-500 block">Phần 1 (Trắc nghiệm):</span>
                    <strong className="text-sm text-slate-800 dark:text-slate-100">{strictExamResult.mcScore}đ</strong>
                    <span className="text-[10px] text-slate-500 block">({strictExamResult.totalCorrectMc} câu đúng)</span>
                  </div>
                  <div className="p-2.5 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#202734] shadow-neu-inset-sm">
                    <span className="text-[10px] text-slate-500 block">Phần 2 (Đúng / Sai):</span>
                    <strong className="text-sm text-slate-800 dark:text-slate-100">{strictExamResult.tfScore}đ</strong>
                    <span className="text-[10px] text-slate-500 block">({strictExamResult.totalCorrectTfStatements} ý đúng)</span>
                  </div>
                  {strictExamResult.details.some((d) => d.type === "short_answer") && (
                    <div className="p-2.5 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#202734] shadow-neu-inset-sm">
                      <span className="text-[10px] text-slate-500 block">Phần 3 (Trả lời ngắn):</span>
                      <strong className="text-sm text-slate-800 dark:text-slate-100">{strictExamResult.saScore ?? 0}đ</strong>
                      <span className="text-[10px] text-slate-500 block">({strictExamResult.totalCorrectSa ?? 0} câu đúng)</span>
                    </div>
                  )}
                </div>

                <div className="p-2 rounded-full text-[11px] font-bold text-slate-600 dark:text-slate-400 bg-[#e6ecf5] dark:bg-[#202734] shadow-neu-flat-xs flex items-center justify-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-blue-600" />
                  <span>Số lần rời màn hình: <strong>{strictExamResult.tabSwitchCount}</strong> lần</span>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                setIsStrictResultModalOpen(false);
                setStrictExamResult(null);
              }}
              className="w-full py-3 rounded-neu font-bold text-sm bg-blue-600 text-white shadow-neu-blue active:shadow-neu-blue-pressed cursor-pointer"
            >
              Đóng &amp; Trở Về Trang Chủ
            </button>
          </div>
        </div>
      )}

      {/* Modal Chúc Mừng Vượt Ải Chặng Luyện Tập */}
      {stageModalInfo && (
        <StageCompletionModal
          isOpen={stageModalInfo.isOpen}
          onClose={() => setStageModalInfo(null)}
          stageIndex={stageModalInfo.stageIndex}
          stageName={stageModalInfo.stageName}
          totalQuestions={stageModalInfo.totalQuestions}
          correctCount={stageModalInfo.correctCount}
          maxCombo={stageModalInfo.maxCombo}
          hasNextStage={stageModalInfo.hasNextStage}
          onNextStage={() => {
            setCurrentQuestionIndex(stageModalInfo.nextStageStartIndex);
            setComboStreak(0);
            setStageModalInfo(null);
          }}
          onRetryStage={() => {
            setCurrentQuestionIndex(stageModalInfo.stageStartIndex);
            setComboStreak(0);
            setStageModalInfo(null);
          }}
        />
      )}
    </div>
  );
}
