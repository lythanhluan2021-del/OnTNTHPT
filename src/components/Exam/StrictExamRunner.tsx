"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  ExamDefinition,
  ExamSubmission,
  ViolationEvent,
  ExamSubmissionDetail,
  ProctorUnlockRequest,
} from "@/types/examManagement";
import { ExamAnswerState, MockExamQuestion } from "@/types";
import { soundManager } from "@/lib/audioEffects";
import { LatexRenderer } from "@/components/UI/LatexRenderer";
import { ImageZoomModal } from "@/components/UI/ImageZoomModal";
import { QuestionPalette } from "@/components/Practice/QuestionPalette";
import { FontSizeControl } from "@/components/Layout/FontSizeControl";
import {
  Clock,
  ShieldAlert,
  AlertTriangle,
  Send,
  Flag,
  CheckCircle2,
  XCircle,
  Maximize2,
  Minimize2,
  Move,
  Lock,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Video,
  VideoOff,
  RefreshCw,
} from "lucide-react";
import { calculateTrueFalseItemScore, isTrueFalseFullyCorrect, checkShortAnswer } from "@/data/mockExamGenerator";

interface StrictExamRunnerProps {
  exam: ExamDefinition;
  studentName: string;
  studentId: string;
  className: string;
  onFinishExam: (submission: ExamSubmission) => void;
  onCancelExam?: () => void;
}

export const StrictExamRunner: React.FC<StrictExamRunnerProps> = ({
  exam,
  studentName,
  studentId,
  className,
  onFinishExam,
  onCancelExam,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<ExamAnswerState>(() => {
    // Thử khôi phục từ LocalStorage nếu rớt mạng
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem(`thpt_active_exam_${exam.id}_${studentId}`);
        if (saved) {
          // Bài làm lưu từ trước khi có Phần III sẽ thiếu saAnswers — gộp
          // với mặc định để answers.saAnswers không bao giờ undefined.
          const parsed = JSON.parse(saved);
          return {
            mcAnswers: parsed.mcAnswers || {},
            tfAnswers: parsed.tfAnswers || {},
            saAnswers: parsed.saAnswers || {},
            flaggedQuestions: parsed.flaggedQuestions || {},
          };
        }
      } catch {
        // Ignored
      }
    }
    return {
      mcAnswers: {},
      tfAnswers: {},
      saAnswers: {},
      flaggedQuestions: {},
    };
  });

  // --- Deadline + thời điểm bắt đầu được lưu để tải lại trang vẫn tiếp tục đúng giờ ---
  // Deadline (timestamp hết giờ) được lưu ngay khi bắt đầu làm bài; mở lại trang
  // thì đồng hồ chạy tiếp từ deadline chứ không reset về đủ giờ, và thời gian
  // đã làm (timeSpentSeconds) cũng tính đúng từ startTime đã lưu.
  const deadlineStorageKey = `thpt_exam_deadline_${exam.id}_${studentId}`;
  const ACTIVE_STRICT_EXAM_KEY = "thpt_strict_exam_active";

  const readStoredDeadline = (): { deadline: number; startTime: number } | null => {
    if (typeof window === "undefined") return null;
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

  const [remainingSeconds, setRemainingSeconds] = useState(() => {
    const stored = readStoredDeadline();
    if (stored) return Math.max(0, Math.ceil((stored.deadline - Date.now()) / 1000));
    return exam.durationMinutes * 60;
  });
  const [startTime] = useState(() => readStoredDeadline()?.startTime ?? Date.now());
  // Deadline cố định của bài thi này (không đổi trong suốt phiên làm bài).
  const deadlineRef = useRef<number>(
    readStoredDeadline()?.deadline ?? Date.now() + exam.durationMinutes * 60 * 1000
  );
  // Ghi lại lúc bắt đầu bị giám thị tạm khóa để bù thời gian khi mở khóa.
  const lockStartRef = useRef<number | null>(null);
  const [violations, setViolations] = useState<ViolationEvent[]>([]);
  const [tabSwitchCount, setTabSwitchCount] = useState(0);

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

  const [showViolationModal, setShowViolationModal] = useState(false);
  const [violationMessage, setViolationMessage] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(true);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // === TÍNH NĂNG MỚI: GRACE PERIOD (THỜI GIAN ÂN HẠN 3-5 GIÂY) ===
  const gracePeriodSeconds = exam.antiCheatConfig.gracePeriodSeconds !== undefined ? exam.antiCheatConfig.gracePeriodSeconds : 4;
  const allowProctorUnlock = exam.antiCheatConfig.allowProctorUnlock !== false;
  const enableWebcamProctor = !!exam.antiCheatConfig.enableWebcamProctor;

  const [graceRemaining, setGraceRemaining] = useState<number | null>(null);
  const [graceReason, setGraceReason] = useState<string>("");
  const [graceNotification, setGraceNotification] = useState<string | null>(null);
  const graceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const gracePendingViolationRef = useRef<{ type: ViolationEvent["type"]; description: string } | null>(null);

  // Thời gian đệm khởi tạo an toàn (6s) tránh bắt nhầm khi cấp quyền Camera/Toàn màn hình
  const isStartupInitRef = useRef(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      isStartupInitRef.current = false;
    }, 6000);
    return () => clearTimeout(timer);
  }, []);

  // === TÍNH NĂNG MỚI: PROCTOR APPEAL & TẠM KHÓA BÀI THI ===
  const [isExamLocked, setIsExamLocked] = useState(false);
  const [appealReason, setAppealReason] = useState("");
  const [appealStatus, setAppealStatus] = useState<"none" | "pending" | "approved" | "rejected">("none");
  const [currentRequestId, setCurrentRequestId] = useState<string | null>(null);

  // === TÍNH NĂNG MỚI: WEBCAM PROCTORING PIP ===
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [webcamStream, setWebcamStream] = useState<MediaStream | null>(null);
  const [webcamError, setWebcamError] = useState<string | null>(null);

  // Điều khiển vị trí, thu nhỏ & kéo thả CAM tránh che nút thao tác
  type CamCorner = "bottom-left" | "top-right" | "top-left" | "bottom-right";
  const [camCorner, setCamCorner] = useState<CamCorner>("bottom-left");
  const [isCamMinimized, setIsCamMinimized] = useState<boolean>(false);
  const [customCamPos, setCustomCamPos] = useState<{ x: number; y: number } | null>(null);
  const [isDraggingCam, setIsDraggingCam] = useState<boolean>(false);
  const dragStartRef = useRef<{ startX: number; startY: number; initX: number; initY: number } | null>(null);

  const cycleCamCorner = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCustomCamPos(null);
    const corners: CamCorner[] = ["bottom-left", "top-right", "top-left", "bottom-right"];
    const nextIdx = (corners.indexOf(camCorner) + 1) % corners.length;
    setCamCorner(corners[nextIdx]);
    soundManager.playClick();
  };

  const handleCamPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("button")) return;
    const camEl = document.getElementById("proctor-cam-pip");
    if (!camEl) return;
    const rect = camEl.getBoundingClientRect();
    dragStartRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      initX: rect.left,
      initY: rect.top,
    };
    setIsDraggingCam(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handleCamPointerMove = (e: React.PointerEvent) => {
    if (!isDraggingCam || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.startX;
    const dy = e.clientY - dragStartRef.current.startY;
    const maxX = Math.max(8, window.innerWidth - (isCamMinimized ? 110 : 140));
    const maxY = Math.max(50, window.innerHeight - (isCamMinimized ? 40 : 110));
    const newX = Math.max(8, Math.min(maxX, dragStartRef.current.initX + dx));
    const newY = Math.max(50, Math.min(maxY, dragStartRef.current.initY + dy));
    setCustomCamPos({ x: newX, y: newY });
  };

  const handleCamPointerUp = (e: React.PointerEvent) => {
    setIsDraggingCam(false);
    dragStartRef.current = null;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // Ignored
    }
  };

  const getCamCornerClasses = (corner: CamCorner) => {
    switch (corner) {
      case "top-left":
        return "top-16 left-3 sm:top-16 sm:left-4";
      case "top-right":
        return "top-16 right-3 sm:top-16 sm:right-4";
      case "bottom-left":
        return "bottom-4 left-3 sm:bottom-4 sm:left-4";
      case "bottom-right":
      default:
        return "bottom-4 right-3 sm:bottom-4 sm:right-4";
    }
  };

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const maxViolations = exam.antiCheatConfig.maxViolations || 3;

  // Phân bổ mã đề hoán vị ngẫu nhiên cho thí sinh (101, 102, 103, 104)
  const assignedVariant = React.useMemo(() => {
    if (!exam.variants || exam.variants.length === 0) return null;
    let hash = 0;
    for (let i = 0; i < studentId.length; i++) {
      hash = (hash << 5) - hash + studentId.charCodeAt(i);
      hash |= 0;
    }
    const idx = Math.abs(hash) % exam.variants.length;
    return exam.variants[idx];
  }, [exam.variants, studentId]);

  const activeQuestions = assignedVariant ? assignedVariant.questions : exam.questions;
  const activeVariantCode = assignedVariant ? assignedVariant.code : "101";

  // === TÍNH NĂNG MỚI: BẢO MẬT ĐÁP ÁN - BÓC TÁCH ĐÁP ÁN ĐÚNG KHỎI CLIENT ===
  const displayQuestions = React.useMemo(() => {
    return activeQuestions.map((q) => ({
      ...q,
      correctOptionId: undefined as any,
      correctAnswer: undefined as any,
      // Đáp án trả lời ngắn cũng phải bóc khỏi bản hiển thị (chống gian lận) —
      // đáp án đúng chỉ nằm ở activeQuestions để chấm điểm lúc nộp bài.
      shortAnswer: undefined as any,
      explanation: undefined,
      options: q.options?.map((opt) => ({
        id: opt.id,
        content: opt.content,
        // imageUrl chỉ là ảnh hiển thị, không lộ đáp án — giữ lại để phương án là ảnh vẫn xem được.
        imageUrl: opt.imageUrl,
      })),
      statements: q.statements?.map((st) => ({
        id: st.id,
        content: st.content,
        isCorrect: undefined as any,
        explanation: undefined,
      })),
      tfItems: q.tfItems?.map((it) => ({
        id: it.id,
        content: it.content,
        correctAnswer: undefined as any,
      })),
    }));
  }, [activeQuestions]);

  // Tự động lưu bài làm mỗi khi thay đổi câu trả lời
  useEffect(() => {
    try {
      localStorage.setItem(
        `thpt_active_exam_${exam.id}_${studentId}`,
        JSON.stringify(answers)
      );
    } catch {
      // Ignored
    }
  }, [answers, exam.id, studentId]);

  // Lưu deadline + đề đang làm ngay khi bắt đầu (để tải lại trang vẫn tiếp tục).
  useEffect(() => {
    try {
      if (!localStorage.getItem(deadlineStorageKey)) {
        localStorage.setItem(
          deadlineStorageKey,
          JSON.stringify({ deadline: deadlineRef.current, startTime })
        );
      }
      localStorage.setItem(
        ACTIVE_STRICT_EXAM_KEY,
        JSON.stringify({ examId: exam.id, studentId })
      );
    } catch {
      // Ignored
    }
  }, [deadlineStorageKey, exam.id, studentId, startTime, ACTIVE_STRICT_EXAM_KEY]);

  // Tạm khóa chờ giám thị thì đồng hồ dừng: bù thời gian bị khóa vào deadline
  // khi được mở khóa (tránh mất giờ oan trong lúc chờ giám thị).
  useEffect(() => {
    if (isExamLocked) {
      if (lockStartRef.current === null) lockStartRef.current = Date.now();
      return;
    }
    if (lockStartRef.current !== null) {
      const lockedMs = Date.now() - lockStartRef.current;
      lockStartRef.current = null;
      if (lockedMs > 0) {
        deadlineRef.current += lockedMs;
        try {
          localStorage.setItem(
            deadlineStorageKey,
            JSON.stringify({ deadline: deadlineRef.current, startTime })
          );
        } catch {
          // Ignored
        }
      }
    }
  }, [isExamLocked, deadlineStorageKey, startTime]);

  // Bộ đếm thời gian làm bài — tính từ deadline đã lưu nên tải lại trang vẫn
  // tiếp tục đúng giờ; tạm khóa chờ giám thị thì đồng hồ đứng yên (deadline
  // được bù lại khi mở khóa, xem effect ở trên).
  useEffect(() => {
    const tick = () => {
      if (isExamLocked) return;
      setRemainingSeconds(
        Math.max(0, Math.ceil((deadlineRef.current - Date.now()) / 1000))
      );
    };
    tick();
    timerRef.current = setInterval(tick, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isExamLocked]);

  // Khởi động Camera giám sát nếu giáo viên bật cấu hình
  useEffect(() => {
    if (!enableWebcamProctor) return;
    let stream: MediaStream | null = null;
    if (typeof navigator !== "undefined" && navigator.mediaDevices?.getUserMedia) {
      navigator.mediaDevices
        .getUserMedia({ video: { width: 320, height: 240 } })
        .then((s) => {
          stream = s;
          setWebcamStream(s);
          if (videoRef.current) {
            videoRef.current.srcObject = s;
          }
        })
        .catch((err) => {
          console.warn("Camera access denied or unavailable", err);
          setWebcamError("Không thể bật camera giám sát. Vui lòng cấp quyền truy cập camera!");
        });
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
      }
    };
  }, [enableWebcamProctor]);

  // Đảm bảo video stream luôn được gán vào element ngay cả khi thu nhỏ / phóng to
  useEffect(() => {
    if (videoRef.current && webcamStream) {
      videoRef.current.srcObject = webcamStream;
    }
  }, [webcamStream, isCamMinimized]);

  // Lắng nghe giám thị phê duyệt mở khóa bài thi
  useEffect(() => {
    if (appealStatus !== "pending" || !currentRequestId) return;

    const checkApproval = () => {
      try {
        const list: ProctorUnlockRequest[] = JSON.parse(
          localStorage.getItem("thpt_exam_unlock_requests") || "[]"
        );
        const match = list.find((r) => r.id === currentRequestId);
        if (match) {
          if (match.status === "approved") {
            soundManager.playSuccess();
            setTabSwitchCount(0);
            setIsExamLocked(false);
            setAppealStatus("none");
            setGraceNotification("🎉 Giám thị đã phê duyệt mở khóa bài thi. Chúc bạn làm bài tốt!");
            setTimeout(() => setGraceNotification(null), 4000);
            if (exam.antiCheatConfig.enableFullscreen && !document.fullscreenElement) {
              document.documentElement.requestFullscreen().catch(() => {});
            }
          } else if (match.status === "rejected") {
            soundManager.playError();
            setAppealStatus("rejected");
          }
        }
      } catch {
        // Ignored
      }
    };

    const interval = setInterval(checkApproval, 1500);
    window.addEventListener("storage", checkApproval);

    return () => {
      clearInterval(interval);
      window.removeEventListener("storage", checkApproval);
    };
  }, [appealStatus, currentRequestId, exam.antiCheatConfig.enableFullscreen]);

  // Gửi yêu cầu mở khóa bài thi lên giám thị
  const handleSendUnlockRequest = () => {
    const reqId = `req-${Date.now()}-${studentId}`;
    const newReq: ProctorUnlockRequest = {
      id: reqId,
      examId: exam.id,
      studentId,
      studentName,
      className,
      candidateNumber: studentId,
      violationCount: tabSwitchCount,
      reason: appealReason.trim() || "Thí sinh báo gặp sự cố kỹ thuật ngoài ý muốn",
      timestamp: Date.now(),
      status: "pending",
    };

    try {
      const existing: ProctorUnlockRequest[] = JSON.parse(
        localStorage.getItem("thpt_exam_unlock_requests") || "[]"
      );
      localStorage.setItem(
        "thpt_exam_unlock_requests",
        JSON.stringify([...existing, newReq])
      );
    } catch {
      // Ignored
    }

    setCurrentRequestId(reqId);
    setAppealStatus("pending");
  };

  // Hủy bộ đếm thời gian ân hạn khi quay lại màn hình kịp lúc
  const cancelGracePeriod = () => {
    if (gracePendingViolationRef.current || graceRemaining !== null) {
      if (graceTimerRef.current) clearInterval(graceTimerRef.current);
      graceTimerRef.current = null;
      gracePendingViolationRef.current = null;
      setGraceRemaining(null);

      // Ghi log nhẹ nhưng KHÔNG tăng số lần vi phạm tabSwitchCount
      const softEvent: ViolationEvent = {
        timestamp: Date.now(),
        type: "grace_recovered",
        description: `Rời khỏi màn hình bài thi nhưng đã quay lại an toàn trong thời gian ân hạn (${gracePeriodSeconds}s)`,
      };
      setViolations((prev) => [...prev, softEvent]);
      setGraceNotification("✅ Đã quay lại phòng thi an toàn. Hãy tiếp tục làm bài!");
      soundManager.playClick();
      setTimeout(() => setGraceNotification(null), 3500);
    }
  };

  // Nhận diện thiết bị di động (Smartphones, Tablets) để tối ưu cơ chế giám sát chuẩn xác
  const isMobileDevice = () => {
    if (typeof window === "undefined") return false;
    return (
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
      (typeof navigator.maxTouchPoints === "number" && navigator.maxTouchPoints > 1)
    );
  };

  // Kích hoạt vi phạm tiềm năng với Grace Period
  const triggerPotentialViolation = (type: ViolationEvent["type"], description: string) => {
    if (isExamLocked || isSubmitting) return;

    // Trong 6 giây đầu vào phòng thi, bỏ qua các sự kiện mất tiêu điểm do hộp thoại xin quyền Camera / Toàn màn hình
    if (isStartupInitRef.current && (type === "window_blur" || type === "fullscreen_exit")) {
      return;
    }

    if (gracePeriodSeconds <= 0) {
      recordViolation(type, description);
      return;
    }

    if (gracePendingViolationRef.current) return;

    gracePendingViolationRef.current = { type, description };
    setGraceRemaining(gracePeriodSeconds);
    setGraceReason(description);
    soundManager.playError();

    if (graceTimerRef.current) clearInterval(graceTimerRef.current);
    graceTimerRef.current = setInterval(() => {
      setGraceRemaining((prev) => {
        if (prev === null || prev <= 1) {
          if (graceTimerRef.current) clearInterval(graceTimerRef.current);
          graceTimerRef.current = null;
          const pending = gracePendingViolationRef.current;
          gracePendingViolationRef.current = null;
          if (pending) {
            recordViolation(pending.type, pending.description);
          }
          return null;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // Hàm ghi nhận vi phạm quy chế
  const recordViolation = (type: ViolationEvent["type"], description: string) => {
    const newViolation: ViolationEvent = {
      timestamp: Date.now(),
      type,
      description,
    };

    setViolations((prev) => [...prev, newViolation]);
    setTabSwitchCount((prev) => {
      const nextCount = prev + 1;
      soundManager.playError();
      setViolationMessage(description);

      // Nếu vượt quá số lần vi phạm cho phép
      if (nextCount >= maxViolations) {
        if (allowProctorUnlock) {
          setIsExamLocked(true);
          setShowViolationModal(false);
        } else {
          setShowViolationModal(true);
          handleDisqualifySubmit(nextCount);
        }
      } else {
        setShowViolationModal(true);
      }
      return nextCount;
    });
  };

  // 1. Chống chuyển Tab & Rời màn hình thi với Grace Period
  useEffect(() => {
    const isMobile = isMobileDevice();

    const handleVisibilityChange = () => {
      if (document.hidden) {
        triggerPotentialViolation(
          "tab_switch",
          "Hệ thống phát hiện bạn vừa chuyển sang Tab khác hoặc thu nhỏ trình duyệt!"
        );
      } else {
        cancelGracePeriod();
      }
    };

    const handleWindowBlur = () => {
      // Trên thiết bị di động (Smartphones/Tablets), KHÔNG kích hoạt vi phạm bằng window.blur
      // vì thanh địa chỉ co giãn khi cuộn hoặc mở bàn phím ảo sẽ kích hoạt blur giả.
      // Trên di động chỉ dựa vào document.visibilitychange (khi thực sự chuyển app/tab).
      if (isMobile) return;

      triggerPotentialViolation(
        "window_blur",
        "Hệ thống phát hiện bạn vừa rời khỏi cửa sổ bài thi (mở ứng dụng ngoài)!"
      );
    };

    const handleWindowFocus = () => {
      if (isMobile) return;
      cancelGracePeriod();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    if (!isMobile) {
      window.addEventListener("blur", handleWindowBlur);
      window.addEventListener("focus", handleWindowFocus);
    }

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (!isMobile) {
        window.removeEventListener("blur", handleWindowBlur);
        window.removeEventListener("focus", handleWindowFocus);
      }
    };
  }, [maxViolations, isExamLocked, isSubmitting, gracePeriodSeconds]);

  // 2. Bắt buộc Toàn Màn Hình (Fullscreen Lock) với Grace Period
  useEffect(() => {
    if (!exam.antiCheatConfig.enableFullscreen) return;

    const isMobile = isMobileDevice();

    // Yêu cầu toàn màn hình khi bắt đầu (chỉ trên Desktop)
    const enterFullscreen = async () => {
      try {
        if (!document.fullscreenElement && !isMobile) {
          await document.documentElement.requestFullscreen();
          setIsFullscreen(true);
        }
      } catch {
        // Trình duyệt có thể chặn nếu chưa có tương tác click
      }
    };

    enterFullscreen();

    const handleFullscreenChange = () => {
      // Trên điện thoại, không phạt lỗi thoát fullscreen vì nhiều dòng máy (như iOS Safari) không hỗ trợ Fullscreen API chuẩn cho trang web
      if (isMobile) return;

      if (!document.fullscreenElement) {
        setIsFullscreen(false);
        triggerPotentialViolation(
          "fullscreen_exit",
          "Bạn vừa thoát khỏi chế độ Toàn Màn Hình bắt buộc!"
        );
      } else {
        setIsFullscreen(true);
        cancelGracePeriod();
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, [exam.antiCheatConfig.enableFullscreen, isExamLocked, isSubmitting, gracePeriodSeconds]);

  // 3. Khóa Chuột Phải, Bôi Đen, Copy, Paste, DevTools F12
  useEffect(() => {
    if (!exam.antiCheatConfig.blockCopyPaste) return;

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // F12
      if (e.key === "F12") {
        e.preventDefault();
        recordViolation("devtools_attempt", "Hành vi bấm phím F12 bị nghiêm cấm trong giờ thi!");
        return false;
      }

      // Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U
      if (
        (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "i" || e.key === "J" || e.key === "j")) ||
        (e.ctrlKey && (e.key === "U" || e.key === "u"))
      ) {
        e.preventDefault();
        recordViolation("devtools_attempt", "Cố tình mở công cụ lập trình DevTools!");
        return false;
      }

      // Ctrl+C, Ctrl+V, Ctrl+X
      if (e.ctrlKey && (e.key === "c" || e.key === "C" || e.key === "v" || e.key === "V" || e.key === "x" || e.key === "X")) {
        e.preventDefault();
        recordViolation("copy_attempt", "Hành vi sao chép / dán nội dung bị vô hiệu hoá!");
        return false;
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [exam.antiCheatConfig.blockCopyPaste]);

  const currentQ = displayQuestions[currentIndex] || displayQuestions[0];

  // Chọn đáp án trắc nghiệm MC
  const handleSelectMc = (qId: string, optId: "A" | "B" | "C" | "D") => {
    soundManager.playClick();
    setAnswers((prev) => ({
      ...prev,
      mcAnswers: { ...prev.mcAnswers, [qId]: optId },
    }));
  };

  // Chọn đáp án Đúng/Sai
  const handleSelectTf = (qId: string, itemId: string, val: boolean) => {
    soundManager.playClick();
    setAnswers((prev) => {
      const current = prev.tfAnswers[qId] || {};
      return {
        ...prev,
        tfAnswers: {
          ...prev.tfAnswers,
          [qId]: { ...current, [itemId]: val },
        },
      };
    });
  };

  // Nhập đáp án trả lời ngắn (Phần 3) — gõ phím không phát tiếng.
  const handleSelectSa = (qId: string, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      saAnswers: {
        ...prev.saAnswers,
        [qId]: value,
      },
    }));
  };

  // Gắn cờ câu hỏi khó
  const handleToggleFlag = (idx: number) => {
    const q = activeQuestions[idx];
    if (!q) return;
    soundManager.playClick();
    setAnswers((prev) => ({
      ...prev,
      flaggedQuestions: {
        ...prev.flaggedQuestions,
        [q.id]: !prev.flaggedQuestions[q.id],
      },
    }));
  };

  // Chấm điểm tự động chuẩn Bộ GD&ĐT
  const calculateFinalScores = () => {
    const mcQuestions = activeQuestions.filter((q) => q.part === "mc" || q.type === "multiple_choice");
    const tfQuestions = activeQuestions.filter((q) => q.part === "tf" || q.type === "true_false");
    const saQuestions = activeQuestions.filter((q) => q.part === "sa" || q.type === "short_answer");

    let totalCorrectMc = 0;
    let totalCorrectTfStatements = 0;
    let totalTfScore = 0;
    let totalCorrectSa = 0;

    const details: ExamSubmissionDetail[] = [];

    // Chấm Phần 1 (MC)
    mcQuestions.forEach((q) => {
      const studentAns = answers.mcAnswers[q.id] || null;
      const correctOpt = q.correctOptionId || q.correctAnswer;
      const isCorrect = studentAns === correctOpt;
      if (isCorrect) totalCorrectMc++;

      details.push({
        questionId: q.id,
        type: "multiple_choice",
        studentAnswer: studentAns,
        correctAnswer: correctOpt,
        isCorrect,
        earnedScore: isCorrect ? 0.25 : 0,
        maxScore: 0.25,
      });
    });

    // Đề có Phần III thì dùng thang chuẩn Bộ (MC 4.5 + TF 4.0 + SA 1.5 = 10.0);
    // đề không có Phần III giữ nguyên thang cũ (MC 6.0 + TF 4.0 = 10.0).
    const hasSa = saQuestions.length > 0;
    const mcTotalScore = (totalCorrectMc / (mcQuestions.length || 1)) * (hasSa ? 4.5 : 6.0);

    // Chấm Phần 2 (TF) theo chuẩn Bộ GD&ĐT
    tfQuestions.forEach((q) => {
      const studentTfObj = answers.tfAnswers[q.id] || {};
      let statementCorrectCount = 0;

      if (q.statements && q.statements.length > 0) {
        q.statements.forEach((stmt) => {
          if (studentTfObj[stmt.id] === stmt.isCorrect) {
            statementCorrectCount++;
            totalCorrectTfStatements++;
          }
        });
      } else if (q.tfItems && q.tfItems.length > 0) {
        q.tfItems.forEach((item) => {
          if (studentTfObj[item.id] === item.correctAnswer) {
            statementCorrectCount++;
            totalCorrectTfStatements++;
          }
        });
      }

      const totalItems =
        (q.statements && q.statements.length > 0
          ? q.statements.length
          : q.tfItems?.length) || 4;
      const earned = calculateTrueFalseItemScore(statementCorrectCount, totalItems);
      totalTfScore += earned;

      details.push({
        questionId: q.id,
        type: "true_false",
        studentAnswer: studentTfObj,
        correctAnswer: q.statements
          ? q.statements.reduce((acc, st) => ({ ...acc, [st.id]: st.isCorrect }), {})
          : (q.tfItems || []).reduce((acc, it) => ({ ...acc, [it.id]: it.correctAnswer }), {}),
        isCorrect: isTrueFalseFullyCorrect(statementCorrectCount, totalItems),
        earnedScore: earned,
        maxScore: 1.0,
      });
    });

    // Chấm Phần 3 (Trả lời ngắn) — cùng quy tắc checkShortAnswer với luyện
    // tập và thi thử. Điểm từng câu hiển thị 0.25đ/câu đúng; tổng Phần III
    // quy về thang 1.5 chuẩn Bộ (đúng hết 6 câu = 1.5đ).
    let totalSaScore = 0;
    saQuestions.forEach((q) => {
      const studentAns = answers.saAnswers?.[q.id] ?? "";
      const isCorrect = checkShortAnswer(q.shortAnswer, studentAns);
      if (isCorrect) totalCorrectSa++;

      details.push({
        questionId: q.id,
        type: "short_answer",
        studentAnswer: studentAns,
        correctAnswer: q.shortAnswer,
        isCorrect,
        earnedScore: isCorrect ? 0.25 : 0,
        maxScore: 0.25,
      });
    });
    if (hasSa) {
      totalSaScore = (totalCorrectSa / saQuestions.length) * 1.5;
    }

    // Làm tròn thang điểm 10
    const rawTotal = mcTotalScore + totalTfScore + totalSaScore;
    const finalTotal = Math.min(10, Math.round(rawTotal * 100) / 100);

    return {
      mcScore: Math.round(mcTotalScore * 100) / 100,
      tfScore: Math.round(totalTfScore * 100) / 100,
      saScore: Math.round(totalSaScore * 100) / 100,
      totalScore: finalTotal,
      totalCorrectMc,
      totalCorrectTfStatements,
      totalCorrectSa,
      details,
    };
  };

  // Nộp bài thi chính thức
  const handleSubmitExam = (isAuto: boolean = false, isDisqualified: boolean = false) => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    if (timerRef.current) clearInterval(timerRef.current);

    const scores = calculateFinalScores();
    const timeSpent = Math.max(1, Math.round((Date.now() - startTime) / 1000));

    const submission: ExamSubmission = {
      id: `sub-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      examId: exam.id,
      examTitle: exam.title,
      examKind: "strict",
      variantCode: activeVariantCode,
      candidateNumber: studentId,
      studentId,
      studentName,
      className,
      startTime,
      submitTime: Date.now(),
      timeSpentSeconds: timeSpent,
      tabSwitchCount,
      violations,
      isDisqualified,
      disqualifiedReason: isDisqualified
        ? `Vi phạm quy chế thi ${tabSwitchCount} lần (quá giới hạn cho phép ${maxViolations} lần).`
        : undefined,
      isAutoSubmitted: isAuto,
      mcScore: isDisqualified ? 0 : scores.mcScore,
      tfScore: isDisqualified ? 0 : scores.tfScore,
      saScore: isDisqualified ? 0 : scores.saScore,
      totalScore: isDisqualified ? 0 : scores.totalScore,
      totalCorrectMc: scores.totalCorrectMc,
      totalCorrectTfStatements: scores.totalCorrectTfStatements,
      totalCorrectSa: scores.totalCorrectSa,
      details: scores.details,
    };

    // Dọn sạch LocalStorage sau khi nộp
    try {
      localStorage.removeItem(`thpt_active_exam_${exam.id}_${studentId}`);
      localStorage.removeItem(deadlineStorageKey);
      localStorage.removeItem(ACTIVE_STRICT_EXAM_KEY);
    } catch {
      // Ignored
    }

    if (isDisqualified) {
      soundManager.playError();
    } else {
      soundManager.playCorrect();
    }

    onFinishExam(submission);
  };

  const handleAutoSubmit = (reason: string) => {
    handleSubmitExam(true, false);
  };

  // Hết giờ thì tự nộp. Đặt trong useEffect để closure luôn thấy đáp án và số
  // lần vi phạm mới nhất (gọi nộp bài trong updater của setRemainingSeconds sẽ
  // chấm bằng đáp án của lần render đầu tiên — tức 0 điểm — và mất số vi phạm).
  useEffect(() => {
    if (remainingSeconds > 0 || isSubmitting) return;
    handleAutoSubmit("Hết thời gian làm bài");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingSeconds]);

  const handleDisqualifySubmit = (count: number) => {
    handleSubmitExam(true, true);
  };

  // Định dạng thời gian
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  const timeFormatted = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

  const isLowTime = remainingSeconds <= 300;
  const isCriticalTime = remainingSeconds <= 60;

  // Tính số lượng câu đã làm
  const isQuestionAnswered = (idx: number) => {
    const q = activeQuestions[idx];
    if (!q) return false;
    if (q.part === "mc" || q.type === "multiple_choice") {
      return !!answers.mcAnswers[q.id];
    }
    if (q.part === "sa" || q.type === "short_answer") {
      return !!((answers.saAnswers?.[q.id] || "").trim());
    }
    const tf = answers.tfAnswers[q.id];
    return !!tf && Object.keys(tf).length > 0;
  };

  const answeredTotal = activeQuestions.filter((_, idx) => isQuestionAnswered(idx)).length;
  const isTrueFalse = currentQ?.part === "tf" || currentQ?.type === "true_false";
  const isShortAnswer = currentQ?.part === "sa" || currentQ?.type === "short_answer";

  return (
    <div
      className="min-h-screen bg-[#e6ecf5] dark:bg-[#12151a] flex flex-col antialiased select-none"
      onContextMenu={(e) => e.preventDefault()}
    >
      {/* 1. THANH TIÊU ĐỀ THI TRỰC TUYẾN CHỐNG GIAN LẬN */}
      <header className="sticky top-0 z-30 bg-[#e6ecf5]/95 dark:bg-[#1a1f26]/95 backdrop-blur-md border-b border-slate-300 dark:border-slate-800 shadow-neu-flat px-4 py-2.5">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <div className="p-1.5 rounded-neu-sm bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400">
              <Lock className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h1 className="text-xs sm:text-sm font-black text-slate-800 dark:text-slate-100 truncate">
                {exam.title}
              </h1>
              <div className="flex items-center gap-2 text-[10px] text-slate-500 dark:text-slate-400">
                <span>Thí sinh: <strong>{studentName}</strong> ({className})</span>
                <span className="hidden sm:inline">•</span>
                <span className="hidden sm:inline">Mã đề: <strong className="font-mono text-blue-700 dark:text-blue-400 font-bold">{activeVariantCode}</strong></span>
                <span className="hidden sm:inline">•</span>
                <span className="hidden sm:inline">Tiến độ: {answeredTotal}/{activeQuestions.length}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            {/* N4: nút chỉnh cỡ chữ A−/A+ (Header luyện tập không hiện trong lúc thi nghiêm ngặt) */}
            <FontSizeControl />
            {/* Cảnh báo số lần chuyển Tab vi phạm */}
            <div
              className={`px-2.5 py-1 rounded-full text-xs font-black flex items-center gap-1.5 border transition ${
                tabSwitchCount > 0
                  ? "bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300 border-rose-400 animate-pulse"
                  : "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300"
              }`}
              title="Số lần phát hiện rời màn hình / chuyển tab"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Vi phạm: {tabSwitchCount}/{maxViolations}</span>
            </div>

            {/* Đồng hồ đếm ngược */}
            <div
              className={`px-3 py-1.5 rounded-neu-sm flex items-center gap-1.5 font-mono text-xs sm:text-sm font-black shadow-neu-flat-xs border ${
                isCriticalTime
                  ? "bg-rose-600 text-white border-rose-700 animate-bounce"
                  : isLowTime
                  ? "bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-200 border-amber-400"
                  : "bg-[#e6ecf5] dark:bg-[#202734] text-blue-700 dark:text-blue-300 border-blue-400/40"
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>{timeFormatted}</span>
            </div>

            {/* Nút Nộp Bài Thi */}
            <button
              type="button"
              onClick={() => setShowConfirmSubmit(true)}
              className="px-3.5 py-1.5 rounded-neu-sm bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs sm:text-sm font-bold shadow-neu-blue active:shadow-neu-blue-pressed flex items-center gap-1.5 hover:opacity-95 transition cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Nộp Bài</span>
            </button>
          </div>
        </div>
      </header>

      {/* 2. NỘI DUNG CHÍNH CỦA BÀI THI */}
      <main className="max-w-4xl mx-auto w-full p-4 space-y-4 flex-1 pb-36 sm:pb-32">
        {/* Bảng điều hướng câu hỏi */}
        <QuestionPalette
          totalQuestions={activeQuestions.length}
          currentIndex={currentIndex}
          onSelectIndex={(idx) => setCurrentIndex(idx)}
          isAnswered={isQuestionAnswered}
          isFlagged={(idx) => {
            const q = activeQuestions[idx];
            return !!(q && answers.flaggedQuestions[q.id]);
          }}
          onToggleFlag={handleToggleFlag}
          partDividerIndex={activeQuestions.filter((q) => q.part === "mc" || q.type === "multiple_choice").length}
        />

        {/* Thẻ câu hỏi hiện tại */}
        {currentQ && (
          <div
            className="p-4 sm:p-6 rounded-2xl bg-[#e6ecf5] dark:bg-[#1a1f26] shadow-neu-flat border border-white/60 dark:border-white/5 space-y-4"
            onClick={handleQuestionImageClick}
            onErrorCapture={handleQuestionImageError}
          >
            <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-blue-600 text-white text-xs font-black">
                  Câu {currentIndex + 1}
                </span>
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  {currentQ.part === "mc"
                    ? "Phần 1: Trắc nghiệm 4 lựa chọn"
                    : currentQ.part === "sa"
                      ? "Phần 3: Trả lời ngắn"
                      : "Phần 2: Đúng / Sai"}
                </span>
              </div>

              <button
                type="button"
                onClick={() => handleToggleFlag(currentIndex)}
                className={`p-1.5 rounded-neu-sm text-xs font-bold transition flex items-center gap-1 ${
                  answers.flaggedQuestions[currentQ.id]
                    ? "bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border border-amber-500"
                    : "bg-[#e6ecf5] dark:bg-[#202734] text-slate-500 dark:text-slate-400 shadow-neu-flat-xs"
                }`}
                title="Đánh dấu câu hỏi để xem lại sau"
              >
                <Flag className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Ghim</span>
              </button>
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

            {/* DẠNG 1: TRẮC NGHIỆM 4 LỰA CHỌN (PHẦN 1) */}
            {!isTrueFalse && currentQ.options && (
              <div className="space-y-2.5 pt-2">
                {currentQ.options.map((opt) => {
                  const isSelected = answers.mcAnswers[currentQ.id] === opt.id;
                  const optionImageUrl = opt.imageUrl;
                  const isImagePlaceholder = ["<image>", "<picture>", "<jpg>"].includes(
                    opt.content.trim().toLowerCase()
                  );
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={(e) => {
                        // Bấm vào ảnh trong phương án thì phóng to, không tính là chọn đáp án.
                        const target = e.target as HTMLElement;
                        if (target instanceof HTMLImageElement && target.dataset.zoomable === "true") return;
                        handleSelectMc(currentQ.id, opt.id as "A" | "B" | "C" | "D");
                      }}
                      className={`w-full text-left p-3.5 rounded-neu-sm transition flex items-start gap-3 cursor-pointer ${
                        isSelected
                          ? "bg-blue-600 text-white shadow-neu-blue font-bold"
                          : "bg-[#e6ecf5] dark:bg-[#202734] text-slate-700 dark:text-slate-200 shadow-neu-flat-xs active:shadow-neu-inset hover:border-blue-400"
                      }`}
                    >
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0 ${
                          isSelected ? "bg-white text-blue-700" : "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                        }`}
                      >
                        {opt.id}
                      </div>
                      <div className="flex-1 text-sm pt-0.5 leading-snug">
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
                    </button>
                  );
                })}
              </div>
            )}

            {/* DẠNG 2: ĐÚNG / SAI (PHẦN 2) */}
            {isTrueFalse && (currentQ.statements || currentQ.tfItems) && (
              <div className="space-y-3 pt-2">
                {(currentQ.statements || currentQ.tfItems || []).map((item) => {
                  const userChoice = answers.tfAnswers[currentQ.id]?.[item.id];
                  return (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#202734] shadow-neu-flat-xs space-y-2 border border-slate-300/40 dark:border-slate-800"
                    >
                      <div className="flex items-start gap-2">
                        <span className="font-bold text-blue-600 dark:text-blue-400 text-xs">
                          {item.id})
                        </span>
                        <div className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-snug">
                          <LatexRenderer content={item.content} />
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-1 border-t border-slate-200/60 dark:border-slate-700/60">
                        <button
                          type="button"
                          onClick={() => handleSelectTf(currentQ.id, item.id, true)}
                          className={`px-3 py-1.5 rounded-neu-sm text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                            userChoice === true
                              ? "bg-emerald-600 text-white shadow-neu-inset"
                              : "bg-[#e6ecf5] dark:bg-[#1a1f26] text-emerald-800 dark:text-emerald-300 shadow-neu-flat-xs"
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Đúng</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleSelectTf(currentQ.id, item.id, false)}
                          className={`px-3 py-1.5 rounded-neu-sm text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                            userChoice === false
                              ? "bg-rose-600 text-white shadow-neu-inset"
                              : "bg-[#e6ecf5] dark:bg-[#1a1f26] text-rose-800 dark:text-rose-300 shadow-neu-flat-xs"
                          }`}
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Sai</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* DẠNG 3: TRẢ LỜI NGẮN (PHẦN III) — mẫu ô nhập như ở luyện tập */}
            {isShortAnswer && (
              <div className="space-y-3 pt-2">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Nhập đáp án ngắn của bạn:
                </p>
                <div className="flex items-center gap-2 p-3.5 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#202734] shadow-neu-flat-sm">
                  <input
                    type="text"
                    value={answers.saAnswers?.[currentQ.id] ?? ""}
                    onChange={(e) => handleSelectSa(currentQ.id, e.target.value)}
                    placeholder="Nhập đáp án (vd: 2,67)"
                    inputMode="decimal"
                    className="flex-1 min-w-0 bg-transparent text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100 placeholder:text-slate-400 placeholder:font-medium outline-none"
                  />
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Gõ số thập phân bằng dấu phẩy (,) hoặc dấu chấm (.) đều được — hệ thống tự đổi dấu phẩy thành dấu chấm khi chấm.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Thanh chuyển câu trước / sau */}
        <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-200/60 dark:border-slate-800">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => {
              soundManager.playClick();
              setCurrentIndex((prev) => Math.max(0, prev - 1));
            }}
            className="px-4 py-2.5 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#202734] text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-xs sm:text-sm font-bold shadow-neu-flat-xs active:shadow-neu-inset disabled:opacity-40 flex items-center gap-1.5 cursor-pointer transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Câu trước</span>
          </button>

          <span className="text-xs sm:text-sm font-black text-slate-600 dark:text-slate-300 bg-[#e6ecf5] dark:bg-[#202734] px-3.5 py-1.5 rounded-full shadow-neu-inset-xs">
            {currentIndex + 1} / {exam.totalQuestions}
          </span>

          <button
            type="button"
            disabled={currentIndex === exam.totalQuestions - 1}
            onClick={() => {
              soundManager.playClick();
              setCurrentIndex((prev) => Math.min(exam.totalQuestions - 1, prev + 1));
            }}
            className="px-5 py-2.5 rounded-neu-sm bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs sm:text-sm font-black shadow-neu-blue active:shadow-neu-blue-pressed disabled:opacity-40 flex items-center gap-2 cursor-pointer transition transform active:scale-95"
          >
            <span>Câu tiếp theo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </main>

      {/* BANNER ĐẾM NGƯỢC THỜI GIAN ÂN HẠN (GRACE PERIOD) */}
      {graceRemaining !== null && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-amber-600 via-rose-600 to-amber-600 text-white py-3 px-4 shadow-2xl flex items-center justify-center gap-3 animate-pulse border-b-2 border-yellow-300">
          <AlertTriangle className="w-5 h-5 text-yellow-300 animate-bounce" />
          <span className="text-xs sm:text-sm font-black tracking-wide text-center">
            CẢNH BÁO: Bạn vừa rời khỏi cửa sổ bài thi! Vui lòng quay lại ngay trong <strong className="text-yellow-200 text-base underline">{graceRemaining}s</strong> để KHÔNG bị phạt vi phạm quy chế!
          </span>
        </div>
      )}

      {/* TOAST THÔNG BÁO ĐÃ QUAY LẠI PHÒNG THI AN TOÀN */}
      {graceNotification && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-emerald-600 text-white px-5 py-2.5 rounded-full shadow-2xl text-xs font-black flex items-center gap-2 animate-bounce border border-emerald-300">
          <ShieldCheck className="w-4 h-4 text-emerald-200" />
          <span>{graceNotification}</span>
        </div>
      )}

      {/* WEBCAM GIÁM THỊ THỜI GIAN THỰC (DRAGGABLE & COLLAPSIBLE PIP) */}
      {enableWebcamProctor && (
        <div
          id="proctor-cam-pip"
          onPointerDown={handleCamPointerDown}
          onPointerMove={handleCamPointerMove}
          onPointerUp={handleCamPointerUp}
          style={
            customCamPos
              ? { left: `${customCamPos.x}px`, top: `${customCamPos.y}px` }
              : undefined
          }
          className={`fixed z-40 select-none touch-none shadow-2xl border-2 border-indigo-500 bg-slate-900 transition-[width,height,border-radius] ${
            isCamMinimized
              ? "rounded-full"
              : "w-32 sm:w-44 rounded-xl overflow-hidden"
          } ${customCamPos ? "" : getCamCornerClasses(camCorner)}`}
        >
          {/* Header thanh điều khiển */}
          <div
            className={`px-2 py-1.5 bg-indigo-700 text-white flex items-center justify-between cursor-move ${
              isCamMinimized ? "rounded-full px-3 py-1.5" : ""
            }`}
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="relative flex h-2 w-2 flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              <span className="text-[10px] font-black tracking-tight truncate">
                {isCamMinimized ? "Cam Bật" : "GIÁM THỊ CAM"}
              </span>
            </div>

            <div className="flex items-center gap-1 flex-shrink-0 ml-1">
              {/* Nút Đổi Góc */}
              <button
                type="button"
                onClick={cycleCamCorner}
                className="p-1 hover:bg-indigo-600 active:bg-indigo-800 rounded text-indigo-100 hover:text-white transition"
                title={`Đổi vị trí góc (${camCorner} -> bấm để đổi)`}
              >
                <RefreshCw className="w-3 h-3" />
              </button>

              {/* Nút Thu nhỏ / Phóng to */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  soundManager.playClick();
                  setIsCamMinimized(!isCamMinimized);
                }}
                className="p-1 hover:bg-indigo-600 active:bg-indigo-800 rounded text-indigo-100 hover:text-white transition"
                title={isCamMinimized ? "Phóng to Camera" : "Thu nhỏ Camera"}
              >
                {isCamMinimized ? (
                  <Maximize2 className="w-3 h-3" />
                ) : (
                  <Minimize2 className="w-3 h-3" />
                )}
              </button>
            </div>
          </div>

          {/* Video Preview (Giữ nguyên DOM để không gián đoạn luồng stream) */}
          <div
            className={`relative bg-black flex items-center justify-center overflow-hidden transition-all ${
              isCamMinimized
                ? "w-0 h-0 opacity-0 pointer-events-none absolute"
                : "aspect-video w-full"
            }`}
          >
            {webcamError ? (
              <div className="p-2 text-center text-[9px] sm:text-[10px] text-rose-300">
                <VideoOff className="w-4 h-4 mx-auto mb-1 text-rose-400" />
                Camera bị chặn
              </div>
            ) : (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover -scale-x-100"
              />
            )}
          </div>

          {/* Gợi ý kéo thả khi mở rộng */}
          {!isCamMinimized && (
            <div className="px-1.5 py-0.5 bg-slate-950/90 text-[8px] sm:text-[9px] text-indigo-200/90 text-center flex items-center justify-center gap-1 border-t border-slate-800">
              <Move className="w-2.5 h-2.5 flex-shrink-0" />
              <span className="truncate">Kéo dời hoặc bấm ⟳ đổi góc</span>
            </div>
          )}
        </div>
      )}

      {/* MODAL TẠM KHÓA BÀI THI & XIN GIÁM THỊ MỞ KHÓA (PROCTOR APPEAL) */}
      {isExamLocked && (
        <div className="fixed inset-0 z-50 bg-slate-900/90 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
          <div className="max-w-lg w-full p-6 rounded-2xl bg-[#e6ecf5] dark:bg-[#1a1f26] shadow-2xl border-4 border-rose-500 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center flex-shrink-0 shadow">
                <ShieldAlert className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h2 className="text-base font-black text-rose-700 dark:text-rose-400 uppercase">
                  Bài Thi Bị Tạm Khóa Do Vi Phạm Quy Chế
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                  Hệ thống ghi nhận <strong>{tabSwitchCount}/{maxViolations}</strong> lần vi phạm rời màn hình hoặc chuyển tab.
                </p>
              </div>
            </div>

            <div className="p-3 rounded-neu-sm bg-rose-50 dark:bg-rose-950/40 border border-rose-200 text-xs text-slate-700 dark:text-slate-300 space-y-1.5 max-h-32 overflow-y-auto">
              <span className="font-bold text-rose-900 dark:text-rose-300 block">Lịch sử sự cố ghi nhận:</span>
              {violations.map((v, i) => (
                <div key={i} className="text-[11px] flex items-center justify-between text-slate-600 dark:text-slate-400">
                  <span>• {v.description}</span>
                  <span className="text-[10px] text-slate-400">{new Date(v.timestamp).toLocaleTimeString("vi-VN")}</span>
                </div>
              ))}
            </div>

            {appealStatus === "pending" ? (
              <div className="p-4 rounded-neu-sm bg-amber-50 dark:bg-amber-950/40 border border-amber-300 text-center space-y-2">
                <div className="flex items-center justify-center gap-2 text-amber-800 dark:text-amber-300 font-bold text-xs">
                  <RefreshCw className="w-4 h-4 animate-spin text-amber-600" />
                  <span>YÊU CẦU MỞ KHÓA ĐÃ GỬI TỚI GIÁM THỊ!</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  Hệ thống đang chờ Thầy/Cô giám thị kiểm tra và phê duyệt. Bạn vui lòng báo trực tiếp với Giám thị hoặc giữ nguyên màn hình này (hệ thống sẽ tự động mở khóa ngay khi được duyệt).
                </p>
              </div>
            ) : appealStatus === "rejected" ? (
              <div className="p-4 rounded-neu-sm bg-rose-50 dark:bg-rose-950/40 border border-rose-300 text-center space-y-2">
                <p className="text-xs font-bold text-rose-800 dark:text-rose-300">
                  Giám thị đã từ chối yêu cầu mở khóa của bạn. Bài thi chính thức bị đình chỉ.
                </p>
                <button
                  type="button"
                  onClick={() => handleDisqualifySubmit(tabSwitchCount)}
                  className="w-full py-2.5 rounded-neu font-bold text-xs bg-rose-600 text-white shadow-neu-flat cursor-pointer"
                >
                  Chấp nhận nộp bài &amp; Rời phòng thi
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Nhập lý do giải trình gửi Thầy/Cô giám thị:
                </label>
                <textarea
                  value={appealReason}
                  onChange={(e) => setAppealReason(e.target.value)}
                  placeholder="Ví dụ: Em bị thông báo Windows/Zalo nhảy che màn hình, lỡ chạm nhầm phím Windows, mạng bị chập chờn..."
                  rows={2}
                  className="w-full p-2.5 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#202734] shadow-neu-inset text-xs outline-none text-slate-800 dark:text-slate-200"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSendUnlockRequest}
                    className="flex-1 py-2.5 rounded-neu font-bold text-xs bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-neu-flat cursor-pointer"
                  >
                    🆘 Gửi Yêu Cầu Giám Thị Mở Khóa
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDisqualifySubmit(tabSwitchCount)}
                    className="px-3.5 py-2.5 rounded-neu font-bold text-xs bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 shadow-neu-flat-xs cursor-pointer"
                  >
                    Chấp nhận nộp 0đ
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. MODAL CẢNH BÁO VI PHẠM AN NINH PHÒNG THI */}
      {showViolationModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
          <div className="max-w-md w-full p-6 rounded-2xl bg-[#e6ecf5] dark:bg-[#1a1f26] shadow-2xl border-4 border-rose-500 space-y-4 text-center">
            <div className="w-14 h-14 rounded-full bg-rose-100 text-rose-600 mx-auto flex items-center justify-center shadow-lg animate-bounce">
              <ShieldAlert className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h2 className="text-lg font-black text-rose-700 dark:text-rose-400 uppercase tracking-wide">
                Cảnh Báo Vi Phạm Quy Chế Thi
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                {violationMessage}
              </p>
            </div>

            <div className="p-3 rounded-neu-sm bg-rose-50 dark:bg-rose-950/60 border border-rose-300 text-xs font-bold text-rose-800 dark:text-rose-200">
              Số lần vi phạm: {tabSwitchCount} / {maxViolations} lần cho phép.
              {tabSwitchCount >= maxViolations
                ? " Bạn đã bị đình chỉ thi và bài làm sẽ bị hủy điểm!"
                : " Nếu vượt quá số lần cho phép, bài thi sẽ bị tự động khóa và hủy điểm!"}
            </div>

            <button
              type="button"
              onClick={async () => {
                soundManager.playClick();
                setShowViolationModal(false);
                try {
                  if (exam.antiCheatConfig.enableFullscreen && !document.fullscreenElement) {
                    await document.documentElement.requestFullscreen();
                  }
                } catch {
                  // Ignored
                }
              }}
              className="w-full py-3 rounded-neu font-bold text-sm bg-blue-600 text-white shadow-neu-blue active:shadow-neu-blue-pressed cursor-pointer"
            >
              Tôi Đã Hiểu Và Quay Lại Làm Bài Ngay
            </button>
          </div>
        </div>
      )}

      {/* 4. MODAL XÁC NHẬN NỘP BÀI THI */}
      {showConfirmSubmit && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="max-w-sm w-full p-5 rounded-2xl bg-[#e6ecf5] dark:bg-[#1a1f26] shadow-2xl border border-white/60 space-y-4 text-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 mx-auto flex items-center justify-center">
              <Send className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h3 className="text-base font-black text-slate-800 dark:text-slate-100">
                Xác Nhận Nộp Bài Thi?
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Bạn đã trả lời <strong>{answeredTotal}/{exam.totalQuestions}</strong> câu hỏi.
                {answeredTotal < exam.totalQuestions && (
                  <span className="block text-amber-600 font-bold mt-1">
                    Vẫn còn {exam.totalQuestions - answeredTotal} câu chưa hoàn thành!
                  </span>
                )}
              </p>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowConfirmSubmit(false)}
                className="flex-1 py-2.5 rounded-neu-sm bg-[#e6ecf5] dark:bg-[#202734] text-slate-700 dark:text-slate-300 text-xs font-bold shadow-neu-flat-xs active:shadow-neu-inset"
              >
                Làm tiếp
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowConfirmSubmit(false);
                  handleSubmitExam(false, false);
                }}
                className="flex-1 py-2.5 rounded-neu-sm bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold shadow-neu-blue active:shadow-neu-blue-pressed"
              >
                Nộp bài ngay
              </button>
            </div>
          </div>
        </div>
      )}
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
