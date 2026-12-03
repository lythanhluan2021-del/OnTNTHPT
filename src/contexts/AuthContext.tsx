"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { User } from "@/types";

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  isAdmin: boolean;
  isAuthLoading: boolean;
  isLoginModalOpen: boolean;
  openLoginModal: () => void;
  closeLoginModal: () => void;
  login: (username: string, password: string, rememberMe?: boolean) => Promise<{ success: boolean; message: string }>;
  loginWithGoogle: (data: {
    email: string;
    fullName?: string;
    avatarUrl?: string;
    className?: string;
  }) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Khôi phục phiên đăng nhập từ localStorage (ghi nhớ) hoặc sessionStorage (phiên tạm)
  useEffect(() => {
    try {
      const savedUser =
        localStorage.getItem("thpt_current_user") ||
        sessionStorage.getItem("thpt_current_user");
      if (savedUser) {
        const parsed: User = JSON.parse(savedUser);
        setUser(parsed);
        // Ghi nhận lần mở app này như một lần đăng nhập (chỉ khi lần ghi trước
        // đã quá 5 phút): phiên khôi phục không gọi /api/auth/login nên nếu
        // không ping, trang Quản trị mãi chỉ thấy mốc đăng nhập đầu tiên của
        // học sinh dù em vẫn vào học mỗi ngày.
        try {
          const lastSeen = parsed.lastLoginAt || 0;
          if (parsed.id && Date.now() - lastSeen > 5 * 60 * 1000) {
            fetch("/api/auth/ping", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ userId: parsed.id }),
            }).catch(() => {});
          }
        } catch {
          // Bỏ qua lặng lẽ: ping chỉ để cập nhật mốc thời gian, không chặn học sinh
        }
      }
    } catch (e) {
      console.error("Lỗi khôi phục phiên đăng nhập:", e);
    } finally {
      setIsAuthLoading(false);
    }
  }, []);

  const login = async (username: string, password: string, rememberMe: boolean = true): Promise<{ success: boolean; message: string }> => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        return { success: false, message: data.message || "Đăng nhập thất bại." };
      }

      setUser(data.user);
      // Ghi nhớ đăng nhập: lưu lâu dài (localStorage) hoặc chỉ trong phiên (sessionStorage)
      try {
        localStorage.removeItem("thpt_current_user");
        sessionStorage.removeItem("thpt_current_user");
        const store = rememberMe ? localStorage : sessionStorage;
        store.setItem("thpt_current_user", JSON.stringify(data.user));
      } catch {
        try {
          localStorage.setItem("thpt_current_user", JSON.stringify(data.user));
        } catch {
          // Ignored
        }
      }
      setIsLoginModalOpen(false);
      return { success: true, message: data.message || "Đăng nhập thành công!" };
    } catch (error: any) {
      return { success: false, message: "Lỗi kết nối máy chủ: " + error.message };
    }
  };

  const loginWithGoogle = async (data: {
    email: string;
    fullName?: string;
    avatarUrl?: string;
    className?: string;
  }): Promise<{ success: boolean; message: string }> => {
    try {
      const res = await fetch("/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const resData = await res.json();
      if (!res.ok || !resData.success) {
        return { success: false, message: resData.message || "Đăng nhập Google thất bại." };
      }

      setUser(resData.user);
      localStorage.setItem("thpt_current_user", JSON.stringify(resData.user));
      setIsLoginModalOpen(false);
      return { success: true, message: resData.message || "Đăng nhập thành công!" };
    } catch (error: any) {
      return { success: false, message: "Lỗi kết nối máy chủ: " + error.message };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("thpt_current_user");
    sessionStorage.removeItem("thpt_current_user");
  };

  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);

  const isLoggedIn = !!user;
  const isAdmin = user?.role === "admin" || user?.role === "teacher";

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn,
        isAdmin,
        isAuthLoading,
        isLoginModalOpen,
        openLoginModal,
        closeLoginModal,
        login,
        loginWithGoogle,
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
