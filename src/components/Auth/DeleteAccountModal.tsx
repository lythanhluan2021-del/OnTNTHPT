"use client";

import React, { useState } from "react";
import { AlertTriangle, Trash2, X } from "lucide-react";
import { soundManager } from "@/lib/audioEffects";
import { useAuth } from "@/contexts/AuthContext";
import type { User } from "@/types";

interface DeleteAccountModalProps {
  open: boolean;
  onClose: () => void;
  user: User;
}

/**
 * N14 — Modal "Xóa tài khoản của tôi" cho học sinh tự xóa tài khoản.
 * Xác nhận 2 lớp: (1) nhập lại mật khẩu hiện tại (tài khoản chỉ đăng nhập
 * bằng Google thì bỏ trống) + (2) gõ đúng chữ "XOA". Chỉ xóa đúng tài
 * khoản trong phiên (DELETE /api/auth/me, server không nhận id từ client).
 * Xóa xong: đăng xuất ngay + tải lại trang.
 */
export const DeleteAccountModal: React.FC<DeleteAccountModalProps> = ({
  open,
  onClose,
  user,
}) => {
  const { logout } = useAuth();
  const [password, setPassword] = useState("");
  const [confirmText, setConfirmText] = useState("");
  const [error, setError] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [done, setDone] = useState(false);

  if (!open) return null;

  const isGoogleOnly = user.authProvider === "google";
  const canSubmit =
    confirmText.trim().toUpperCase() === "XOA" && !isDeleting && !done;

  const handleClose = () => {
    if (isDeleting) return;
    soundManager.playClick();
    setPassword("");
    setConfirmText("");
    setError("");
    setDone(false);
    onClose();
  };

  const handleDelete = async () => {
    if (!canSubmit) return;
    soundManager.playClick();
    setIsDeleting(true);
    setError("");
    try {
      const res = await fetch("/api/auth/me", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          currentPassword: password || undefined,
          confirmText: confirmText.trim().toUpperCase(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Không thể xóa tài khoản.");
      }
      setDone(true);
      // Máy chủ đã xóa phiên (clear cookie); đăng xuất phía client rồi
      // tải lại trang để đưa về màn hình đăng nhập.
      setTimeout(async () => {
        await logout();
        window.location.reload();
      }, 1500);
    } catch (err: any) {
      soundManager.playError();
      setError(err.message || "Lỗi khi xóa tài khoản.");
      setIsDeleting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-[#e6ecf5] shadow-neu-flat p-5 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2 text-rose-600">
            <AlertTriangle className="w-5 h-5" />
            <h2 className="text-base font-extrabold text-slate-800">
              Xóa tài khoản của tôi
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="p-1 rounded-full hover:bg-slate-200 text-slate-500"
            aria-label="Đóng"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {done ? (
          <p className="text-sm font-bold text-emerald-700">
            Đã xóa tài khoản của bạn. Đang đăng xuất…
          </p>
        ) : (
          <>
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs leading-relaxed text-rose-800">
              <p className="font-bold">
                Hành động này sẽ xóa VĨNH VIỄN tài khoản “{user.fullName}” (
                {user.username}) cùng toàn bộ bài làm của bạn. Không khôi phục
                được.
              </p>
              <p className="mt-1">
                Nếu chỉ muốn nghỉ một thời gian, hãy bấm “Đóng” và đăng xuất
                thay vì xóa tài khoản.
              </p>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700">
                Mật khẩu hiện tại{" "}
                {isGoogleOnly && (
                  <span className="font-normal text-slate-500">
                    (tài khoản đăng nhập bằng Google — bỏ trống)
                  </span>
                )}
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Nhập mật khẩu hiện tại"
                autoComplete="current-password"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-800 outline-none focus:border-rose-400"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700">
                Gõ chữ <span className="text-rose-600 font-mono">XOA</span>{" "}
                để xác nhận
              </label>
              <input
                type="text"
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                placeholder="Gõ XOA"
                autoCapitalize="characters"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-mono font-bold tracking-widest text-slate-800 outline-none focus:border-rose-400"
              />
            </div>

            {error && (
              <p className="text-xs font-bold text-rose-600">{error}</p>
            )}

            <div className="flex gap-2 pt-1">
              <button
                onClick={handleClose}
                className="flex-1 px-3 py-2.5 rounded-xl bg-white text-slate-700 font-bold text-sm shadow-neu-flat-xs hover:bg-slate-50"
              >
                Hủy — giữ tài khoản
              </button>
              <button
                onClick={handleDelete}
                disabled={!canSubmit}
                className="flex-1 px-3 py-2.5 rounded-xl bg-rose-600 text-white font-bold text-sm shadow-neu-flat-xs hover:bg-rose-700 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-1.5"
              >
                <Trash2 className="w-4 h-4" />
                {isDeleting ? "Đang xóa…" : "Xóa vĩnh viễn"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
