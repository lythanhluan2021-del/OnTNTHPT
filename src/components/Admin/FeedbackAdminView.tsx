"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Flag, RefreshCw, CheckCircle2, RotateCcw, Loader2 } from "lucide-react";
import { soundManager } from "@/lib/audioEffects";
import type { FeedbackEntry, FeedbackType } from "@/lib/feedbackStore";

const TYPE_LABELS: Record<FeedbackType, string> = {
  wrong_answer: "Sai đáp án",
  wrong_question: "Sai đề",
  image_error: "Hình lỗi",
  other: "Khác",
};

type Filter = "pending" | "handled" | "all";

/**
 * Trang quản trị góp ý / cờ đỏ báo lỗi câu hỏi (phương án D mốc 3).
 * Muse rà tự động 2 lần/ngày và đánh dấu đã xử lý kèm ghi chú resolution;
 * thầy xem tại đây và có thể tự đánh dấu / mở lại từng góp ý.
 */
export const FeedbackAdminView: React.FC = () => {
  const [items, setItems] = useState<FeedbackEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<Filter>("pending");
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/feedback", { cache: "no-store" });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "Chưa tải được danh sách góp ý.");
      }
      setItems(Array.isArray(data.items) ? data.items : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Chưa tải được danh sách góp ý.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const pendingCount = useMemo(() => items.filter((i) => !i.handled).length, [items]);
  const visible = useMemo(
    () =>
      items.filter((i) =>
        filter === "all" ? true : filter === "pending" ? !i.handled : i.handled
      ),
    [items, filter]
  );

  const toggleHandled = async (item: FeedbackEntry) => {
    soundManager.playClick();
    setBusyId(item.id);
    try {
      const res = await fetch("/api/feedback", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, handled: !item.handled }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) throw new Error(data?.message || "Chưa cập nhật được.");
      setItems((prev) =>
        prev.map((i) =>
          i.id === item.id
            ? { ...i, handled: !item.handled, handledAt: !item.handled ? Date.now() : undefined }
            : i
        )
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Chưa cập nhật được.");
    } finally {
      setBusyId(null);
    }
  };

  const formatTime = (ts: number) =>
    new Intl.DateTimeFormat("vi-VN", {
      timeZone: "Asia/Ho_Chi_Minh",
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(ts));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-800 dark:text-slate-100">
            <Flag className="w-4.5 h-4.5 text-rose-500" />
            Góp ý / Cờ đỏ báo lỗi câu hỏi
            {pendingCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white text-[11px] font-black">
                {pendingCount} chưa xử lý
              </span>
            )}
          </h2>
          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
            Học sinh bấm 🚩 khi luyện tập. Muse rà tự động 2 lần/ngày, sửa lỗi rõ
            ràng và ghi chú cách xử lý; câu mâu thuẫn sẽ chờ thầy quyết.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            soundManager.playClick();
            load();
          }}
          className="px-3.5 py-2 rounded-full bg-white/70 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold shadow-neu-flat-xs flex items-center gap-1.5 cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          Làm mới
        </button>
      </div>

      <div className="flex items-center gap-1.5">
        {(
          [
            ["pending", `Chưa xử lý (${pendingCount})`],
            ["handled", `Đã xử lý (${items.length - pendingCount})`],
            ["all", `Tất cả (${items.length})`],
          ] as [Filter, string][]
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => {
              soundManager.playClick();
              setFilter(value);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
              filter === value
                ? "bg-blue-600 text-white shadow-neu-blue"
                : "bg-white/60 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {error && (
        <p className="text-xs font-semibold text-rose-700 dark:text-rose-300">{error}</p>
      )}

      {loading ? (
        <div className="py-10 text-center text-slate-500 dark:text-slate-400 text-sm flex items-center justify-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin" /> Đang tải góp ý...
        </div>
      ) : visible.length === 0 ? (
        <div className="py-10 text-center text-slate-500 dark:text-slate-400 text-sm">
          {filter === "pending"
            ? "Không có góp ý nào đang chờ xử lý. 🎉"
            : "Chưa có góp ý nào trong mục này."}
        </div>
      ) : (
        <div className="space-y-2.5">
          {visible.map((item) => (
            <div
              key={item.id}
              className={`rounded-2xl border px-4 py-3 shadow-neu-flat-xs ${
                item.handled
                  ? "border-white/50 dark:border-slate-800 bg-white/40 dark:bg-slate-800/40 opacity-80"
                  : "border-rose-200 dark:border-rose-800/60 bg-rose-50/70 dark:bg-rose-950/30"
              }`}
            >
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px]">
                <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white font-black">
                  {TYPE_LABELS[item.type] || item.type}
                </span>
                <span className="font-mono font-bold text-slate-700 dark:text-slate-200">
                  {item.questionId}
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  {item.subjectName ? `${item.subjectName} · ` : ""}
                  {item.topicName || item.topicId || ""}
                </span>
                <span className="ml-auto text-slate-400 dark:text-slate-500">
                  {item.username} · {formatTime(item.createdAt)}
                </span>
              </div>

              {item.note && (
                <p className="mt-1.5 text-[13px] text-slate-700 dark:text-slate-200">
                  “{item.note}”
                </p>
              )}

              {item.resolution && (
                <p className="mt-1.5 text-[12px] text-emerald-700 dark:text-emerald-300">
                  Đã xử lý: {item.resolution}
                </p>
              )}

              <div className="mt-2 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {item.handled
                    ? `Đã xử lý${item.handledAt ? ` · ${formatTime(item.handledAt)}` : ""}`
                    : "Đang chờ rà soát"}
                </span>
                <button
                  type="button"
                  disabled={busyId === item.id}
                  onClick={() => toggleHandled(item)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-60 ${
                    item.handled
                      ? "bg-white/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                      : "bg-emerald-600 text-white"
                  }`}
                >
                  {busyId === item.id ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : item.handled ? (
                    <RotateCcw className="w-3.5 h-3.5" />
                  ) : (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  )}
                  {item.handled ? "Mở lại" : "Đánh dấu đã xử lý"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
