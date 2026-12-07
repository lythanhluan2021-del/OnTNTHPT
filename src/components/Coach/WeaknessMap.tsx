"use client";

import React from "react";
import { GraduationCap, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { WeaknessRow } from "@/types/coach";
import { masteryCellClass, masteryLabel } from "@/lib/coachEngine";

/**
 * Bản đồ điểm yếu — mức nắm vững từng điểm kiến thức (chuyên đề).
 * Ngưỡng đã duyệt: ≥80% Vững (xanh), 50–79% Chưa chắc (vàng), <50% Đang yếu
 * (đỏ), chưa có dữ liệu (xám). Chạm vào một dòng để luyện ngay phần đó.
 */
export const WeaknessMap: React.FC<{
  rows: WeaknessRow[];
  onPracticeTopic?: (topicId: string) => void;
  showAll?: boolean;
}> = ({ rows, onPracticeTopic, showAll = false }) => {
  const visible = showAll ? rows : rows.slice(0, 5);

  if (rows.length === 0) {
    return (
      <p className="text-xs text-slate-500 dark:text-slate-400">
        Chưa có chuyên đề nào trong môn này.
      </p>
    );
  }

  return (
    <div className="space-y-2">
      {visible.map((row) => {
        const pct = row.accuracy ?? 0;
        const barColor =
          row.status === "vung"
            ? "bg-[#16a34a]"
            : row.status === "chua-chac"
              ? "bg-[#e3a008]"
              : row.status === "yeu"
                ? "bg-[#dc2626]"
                : "bg-slate-300 dark:bg-slate-600";
        return (
          <button
            key={row.topicId}
            type="button"
            disabled={!onPracticeTopic}
            onClick={() => onPracticeTopic?.(row.topicId)}
            className={`w-full rounded-xl border border-slate-200/80 bg-white/70 p-3 text-left transition hover:border-violet-300 hover:shadow-sm dark:border-white/10 dark:bg-white/5 dark:hover:border-violet-400/50 ${
              onPracticeTopic ? "cursor-pointer" : "cursor-default"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="min-w-0 flex-1 truncate text-xs font-bold text-slate-800 dark:text-slate-100">
                {row.topicName}
              </span>
              <span className="flex flex-shrink-0 items-center gap-1.5">
                {row.isMastered && (
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                    <GraduationCap className="h-3 w-3" />
                    Đã tốt nghiệp
                  </span>
                )}
                {row.trend !== null && row.trend !== 0 && (
                  <span
                    className={`inline-flex items-center gap-0.5 text-[10px] font-bold ${
                      row.trend > 0 ? "text-emerald-600" : "text-rose-600"
                    }`}
                    title="So với 5 câu trước đó ở phần này"
                  >
                    {row.trend > 0 ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    {row.trend > 0 ? `+${row.trend}%` : `${row.trend}%`}
                  </span>
                )}
                {row.trend === 0 && (
                  <Minus className="h-3 w-3 text-slate-400" />
                )}
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${masteryCellClass(row.status)}`}
                >
                  {row.accuracy === null ? "—" : `${row.accuracy}%`} ·{" "}
                  {masteryLabel(row.status)}
                </span>
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-700/60">
              <div
                className={`h-full rounded-full transition-all ${barColor}`}
                style={{ width: `${pct}%` }}
              />
            </div>
            <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
              {row.answered === 0
                ? "Chưa làm câu nào ở phần này."
                : `Đã làm ${row.answered} câu · đúng ${row.correct} câu.`}
              {row.isMastered
                ? " Máy đã ngừng đưa câu ở phần này."
                : ""}
            </p>
          </button>
        );
      })}
    </div>
  );
};
