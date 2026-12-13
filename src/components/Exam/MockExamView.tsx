"use client";

import React, { useState, useEffect, useRef } from "react";
import { MockExam, ExamAnswerState, ExamResult, MockExamQuestion } from "@/types";
import { gradeMockExam } from "@/data/mockExamGenerator";
import { QuestionPalette } from "@/components/Practice/QuestionPalette";
import { soundManager } from "@/lib/audioEffects";
import {
  Clock,
  Flag,
  Send,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ShieldAlert,
  CheckCircle2,
  XCircle,
  HelpCircle,
  RotateCcw,
  BookOpen,
  Maximize2,
} from "lucide-react";
import { LatexRenderer } from "@/components/UI/LatexRenderer";
import { ImageZoomModal } from "@/components/UI/ImageZoomModal";
import { FontSizeControl } from "@/components/Layout/FontSizeControl";

interface MockExamViewProps {
  exam: MockExam;
  studentName: string;
  className?: string;
  initialReviewResult?: ExamResult | null;
  onFinishExam: (result: ExamResult) => void;
  onExitExam: () => void;
  /**
   * Chế độ thi nghiêm (Tuần 24–25): rời màn hình quá số lần này thì TỰ NỘP
   * bài. Không truyền = chế độ tự luyện cũ (chỉ đếm + cảnh báo, không nộp).
   */
  strictLeaveLimit?: number;
  /**
   * Đáp án đã được thầy mở cho đề này chưa. Mặc định true (đề luyện thường
   * xem lại đáp án ngay). false = xem lại chỉ thấy đúng/sai từng câu + điểm,
   * KHÔNG thấy đáp án đúng và lời giải.
   */
  answersRevealed?: boolean;
}

export const MockExamView: React.FC<MockExamViewProps> = ({
  exam,
  studentName,
  className,
  initialReviewResult = null,
  onFinishExam,
  onExitExam,
  strictLeaveLimit,
  answersRevealed = true,
}) => {
  const isReviewMode = !!initialReviewResult;

  const [currentIndex, setCurrentIndex] = useState(0);

  // --- Lưu bài thi vào localStorage để tải lại trang vẫn tiếp tục đúng giờ ---
  // Deadline (timestamp hết giờ) + thời điểm bắt đầu + đáp án đã làm được lưu
  // ngay khi bắt đầu; mở lại trang thì đồng hồ chạy tiếp từ deadline chứ không
  // reset về đủ 50 phút, và đáp án đã làm không bị mất.
  const deadlineStorageKey = `thpt_mock_exam_deadline_${exam.id}`;
  const answersStorageKey = `thpt_mock_exam_answers_${exam.id}`;
  // M11: số lần rời màn hình cũng phải bền qua lần tải lại trang (deadline +
  // đáp án đã lưu localStorage từ trước, nhưng tabSwitchCount chỉ ở useState
  // nên tải lại trang là mất về 0 — HS rời tab rồi F5 sẽ "sạch" biên bản).
  const tabSwitchStorageKey = `thpt_mock_exam_tabswitches_${exam.id}`;
  const ACTIVE_MOCK_EXAM_KEY = "thpt_mock_exam_active";

  const readStoredDeadline = (): { deadline: number; startTime: number } | null => {
    if (typeof window === "undefined" || initialReviewResult) return null;
    try {
      const raw = localStorage.getItem(deadlineStorageKey);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (typeof parsed?.deadline === "number" && typeof parsed?.startTime === "number") {
        return parsed;
      }
    } catch {
      // Bỏ qua lỗi đọc storage
    }
    return null;
  };

  const clearExamStorage = () => {
    try {
      localStorage.removeItem(deadlineStorageKey);
      localStorage.removeItem(answersStorageKey);
      localStorage.removeItem(tabSwitchStorageKey);
      localStorage.removeItem(ACTIVE_MOCK_EXAM_KEY);
    } catch {
      // Bỏ qua lỗi ghi storage
    }
  };

  const [answers, setAnswers] = useState<ExamAnswerState>(() => {
    if (typeof window === "undefined" || initialReviewResult) {
      return { mcAnswers: {}, tfAnswers: {}, saAnswers: {}, flaggedQuestions: {} };
    }
    try {
      const saved = localStorage.getItem(answersStorageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          mcAnswers: parsed.mcAnswers || {},
          tfAnswers: parsed.tfAnswers || {},
          saAnswers: parsed.saAnswers || {},
          flaggedQuestions: parsed.flaggedQuestions || {},
        };
      }
    } catch {
      // Bỏ qua lỗi đọc storage
    }
    return { mcAnswers: {}, tfAnswers: {}, saAnswers: {}, flaggedQuestions: {} };
  });
  const [remainingSeconds, setRemainingSeconds] = useState(() => {
    if (initialReviewResult) return exam.durationMinutes * 60;
    const stored = readStoredDeadline();
    if (stored) return Math.max(0, Math.ceil((stored.deadline - Date.now()) / 1000));
    return exam.durationMinutes * 60;
  });
  const [startTime] = useState(() => {
    if (initialReviewResult) return Date.now();
    return readStoredDeadline()?.startTime ?? Date.now();
  });
  // Deadline cố định của bài thi này (không đổi trong suốt phiên làm bài).
  const deadlineRef = useRef<number>(
    readStoredDeadline()?.deadline ?? Date.now() + exam.durationMinutes * 60 * 1000
  );
  const submittedRef = useRef(false);
  // M11: khôi phục số lần rời màn hình đã đếm trước khi tải lại trang.
  const readStoredTabSwitchCount = (): number => {
    if (typeof window === "undefined" || initialReviewResult) return 0;
    try {
      const n = parseInt(localStorage.getItem(tabSwitchStorageKey) || "0", 10);
      return Number.isFinite(n) && n > 0 ? n : 0;
    } catch {
      return 0;
    }
  };
  const [tabSwitchCount, setTabSwitchCount] = useState(readStoredTabSwitchCount);
  const tabSwitchCountRef = useRef(tabSwitchCount);
  const lastLeaveAtRef = useRef(0);
  // Lý do nộp tự động (để page.tsx ghi vào bài nộp): "timeout" hết giờ,
  // "leaves" rời màn hình quá giới hạn. Nộp tay thì không có.
  const autoSubmitReasonRef = useRef<"timeout" | "leaves" | undefined>(undefined);
  // Ghi nhận 1 lần rời màn hình: tăng đếm + lưu ngay vào localStorage để tải
  // lại trang không mất. Chống đếm trùng: khi chuyển tab, `blur` và
  // `visibilitychange` thường cùng bắn trong vài ms — lần thứ 2 trong 1,5 giây
  // bị bỏ qua, vẫn tính là 1 lần rời. Chỉ đếm lúc RỜI (không đếm lúc quay lại),
  // không reset khi chuyển câu, không trừ điểm. Chế độ nghiêm (Tuần 24–25):
  // quá strictLeaveLimit lần thì TỰ NỘP BÀI ngay (điểm giữ nguyên, thầy xem
  // được số lần rời trong biên bản).
  const recordLeave = () => {
    const now = Date.now();
    if (now - lastLeaveAtRef.current < 1500) return;
    lastLeaveAtRef.current = now;
    const next = tabSwitchCountRef.current + 1;
    tabSwitchCountRef.current = next;
    setTabSwitchCount(next);
    try {
      localStorage.setItem(tabSwitchStorageKey, String(next));
    } catch {
      // Bỏ qua lỗi ghi storage
    }
    // Chế độ nghiêm: quá giới hạn thì tự nộp bài (effect bên dưới sẽ nộp).
    if (strictLeaveLimit !== undefined && next > strictLeaveLimit) {
      autoSubmitReasonRef.current = "leaves";
      setLeaveLimitExceeded(true);
    }
  };
  const [leaveLimitExceeded, setLeaveLimitExceeded] = useState(false);
  const [showTabWarning, setShowTabWarning] = useState(false);

  // --- Hiển thị ảnh trong câu hỏi (giống QuestionCard) ---
  const [zoomImage, setZoomImage] = useState<{ src: string; alt?: string } | null>(null);

  // Bấm vào ảnh markdown (LatexRenderer đánh dấu data-zoomable="true") thì mở cửa sổ phóng to.
  const handleQuestionImageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target instanceof HTMLImageElement && target.dataset.zoomable === "true") {
      setZoomImage({ src: target.currentSrc || target.src, alt: target.alt || "Hình minh họa" });
    }
  };

  // Ảnh lỗi thì ẩn đi thay vì hiện biểu tượng ảnh vỡ.
  const handleQuestionImageError = (e: React.SyntheticEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target instanceof HTMLImageElement) {
      target.style.display = "none";
      const wrapper = target.parentElement;
      if (wrapper && wrapper.childElementCount <= 1 && wrapper.classList.contains("block")) {
        wrapper.style.display = "none";
      }
    }
  };

  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Khôi phục câu trả lời nếu đang ở chế độ xem lại bài (Review Mode)
  useEffect(() => {
    if (initialReviewResult) {
      const mcMap: Record<string, "A" | "B" | "C" | "D" | null> = {};
      const tfMap: Record<string, Record<string, boolean | null>> = {};
      const saMap: Record<string, string> = {};

      initialReviewResult.details.forEach((det) => {
        if (det.type === "multiple_choice") {
          mcMap[det.questionId] = det.studentAnswer;
        } else if (det.type === "short_answer") {
          saMap[det.questionId] = det.studentAnswer || "";
        } else {
          tfMap[det.questionId] = det.studentAnswer || {};
        }
      });

      setAnswers({
        mcAnswers: mcMap,
        tfAnswers: tfMap,
        saAnswers: saMap,
        flaggedQuestions: {},
      });
    }
  }, [initialReviewResult]);

  // Lưu deadline + đề đang làm ngay khi bắt đầu (để tải lại trang vẫn tiếp tục).
  useEffect(() => {
    if (isReviewMode) return;
    try {
      if (!localStorage.getItem(deadlineStorageKey)) {
        localStorage.setItem(
          deadlineStorageKey,
          JSON.stringify({ deadline: deadlineRef.current, startTime })
        );
      }
      localStorage.setItem(ACTIVE_MOCK_EXAM_KEY, JSON.stringify(exam));
    } catch {
      // Bỏ qua lỗi ghi storage
    }
  }, [isReviewMode, exam, startTime, deadlineStorageKey, ACTIVE_MOCK_EXAM_KEY]);

  // Tự động lưu đáp án mỗi khi học sinh thay đổi lựa chọn.
  useEffect(() => {
    if (isReviewMode) return;
    try {
      localStorage.setItem(answersStorageKey, JSON.stringify(answers));
    } catch {
      // Bỏ qua lỗi ghi storage
    }
  }, [answers, isReviewMode, answersStorageKey]);

  // Bộ đếm thời gian 50 phút — tính từ deadline đã lưu nên tải lại trang
  // vẫn tiếp tục đúng giờ (không reset về đủ giờ).
  useEffect(() => {
    if (isReviewMode) return;

    const tick = () => {
      setRemainingSeconds(
        Math.max(0, Math.ceil((deadlineRef.current - Date.now()) / 1000))
      );
    };
    tick();
    timerRef.current = setInterval(tick, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isReviewMode]);

  // Giám sát chuyển tab / rời màn hình thi (Anti-Cheat, chế độ tự luyện:
  // chỉ đếm + cảnh báo, KHÔNG trừ điểm, KHÔNG nộp bài, KHÔNG giới hạn).
  useEffect(() => {
    if (isReviewMode) return;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        recordLeave();
      } else {
        setShowTabWarning(true);
        soundManager.playError();
      }
    };

    // M11: thêm `window.blur` (chỉ desktop) để bắt trường hợp rời cửa sổ
    // nhưng tab vẫn "visible" — vd Alt+Tab sang ứng dụng khác, bấm sang màn
    // hình thứ hai — mà `visibilitychange` không bắn. Trên mobile bỏ qua blur
    // vì mở bàn phím ảo / thanh địa chỉ co giãn cũng gây blur giả (cùng lý do
    // như StrictExamRunner); mobile chỉ dựa vào `visibilitychange`.
    const isMobileDevice =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      ) ||
      (typeof navigator.maxTouchPoints === "number" && navigator.maxTouchPoints > 1);
    const handleWindowBlur = () => {
      if (!isMobileDevice) recordLeave();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    if (!isMobileDevice) window.addEventListener("blur", handleWindowBlur);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (!isMobileDevice) window.removeEventListener("blur", handleWindowBlur);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isReviewMode]);

  // Xử lý nộp bài
  const handleSubmitExam = () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    const endTime = Date.now();
    const result = gradeMockExam(
      exam,
      answers,
      studentName,
      className,
      startTime,
      endTime,
      tabSwitchCount
    );
    clearExamStorage();
    soundManager.playSuccess();
    onFinishExam({
      ...result,
      isPracticeRetake: exam.isPracticeRetake === true ? true : undefined,
      autoSubmittedReason: autoSubmitReasonRef.current,
    });
  };

  const handleAutoSubmit = () => {
    autoSubmitReasonRef.current = "timeout";
    soundManager.playSuccess();
    handleSubmitExam();
  };

  // Rời màn hình quá giới hạn (chế độ nghiêm) thì tự nộp bài.
  useEffect(() => {
    if (isReviewMode || !leaveLimitExceeded || submittedRef.current) return;
    handleSubmitExam();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leaveLimitExceeded, isReviewMode]);

  // Hết giờ thì tự nộp. Đặt trong useEffect để closure luôn thấy đáp án mới
  // nhất (gọi nộp bài trong updater của setRemainingSeconds sẽ chấm bằng
  // đáp án của lần render đầu tiên — tức 0 điểm).
  useEffect(() => {
    if (isReviewMode || remainingSeconds > 0 || submittedRef.current) return;
    handleAutoSubmit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingSeconds, isReviewMode]);

  // Định dạng thời gian MM:SS
  const formatTimer = (totalSecs: number) => {
    const m = Math.floor(totalSecs / 60);
    const s = totalSecs % 60;
    return `${m < 10 ? "0" : ""}${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const currentQ: MockExamQuestion | undefined = exam.questions[currentIndex];

  // Xử lý chọn đáp án MC
  const handleSelectMC = (optionKey: "A" | "B" | "C" | "D") => {
    if (isReviewMode || !currentQ) return;
    soundManager.playClick();
    setAnswers((prev) => ({
      ...prev,
      mcAnswers: {
        ...prev.mcAnswers,
        [currentQ.id]: optionKey,
      },
    }));
  };

  // Xử lý chọn đáp án Đúng / Sai
  const handleSelectTF = (itemId: string, val: boolean) => {
    if (isReviewMode || !currentQ) return;
    soundManager.playClick();
    setAnswers((prev) => ({
      ...prev,
      tfAnswers: {
        ...prev.tfAnswers,
        [currentQ.id]: {
          ...(prev.tfAnswers[currentQ.id] || {}),
          [itemId]: val,
        },
      },
    }));
  };

  // Xử lý nhập đáp án trả lời ngắn (Phần 3) — gõ phím không phát tiếng
  // (giống ô nhập ở luyện tập) để không khó chịu khi nhập số.
  const handleSelectSA = (value: string) => {
    if (isReviewMode || !currentQ) return;
    setAnswers((prev) => ({
      ...prev,
      saAnswers: {
        ...prev.saAnswers,
        [currentQ.id]: value,
      },
    }));
  };

  // Toggle gắn cờ câu hỏi
  const handleToggleFlag = (idx: number) => {
    const targetQ = exam.questions[idx];
    if (!targetQ) return;
    soundManager.playClick();
    setAnswers((prev) => ({
      ...prev,
      flaggedQuestions: {
        ...prev.flaggedQuestions,
        [targetQ.id]: !prev.flaggedQuestions[targetQ.id],
      },
    }));
  };

  // Kiểm tra câu hỏi đã làm chưa
  const checkIsAnswered = (idx: number) => {
    const q = exam.questions[idx];
    if (!q) return false;
    if (q.part === "mc") {
      return !!answers.mcAnswers[q.id];
    } else if (q.part === "sa") {
      return !!((answers.saAnswers?.[q.id] || "").trim());
    } else {
      const tfAns = answers.tfAnswers[q.id];
      return tfAns && Object.keys(tfAns).length > 0;
    }
  };

  const checkIsFlagged = (idx: number) => {
    const q = exam.questions[idx];
    return q ? !!answers.flaggedQuestions[q.id] : false;
  };

  // Kiểm tra đúng/sai khi đang ở chế độ xem lại (Review Mode)
  const checkIsCorrect = (idx: number): boolean | null => {
    if (!initialReviewResult) return null;
    const q = exam.questions[idx];
    if (!q) return null;
    const det = initialReviewResult.details.find((d) => d.questionId === q.id);
    if (!det) return null;
    return det.isCorrect;
  };

  const isCurrentFlagged = currentQ ? !!answers.flaggedQuestions[currentQ.id] : false;
  const isTimerCritical = remainingSeconds <= 300 && !isReviewMode; // dưới 5 phút

  // Chi tiết câu hiện tại trong kết quả thi (nếu đang ở chế độ Review)
  const currentDetail = initialReviewResult?.details.find((d) => d.questionId === currentQ?.id);

  const answeredCount = exam.questions.filter((_, idx) => checkIsAnswered(idx)).length;

  return (
    <div className="min-h-screen bg-[#e6ecf5] dark:bg-[#13171e] text-slate-800 dark:text-slate-100 flex flex-col transition-colors pb-16">
      {/* 1. Header cố định của phòng thi */}
      <header className="sticky top-0 z-40 bg-[#e6ecf5]/95 dark:bg-[#1a1f26]/95 backdrop-blur-md px-3 sm:px-4 py-2.5 border-b border-slate-300/80 dark:border-slate-800 shadow-neu-flat-sm">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
          {/* Nút thoát */}
          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              if (isReviewMode) {
                onExitExam();
              } else {
                setShowExitConfirm(true);
              }
            }}
            className="p-2 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#212730] shadow-neu-flat-xs active:shadow-neu-inset text-slate-700 dark:text-slate-300 transition"
            title={isReviewMode ? "Quay lại" : "Dừng làm bài"}
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          {/* Tiêu đề & Thông tin thí sinh */}
          <div className="flex-1 text-center min-w-0">
            <h1 className="text-xs sm:text-sm font-extrabold text-slate-800 dark:text-slate-100 truncate">
              {exam.title}
            </h1>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
              Thí sinh: <span className="font-bold text-blue-600 dark:text-blue-400">{studentName}</span>
              {className ? ` (${className})` : ""}
              {tabSwitchCount > 0 && !isReviewMode && (
                <span className="text-rose-500 font-bold ml-2">⚠️ Rời tab: {tabSwitchCount}</span>
              )}
            </p>
          </div>

          {/* Đồng hồ đếm ngược / Trạng thái nộp bài */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {/* N4: nút chỉnh cỡ chữ A−/A+ (Header luyện tập không hiện trong lúc thi) */}
            <FontSizeControl />
            {!isReviewMode ? (
              <div
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-neu-sm shadow-neu-inset font-mono font-bold text-xs sm:text-sm transition-all ${
                  isTimerCritical
                    ? "bg-rose-50 dark:bg-rose-950/40 text-rose-600 animate-pulse border border-rose-400"
                    : "bg-[#e6ecf5] dark:bg-[#212730] text-blue-600 dark:text-blue-400"
                }`}
                title="Thời gian làm bài còn lại"
              >
                <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>{formatTimer(remainingSeconds)}</span>
              </div>
            ) : (
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-300">
                Chế độ xem lại
              </span>
            )}

            {!isReviewMode && (
              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  setShowConfirmSubmit(true);
                }}
                className="flex items-center gap-1 px-3 py-1.5 rounded-neu-sm bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-neu-blue active:shadow-neu-blue-pressed transition"
              >
                <Send className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Nộp Bài</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* 2. Cảnh báo chuyển tab (Anti-Cheat modal/toast) */}
      {showTabWarning && !isReviewMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-sm bg-[#e6ecf5] dark:bg-[#1a1f26] rounded-neu-lg p-5 shadow-neu-flat dark:shadow-[8px_8px_20px_#101317,-8px_-8px_20px_#242b35] border-2 border-rose-500 space-y-4 text-center">
            <div className="inline-flex p-3 rounded-2xl bg-rose-100 dark:bg-rose-900/40 text-rose-600">
              <ShieldAlert className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-100">
                Cảnh Báo Kỷ Luật Phòng Thi
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Bạn vừa chuyển sang tab khác hoặc rời màn hình làm bài! Hệ thống đã ghi nhận{" "}
                <strong className="text-rose-600">{tabSwitchCount} lần rời tab</strong> vào biên bản thi.
                {strictLeaveLimit !== undefined && (
                  <span className="block mt-1 font-bold text-rose-600">
                    Rời màn hình quá {strictLeaveLimit} lần sẽ tự nộp bài.
                  </span>
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                setShowTabWarning(false);
              }}
              className="w-full py-2.5 rounded-neu-sm bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-neu-flat-xs active:shadow-neu-inset transition"
            >
              Tôi Đã Hiểu & Quay Lại Làm Bài
            </button>
          </div>
        </div>
      )}

      {/* 3. Modal xác nhận nộp bài */}
      {showConfirmSubmit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-sm bg-[#e6ecf5] dark:bg-[#1a1f26] rounded-neu-lg p-5 shadow-neu-flat dark:shadow-[8px_8px_20px_#101317,-8px_-8px_20px_#242b35] border border-white/80 dark:border-white/10 space-y-4 text-center">
            <div className="inline-flex p-3 rounded-2xl bg-blue-100 dark:bg-blue-900/40 text-blue-600">
              <Send className="w-7 h-7" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-100">
                Xác Nhận Nộp Bài Thi?
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Bạn đã hoàn thành <strong>{answeredCount}/{exam.totalQuestions}</strong> câu hỏi.
                {answeredCount < exam.totalQuestions && (
                  <span className="block text-amber-600 font-semibold mt-1">
                    ⚠️ Còn {exam.totalQuestions - answeredCount} câu chưa trả lời!
                  </span>
                )}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setShowConfirmSubmit(false)}
                className="flex-1 py-2 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#212730] text-slate-700 dark:text-slate-300 font-bold text-xs shadow-neu-flat-xs active:shadow-neu-inset"
              >
                Làm Tiếp
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowConfirmSubmit(false);
                  handleSubmitExam();
                }}
                className="flex-1 py-2 rounded-neu-sm bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-neu-blue active:shadow-neu-blue-pressed"
              >
                Nộp Luôn
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. Modal xác nhận thoát thi giữa chừng */}
      {showExitConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-sm bg-[#e6ecf5] dark:bg-[#1a1f26] rounded-neu-lg p-5 shadow-neu-flat dark:shadow-[8px_8px_20px_#101317,-8px_-8px_20px_#242b35] border border-white/80 dark:border-white/10 space-y-4 text-center">
            <div className="inline-flex p-3 rounded-2xl bg-amber-100 dark:bg-amber-900/40 text-amber-600">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-100">
                Dừng Làm Bài Thi?
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Nếu thoát bây giờ, kết quả thi lần này sẽ không được lưu. Bạn có chắc chắn muốn rời phòng thi?
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setShowExitConfirm(false)}
                className="flex-1 py-2 rounded-neu-sm bg-blue-600 text-white font-bold text-xs shadow-neu-blue"
              >
                Tiếp Tục Thi
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowExitConfirm(false);
                  clearExamStorage();
                  onExitExam();
                }}
                className="flex-1 py-2 rounded-neu-sm bg-rose-50 text-rose-600 font-bold text-xs border border-rose-300 hover:bg-rose-100"
              >
                Thoát Ra
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. Khung nội dung chính */}
      <main className="flex-1 max-w-3xl w-full mx-auto p-3 sm:p-4 space-y-4">
        {/* Thi lại để luyện: nhãn rõ trong phòng thi + khi xem lại kết quả luyện. */}
        {(exam.isPracticeRetake === true ||
          initialReviewResult?.isPracticeRetake === true) && (
          <div className="p-3 rounded-neu-sm bg-violet-50 dark:bg-violet-950/40 border border-violet-300 dark:border-violet-800 text-xs font-bold text-violet-800 dark:text-violet-200 leading-relaxed">
            Luyện lại — không tính điểm chính thức. Điểm chính thức giữ nguyên lần đầu.
          </div>
        )}
        {/* Chưa mở đáp án: chỉ xem đúng/sai từng câu + điểm, đáp án mở sau khi cả lớp thi xong. */}
        {isReviewMode && !answersRevealed && (
          <div className="p-3 rounded-neu-sm bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-200 leading-relaxed">
            Đáp án sẽ mở sau khi cả lớp thi xong — thầy sẽ bấm mở. Hiện em chỉ xem được
            câu nào đúng/sai và điểm từng phần.
          </div>
        )}
        {/* Bảng ma trận điều hướng câu hỏi */}
        <QuestionPalette
          totalQuestions={exam.totalQuestions}
          currentIndex={currentIndex}
          onSelectIndex={(idx) => setCurrentIndex(idx)}
          isAnswered={checkIsAnswered}
          isFlagged={!isReviewMode ? checkIsFlagged : undefined}
          isCorrect={isReviewMode ? checkIsCorrect : undefined}
          onToggleFlag={!isReviewMode ? handleToggleFlag : undefined}
          partDividerIndex={exam.questions.filter((q) => q.part === "mc").length}
        />

        {/* Nội dung câu hỏi đang chọn */}
        {currentQ ? (
          <div
            className="bg-[#e6ecf5] dark:bg-[#1a1f26] rounded-2xl p-4 sm:p-6 shadow-neu-flat dark:shadow-[6px_6px_16px_#101317,-6px_-6px_16px_#242b35] border border-white/60 dark:border-white/5 space-y-4 animate-fade-in"
            onClick={handleQuestionImageClick}
            onErrorCapture={handleQuestionImageError}
          >
            {/* Thanh tiêu đề câu hỏi */}
            <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-neu-sm bg-blue-600 text-white font-black text-xs shadow-neu-flat-xs">
                  Câu {currentQ.examIndex} / {exam.totalQuestions}
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {currentQ.part === "mc"
                    ? "Phần 1 (0.25đ)"
                    : currentQ.part === "sa"
                      ? "Phần 3 (0.25đ)"
                      : "Phần 2 (Tối đa 1.0đ)"}
                </span>
              </div>

              {/* Nút cờ & kết quả review */}
              <div className="flex items-center gap-2">
                {isReviewMode && currentDetail && (
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                      currentDetail.isCorrect
                        ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300"
                        : "bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-300"
                    }`}
                  >
                    {currentDetail.isCorrect ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> +{currentDetail.earnedScore}đ
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5" /> +{currentDetail.earnedScore}đ
                      </>
                    )}
                  </span>
                )}

                {!isReviewMode && (
                  <button
                    type="button"
                    onClick={() => handleToggleFlag(currentIndex)}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-neu-sm text-xs font-bold transition ${
                      isCurrentFlagged
                        ? "bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 border border-amber-400 shadow-neu-inset-sm"
                        : "bg-[#e6ecf5] dark:bg-[#212730] text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 shadow-neu-flat-xs"
                    }`}
                    title={isCurrentFlagged ? "Bỏ gắn cờ câu hỏi" : "Gắn cờ để xem lại sau"}
                  >
                    <Flag className={`w-3.5 h-3.5 ${isCurrentFlagged ? "fill-amber-500 text-amber-500" : ""}`} />
                    <span>{isCurrentFlagged ? "Đã ghim" : "Ghim"}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Nội dung đề bài */}
            <div className="text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
              <LatexRenderer content={currentQ.content} />
            </div>
            {/* Ảnh minh họa gắn với đề bài (question.images): bấm để phóng to */}
            {currentQ.images && currentQ.images.length > 0 && (
              <div className="flex flex-wrap gap-3 pt-1">
                {currentQ.images.map((img, idx) => (
                  <button
                    key={`${img.src}-${idx}`}
                    type="button"
                    onClick={() => setZoomImage({ src: img.src, alt: img.alt || "Hình minh họa" })}
                    className="group flex max-w-full flex-col items-center rounded-xl border border-slate-300/70 dark:border-slate-600 bg-white p-1 pb-2 shadow-sm hover:shadow-md transition cursor-zoom-in"
                    title="Bấm để phóng to ảnh"
                  >
                    <img
                      src={img.src}
                      alt={img.alt || "Hình minh họa"}
                      loading="lazy"
                      data-zoomable="true"
                      className="block max-h-64 sm:max-h-72 w-auto max-w-full h-auto object-contain rounded-lg"
                    />
                    <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      <Maximize2 className="w-3.5 h-3.5" />
                      Bấm để phóng to
                    </span>
                  </button>
                ))}
              </div>
            )}

            {/* Phần 1: 4 Lựa chọn A, B, C, D */}
            {currentQ.part === "mc" && currentQ.options && (
              <div className="space-y-2.5 pt-2">
                {currentQ.options.map((opt) => {
                  const isSelected = answers.mcAnswers[currentQ.id] === opt.id;
                  const isCorrect = (currentDetail?.correctAnswer ?? currentQ.correctAnswer) === opt.id;
                  const optionImageUrl = opt.imageUrl;
                  const isImagePlaceholder = ["<image>", "<picture>", "<jpg>"].includes(
                    opt.content.trim().toLowerCase()
                  );

                  let cardStyle = "bg-[#e6ecf5] dark:bg-[#212730] shadow-neu-flat-sm active:shadow-neu-inset text-slate-700 dark:text-slate-200 hover:border-blue-400";
                  let keyBadge = "bg-[#e6ecf5] dark:bg-[#1a1f26] text-slate-600 dark:text-slate-300 shadow-neu-flat-xs";

                  if (isReviewMode) {
                    // Khóa đáp án (Tuần 24–25, chưa mở): chỉ tô đỏ phương án
                    // em chọn sai, KHÔNG tô xanh đáp án đúng.
                    if (isCorrect && answersRevealed) {
                      cardStyle = "bg-emerald-50 dark:bg-emerald-950/60 border-2 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold shadow-md";
                      keyBadge = "bg-emerald-500 text-white";
                    } else if (isSelected && !isCorrect) {
                      cardStyle = "bg-rose-50 dark:bg-rose-950/60 border-2 border-rose-500 text-rose-900 dark:text-rose-200 font-bold shadow-md";
                      keyBadge = "bg-rose-500 text-white";
                    }
                  } else {
                    if (isSelected) {
                      cardStyle = "bg-blue-50/80 dark:bg-blue-950/60 border-2 border-blue-500 text-blue-900 dark:text-blue-100 font-bold shadow-neu-inset";
                      keyBadge = "bg-blue-600 text-white";
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={isReviewMode}
                      onClick={(e) => {
                        // Bấm vào ảnh trong phương án thì phóng to, không tính là chọn đáp án.
                        const target = e.target as HTMLElement;
                        if (target instanceof HTMLImageElement && target.dataset.zoomable === "true") return;
                        handleSelectMC(opt.id);
                      }}
                      className={`w-full text-left p-3 rounded-neu-sm transition-all flex items-start gap-3 border border-transparent ${cardStyle}`}
                    >
                      <span className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5 ${keyBadge}`}>
                        {opt.id}
                      </span>
                      <div className="flex-1 text-xs sm:text-sm leading-snug">
                        {(!optionImageUrl || !isImagePlaceholder) && (
                          <LatexRenderer content={opt.content} />
                        )}
                      {optionImageUrl && (
                        <img
                          src={optionImageUrl}
                          alt={`Ảnh phương án ${opt.id}`}
                          loading="lazy"
                          data-zoomable="true"
                          title="Bấm để phóng to ảnh phương án"
                          className="mt-2 block max-h-48 sm:max-h-56 w-auto max-w-full h-auto object-contain rounded-lg border border-slate-300/70 dark:border-slate-600 bg-white p-1 cursor-zoom-in"
                        />
                      )}
                      </div>
                      {isReviewMode && isCorrect && answersRevealed && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      )}
                      {isReviewMode && isSelected && !isCorrect && (
                        <XCircle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Phần 2: Đúng / Sai cho 4 ý a, b, c, d */}
            {currentQ.part === "tf" && currentQ.tfItems && (
              <div className="space-y-3 pt-2">
                <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                  * Chọn Đúng hoặc Sai cho mỗi ý a), b), c), d) dưới đây:
                </p>
                {currentQ.tfItems.map((item) => {
                  const studentChoice = answers.tfAnswers[currentQ.id]?.[item.id];
                  const correctTf = currentDetail?.correctAnswer?.[item.id] ?? item.correctAnswer;
                  const isStatementCorrect = studentChoice === correctTf;

                  return (
                    <div
                      key={item.id}
                      className="p-3 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#212730] shadow-neu-flat-xs border border-white/40 dark:border-white/5 space-y-2"
                    >
                      <div className="flex items-start gap-2">
                        <span className="font-bold text-xs text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5">
                          {item.id})
                        </span>
                        <div className="flex-1 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-snug">
                          <LatexRenderer content={item.content} />
                        </div>
                      </div>

                      {/* Nút bấm chọn Đúng / Sai */}
                      <div className="flex items-center justify-end gap-2 pt-1">
                        {/* Nút Đúng */}
                        <button
                          type="button"
                          disabled={isReviewMode}
                          onClick={() => handleSelectTF(item.id, true)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                            studentChoice === true
                              ? isReviewMode
                                ? answersRevealed
                                  ? correctTf === true
                                    ? "bg-emerald-600 text-white font-black"
                                    : "bg-rose-600 text-white font-black"
                                  : "bg-blue-600 text-white shadow-neu-inset"
                                : "bg-blue-600 text-white shadow-neu-inset"
                              : "bg-[#e6ecf5] dark:bg-[#1a1f26] text-slate-600 dark:text-slate-300 shadow-neu-flat-xs hover:text-blue-600"
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Đúng</span>
                        </button>

                        {/* Nút Sai */}
                        <button
                          type="button"
                          disabled={isReviewMode}
                          onClick={() => handleSelectTF(item.id, false)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                            studentChoice === false
                              ? isReviewMode
                                ? answersRevealed
                                  ? correctTf === false
                                    ? "bg-emerald-600 text-white font-black"
                                    : "bg-rose-600 text-white font-black"
                                  : "bg-blue-600 text-white shadow-neu-inset"
                                : "bg-blue-600 text-white shadow-neu-inset"
                              : "bg-[#e6ecf5] dark:bg-[#1a1f26] text-slate-600 dark:text-slate-300 shadow-neu-flat-xs hover:text-blue-600"
                          }`}
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Sai</span>
                        </button>
                      </div>

                      {/* Hiển thị đáp án đúng khi ở chế độ Review và thầy đã mở đáp án. Chưa mở thì ẩn hẳn (câu Đúng/Sai là nhị phân — tô đúng/sai từng ý sẽ lộ đáp án). */}
                      {isReviewMode && answersRevealed && (
                        <div className="mt-1 pt-1 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px]">
                          <span className="text-slate-500">
                            Đáp án chuẩn: <strong>{correctTf ? "Đúng" : "Sai"}</strong>
                          </span>
                          <span
                            className={
                              isStatementCorrect
                                ? "text-emerald-600 font-bold"
                                : "text-rose-600 font-bold"
                            }
                          >
                            {isStatementCorrect ? "✓ Chính xác" : "✗ Chưa đúng"}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Phần 3: Trả lời ngắn (mẫu ô nhập như ở luyện tập — QuestionCard DẠNG 3) */}
            {currentQ.part === "sa" && (
              <div className="space-y-3 pt-2">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Nhập đáp án ngắn của bạn:
                </p>
                <div className="flex items-center gap-2 p-3.5 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#212730] shadow-neu-flat-sm">
                  <input
                    type="text"
                    value={answers.saAnswers?.[currentQ.id] ?? ""}
                    disabled={isReviewMode}
                    onChange={(e) => handleSelectSA(e.target.value)}
                    placeholder="Nhập đáp án (vd: 2,67)"
                    inputMode="decimal"
                    className="flex-1 min-w-0 bg-transparent text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100 placeholder:text-slate-400 placeholder:font-medium outline-none"
                  />
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Gõ số thập phân bằng dấu phẩy (,) hoặc dấu chấm (.) đều được — hệ thống tự đổi dấu phẩy thành dấu chấm khi chấm.
                </p>
                {/* Hiển thị đáp án khi ở chế độ Review và thầy đã mở đáp án */}
                {isReviewMode && currentDetail && (
                  <div className="p-3 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#212730] shadow-neu-flat-xs space-y-1 text-xs">
                    <p className="text-slate-600 dark:text-slate-300">
                      Bạn đã nhập: <strong>{currentDetail.studentAnswer || "(chưa nhập)"}</strong>
                    </p>
                    {answersRevealed && (
                      <p className="text-slate-600 dark:text-slate-300">
                        Đáp án đúng: <strong className="text-emerald-600">{String(currentDetail.correctAnswer ?? "")}</strong>
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Hộp giải thích chi tiết khi ở chế độ Review và thầy đã mở đáp án */}
            {isReviewMode && answersRevealed && (currentDetail?.explanation || currentQ.explanation) && (
              <div className="mt-4 p-4 rounded-neu-sm bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 space-y-1.5 animate-fade-in">
                <div className="flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-blue-300">
                  <BookOpen className="w-4 h-4" />
                  <span>Giải Thích Chi Tiết:</span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                  {currentDetail?.explanation || currentQ.explanation}
                </p>
              </div>
            )}
          </div>
        ) : null}
      </main>

      {/* 6. Thanh điều hướng cố định ở mép dưới */}
      <footer className="fixed bottom-0 left-0 right-0 z-30 bg-[#e6ecf5]/95 dark:bg-[#1a1f26]/95 backdrop-blur-md px-4 py-2 border-t border-slate-300/80 dark:border-slate-800 shadow-neu-flat-sm">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => {
              soundManager.playClick();
              setCurrentIndex((prev) => Math.max(0, prev - 1));
            }}
            className="flex items-center gap-1 px-3 py-2 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#212730] shadow-neu-flat-xs active:shadow-neu-inset text-xs font-bold text-slate-700 dark:text-slate-300 disabled:opacity-40"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Câu Trước</span>
          </button>

          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
            {currentIndex + 1} / {exam.totalQuestions}
          </span>

          <button
            type="button"
            disabled={currentIndex === exam.totalQuestions - 1}
            onClick={() => {
              soundManager.playClick();
              setCurrentIndex((prev) => Math.min(exam.totalQuestions - 1, prev + 1));
            }}
            className="flex items-center gap-1 px-3 py-2 rounded-neu-sm bg-blue-600 text-white shadow-neu-blue active:shadow-neu-blue-pressed text-xs font-bold disabled:opacity-40"
          >
            <span>Câu Tiếp</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </footer>
      {/* Cửa sổ phóng to ảnh trong câu hỏi */}
      <ImageZoomModal
        isOpen={!!zoomImage}
        src={zoomImage?.src || ""}
        alt={zoomImage?.alt}
        caption={zoomImage?.alt}
        onClose={() => setZoomImage(null)}
      />
    </div>
  );
};
