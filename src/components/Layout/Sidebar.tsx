"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Image from "next/image";
import { Subject, Topic } from "@/types";
import { soundManager } from "@/lib/audioEffects";
import { SantaHat } from "@/components/UI/ChristmasDecor";
import { useTheme } from "@/contexts/ThemeContext";
import { motion } from "framer-motion";
import {
  BookOpen,
  Calculator,
  Atom,
  Laptop,
  Languages,
  Landmark,
  Globe,
  Scale,
  Leaf,
  FlaskConical,
  Factory,
  Tractor,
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
  Calendar,
  Award,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { camNangForTopic } from "@/data/camNang";

// Biểu tượng riêng cho từng môn ở ô chọn môn + thanh icon thu gọn.
// Thêm môn mới chỉ cần thêm 1 dòng vào bảng này (khớp theo id môn, vd "lich-su-12",
// "dia-ly-12", "gdcd-12", "sinh-hoc-12", "hoa-hoc-12", "ngu-van-12", "cong-nghe-12").
// Môn chưa có mục riêng dùng Atom.
// Tên ngắn hiển thị trên ô chọn môn: Tin, Toán, Lý, Hoá, Sinh, GD, Sử, Địa...
const SUBJECT_ICONS: { match: string[]; Icon: LucideIcon; color: string; short: string }[] = [
  { match: ["tin"], Icon: Laptop, color: "text-indigo-600 dark:text-indigo-300", short: "Tin" },
  { match: ["toan"], Icon: Calculator, color: "text-blue-600 dark:text-blue-300", short: "Toán" },
  { match: ["anh", "tieng-anh"], Icon: Languages, color: "text-amber-600 dark:text-amber-300", short: "Anh" },
  { match: ["dia"], Icon: Globe, color: "text-teal-600 dark:text-teal-300", short: "Địa" },
  { match: ["hoa"], Icon: FlaskConical, color: "text-violet-600 dark:text-violet-300", short: "Hoá" },
  { match: ["sinh"], Icon: Leaf, color: "text-emerald-600 dark:text-emerald-300", short: "Sinh" },
  { match: ["su", "lich-su"], Icon: Landmark, color: "text-stone-600 dark:text-stone-300", short: "Sử" },
  { match: ["gd", "giao-duc", "cong-dan"], Icon: Scale, color: "text-rose-600 dark:text-rose-300", short: "GD" },
  { match: ["van", "ngu-van"], Icon: BookOpen, color: "text-orange-600 dark:text-orange-300", short: "Văn" },
  { match: ["cncn"], Icon: Factory, color: "text-zinc-600 dark:text-zinc-300", short: "CNCN" },
  { match: ["cnnn"], Icon: Tractor, color: "text-lime-600 dark:text-lime-300", short: "CNNN" },
  { match: ["ly", "vat-ly"], Icon: Atom, color: "text-cyan-600 dark:text-cyan-300", short: "Lý" },
];

function getSubjectDisplay(subj: { id: string; name: string }): {
  Icon: LucideIcon;
  color: string;
  short: string;
} {
  const found = SUBJECT_ICONS.find((e) => e.match.some((m) => subj.id.includes(m)));
  if (found) return found;
  return {
    Icon: Atom,
    color: "text-cyan-600 dark:text-cyan-300",
    short: subj.name.replace(" học", "").replace("Tiếng ", "").replace(" 12", ""),
  };
}

/**
 * Sidebar SINO — phong cách "Curved Sidebar" (Code XR):
 * nền kính mờ đồng bộ sáng/tối với giao diện, cạnh phải lõm cong,
 * thu gọn thành thanh icon. Chỉ chứa cây bài học cho trọn vẹn —
 * hồ sơ, nhắc ôn tập, Cài đặt, Đăng xuất đã có trên thanh tiêu đề.
 * Hiệu ứng hover: rê qua cây bài học thì mục nâng lên + phát sáng viền tím.
 */

// Đường cong lõm của cạnh phải (kiểu "Curved Sidebar" trong video mẫu):
// cạnh phải đi từ x=296 ở đỉnh, lõm vào x~285 ở giữa, trở lại 296 ở đáy.
// Dùng làm mặt nạ (mask) cho sidebar + đường viền phát sáng theo đúng đường cong đó.
// (Đường cong nông hơn bản v2 để nội dung cây bài học không bị cắt ở giữa.)
const CURVE_PATH =
  "M24,0 L296,0 C 282,300 282,700 296,1000 L24,1000 Q0,1000 0,976 L0,24 Q0,0 24,0 Z";
const CURVE_SVG = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 1000' preserveAspectRatio='none'><path d='${CURVE_PATH}' fill='white'/></svg>`;
const CURVE_MASK_URL = `url("data:image/svg+xml,${encodeURIComponent(CURVE_SVG)}")`;

// Màu nhấn theo tuần — class Tailwind viết đầy đủ để build quét được, dùng trên nền tối
interface WeekAccent {
  dot: string;
  text: string;
  textDark: string;
  badgeBg: string;
  badgeText: string;
  badgeTextLight: string;
  badgeBorder: string;
  activeBg: string;
  activeText: string;
  activeTextLight: string;
  activeBorder: string;
  treeLine: string;
  // Hiệu ứng hover theo màu từng chương: nền nhạt trong suốt + kính mờ,
  // viền + bóng đổ cùng màu, mũi tên + đường nối cây chuyển cùng màu
  hoverBg: string;
  hoverBorder: string;
  hoverShadow: string;
  hoverChevron: string;
  hoverLine: string;
  hoverGlow: string;
}

const WEEK_ACCENTS: WeekAccent[] = [
  { dot: "bg-sky-400", text: "text-sky-300", textDark: "text-sky-600", badgeBg: "bg-sky-400/15", badgeText: "text-sky-200", badgeTextLight: "text-sky-700", badgeBorder: "border-sky-400/30", activeBg: "bg-sky-400/15", activeText: "text-sky-100", activeTextLight: "text-sky-800", activeBorder: "border-l-4 border-sky-400", treeLine: "bg-sky-400", hoverBg: "hover:bg-sky-400/10 hover:backdrop-blur-md", hoverBorder: "hover:border-sky-400/50", hoverShadow: "hover:shadow-[0_8px_20px_rgba(56,189,248,0.20)]", hoverChevron: "group-hover:text-sky-600 dark:group-hover:text-sky-300", hoverLine: "group-hover:bg-sky-400", hoverGlow: "group-hover:shadow-[0_0_12px_rgba(56,189,248,0.45)]" },
  { dot: "bg-violet-400", text: "text-violet-300", textDark: "text-violet-600", badgeBg: "bg-violet-400/15", badgeText: "text-violet-200", badgeTextLight: "text-violet-700", badgeBorder: "border-violet-400/30", activeBg: "bg-violet-400/15", activeText: "text-violet-100", activeTextLight: "text-violet-800", activeBorder: "border-l-4 border-violet-400", treeLine: "bg-violet-400", hoverBg: "hover:bg-violet-400/10 hover:backdrop-blur-md", hoverBorder: "hover:border-violet-400/50", hoverShadow: "hover:shadow-[0_8px_20px_rgba(167,139,250,0.20)]", hoverChevron: "group-hover:text-violet-600 dark:group-hover:text-violet-300", hoverLine: "group-hover:bg-violet-400", hoverGlow: "group-hover:shadow-[0_0_12px_rgba(167,139,250,0.45)]" },
  { dot: "bg-emerald-400", text: "text-emerald-300", textDark: "text-emerald-600", badgeBg: "bg-emerald-400/15", badgeText: "text-emerald-200", badgeTextLight: "text-emerald-700", badgeBorder: "border-emerald-400/30", activeBg: "bg-emerald-400/15", activeText: "text-emerald-100", activeTextLight: "text-emerald-800", activeBorder: "border-l-4 border-emerald-400", treeLine: "bg-emerald-400", hoverBg: "hover:bg-emerald-400/10 hover:backdrop-blur-md", hoverBorder: "hover:border-emerald-400/50", hoverShadow: "hover:shadow-[0_8px_20px_rgba(52,211,153,0.20)]", hoverChevron: "group-hover:text-emerald-600 dark:group-hover:text-emerald-300", hoverLine: "group-hover:bg-emerald-400", hoverGlow: "group-hover:shadow-[0_0_12px_rgba(52,211,153,0.45)]" },
  { dot: "bg-amber-400", text: "text-amber-300", textDark: "text-amber-600", badgeBg: "bg-amber-400/15", badgeText: "text-amber-200", badgeTextLight: "text-amber-700", badgeBorder: "border-amber-400/30", activeBg: "bg-amber-400/15", activeText: "text-amber-100", activeTextLight: "text-amber-800", activeBorder: "border-l-4 border-amber-400", treeLine: "bg-amber-400", hoverBg: "hover:bg-amber-400/10 hover:backdrop-blur-md", hoverBorder: "hover:border-amber-400/50", hoverShadow: "hover:shadow-[0_8px_20px_rgba(251,191,36,0.20)]", hoverChevron: "group-hover:text-amber-600 dark:group-hover:text-amber-300", hoverLine: "group-hover:bg-amber-400", hoverGlow: "group-hover:shadow-[0_0_12px_rgba(251,191,36,0.45)]" },
  { dot: "bg-indigo-400", text: "text-indigo-300", textDark: "text-indigo-600", badgeBg: "bg-indigo-400/15", badgeText: "text-indigo-200", badgeTextLight: "text-indigo-700", badgeBorder: "border-indigo-400/30", activeBg: "bg-indigo-400/15", activeText: "text-indigo-100", activeTextLight: "text-indigo-800", activeBorder: "border-l-4 border-indigo-400", treeLine: "bg-indigo-400", hoverBg: "hover:bg-indigo-400/10 hover:backdrop-blur-md", hoverBorder: "hover:border-indigo-400/50", hoverShadow: "hover:shadow-[0_8px_20px_rgba(129,140,248,0.20)]", hoverChevron: "group-hover:text-indigo-600 dark:group-hover:text-indigo-300", hoverLine: "group-hover:bg-indigo-400", hoverGlow: "group-hover:shadow-[0_0_12px_rgba(129,140,248,0.45)]" },
  { dot: "bg-rose-400", text: "text-rose-300", textDark: "text-rose-600", badgeBg: "bg-rose-400/15", badgeText: "text-rose-200", badgeTextLight: "text-rose-700", badgeBorder: "border-rose-400/30", activeBg: "bg-rose-400/15", activeText: "text-rose-100", activeTextLight: "text-rose-800", activeBorder: "border-l-4 border-rose-400", treeLine: "bg-rose-400", hoverBg: "hover:bg-rose-400/10 hover:backdrop-blur-md", hoverBorder: "hover:border-rose-400/50", hoverShadow: "hover:shadow-[0_8px_20px_rgba(251,113,133,0.20)]", hoverChevron: "group-hover:text-rose-600 dark:group-hover:text-rose-300", hoverLine: "group-hover:bg-rose-400", hoverGlow: "group-hover:shadow-[0_0_12px_rgba(251,113,133,0.45)]" },
  { dot: "bg-teal-400", text: "text-teal-300", textDark: "text-teal-600", badgeBg: "bg-teal-400/15", badgeText: "text-teal-200", badgeTextLight: "text-teal-700", badgeBorder: "border-teal-400/30", activeBg: "bg-teal-400/15", activeText: "text-teal-100", activeTextLight: "text-teal-800", activeBorder: "border-l-4 border-teal-400", treeLine: "bg-teal-400", hoverBg: "hover:bg-teal-400/10 hover:backdrop-blur-md", hoverBorder: "hover:border-teal-400/50", hoverShadow: "hover:shadow-[0_8px_20px_rgba(45,212,191,0.20)]", hoverChevron: "group-hover:text-teal-600 dark:group-hover:text-teal-300", hoverLine: "group-hover:bg-teal-400", hoverGlow: "group-hover:shadow-[0_0_12px_rgba(45,212,191,0.45)]" },
  { dot: "bg-orange-400", text: "text-orange-300", textDark: "text-orange-600", badgeBg: "bg-orange-400/15", badgeText: "text-orange-200", badgeTextLight: "text-orange-700", badgeBorder: "border-orange-400/30", activeBg: "bg-orange-400/15", activeText: "text-orange-100", activeTextLight: "text-orange-800", activeBorder: "border-l-4 border-orange-400", treeLine: "bg-orange-400", hoverBg: "hover:bg-orange-400/10 hover:backdrop-blur-md", hoverBorder: "hover:border-orange-400/50", hoverShadow: "hover:shadow-[0_8px_20px_rgba(251,146,60,0.20)]", hoverChevron: "group-hover:text-orange-600 dark:group-hover:text-orange-300", hoverLine: "group-hover:bg-orange-400", hoverGlow: "group-hover:shadow-[0_0_12px_rgba(251,146,60,0.45)]" },
  { dot: "bg-fuchsia-400", text: "text-fuchsia-300", textDark: "text-fuchsia-600", badgeBg: "bg-fuchsia-400/15", badgeText: "text-fuchsia-200", badgeTextLight: "text-fuchsia-700", badgeBorder: "border-fuchsia-400/30", activeBg: "bg-fuchsia-400/15", activeText: "text-fuchsia-100", activeTextLight: "text-fuchsia-800", activeBorder: "border-l-4 border-fuchsia-400", treeLine: "bg-fuchsia-400", hoverBg: "hover:bg-fuchsia-400/10 hover:backdrop-blur-md", hoverBorder: "hover:border-fuchsia-400/50", hoverShadow: "hover:shadow-[0_8px_20px_rgba(232,121,249,0.20)]", hoverChevron: "group-hover:text-fuchsia-600 dark:group-hover:text-fuchsia-300", hoverLine: "group-hover:bg-fuchsia-400", hoverGlow: "group-hover:shadow-[0_0_12px_rgba(232,121,249,0.45)]" },
  { dot: "bg-lime-400", text: "text-lime-300", textDark: "text-lime-600", badgeBg: "bg-lime-400/15", badgeText: "text-lime-200", badgeTextLight: "text-lime-700", badgeBorder: "border-lime-400/30", activeBg: "bg-lime-400/15", activeText: "text-lime-100", activeTextLight: "text-lime-800", activeBorder: "border-l-4 border-lime-400", treeLine: "bg-lime-400", hoverBg: "hover:bg-lime-400/10 hover:backdrop-blur-md", hoverBorder: "hover:border-lime-400/50", hoverShadow: "hover:shadow-[0_8px_20px_rgba(163,230,53,0.20)]", hoverChevron: "group-hover:text-lime-600 dark:group-hover:text-lime-300", hoverLine: "group-hover:bg-lime-400", hoverGlow: "group-hover:shadow-[0_0_12px_rgba(163,230,53,0.45)]" },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  subjects: Subject[];
  selectedSubjectId: string;
  onSelectSubject: (subjectId: string) => void;
  selectedTopicId: string;
  onSelectTopic: (topicId: string, source?: "practice" | "exam") => void;
  // Số câu "Thử sức" (đề thi thật) theo từng topic — để vẽ dòng con "Thử sức (N câu)"
  examCountByTopic?: Record<string, number>;
  // Số câu thật đếm từ ngân hàng (tổng / TN / Đ-S / luyện tập / thử sức) —
  // cây bài học hiện đúng số bấm vào thấy, không dùng số tĩnh metadata.
  topicCountsById?: Record<
    string,
    { total: number; mc: number; tf: number; sa: number; practice: number; exam: number }
  >;
  // Tab nguồn đang mở của topic đang chọn — để tô sáng dòng con Thử sức khi đang mở nó
  activePracticeSource?: "practice" | "exam";
  onOpenCamNang?: (topicId: string) => void;
  isCollapsed?: boolean;
  onToggleCollapsed?: () => void;
  // (Prop onOpenToday đã gỡ 08/12/2026: thẻ "Hôm nay của em" bỏ khỏi sidebar
  // theo ý thầy — cây bài học là hiển thị chính. Tab "Hôm nay" ở BottomNav
  // và màn Coach vẫn giữ nguyên.)
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  subjects,
  selectedSubjectId,
  onSelectSubject,
  selectedTopicId,
  onSelectTopic,
  examCountByTopic = {},
  topicCountsById = {},
  activePracticeSource = "practice",
  onOpenCamNang,
  isCollapsed = false,
  onToggleCollapsed,
}) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const currentSubject =
    subjects.find((s) => s.id === selectedSubjectId) || subjects[0];

  // Trạng thái tìm kiếm bài học
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Trạng thái thu gọn / mở rộng từng chương (mặc định mở chương có topic đang chọn)
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({});

  // Thu gọn / mở rộng lưới chọn môn học — mặc định MỞ RỘNG như trước (08/12/2026).
  const [subjectsCollapsed, setSubjectsCollapsed] = useState(false);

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
            ? "border-white/50 bg-white/25 shadow-[0_0_40px_rgba(255,255,255,0.35)] dark:border-violet-300/30 dark:bg-[#1a1033]/60 dark:shadow-[0_0_40px_rgba(139,92,246,0.35)]"
            : "border-slate-200/70 bg-white/75 shadow-[0_0_40px_rgba(148,163,184,0.35)] dark:border-violet-300/30 dark:bg-transparent dark:bg-gradient-to-b dark:from-[#2a1b5e]/55 dark:via-[#1a1033]/50 dark:to-[#0f0a24]/55 dark:shadow-[0_0_50px_rgba(139,92,246,0.35)]"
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
        <div className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-violet-400/20 blur-3xl dark:bg-violet-600/30" />
        <div className="pointer-events-none absolute bottom-24 -left-16 h-40 w-40 rounded-full bg-fuchsia-400/15 blur-3xl dark:bg-fuchsia-600/20" />
        {/* Ánh bóng kính trên bề mặt */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.09] via-transparent to-transparent" />

        {/* Header: lúc thu gọn chỉ có nút Mở rộng (như video mẫu), lúc mở có logo + nút thu gọn */}
        {showCollapsed ? (
          <div className="relative flex justify-center border-b border-slate-900/10 p-3 dark:border-white/10">
            <button
              onClick={() => {
                soundManager.playClick();
                if (onToggleCollapsed) onToggleCollapsed();
              }}
              className="rounded-xl border border-white/60 bg-white/70 p-2.5 text-violet-600 shadow-lg transition hover:scale-105 hover:bg-white"
              title="Mở rộng sidebar"
              aria-label="Mở rộng sidebar"
            >
              <PanelLeftOpen className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="relative flex items-center justify-between border-b border-slate-200/70 p-3.5 pr-10 dark:border-white/10 sm:p-4 sm:pr-10">
            <div className="flex items-center gap-2.5">
              <div className="relative flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl border border-violet-300/30 bg-gradient-to-br from-violet-500/40 to-fuchsia-500/30 p-1 shadow-[0_0_15px_rgba(167,139,250,0.35)]">
                <SantaHat />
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
                <span className="text-base font-black leading-tight tracking-tight text-slate-800 dark:text-white">
                  SINO
                </span>
                <p className="pt-0.5 text-[11px] font-bold leading-none text-violet-600 dark:text-violet-300">
                  Ôn thi thông minh
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                soundManager.playClick();
                // Trên điện thoại nút này ĐÓNG ngăn kéo (chế độ thu gọn chỉ có trên máy tính)
                if (isMobile) onClose();
                else if (onToggleCollapsed) onToggleCollapsed();
                else onClose();
              }}
              className="rounded-xl border border-slate-200 bg-white/60 p-2 text-slate-500 transition hover:bg-white hover:text-slate-800 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
              aria-label={isMobile ? "Đóng menu bài học" : "Thu gọn sidebar"}
              title={isMobile ? "Đóng menu bài học" : "Thu gọn sidebar"}
            >
              {isMobile ? <X className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
            </button>
          </div>
        )}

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
              const subjDisplay = getSubjectDisplay(subj);
              return (
                <button
                  key={subj.id}
                  onClick={() => {
                    soundManager.playClick();
                    onSelectSubject(subj.id);
                  }}
                  className={`rounded-xl p-2.5 transition-all duration-200 hover:scale-110 hover:shadow-lg ${
                    isSelected
                      ? "bg-white text-violet-600 shadow-lg"
                      : "bg-white/30 text-slate-600 hover:bg-white/60 hover:text-slate-800 dark:bg-white/10 dark:text-slate-300 dark:hover:bg-white/20 dark:hover:text-white"
                  }`}
                  title={subj.name}
                >
                  <subjDisplay.Icon className={`h-4 w-4 ${subjDisplay.color}`} />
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
              className="rounded-xl bg-white/30 p-2.5 text-slate-600 transition-all duration-200 hover:scale-110 hover:bg-white/60 hover:text-slate-800 dark:bg-white/10 dark:text-slate-300 dark:hover:bg-white/20 dark:hover:text-white"
              title="Tìm bài học"
            >
              <Search className="h-4 w-4" />
            </button>

            <div className="my-1 h-px w-10 bg-slate-900/10 dark:bg-white/10" />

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
                  className={`rounded-xl p-2.5 transition-all duration-200 hover:scale-110 hover:shadow-lg ${
                    hasActiveTopic
                      ? "bg-white shadow-lg"
                      : "bg-white/30 hover:bg-white/60 dark:bg-white/10 dark:hover:bg-white/20"
                  }`}
                  title={`${cleanChapter} (${topicList.length} bài)`}
                >
                  <Folder className={`h-4 w-4 ${accent.textDark}`} />
                </button>
              );
            })}

            {/* Logo SINO gần đáy (như video mẫu) */}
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
            {/* Chọn môn học — bấm tiêu đề để thu gọn / mở rộng lưới môn (08/12/2026).
                Mặc định mở rộng như trước; trạng thái chỉ lưu trong phiên. */}
            <div className="relative pb-2 pl-3 pr-10 pt-3">
              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  setSubjectsCollapsed((v) => !v);
                }}
                className="mb-1.5 flex w-full items-center justify-between px-1 text-[11px] font-bold uppercase tracking-wider text-violet-600/80 transition hover:text-violet-600 dark:text-violet-300/80 dark:hover:text-violet-300"
                title={subjectsCollapsed ? "Mở rộng chọn môn học" : "Thu gọn chọn môn học"}
                aria-expanded={!subjectsCollapsed}
              >
                <span>Chọn môn học</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    subjectsCollapsed ? "-rotate-90" : ""
                  }`}
                />
              </button>
              {!subjectsCollapsed && (
              <div className="grid grid-cols-4 gap-1.5">
                {subjects.map((subj) => {
                  const isSelected = subj.id === selectedSubjectId;
              const subjDisplay = getSubjectDisplay(subj);
                  return (
                    <button
                      key={subj.id}
                      onClick={() => {
                        soundManager.playClick();
                        onSelectSubject(subj.id);
                      }}
                      className={`group flex flex-col items-center justify-center gap-1 rounded-xl border px-1 py-2 text-[11px] font-semibold transition-all duration-200 ${
                        isSelected
                          ? "border-violet-400/50 bg-violet-100 text-violet-800 shadow-[0_0_12px_rgba(167,139,250,0.3)] dark:border-violet-300/40 dark:bg-violet-500/25 dark:text-violet-100"
                          : "border-slate-200 bg-white/60 text-slate-600 hover:-translate-y-0.5 hover:bg-white hover:text-slate-900 hover:shadow-[0_6px_16px_rgba(139,92,246,0.25)] dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                      }`}
                    >
                      <subjDisplay.Icon
                        className={`h-4 w-4 transition-transform group-hover:scale-110 ${subjDisplay.color}`}
                      />
                      <span className="w-full truncate text-center leading-tight">
                        {subjDisplay.short}
                      </span>
                    </button>
                  );
                })}
              </div>
              )}
            </div>

            {/* Ô tìm kiếm */}
            <div className="relative pb-2 pl-3 pr-10">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm bài học, chủ đề..."
                  className="w-full rounded-xl border border-slate-200 bg-white/70 py-1.5 pl-8 pr-7 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-violet-400 hover:border-violet-300/60 dark:border-white/10 dark:bg-black/30 dark:text-slate-100 dark:placeholder:text-slate-500 dark:hover:border-violet-400/50"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>

            {/* Tiêu đề danh sách bài học + Mở tất cả / Thu gọn */}
            <div className="relative flex items-center justify-between border-t border-slate-200/70 py-1 pl-3 pr-10 text-[11px] font-semibold text-slate-500 dark:border-white/10 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                <BookOpen className="h-3.5 w-3.5 text-violet-600 dark:text-violet-300" />
                <span>Bài học ({totalTopicsCount})</span>
              </span>
              <div className="flex items-center gap-1 text-[11px]">
                <button
                  onClick={() => handleToggleAll(true)}
                  className="rounded px-1.5 py-0.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                  title="Mở rộng tất cả các chương bài học"
                >
                  Mở tất cả
                </button>
                <span className="text-slate-500">•</span>
                <button
                  onClick={() => handleToggleAll(false)}
                  className="rounded px-1.5 py-0.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                  title="Thu gọn tất cả các chương bài học"
                >
                  Thu gọn
                </button>
              </div>
            </div>

            {/* Cây bài học */}
            <div className="relative flex-1 space-y-2.5 overflow-y-auto py-1.5 pl-3 pr-10 md:pb-24">
              {Object.keys(filteredGroupedChapters).length === 0 ? (
                <div className="my-2 space-y-1 rounded-xl border border-slate-200 bg-white/60 p-4 text-center dark:border-white/10 dark:bg-white/5">
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Không tìm thấy bài học nào phù hợp với &quot;{searchQuery}&quot;.
                  </p>
                  <button
                    onClick={() => setSearchQuery("")}
                    className="text-xs font-bold text-violet-600 hover:underline dark:text-violet-300"
                  >
                    Xóa tìm kiếm
                  </button>
                </div>
              ) : (
                Object.entries(filteredGroupedChapters).map(([chapterTitle, topicList], chapterIndex) => {
                  const isExpanded = expandedChapters[chapterTitle] ?? true;
                  const hasActiveTopic = topicList.some((t) => t.id === selectedTopicId);
                  const totalChapterQuestions = topicList.reduce(
                    (acc, t) => acc + (topicCountsById[t.id]?.total ?? t.totalQuestions ?? 0),
                    0
                  );
                  const { week: chapterWeek, cleanChapter } = parseChapterInfo(chapterTitle);
                  const accent = WEEK_ACCENTS[chapterIndex % WEEK_ACCENTS.length];

                  return (
                    <div
                      key={chapterTitle}
                      className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                        hasActiveTopic
                          ? "border-violet-400/70 bg-violet-50/80 shadow-[0_0_20px_rgba(167,139,250,0.25)] dark:border-violet-400/60 dark:bg-white/[0.07]"
                          : `border-slate-200 bg-white/50 hover:bg-white/80 ${accent.hoverBorder} ${accent.hoverShadow} dark:border-white/10 dark:bg-white/[0.04] dark:hover:bg-white/[0.07]`
                      }`}
                    >
                      <button
                        onClick={() => toggleChapter(chapterTitle)}
                        className="group flex w-full items-center justify-between gap-2.5 p-3 text-left transition-all duration-200 hover:bg-slate-100/70 dark:hover:bg-white/5"
                        aria-expanded={isExpanded}
                      >
                        <div className="flex min-w-0 flex-1 items-start gap-2.5">
                          <div
                            className={`mt-0.5 flex-shrink-0 rounded-lg border border-slate-200 bg-white/70 p-1.5 transition-all duration-200 group-hover:scale-110 ${accent.hoverGlow} dark:border-white/10 dark:bg-white/5 ${
                              hasActiveTopic ? "bg-violet-100 dark:bg-violet-500/25" : ""
                            }`}
                          >
                            {isExpanded ? (
                              <FolderOpen className={`h-4 w-4 ${isDark ? accent.text : accent.textDark}`} />
                            ) : (
                              <Folder className={`h-4 w-4 ${hasActiveTopic ? (isDark ? accent.text : accent.textDark) : "text-slate-400"}`} />
                            )}
                          </div>
                          <div className="min-w-0 flex-1 space-y-1">
                            {chapterWeek && (
                              <div className="flex items-center gap-1.5">
                                <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-extrabold ${accent.badgeBg} ${isDark ? accent.badgeText : accent.badgeTextLight} ${accent.badgeBorder}`}>
                                  <Calendar className="h-3 w-3 flex-shrink-0" />
                                  <span>{chapterWeek}</span>
                                </span>
                              </div>
                            )}
                            <h3 className="break-words text-xs font-black leading-snug tracking-tight text-slate-800 dark:text-white">
                              {cleanChapter}
                            </h3>
                            <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                              <span>{topicList.length} bài học</span>
                              <span>•</span>
                              <span>{totalChapterQuestions} câu hỏi</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex-shrink-0 self-center rounded-lg border border-slate-200 bg-white/70 p-1 text-slate-500 transition-transform duration-200 group-hover:scale-110 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
                          {isExpanded ? (
                            <ChevronDown className={`h-3.5 w-3.5 ${hasActiveTopic ? (isDark ? accent.text : accent.textDark) : "text-slate-500 dark:text-slate-300"}`} />
                          ) : (
                            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                          )}
                        </div>
                      </button>

                      {isExpanded && (
                        <div className="border-t border-slate-200/70 bg-slate-100/60 p-2.5 pt-2 dark:border-white/10 dark:bg-black/20">
                          <div className="relative ml-2 space-y-2 border-l-2 border-slate-300 py-0.5 pl-3.5 dark:border-white/10">
                            {topicList.map((topic) => {
                              const isCurrent = topic.id === selectedTopicId;
                              const { week: topicWeek, cleanName } = parseTopicInfo(topic.name);
                              const examCount = examCountByTopic[topic.id] || 0;

                              return (
                                <div key={topic.id} className="group relative">
                                  <span
                                    className={`absolute -left-[14px] top-4 h-0.5 w-2.5 transition-colors ${
                                      isCurrent ? accent.treeLine : `bg-slate-300 dark:bg-white/20 ${accent.hoverLine}`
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
                                    className={`flex w-full items-start justify-between gap-2 rounded-xl p-2.5 text-left transition-all duration-200 ${
                                      isCurrent
                                        ? `${accent.activeBg} ${isDark ? accent.activeText : accent.activeTextLight} font-bold shadow-inner ${accent.activeBorder}`
                                        : `border border-transparent bg-white/50 text-slate-600 hover:-translate-y-0.5 hover:text-slate-900 ${accent.hoverBg} ${accent.hoverBorder} ${accent.hoverShadow} dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/[0.08] dark:hover:text-white`
                                    }`}
                                  >
                                    <div className="min-w-0 flex-1 space-y-1.5">
                                      <p className="break-words text-xs font-bold leading-snug">
                                        {cleanName}
                                      </p>
                                      <div className="flex flex-wrap items-center gap-1.5">
                                        {topicWeek && topicWeek !== chapterWeek && (
                                          <span className={`inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[10px] font-extrabold ${accent.badgeBg} ${isDark ? accent.badgeText : accent.badgeTextLight} ${accent.badgeBorder}`}>
                                            <Calendar className="h-2.5 w-2.5" />
                                            <span>{topicWeek}</span>
                                          </span>
                                        )}
                                        {topic.hasTheory && (
                                          <span className="inline-flex items-center gap-1 rounded border border-amber-300/30 bg-amber-400/15 px-1.5 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-200">
                                            <BookOpen className="h-2.5 w-2.5 text-amber-600 dark:text-amber-300" />
                                            <span>Lý thuyết</span>
                                          </span>
                                        )}
                                        <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                                          {(() => {
                                            const c = topicCountsById[topic.id];
                                            const total = c?.total ?? topic.totalQuestions ?? 0;
                                            if (c && c.exam > 0 && c.practice > 0) {
                                              // Tổng = Luyện tập + Thử sức, ghi rõ để
                                              // không hiểu nhầm cộng dồn (12/12/2026).
                                              return (
                                                <span>
                                                  {total} câu{" "}
                                                  <span className="font-normal text-slate-400 dark:text-slate-500">
                                                    (Luyện {c.practice} • Thử sức {c.exam})
                                                  </span>
                                                </span>
                                              );
                                            }
                                            if (c && c.mc > 0 && c.tf > 0) {
                                              return (
                                                <span>
                                                  {total} câu{" "}
                                                  <span className="font-normal text-slate-400 dark:text-slate-500">
                                                    ({c.mc} TN • {c.tf} Đ/S)
                                                  </span>
                                                </span>
                                              );
                                            }
                                            return <span>{total} câu hỏi</span>;
                                          })()}
                                        </span>
                                      </div>
                                    </div>
                                    <div className="flex-shrink-0 pt-1">
                                      <ChevronRight
                                        className={`h-4 w-4 transition-transform ${
                                          isCurrent ? `${isDark ? accent.text : accent.textDark} translate-x-0.5` : `text-slate-500 group-hover:translate-x-1 ${accent.hoverChevron}`
                                        }`}
                                      />
                                    </div>
                                  </button>
                                  {camNangForTopic(topic.id).length > 0 && onOpenCamNang && (
                                    <button onClick={() => { soundManager.playClick(); onOpenCamNang(topic.id); if (window.innerWidth < 768) onClose(); }}
                                      className="mt-1.5 ml-4 flex w-[calc(100%-1rem)] items-center gap-1.5 rounded-lg bg-indigo-50 px-2.5 py-1.5 text-left text-[11px] font-bold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/50 dark:text-indigo-200">
                                      <span>📖 Cẩm nang: {camNangForTopic(topic.id).map(x => `Phần ${x.id}`).join(", ")}</span>
                                    </button>
                                  )}
                                  {/* Dòng con "Thử sức": chỉ hiện khi topic có câu đề thi thật — bấm vào mở thẳng tab Thử sức */}
                                  {examCount > 0 && (
                                    <button
                                      onClick={() => {
                                        soundManager.playClick();
                                        onSelectTopic(topic.id, "exam");
                                        if (typeof window !== "undefined" && window.innerWidth < 768) {
                                          onClose();
                                        }
                                      }}
                                      className={`mt-1.5 ml-4 flex w-[calc(100%-1rem)] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-left text-[11px] font-bold transition-all duration-200 ${
                                        isCurrent && activePracticeSource === "exam"
                                          ? "border-l-4 border-amber-400 bg-amber-400/20 text-amber-800 shadow-inner dark:bg-amber-400/15 dark:text-amber-200"
                                          : "bg-white/40 text-amber-700 hover:bg-amber-400/10 hover:text-amber-800 dark:bg-white/[0.03] dark:text-amber-300 dark:hover:bg-amber-400/10 dark:hover:text-amber-200"
                                      }`}
                                      title={`Thử sức với câu hỏi đề thi chính thức tốt nghiệp THPT (${examCount} câu)`}
                                    >
                                      <Award className="h-3.5 w-3.5 flex-shrink-0 text-amber-500 dark:text-amber-300" />
                                      <span>Thử sức</span>
                                      <span className="font-medium text-amber-600/80 dark:text-amber-300/80">
                                        ({examCount} câu)
                                      </span>
                                    </button>
                                  )}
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

          </motion.div>
        )}

      </motion.aside>
    </>
  );
};
