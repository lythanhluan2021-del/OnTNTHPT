"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { User } from "@/types";

interface LoginResult {
  success: boolean;
  message: string;
  /** Tài khoản phải đổi mật khẩu trước khi được cấp phiên (UI hiện form đổi). */
  mustChangePassword?: boolean;
  userId?: string;
}

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  /** Nhân viên quản trị (admin hoặc giáo viên) — giữ tên cũ cho các màn hiện có. */
  isAdmin: boolean;
  /** Admin toàn quyền (thầy). */
  isFullAdmin: boolean;
  /** Giáo viên: chỉ quản lý HS trường mình (phân quyền theo trường). */
  isTeacher: boolean;
  isAuthLoading: boolean;
  isLoginModalOpen: boolean;
  openLoginModal: () => void;
  closeLoginModal: () => void;
  login: (username: string, password: string, rememberMe?: boolean) => Promise<LoginResult>;
  /** Đăng nhập Google bằng ID token (credential) từ Google Identity Services. */
  loginWithGoogle: (data: { credential: string }) => Promise<{
    success: boolean;
    message: string;
  }>;
  changePassword: (
    userId: string,
    currentPassword: string,
    newPassword: string
  ) => Promise<{ success: boolean; message: string }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Khôi phục phiên đăng nhập từ cookie httpOnly qua GET /api/auth/me.
  // KHÔNG còn đọc/ghi localStorage/sessionStorage: user không còn được tin
  // khi tự khai mình là ai; máy chủ xác thực bằng token trong cookie.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/auth/me", { credentials: "same-origin" });
        if (cancelled) return;
        if (res.ok) {
          const data = await res.json();
          if (data?.success && data.user) {
            setUser(data.user);
            // Ghi nhận lần mở app này như một lần đăng nhập (chỉ khi lần ghi
            // trước đã quá 5 phút): phiên khôi phục không gọi /api/auth/login
            // nên nếu không ping, trang Quản trị mãi chỉ thấy mốc đăng nhập
            // đầu tiên của học sinh dù em vẫn vào học mỗi ngày.
            try {
              const lastSeen = data.user.lastLoginAt || 0;
              if (Date.now() - lastSeen > 5 * 60 * 1000) {
                fetch("/api/auth/ping", { method: "POST", credentials: "same-origin" }).catch(
                  () => {}
                );
              }
            } catch {
              // Bỏ qua lặng lẽ: ping chỉ để cập nhật mốc thời gian, không chặn học sinh
            }
          }
        }
      } catch {
        // Chưa đăng nhập hoặc mất mạng: ở trạng thái khách, không chặn học sinh
      } finally {
        if (!cancelled) setIsAuthLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Nhịp heartbeat hiện diện thật (việc 21, 07/12/2026): khi đã đăng nhập,
  // gửi POST /api/auth/heartbeat mỗi 60s — CHỈ khi tab đang hiển thị
  // (document.visibilityState === "visible"; tab ẩn thì nhịp đó bỏ qua để
  // tiết kiệm, key presence TTL 180s tự hết hạn sau ~3 phút). Lỗi nuốt lặng,
  // không hiện gì cho HS. Nhịp cuối khi rời/đóng trang gửi bằng
  // navigator.sendBeacon ở sự kiện pagehide để kịp ghi trước khi tab đóng.
  // KHÔNG động vào ping lúc mở app (giữ nguyên ở effect khôi phục phiên trên).
  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    // Tuần 24–25: nếu đang làm đề thi thử thì nhịp tim kèm theo đề đang làm
    // (đọc từ localStorage do MockExamView lưu) để thầy giám sát trực tiếp.
    // Không có đề đang làm thì nhịp như cũ (không body).
    const readActiveExam = (): {
      paperId: string;
      examId: string;
      startedAt: number;
      deadline: number;
      tabSwitchCount: number;
      answeredCount: number;
      totalQuestions: number;
      visible: boolean;
    } | null => {
      try {
        const raw = localStorage.getItem("thpt_mock_exam_active");
        if (!raw) return null;
        const exam = JSON.parse(raw);
        if (!exam?.paperId || !exam?.id) return null;
        const dlRaw = localStorage.getItem(`thpt_mock_exam_deadline_${exam.id}`);
        const dl = dlRaw ? JSON.parse(dlRaw) : null;
        if (!dl || typeof dl.deadline !== "number" || dl.deadline <= Date.now()) return null;
        const switches = parseInt(
          localStorage.getItem(`thpt_mock_exam_tabswitches_${exam.id}`) || "0",
          10
        );
        // Tiến độ câu cho bảng giám thị mức 1: đếm câu đã trả lời từ
        // đáp án lưu local (MC có chọn, Đ/S có chọn ít nhất 1 ý, SA có nhập).
        let answeredCount = 0;
        try {
          const ans = JSON.parse(
            localStorage.getItem(`thpt_mock_exam_answers_${exam.id}`) || "{}"
          );
          answeredCount += Object.keys(ans.mcAnswers || {}).length;
          answeredCount += Object.values(ans.tfAnswers || {}).filter(
            (v: any) => v && Object.keys(v).length > 0
          ).length;
          answeredCount += Object.values(ans.saAnswers || {}).filter(
            (v: any) => typeof v === "string" && v.trim().length > 0
          ).length;
        } catch {
          // Bỏ qua: tiến độ là best-effort
        }
        return {
          paperId: exam.paperId,
          examId: exam.id,
          startedAt: typeof dl.startTime === "number" ? dl.startTime : Date.now(),
          deadline: dl.deadline,
          tabSwitchCount: Number.isFinite(switches) && switches > 0 ? switches : 0,
          answeredCount,
          totalQuestions:
            Array.isArray(exam.questions) && exam.questions.length > 0
              ? exam.questions.length
              : 28,
          visible:
            typeof document === "undefined" || document.visibilityState === "visible",
        };
      } catch {
        return null;
      }
    };
    const beat = () => {
      if (cancelled) return;
      const activeExam = readActiveExam();
      // Đang thi thì vẫn gửi nhịp khi tab ẩn (kèm visible=false) để giám
      // thị thấy HS rời màn hình; nhịp thường ngoài thi giữ nguyên chỉ
      // gửi khi tab hiển thị.
      if (!activeExam && typeof document !== "undefined" && document.visibilityState !== "visible") return;
      fetch("/api/auth/heartbeat", {
        method: "POST",
        credentials: "same-origin",
        ...(activeExam
          ? {
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ activeExam }),
            }
          : {}),
      }).catch(() => {});
    };
    beat(); // nhịp đầu ngay khi đăng nhập/khôi phục phiên — admin thấy online trong vài giây
    // Đang thi: nhịp 12s cho bảng giám thị mức 1; ngoài thi: 60s như cũ.
    // Kiểm tra mỗi 12s, nhịp thường tự bỏ qua nếu chưa đủ 60s từ nhịp trước.
    let lastBeatAt = Date.now();
    const timer = setInterval(() => {
      const inExam = Boolean(readActiveExam());
      if (!inExam && Date.now() - lastBeatAt < 60_000) return;
      lastBeatAt = Date.now();
      beat();
    }, 12_000);
    const onPageHide = () => {
      try {
        if (typeof navigator !== "undefined" && navigator.sendBeacon) {
          const activeExam = readActiveExam();
          if (activeExam) {
            navigator.sendBeacon(
              "/api/auth/heartbeat",
              new Blob([JSON.stringify({ activeExam })], { type: "application/json" })
            );
          } else {
            navigator.sendBeacon("/api/auth/heartbeat");
          }
        }
      } catch {
        // Bỏ qua lặng lẽ: nhịp cuối là best-effort
      }
    };
    window.addEventListener("pagehide", onPageHide);
    return () => {
      cancelled = true;
      clearInterval(timer);
      window.removeEventListener("pagehide", onPageHide);
    };
  }, [user]);

  const login = async (
    username: string,
    password: string,
    rememberMe: boolean = true
  ): Promise<LoginResult> => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ username, password, rememberMe }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        return { success: false, message: data.message || "Đăng nhập thất bại." };
      }

      // Tài khoản bắt buộc đổi mật khẩu: chưa có phiên, KHÔNG set user —
      // UI dùng userId để hiện form đổi mật khẩu.
      if (data.mustChangePassword) {
        return {
          success: false,
          mustChangePassword: true,
          userId: data.userId,
          message: data.message || "Vui lòng đổi mật khẩu trước khi tiếp tục.",
        };
      }

      setUser(data.user);
      setIsLoginModalOpen(false);
      return { success: true, message: data.message || "Đăng nhập thành công!" };
    } catch (error: any) {
      return { success: false, message: "Lỗi kết nối máy chủ: " + error.message };
    }
  };

  // Đăng nhập Google: chỉ gửi ID token (credential) về máy chủ để verify.
  // KHÔNG gửi email/họ tên thô do client tự khai (lỗ hổng cũ ở GĐ1).
  const loginWithGoogle = async (data: { credential: string }): Promise<{
    success: boolean;
    message: string;
  }> => {
    try {
      const res = await fetch("/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ credential: data.credential }),
      });

      const resData = await res.json();
      if (!res.ok || !resData.success) {
        return { success: false, message: resData.message || "Đăng nhập Google thất bại." };
      }

      // Phiên Google do route /api/auth/google cấp bằng cookie httpOnly;
      // client chỉ nhận user từ response, không lưu gì vào storage.
      setUser(resData.user);
      setIsLoginModalOpen(false);
      return { success: true, message: resData.message || "Đăng nhập thành công!" };
    } catch (error: any) {
      return { success: false, message: "Lỗi kết nối máy chủ: " + error.message };
    }
  };

  const changePassword = async (
    userId: string,
    currentPassword: string,
    newPassword: string
  ): Promise<{ success: boolean; message: string }> => {
    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ userId, currentPassword, newPassword }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        return { success: false, message: data.message || "Đổi mật khẩu thất bại." };
      }

      // Route đổi mật khẩu cấp phiên mới bằng cookie; client chỉ cập nhật user.
      if (data.user) setUser(data.user);
      return { success: true, message: data.message || "Đổi mật khẩu thành công!" };
    } catch (error: any) {
      return { success: false, message: "Lỗi kết nối máy chủ: " + error.message };
    }
  };

  const logout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" });
    } catch {
      // Mất mạng vẫn đăng xuất ở phía client: cookie sẽ hết hạn theo máy chủ.
    } finally {
      setUser(null);
    }
  };

  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);

  const isLoggedIn = !!user;
  const isAdmin = user?.role === "admin" || user?.role === "teacher";
  const isFullAdmin = user?.role === "admin";
  const isTeacher = user?.role === "teacher";

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn,
        isAdmin,
        isFullAdmin,
        isTeacher,
        isAuthLoading,
        isLoginModalOpen,
        openLoginModal,
        closeLoginModal,
        login,
        loginWithGoogle,
        changePassword,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth phải được sử dụng bên trong AuthProvider");
  }
  return context;
}
