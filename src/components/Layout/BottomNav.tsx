"use client";

import { BarChart3, BookOpen, BookOpenCheck, CalendarDays, LayoutList, Timer } from "lucide-react";
import { soundManager } from "@/lib/audioEffects";

type Tab = "practice" | "analytics" | "theory" | "ide" | "web-ide" | "sql-ide" | "today";

interface BottomNavProps {
  activeTab: Tab;
  onChangeTab: (tab: Tab) => void;
  isSidebarOpen: boolean;
  onOpenSidebar: () => void;
  onStartMockExam?: () => void;
}

/**
 * Thanh điều hướng dưới chân — hiện cả trên điện thoại (dạng thanh tràn đáy)
 * và máy tính (dạng thanh nổi ngắn ở giữa đáy màn hình).
 * 6 mục có nhãn chữ rõ ràng, nút Thi Thử nổi bật ở giữa. "Hôm nay" là tab
 * thêm của huấn luyện viên cá nhân (07/12/2026) — đặt cuối để không đổi vị
 * trí 5 mục cũ mà học sinh đã quen tay.
 * Ẩn khi đang làm bài (thanh "Kiểm Tra Đáp Án" hiện thay) — xem page.tsx.
 */
export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onChangeTab,
  isSidebarOpen,
  onOpenSidebar,
  onStartMockExam,
}) => {
  const itemClass = (active: boolean) =>
    `flex flex-col items-center gap-0.5 px-1 py-1.5 text-[10px] font-bold transition active:scale-95 ${
      active
        ? "text-blue-600 dark:text-blue-400"
        : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
    }`;

  const handleTab = (tab: Tab) => {
    soundManager.playClick();
    onChangeTab(tab);
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-300/70 bg-[#e6ecf5]/95 shadow-[0_-4px_16px_rgba(15,23,42,0.08)] backdrop-blur-md dark:border-slate-800 dark:bg-[#1a1f26]/95 md:bottom-4 md:left-1/2 md:right-auto md:w-[28rem] md:max-w-[calc(100vw-2rem)] md:-translate-x-1/2 md:rounded-2xl md:border md:border-slate-300/70 md:shadow-[0_8px_30px_rgba(15,23,42,0.15)]"
      aria-label="Điều hướng chính"
    >
      <div className="mx-auto grid max-w-md grid-cols-6 px-2 pb-[calc(0.375rem+env(safe-area-inset-bottom))] pt-1">
        {/* Bài học — mở cây bài học */}
        <button
          type="button"
          onClick={() => {
            soundManager.playClick();
            onOpenSidebar();
          }}
          className={itemClass(isSidebarOpen)}
          aria-label="Mở cây bài học"
        >
          <span className="flex h-6 items-center justify-center">
            <LayoutList className="h-5 w-5" />
          </span>
          <span>Bài học</span>
        </button>

        {/* Lý thuyết */}
        <button
          type="button"
          onClick={() => handleTab("theory")}
          className={itemClass(activeTab === "theory")}
          aria-label="Xem lý thuyết"
        >
          <span className="flex h-6 items-center justify-center">
            <BookOpen className="h-5 w-5" />
          </span>
          <span>Lý thuyết</span>
        </button>

        {/* Thi Thử — nút tròn nổi ở giữa */}
        <button
          type="button"
          onClick={() => {
            soundManager.playClick();
            onStartMockExam?.();
          }}
          className="flex flex-col items-center gap-0.5 px-1 py-1.5 text-[10px] font-bold text-blue-700 transition active:scale-95 dark:text-blue-300"
          aria-label="Bắt đầu thi thử"
        >
          <span className="flex h-6 items-center justify-center">
            <span className="-mt-6 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-neu-blue ring-4 ring-[#e6ecf5] dark:ring-[#1a1f26]">
              <Timer className="h-5 w-5" />
            </span>
          </span>
          <span>Thi Thử</span>
        </button>

        {/* Luyện tập */}
        <button
          type="button"
          onClick={() => handleTab("practice")}
          className={itemClass(activeTab === "practice")}
          aria-label="Luyện tập câu hỏi"
        >
          <span className="flex h-6 items-center justify-center">
            <BookOpenCheck className="h-5 w-5" />
          </span>
          <span>Luyện tập</span>
        </button>

        {/* Thống kê */}
        <button
          type="button"
          onClick={() => handleTab("analytics")}
          className={itemClass(activeTab === "analytics")}
          aria-label="Xem thống kê"
        >
          <span className="flex h-6 items-center justify-center">
            <BarChart3 className="h-5 w-5" />
          </span>
          <span>Thống kê</span>
        </button>

        {/* Hôm nay — huấn luyện viên cá nhân (tab thêm, 07/12/2026) */}
        <button
          type="button"
          onClick={() => handleTab("today")}
          className={itemClass(activeTab === "today")}
          aria-label="Mở trang Hôm nay của huấn luyện viên cá nhân"
        >
          <span className="relative flex h-6 items-center justify-center">
            <CalendarDays className="h-5 w-5" />
            <span className="absolute -right-1.5 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-violet-600 text-[8px] font-black text-white">
              MỚI
            </span>
          </span>
          <span>Hôm nay</span>
        </button>
      </div>
    </nav>
  );
};
