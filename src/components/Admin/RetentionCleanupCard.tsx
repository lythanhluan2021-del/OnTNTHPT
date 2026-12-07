"use client";

import React, { useState } from "react";
import { Database, Eye, Trash2 } from "lucide-react";
import { soundManager } from "@/lib/audioEffects";

/**
 * N14 — Thẻ "Chính sách lưu trữ bài làm" trong trang quản trị.
 * Quy định: bài làm được giữ trong suốt năm học và tối đa 12 tháng kể từ
 * lần làm bài cuối; sau thời hạn này admin có thể dọn. Công cụ CHỈ chạy
 * khi admin bấm xác nhận — không có job tự động, không tự xóa khi deploy.
 * Luồng 2 bước: (1) xem trước số bài sẽ xóa → (2) xác nhận mới xóa.
 */
export const RetentionCleanupCard: React.FC = () => {
  const [months, setMonths] = useState(12);
  const [preview, setPreview] = useState<{
    oldCount: number;
    totalAttempts: number;
    cutoff: number;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | "">("");

  const handlePreview = async () => {
    soundManager.playClick();
    setLoading(true);
    setMessage("");
    setMessageType("");
    try {
      const res = await fetch(`/api/admin/attempts/cleanup?months=${months}`, {
        credentials: "same-origin",
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Không xem trước được.");
      }
      setPreview({
        oldCount: data.oldCount,
        totalAttempts: data.totalAttempts,
        cutoff: data.cutoff,
      });
    } catch (err: any) {
      soundManager.playError();
      setMessage("Lỗi: " + err.message);
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!preview || preview.oldCount === 0) return;
    const confirmed = confirm(
      `⚠️ XÓA BÀI LÀM CŨ:\n\nSẽ xóa VĨNH VIỄN ${preview.oldCount} bài làm cũ hơn ${months} tháng (trước ${new Date(
        preview.cutoff
      ).toLocaleDateString("vi-VN")}).\n\nBài làm trong ${months} tháng gần nhất được giữ nguyên.\n\nBấm OK để xác nhận xóa.`
    );
    if (!confirmed) return;
    soundManager.playClick();
    setLoading(true);
    setMessage("");
    setMessageType("");
    try {
      const res = await fetch("/api/admin/attempts/cleanup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ months, confirmText: "XOA" }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Không xóa được bài làm cũ.");
      }
      soundManager.playSuccess();
      setMessage(data.message + ` Còn lại ${data.remainingCount} bài làm.`);
      setMessageType("success");
      setPreview(null);
    } catch (err: any) {
      soundManager.playError();
      setMessage("Lỗi: " + err.message);
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-neu bg-[#e6ecf5] shadow-neu-flat p-4 space-y-3">
      <div className="flex items-center gap-2">
        <Database className="w-4 h-4 text-blue-700" />
        <h3 className="text-sm font-extrabold text-slate-800">
          Chính sách lưu trữ bài làm
        </h3>
      </div>
      <p className="text-xs leading-relaxed text-slate-600">
        Bài làm được giữ trong suốt năm học và tối đa{" "}
        <b className="text-slate-800">12 tháng</b> kể từ lần làm bài cuối. Sau
        thời hạn này, quản trị viên có thể dọn các bài làm cũ. Việc dọn chỉ
        chạy khi bấm xác nhận ở đây — hệ thống không tự xóa.
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <label className="text-xs font-bold text-slate-700">
          Xóa bài làm cũ hơn
        </label>
        <input
          type="number"
          min={1}
          max={36}
          value={months}
          onChange={(e) =>
            setMonths(
              Math.min(36, Math.max(1, Number(e.target.value) || 12))
            )
          }
          className="w-16 px-2 py-1.5 rounded-lg border border-slate-300 bg-white text-sm font-bold text-slate-800 text-center outline-none"
        />
        <span className="text-xs font-bold text-slate-700">tháng</span>
        <button
          onClick={handlePreview}
          disabled={loading}
          className="px-3 py-2 rounded-neu-sm bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-neu-flat flex items-center gap-1.5 disabled:opacity-50"
        >
          <Eye className="w-3.5 h-3.5" />
          {loading ? "Đang kiểm tra…" : "Xem trước số bài sẽ xóa"}
        </button>
        {preview && preview.oldCount > 0 && (
          <button
            onClick={handleDelete}
            disabled={loading}
            className="px-3 py-2 rounded-neu-sm bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-neu-flat flex items-center gap-1.5 disabled:opacity-50"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Xóa {preview.oldCount} bài làm cũ
          </button>
        )}
      </div>
      {preview && (
        <p className="text-xs font-bold text-slate-700">
          {preview.oldCount === 0
            ? `Không có bài làm nào cũ hơn ${months} tháng (tổng ${preview.totalAttempts} bài làm).`
            : `Sẽ xóa ${preview.oldCount} bài làm cũ hơn ${months} tháng trên tổng ${preview.totalAttempts} bài làm. Bấm “Xóa ${preview.oldCount} bài làm cũ” để xác nhận.`}
        </p>
      )}
      {message && (
        <p
          className={`text-xs font-bold ${
            messageType === "success" ? "text-emerald-700" : "text-rose-600"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
};
