"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Image from "next/image";
import { Subject, Topic } from "@/types";
import { soundManager } from "@/lib/audioEffects";
import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";
import {
  BookOpen,
  Calculator,
  Atom,
  Laptop,
  Languages,
  ChevronRight,
  ChevronDown,
  X,
  Layers,
  GraduationCap,
  Search,
  Folder,
  FolderOpen,
  PanelLeftClose,
  PanelLeftOpen,
  Sparkles,
  Calendar,
  Bell,
  Settings,
  LogOut,
  Volume2,
  VolumeX,
  User as UserIcon,
} from "lucide-react";

/**
 * Sidebar SINO — phong cách "Curved Sidebar" (Code XR):
 * nền tối kính mờ tím, bo cong cạnh phải, thu gọn thành thanh icon,
 * khối hồ sơ người dùng, thẻ NOTICE đếm ngược kỳ thi, Cài đặt + Đăng xuất ở đáy.
 */

// Ngày thi TN THPT 2027 (mặc định — thầy báo lại nếu lịch chính thức khác)
const EXAM_DATE = new Date("2027-06-25T07:30:00+07:00");

function daysUntilExam(): number {
  const now = new Date();
  const diff = EXAM_DATE.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

// Đường cong lõm của cạnh phải (kiểu "Curved Sidebar" trong video mẫu):
// cạnh phải đi từ x=296 ở đỉnh, lõm vào x=258 ở giữa, trở lại 296 ở đáy.
// Dùng làm mặt nạ (mask) cho sidebar + đường viền phát sáng theo đúng đường cong đó.
const CURVE_PATH =
  "M24,0 L296,0 C 258,300 258,700 296,1000 L24,1000 Q0,1000 0,976 L0,24 Q0,0 24,0 Z";
const CURVE_SVG = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 1000' preserveAspectRatio='none'><path d='${CURVE_PATH}' fill='white'/></svg>`;
const CURVE_MASK_URL = `url("data:image/svg+xml,${encodeURIComponent(CURVE_SVG)}")`;

// Màu nhấn theo tuần — class Tailwind viết đầy đủ để build quét được, dùng trên nền tối
interface WeekAccent {
  dot: string;
  text: string;
  textDark: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  activeBg: string;
  activeText: string;
  activeBorder: string;
  treeLine: string;
}

const WEEK_ACCENTS: WeekAccent[] = [
  { dot: "bg-sky-400", text: "text-sky-300", textDark: "text-sky-600", badgeBg: "bg-sky-400/15", badgeText: "text-sky-200", badgeBorder: "border-sky-400/30", activeBg: "bg-sky-400/15", activeText: "text-sky-100", activeBorder: "border-l-4 border-sky-400", treeLine: "bg-sky-400" },
  { dot: "bg-violet-400", text: "text-violet-300", textDark: "text-violet-600", badgeBg: "bg-violet-400/15", badgeText: "text-violet-200", badgeBorder: "border-violet-400/30", activeBg: "bg-violet-400/15", activeText: "text-violet-100", activeBorder: "border-l-4 border-violet-400", treeLine: "bg-violet-400" },
  { dot: "bg-emerald-400", text: "text-emerald-300", textDark: "text-emerald-600", badgeBg: "bg-emerald-400/15", badgeText: "text-emerald-200", badgeBorder: "border-emerald-400/30", activeBg: "bg-emerald-400/15", activeText: "text-emerald-100", activeBorder: "border-l-4 border-emerald-400", treeLine: "bg-emerald-400" },
  { dot: "bg-amber-400", text: "text-amber-300", textDark: "text-amber-600", badgeBg: "bg-amber-400/15", badgeText: "text-amber-200", badgeBorder: "border-amber-400/30", activeBg: "bg-amber-400/15", activeText: "text-amber-100", activeBorder: "border-l-4 border-amber-400", treeLine: "bg-amber-400" },
  { dot: "bg-indigo-400", text: "text-indigo-300", textDark: "text-indigo-600", badgeBg: "bg-indigo-400/15", badgeText: "text-indigo-200", badgeBorder: "border-indigo-400/30", activeBg: "bg-indigo-400/15", activeText: "text-indigo-100", activeBorder: "border-l-4 border-indigo-400", treeLine: "bg-indigo-400" },
  { dot: "bg-rose-400", text: "text-rose-300", textDark: "text-rose-600", badgeBg: "bg-rose-400/15", badgeText: "text-rose-200", badgeBorder: "border-rose-400/30", activeBg: "bg-rose-400/15", activeText: "text-rose-100", activeBorder: "border-l-4 border-rose-400", treeLine: "bg-rose-400" },
  { dot: "bg-teal-400", text: "text-teal-300", textDark: "text-teal-600", badgeBg: "bg-teal-400/15", badgeText: "text-teal-200", badgeBorder: "border-teal-400/30", activeBg: "bg-teal-400/15", activeText: "text-teal-100", activeBorder: "border-l-4 border-teal-400", treeLine: "bg-teal-400" },
  { dot: "bg-orange-400", text: "text-orange-300", textDark: "text-orange-600", badgeBg: "bg-orange-400/15", badgeText: "text-orange-200", badgeBorder: "border-orange-400/30", activeBg: "bg-orange-400/15", activeText: "text-orange-100", activeBorder: "border-l-4 border-orange-400", treeLine: "bg-orange-400" },
  { dot: "bg-fuchsia-400", text: "text-fuchsia-300", textDark: "text-fuchsia-600", badgeBg: "bg-fuchsia-400/15", badgeText: "text-fuchsia-200", badgeBorder: "border-fuchsia-400/30", activeBg: "bg-fuchsia-400/15", activeText: "text-fuchsia-100", activeBorder: "border-l-4 border-fuchsia-400", treeLine: "bg-fuchsia-400" },
  { dot: "bg-lime-400", text: "text-lime-300", textDark: "text-lime-600", badgeBg: "bg-lime-400/15", badgeText: "text-lime-200", badgeBorder: "border-lime-400/30", activeBg: "bg-lime-400/15", activeText: "text-lime-100", activeBorder: "border-l-4 border-lime-400", treeLine: "bg-lime-400" },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  subjects: Subject[];
  selectedSubjectId: string;
  onSelectSubject: (subjectId: string) => void;
  selectedTopicId: string;
  onSelectTopic: (topicId: string) => void;
  isCollapsed?: boolean;
  onToggleCollapsed?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  subjects,
  selectedSubjectId,
  onSelectSubject,
  selectedTopicId,
  onSelectTopic,
  isCollapsed = false,
  onToggleCollapsed,
}) => {
  const { user, logout } = useAuth();
  const currentSubject =
    subjects.find((s) => s.id === selectedSubjectId) || subjects[0];

  // Trạng thái tìm kiếm bài học
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Trạng thái thu gọn / mở rộng từng chương (mặc định mở chương có topic đang chọn)
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({});

  // Cài đặt: bật/tắt âm thanh hiệu ứng + mở bảng cài đặt
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(() => soundManager.isEnabled());

  // Trên điện thoại luôn hiển thị dạng mở rộng (drawer), chỉ thu gọn trên máy tính
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  const showCollapsed = isCollapsed && !isMobile;

  // Helper bóc tách Tuần học và Tên bài học rõ ràng
  const parseTopicInfo = (rawName: string) => {
    const weekMatch = rawName.match(/\((Tuần\s*[\d\s–-]+)\)/i);
    const week = weekMatch ? weekMatch[1].trim() : null;
    const cleanName = rawName.replace(/\s*\((Tuần\s*[\d\s–-]+)\)\s*$/i, "").trim();
    return { week, cleanName };
  };

  // Helper bóc tách Tuần học và Tên chương / Chủ đề lớn
  const parseChapterInfo = (rawChapter: string) => {
    const weekMatch = rawChapter.match(/\((Tuần\s*[\d\s–-]+)\)/i);
    const week = weekMatch ? weekMatch[1].trim() : null;
    const cleanChapter = rawChapter.replace(/\s*\((Tuần\s*[\d\s–-]+)\)\s*$/i, "").trim();
    return { week, cleanChapter };
  };

  // Nhóm topics theo Chapter
  const groupedChapters = useMemo(() => {
    if (!currentSubject) return {};
    const groups: { [chapter: string]: Topic[] } = {};
    currentSubject.topics.forEach((t) => {
      if (!groups[t.chapter]) {
        groups[t.chapter] = [];
      }
      groups[t.chapter].push(t);
    });
    return groups;
  }, [currentSubject]);

  // Lọc topics theo từ khóa tìm kiếm
  const filteredGroupedChapters = useMemo(() => {
    if (!searchQuery.trim()) return groupedChapters;
    const q = searchQuery.toLowerCase().trim();
    const filtered: { [chapter: string]: Topic[] } = {};

    Object.entries(groupedChapters).forEach(([chapter, topics]) => {
      const matchChapter = chapter.toLowerCase().includes(q);
      const matchingTopics = topics.filter(
        (t) =>
          matchChapter ||
          t.name.toLowerCase().includes(q) ||
          t.chapter.toLowerCase().includes(q)
      );
      if (matchingTopics.length > 0) {
        filtered[chapter] = matchChapter ? topics : matchingTopics;
      }
    });

    return filtered;
  }, [searchQuery, groupedChapters]);

  // Tự động mở tất cả khi người dùng tìm kiếm, hoặc mở chương có topic đang chọn
  useEffect(() => {
    if (searchQuery.trim()) {
      const allOpen: Record<string, boolean> = {};
      Object.keys(filteredGroupedChapters).forEach((ch) => {
        allOpen[ch] = true;
      });
      setExpandedChapters(allOpen);
    }
  }, [searchQuery, filteredGroupedChapters]);

  // Khởi tạo các chương mở mặc định khi đổi môn học hoặc tải trang
  useEffect(() => {
    if (!currentSubject) return;
    const initial: Record<string, boolean> = {};
    currentSubject.topics.forEach((t) => {
      initial[t.chapter] = true;
    });
    setExpandedChapters(initial);
  }, [selectedSubjectId, currentSubject]);

  // Đảm bảo chương chứa topic đang chọn luôn được mở rộng
  useEffect(() => {
    if (!currentSubject) return;
    const activeChapter = currentSubject.topics.find((t) => t.id === selectedTopicId)?.chapter;
    if (activeChapter) {
      setExpandedChapters((prev) => ({
        ...prev,
        [activeChapter]: true,
      }));
    }
  }, [selectedTopicId, currentSubject]);

  // Toggle thu gọn / mở rộng 1 chương cụ thể
  const toggleChapter = (chapterTitle: string) => {
    soundManager.playClick();
    setExpandedChapters((prev) => ({
      ...prev,
      [chapterTitle]: !prev[chapterTitle],
    }));
  };

  // Mở tất cả / Thu gọn tất cả các chương
  const handleToggleAll = (expand: boolean) => {
    soundManager.playClick();
    const nextState: Record<string, boolean> = {};
    Object.keys(groupedChapters).forEach((ch) => {
      nextState[ch] = expand;
    });
    setExpandedChapters(nextState);
  };

  // Tổng số bài học
  const totalTopicsCount = currentSubject?.topics.length || 0;

  // Hồ sơ người dùng: avatar (Google) hoặc chữ cái đầu tên
  const userInitials = (user?.fullName || "Học sinh")
    .split(" ")
    .filter(Boolean)
    .slice(-2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  const examDaysLeft = daysUntilExam();

  // Tiến độ ôn tập của tài khoản đang đăng nhập (lấy từ API lượt làm bài)
  const [myProgress, setMyProgress] = useState<{
    todayAnswered: number;
    todayCorrect: number;
    totalAnswered: number;
  } | null>(null);
  useEffect(() => {
    if (!user?.id) {
      setMyProgress(null);
      return;
    }
    let cancelled = false;
    const loadProgress = async () => {
      try {
        const res = await fetch(
          `/api/student/attempts?studentId=${encodeURIComponent(user.id)}`
        );
        const data = await res.json();
        if (cancelled || !data.success || !Array.isArray(data.attempts)) return;
        const startOfToday = new Date();
        startOfToday.setHours(0, 0, 0, 0);
        const todayStart = startOfToday.getTime();
        const today = data.attempts.filter((a: any) => (a.timestamp || 0) >= todayStart);
        setMyProgress({
          todayAnswered: today.length,
          todayCorrect: today.filter((a: any) => a.isCorrect).length,
          totalAnswered: data.attempts.length,
        });
      } catch {
        // Không lấy được tiến độ thì thẻ NOTICE chỉ hiện đếm ngược ngày thi
      }
    };
    loadProgress();
    const timer = setInterval(loadProgress, 5 * 60 * 1000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [user?.id]);

  return (
    <>
      {/* Backdrop overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-40 transition-opacity md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar — kính mờ trong suốt, cạnh phải lõm cong, nổi khỏi mép màn hình */}
      <motion.aside
        animate={{
          width: showCollapsed ? 80 : 320,
          x: isOpen ? 0 : -380,
        }}
        transition={{ type: "spring", stiffness: 210, damping: 28 }}
        initial={false}
        style={{
          maskImage: CURVE_MASK_URL,
          WebkitMaskImage: CURVE_MASK_URL,
          maskSize: "100% 100%",
          WebkitMaskSize: "100% 100%",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
        }}
        className={`fixed left-3 top-3 bottom-3 z-50 flex max-w-[85vw] flex-col overflow-hidden border backdrop-blur-2xl ${
          showCollapsed
            ? "border-white/50 bg-white/25 shadow-[0_0_40px_rgba(255,255,255,0.35)]"
            : "border-violet-300/30 bg-gradient-to-b from-[#2a1b5e]/55 via-[#1a1033]/50 to-[#0f0a24]/55 shadow-[0_0_50px_rgba(139,92,246,0.35)]"
        }`}
      >
        {/* Đường viền phát sáng men theo cạnh cong */}
        <svg
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
          viewBox="0 0 320 1000"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="sinoEdgeGlow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#a78bfa" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#e879f9" stopOpacity="0.8" />
            </linearGradient>
          </defs>
          <path
            d={CURVE_PATH}
            fill="none"
            stroke="url(#sinoEdgeGlow)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Quầng sáng tím trang trí */}
        <div className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-violet-600/30 blur-3xl" />
        <div className="pointer-events-none absolute bottom-24 -left-16 h-40 w-40 rounded-full bg-fuchsia-600/20 blur-3xl" />
        {/* Ánh bóng kính trên bề mặt */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.09] via-transparent to-transparent" />

        {/* Header: lúc thu gọn chỉ có nút Mở rộng (như video mẫu), lúc mở có logo + nút thu gọn */}
        {showCollapsed ? (
          <div className="relative flex justify-center border-b border-slate-900/10 p-3">
            <button
              onClick={() => {
                soundManager.playClick();
                if (onToggleCollapsed) onToggleCollapsed();
              }}
              className="rounded-xl border border-white/60 bg-white/70 p-2.5 text-violet-600 shadow-lg transition hover:bg-white"
              title="Mở rộng sidebar"
              aria-label="Mở rộng sidebar"
            >
              <PanelLeftOpen className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="relative flex items-center justify-between border-b border-white/10 p-3.5 sm:p-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-violet-300/30 bg-gradient-to-br from-violet-500/40 to-fuchsia-500/30 p-1 shadow-[0_0_15px_rgba(167,139,250,0.35)]">
                <Image
                  src="/sino_logo.png"
                  alt="SINO"
                  width={36}
                  height={36}
                  className="h-full w-full object-contain"
                  priority
                />
              </div>
              <div>
                <span className="text-base font-black leading-tight tracking-tight text-white">
                  SINO
                </span>
                <p className="pt-0.5 text-[11px] font-bold leading-none text-violet-300">
                  Ôn thi thông minh
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                soundManager.playClick();
                if (onToggleCollapsed) onToggleCollapsed();
                else onClose();
              }}
              className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
              aria-label="Thu gọn sidebar"
              title="Thu gọn sidebar"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Khối hồ sơ người dùng */}
        <div className={`relative ${showCollapsed ? "flex justify-center border-b border-slate-900/10 px-2 py-3" : "border-b border-white/10 px-4 py-3"}`}>
          <div className={`flex items-center ${showCollapsed ? "" : "gap-3"}`}>
            <div className="relative flex-shrink-0">
              {user?.avatarUrl ? (
                <Image
                  src={user.avatarUrl}
                  alt={user.fullName || "Học sinh"}
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full border-2 border-violet-300/50 object-cover"
                  title={user.fullName}
                />
              ) : (
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-sm font-black text-white shadow-[0_0_15px_rgba(167,139,250,0.5)]"
                  title={user?.fullName || "Học sinh"}
                >
                  {userInitials || <UserIcon className="h-5 w-5" />}
                </div>
              )}
              {/* Chấm xanh đang online */}
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-400" />
            </div>
            {!showCollapsed && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold leading-tight text-white">
                  {user?.fullName || "Học sinh"}
                </p>
                <p className="truncate pt-0.5 text-[11px] font-medium text-violet-300/90">
                  {user?.className ? `${user.className} • ` : ""}
                  {user?.username || ""}
                </p>
                {user?.role === "admin" || user?.role === "teacher" ? (
                  <span className="mt-1 inline-flex items-center rounded-full bg-white px-2 py-px text-[10px] font-black text-slate-900 shadow">
                    Quản trị viên
                  </span>
                ) : null}
              </div>
            )}
          </div>
        </div>

        {showCollapsed ? (
          /* ===== THANH ICON KHI THU GỌN — kính sáng trong suốt, mục chọn là ô trắng ===== */
          <motion.div
            key="rail"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="relative flex flex-1 flex-col items-center gap-1.5 overflow-y-auto px-2 py-3"
          >
            {/* Chọn môn học: icon */}
            {subjects.map((subj) => {
              const isSelected = subj.id === selectedSubjectId;
              return (
                <button
                  key={subj.id}
                  onClick={() => {
                    soundManager.playClick();
                    onSelectSubject(subj.id);
                  }}
                  className={`rounded-xl p-2.5 transition ${
                    isSelected
                      ? "bg-white text-violet-600 shadow-lg"
                      : "bg-white/30 text-slate-600 hover:bg-white/60 hover:text-slate-800"
                  }`}
                  title={subj.name}
                >
                  {subj.id.includes("tin") ? (
                    <Laptop className="h-4 w-4 text-indigo-600" />
                  ) : subj.id.includes("toan") ? (
                    <Calculator className="h-4 w-4 text-blue-600" />
                  ) : subj.id.includes("anh") ? (
                    <Languages className="h-4 w-4 text-amber-600" />
                  ) : (
                    <Atom className="h-4 w-4 text-cyan-600" />
                  )}
                </button>
              );
            })}

            {/* Tìm kiếm: bấm để mở rộng + focus ô tìm kiếm */}
            <button
              onClick={() => {
                soundManager.playClick();
                if (onToggleCollapsed) onToggleCollapsed();
                setTimeout(() => searchInputRef.current?.focus(), 450);
              }}
              className="rounded-xl bg-white/30 p-2.5 text-slate-600 transition hover:bg-white/60 hover:text-slate-800"
              title="Tìm bài học"
            >
              <Search className="h-4 w-4" />
            </button>

            <div className="my-1 h-px w-10 bg-slate-900/10" />

            {/* Các chương: icon thư mục */}
            {Object.entries(filteredGroupedChapters).map(([chapterTitle, topicList], chapterIndex) => {
              const accent = WEEK_ACCENTS[chapterIndex % WEEK_ACCENTS.length];
              const hasActiveTopic = topicList.some((t) => t.id === selectedTopicId);
              const { cleanChapter } = parseChapterInfo(chapterTitle);
              return (
                <button
                  key={chapterTitle}
                  onClick={() => {
                    soundManager.playClick();
                    setExpandedChapters((prev) => ({ ...prev, [chapterTitle]: true }));
                    if (onToggleCollapsed) onToggleCollapsed();
                  }}
                  className={`rounded-xl p-2.5 transition ${
                    hasActiveTopic
                      ? "bg-white shadow-lg"
                      : "bg-white/30 hover:bg-white/60"
                  }`}
                  title={`${cleanChapter} (${topicList.length} bài)`}
                >
                  <Folder className={`h-4 w-4 ${accent.textDark}`} />
                </button>
              );
            })}

            {/* Logo SINO gần đáy (như video mẫu) + chuông NOTICE */}
            <div className="mt-auto flex flex-col items-center gap-1.5">
              <div
                className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-2xl border border-white/60 bg-white/70 p-1 shadow-lg"
                title="SINO"
              >
                <Image
                  src="/sino_logo.png"
                  alt="SINO"
                  width={36}
                  height={36}
                  className="h-full w-full object-contain"
                />
              </div>
              <button
                onClick={() => onToggleCollapsed && onToggleCollapsed()}
                className="relative rounded-xl border border-violet-300/30 bg-gradient-to-br from-violet-600/70 to-fuchsia-600/60 p-2.5 text-white shadow-lg transition hover:from-violet-600/90 hover:to-fuchsia-600/80"
                title={`Kỳ thi TN THPT 2027 — còn ${examDaysLeft} ngày`}
              >
                <Bell className="h-4 w-4" />
                <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-fuchsia-500 px-1 text-[9px] font-black text-white">
                  {examDaysLeft}
                </span>
              </button>
            </div>
          </motion.div>
        ) : (
          /* ===== DẠNG MỞ RỘNG ĐẦY ĐỦ ===== */
          <motion.div
            key="full"
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: 0.12 }}
            className="relative flex min-h-0 flex-1 flex-col"
          >
            {/* Chọn môn học */}
            <div className="relative p-3 pb-2">
              <div className="mb-1.5 px-1 text-[11px] font-bold uppercase tracking-wider text-violet-300/80">
                Chọn môn học
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {subjects.map((subj) => {
                  const isSelected = subj.id === selectedSubjectId;
                  return (
                    <button
                      key={subj.id}
                      onClick={() => {
                        soundManager.playClick();
                        onSelectSubject(subj.id);
                      }}
                      className={`flex flex-col items-center justify-center gap-1 rounded-xl border px-1 py-2 text-[11px] font-semibold transition-all ${
                        isSelected
                          ? "border-violet-300/40 bg-violet-500/25 text-violet-100 shadow-[0_0_12px_rgba(167,139,250,0.3)]"
                          : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {subj.id.includes("tin") ? (
                        <Laptop className="h-4 w-4 text-indigo-300" />
                      ) : subj.id.includes("toan") ? (
                        <Calculator className="h-4 w-4 text-blue-300" />
                      ) : subj.id.includes("anh") ? (
                        <Languages className="h-4 w-4 text-amber-300" />
                      ) : (
                        <Atom className="h-4 w-4 text-cyan-300" />
                      )}
                      <span className="w-full truncate text-center leading-tight">
                        {subj.name.replace(" học", "").replace("Tiếng ", "")}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Ô tìm kiếm */}
            <div className="relative px-3 pb-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm bài học, chủ đề..."
                  className="w-full rounded-xl border border-white/10 bg-black/30 py-1.5 pl-8 pr-7 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-violet-400"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>

            {/* Tiêu đề danh sách bài học + Mở tất cả / Thu gọn */}
            <div className="relative flex items-center justify-between border-t border-white/10 px-3 py-1 text-[11px] font-semibold text-slate-300">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-200">
                <BookOpen className="h-3.5 w-3.5 text-violet-300" />
                <span>Bài học ({totalTopicsCount})</span>
              </span>
              <div className="flex items-center gap-1 text-[11px]">
                <button
                  onClick={() => handleToggleAll(true)}
                  className="rounded px-1.5 py-0.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
                  title="Mở rộng tất cả các chương bài học"
                >
                  Mở tất cả
                </button>
                <span className="text-slate-500">•</span>
                <button
                  onClick={() => handleToggleAll(false)}
                  className="rounded px-1.5 py-0.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
                  title="Thu gọn tất cả các chương bài học"
                >
                  Thu gọn
                </button>
              </div>
            </div>

            {/* Cây bài học */}
            <div className="relative flex-1 space-y-2.5 overflow-y-auto px-3 py-1.5">
              {Object.keys(filteredGroupedChapters).length === 0 ? (
                <div className="my-2 space-y-1 rounded-xl border border-white/10 bg-white/5 p-4 text-center">
                  <p className="text-xs text-slate-300">
                    Không tìm thấy bài học nào phù hợp với &quot;{searchQuery}&quot;.
                  </p>
                  <button
                    onClick={() => setSearchQuery("")}
                    className="text-xs font-bold text-violet-300 hover:underline"
                  >
                    Xóa tìm kiếm
                  </button>
                </div>
              ) : (
                Object.entries(filteredGroupedChapters).map(([chapterTitle, topicList], chapterIndex) => {
                  const isExpanded = expandedChapters[chapterTitle] ?? true;
                  const hasActiveTopic = topicList.some((t) => t.id === selectedTopicId);
                  const totalChapterQuestions = topicList.reduce(
                    (acc, t) => acc + (t.totalQuestions || 0),
                    0
                  );
                  const { week: chapterWeek, cleanChapter } = parseChapterInfo(chapterTitle);
                  const accent = WEEK_ACCENTS[chapterIndex % WEEK_ACCENTS.length];

                  return (
                    <div
                      key={chapterTitle}
                      className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                        hasActiveTopic
                          ? "border-violet-400/60 bg-white/[0.07] shadow-[0_0_20px_rgba(167,139,250,0.25)]"
                          : "border-white/10 bg-white/[0.04] hover:bg-white/[0.07]"
                      }`}
                    >
                      <button
                        onClick={() => toggleChapter(chapterTitle)}
                        className="flex w-full items-center justify-between gap-2.5 p-3 text-left transition-colors hover:bg-white/5"
                        aria-expanded={isExpanded}
                      >
                        <div className="flex min-w-0 flex-1 items-start gap-2.5">
                          <div
                            className={`mt-0.5 flex-shrink-0 rounded-lg border border-white/10 bg-white/5 p-1.5 transition-all ${
                              hasActiveTopic ? "bg-violet-500/25" : ""
                            }`}
                          >
                            {isExpanded ? (
                              <FolderOpen className={`h-4 w-4 ${accent.text}`} />
                            ) : (
                              <Folder className={`h-4 w-4 ${hasActiveTopic ? accent.text : "text-slate-400"}`} />
                            )}
                          </div>
                          <div className="min-w-0 flex-1 space-y-1">
                            {chapterWeek && (
                              <div className="flex items-center gap-1.5">
                                <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-extrabold ${accent.badgeBg} ${accent.badgeText} ${accent.badgeBorder}`}>
                                  <Calendar className="h-3 w-3 flex-shrink-0" />
                                  <span>{chapterWeek}</span>
                                </span>
                              </div>
                            )}
                            <h3 className="break-words text-xs font-black leading-snug tracking-tight text-white">
                              {cleanChapter}
                            </h3>
                            <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-400">
                              <span>{topicList.length} bài học</span>
                              <span>•</span>
                              <span>{totalChapterQuestions} câu hỏi</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex-shrink-0 self-center rounded-lg border border-white/10 bg-white/5 p-1 text-slate-400">
                          {isExpanded ? (
                            <ChevronDown className={`h-3.5 w-3.5 ${hasActiveTopic ? accent.text : "text-slate-300"}`} />
                          ) : (
                            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                          )}
                        </div>
                      </button>

                      {isExpanded && (
                        <div className="border-t border-white/10 bg-black/20 p-2.5 pt-2">
                          <div className="relative ml-2 space-y-2 border-l-2 border-white/10 py-0.5 pl-3.5">
                            {topicList.map((topic) => {
                              const isCurrent = topic.id === selectedTopicId;
                              const { week: topicWeek, cleanName } = parseTopicInfo(topic.name);

                              return (
                                <div key={topic.id} className="relative">
                                  <span
                                    className={`absolute -left-[14px] top-4 h-0.5 w-2.5 transition-colors ${
                                      isCurrent ? accent.treeLine : "bg-white/20"
                                    }`}
                                  />
                                  <button
                                    onClick={() => {
                                      soundManager.playClick();
                                      onSelectTopic(topic.id);
                                      if (typeof window !== "undefined" && window.innerWidth < 768) {
                                        onClose();
                                      }
                                    }}
                                    className={`flex w-full items-start justify-between gap-2 rounded-xl p-2.5 text-left transition-all ${
                                      isCurrent
                                        ? `${accent.activeBg} ${accent.activeText} font-bold shadow-inner ${accent.activeBorder}`
                                        : "bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] hover:text-white"
                                    }`}
                                  >
                                    <div className="min-w-0 flex-1 space-y-1.5">
                                      <p className="break-words text-xs font-bold leading-snug">
                                        {cleanName}
                                      </p>
                                      <div className="flex flex-wrap items-center gap-1.5">
                                        {topicWeek && topicWeek !== chapterWeek && (
                                          <span className={`inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[10px] font-extrabold ${accent.badgeBg} ${accent.badgeText} ${accent.badgeBorder}`}>
                                            <Calendar className="h-2.5 w-2.5" />
                                            <span>{topicWeek}</span>
                                          </span>
                                        )}
                                        {topic.hasTheory && (
                                          <span className="inline-flex items-center gap-1 rounded border border-amber-300/30 bg-amber-400/15 px-1.5 py-0.5 text-[10px] font-bold text-amber-200">
                                            <BookOpen className="h-2.5 w-2.5 text-amber-300" />
                                            <span>Lý thuyết</span>
                                          </span>
                                        )}
                                        <span className="text-[10px] font-medium text-slate-400">
                                          {topic.mcCount && topic.tfCount ? (
                                            <span>
                                              {topic.totalQuestions} câu{" "}
                                              <span className="font-normal text-slate-500">
                                                ({topic.mcCount} TN • {topic.tfCount} Đ/S)
                                              </span>
                                            </span>
                                          ) : (
                                            <span>{topic.totalQuestions} câu hỏi</span>
                                          )}
                                        </span>
                                      </div>
                                    </div>
                                    <div className="flex-shrink-0 pt-1">
                                      <ChevronRight
                                        className={`h-4 w-4 transition-transform ${
                                          isCurrent ? `${accent.text} translate-x-0.5` : "text-slate-500"
                                        }`}
                                      />
                                    </div>
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* Thẻ NOTICE — đếm ngược kỳ thi + nhắc tiến độ ôn tập */}
            <div className="relative px-3 pb-2 pt-1">
              <div className="rounded-2xl border border-violet-300/30 bg-gradient-to-br from-violet-600/80 via-purple-600/70 to-fuchsia-600/60 p-3 shadow-[0_0_20px_rgba(167,139,250,0.3)]">
                <div className="flex items-center gap-2">
                  <Bell className="h-4 w-4 flex-shrink-0 text-violet-100" />
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-violet-100">
                    Nhắc ôn tập
                  </p>
                </div>
                <p className="mt-1.5 text-2xl font-black leading-none text-white">
                  Còn {examDaysLeft} ngày thi
                </p>
                <p className="mt-1 text-[11px] font-medium leading-snug text-violet-100/90">
                  Kỳ thi TN THPT 2027
                </p>
                <div className="mt-2 border-t border-white/20 pt-2">
                  {myProgress ? (
                    myProgress.todayAnswered > 0 ? (
                      <p className="text-[11px] font-semibold leading-snug text-white">
                        Hôm nay bạn đã làm {myProgress.todayAnswered} câu
                        {myProgress.todayAnswered > 0
                          ? ` — đúng ${Math.round(
                              (myProgress.todayCorrect / myProgress.todayAnswered) * 100
                            )}%`
                          : ""}
                        . Tổng cộng {myProgress.totalAnswered} câu.
                      </p>
                    ) : (
                      <p className="text-[11px] font-semibold leading-snug text-white">
                        Hôm nay bạn chưa làm câu nào — làm vài câu khởi động
                        nhé! Tổng cộng bạn đã làm {myProgress.totalAnswered} câu.
                      </p>
                    )
                  ) : (
                    <p className="text-[11px] font-medium leading-snug text-violet-100/90">
                      Ôn đều mỗi ngày một ít, tới ngày thi là vừa đủ.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Đáy sidebar: Cài đặt + Đăng xuất — 2 hàng dọc như video mẫu */}
        <div className={`relative mt-auto p-2.5 ${showCollapsed ? "border-t border-slate-900/10" : "border-t border-white/10"}`}>
          {isSettingsOpen && !showCollapsed && (
            <div className="absolute bottom-full left-3 right-3 z-50 mb-2 rounded-2xl border border-violet-400/30 bg-[#241a45] p-3 shadow-2xl">
              <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-violet-300">
                Cài đặt
              </p>
              <button
                onClick={() => {
                  const next = soundManager.toggleSound();
                  setSoundEnabled(next);
                  if (next) soundManager.playClick();
                }}
                className="flex w-full items-center justify-between gap-2 rounded-xl px-2 py-1.5 text-left text-xs font-semibold text-slate-200 transition hover:bg-white/10"
              >
                <span className="inline-flex items-center gap-2">
                  {soundEnabled ? (
                    <Volume2 className="h-4 w-4 text-violet-300" />
                  ) : (
                    <VolumeX className="h-4 w-4 text-slate-400" />
                  )}
                  Âm thanh hiệu ứng
                </span>
                <span
                  className={`relative h-5 w-9 flex-shrink-0 rounded-full transition-colors ${
                    soundEnabled ? "bg-violet-500" : "bg-white/20"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${
                      soundEnabled ? "left-[18px]" : "left-0.5"
                    }`}
                  />
                </span>
              </button>
            </div>
          )}
          {showCollapsed ? (
            <div className="flex flex-col items-center gap-1.5">
              <button
                onClick={() => {
                  soundManager.playClick();
                  setIsSettingsOpen(true);
                  if (onToggleCollapsed) onToggleCollapsed();
                }}
                className="rounded-xl bg-white/30 p-2.5 text-slate-600 transition hover:bg-white/60 hover:text-slate-800"
                title="Cài đặt"
              >
                <Settings className="h-4 w-4" />
              </button>
              <button
                onClick={() => {
                  soundManager.playClick();
                  logout();
                }}
                className="rounded-xl bg-white/30 p-2.5 text-slate-600 transition hover:bg-white/60 hover:text-rose-600"
                title="Đăng xuất"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-1">
              <button
                onClick={() => {
                  soundManager.playClick();
                  setIsSettingsOpen((prev) => !prev);
                }}
                className="flex w-full items-center gap-3 rounded-2xl px-2 py-2 text-left text-xs font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white"
                title="Cài đặt"
              >
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10">
                  <Settings className="h-4 w-4" />
                </span>
                <span>Cài đặt</span>
              </button>
              <button
                onClick={() => {
                  soundManager.playClick();
                  logout();
                }}
                className="flex w-full items-center gap-3 rounded-2xl px-2 py-2 text-left text-xs font-semibold text-slate-200 transition hover:bg-rose-500/20 hover:text-rose-200"
                title="Đăng xuất"
              >
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10">
                  <LogOut className="h-4 w-4" />
                </span>
                <span>Đăng xuất</span>
              </button>
            </div>
          )}
          {!showCollapsed && (
            <div className="flex items-center justify-center gap-1.5 pt-2 text-center text-[11px] font-medium text-slate-500">
              <Sparkles className="h-3 w-3 text-violet-400" />
              <span>Hệ thống tự động đồng bộ tài liệu</span>
            </div>
          )}
        </div>
      </motion.aside>
    </>
  );
};
