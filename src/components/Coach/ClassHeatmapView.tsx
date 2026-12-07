"use client";

import React, { useEffect, useState } from "react";
import { Users, Target, Activity, AlertTriangle, Lightbulb } from "lucide-react";
import { StudentProgressSummary, AdminDashboardOverview } from "@/types";
import { buildClassHeatmap, masteryCellClass, masteryLabel } from "@/lib/coachEngine";

/**
 * Bản đồ cả lớp (chỉ admin/giáo viên): hàng là học sinh, cột là điểm kiến
 * thức, màu là mức nắm vững — dùng dữ liệu /api/admin/dashboard hiện có
 * (không thêm API mới). Kèm gợi ý dạy lại điểm yếu nhất lớp.
 */
export const ClassHeatmapView: React.FC = () => {
  const [className, setClassName] = useState<string>("all");
  const [classes, setClasses] = useState<string[]>([]);
  const [students, setStudents] = useState<StudentProgressSummary[]>([]);
  const [overview, setOverview] = useState<AdminDashboardOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    fetch(`/api/admin/dashboard?class=${encodeURIComponent(className)}&accountType=all`)
      .then(async (res) => {
        const data = await res.json();
        if (!data?.success) throw new Error(data?.message || "Không tải được dữ liệu lớp.");
        return data.data as { overview: AdminDashboardOverview; students: StudentProgressSummary[] };
      })
      .then((data) => {
        if (cancelled) return;
        setOverview(data.overview);
        setStudents(data.students || []);
        setClasses(data.overview?.classes || []);
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err?.message || "Không tải được dữ liệu lớp.");
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [className]);

  const topics = (overview?.classTopicStats || []).map((t) => ({
    topicId: t.topicId,
    topicName: t.topicName,
  }));
  const heatmap = buildClassHeatmap(students, topics, className);
  const weakestTopicName =
    topics.find((t) => t.topicId === heatmap.weakestTopicId)?.topicName || null;

  return (
    <section className="rounded-2xl border border-violet-200/70 bg-white/80 p-4 shadow-sm dark:border-violet-400/20 dark:bg-white/5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-800 dark:text-slate-100">
          <Users className="h-4 w-4 text-violet-600" />
          Bản đồ cả lớp
        </h3>
        <select
          value={className}
          onChange={(e) => setClassName(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs font-bold text-slate-700 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200"
          aria-label="Chọn lớp"
        >
          <option value="all">Tất cả các lớp</option>
          {classes.map((c) => (
            <option key={c} value={c}>
              Lớp {c}
            </option>
          ))}
        </select>
      </div>
      <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
        Hàng là học sinh, cột là điểm kiến thức, màu là mức nắm vững. Nhìn một
        cái là biết tiết sau cần dạy lại phần nào.
      </p>

      {loading && (
        <p className="mt-3 text-xs text-slate-500">Đang tải dữ liệu lớp...</p>
      )}
      {error && <p className="mt-3 text-xs font-bold text-rose-600">{error}</p>}

      {!loading && !error && (
        <>
          {/* 4 ô thống kê */}
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            <div className="rounded-xl bg-violet-50 p-3 dark:bg-violet-950/40">
              <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                Học sinh trong lớp
              </p>
              <p className="text-lg font-black text-slate-800 dark:text-slate-100">
                {heatmap.totalStudents}
              </p>
            </div>
            <div className="rounded-xl bg-violet-50 p-3 dark:bg-violet-950/40">
              <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                Điểm ước lượng trung bình
              </p>
              <p className="text-lg font-black text-slate-800 dark:text-slate-100">
                {heatmap.averageScore.toFixed(1)}
              </p>
            </div>
            <div className="rounded-xl bg-violet-50 p-3 dark:bg-violet-950/40">
              <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                Đã học trong 7 ngày qua
              </p>
              <p className="text-lg font-black text-slate-800 dark:text-slate-100">
                {heatmap.activeIn7Days}/{heatmap.totalStudents}
              </p>
            </div>
            <div className="rounded-xl bg-rose-50 p-3 dark:bg-rose-950/40">
              <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                Yếu nhất lớp
              </p>
              <p className="truncate text-sm font-black text-rose-600 dark:text-rose-400" title={weakestTopicName || ""}>
                {weakestTopicName
                  ? `${100 - (heatmap.weakestTopicAccuracy || 0)}% sai — ${weakestTopicName}`
                  : "Chưa có dữ liệu"}
              </p>
            </div>
          </div>

          {/* Bảng heatmap */}
          {heatmap.students.length === 0 ? (
            <p className="mt-3 text-xs text-slate-500">
              Lớp này chưa có học sinh nào làm bài.
            </p>
          ) : topics.length === 0 ? (
            <p className="mt-3 text-xs text-slate-500">
              Lớp chưa có dữ liệu làm bài ở môn này nên chưa vẽ được bản đồ —
              cần học sinh làm bài thêm.
            </p>
          ) : (
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200/80 dark:border-white/10">
              <table className="w-full min-w-[520px] border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/60">
                    <th className="sticky left-0 bg-slate-50 px-2 py-2 text-left font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                      Học sinh
                    </th>
                    {topics.map((t) => (
                      <th
                        key={t.topicId}
                        className="max-w-[90px] truncate px-1.5 py-2 text-center font-bold text-slate-700 dark:text-slate-200"
                        title={t.topicName}
                      >
                        {t.topicName}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {heatmap.students.map((s) => (
                    <tr key={s.studentId} className="border-t border-slate-100 dark:border-white/5">
                      <td className="sticky left-0 bg-white px-2 py-1.5 font-bold text-slate-800 dark:bg-[#1a1f26] dark:text-slate-100">
                        <span className="block max-w-[110px] truncate" title={s.fullName}>
                          {s.fullName}
                        </span>
                        <span className="text-[10px] font-medium text-slate-400">
                          {s.className} · {s.estimatedScore.toFixed(1)}đ
                        </span>
                      </td>
                      {topics.map((t) => {
                        const v = s.perTopic[t.topicId];
                        const status =
                          v === null ? "chua-co-du-lieu" : v >= 80 ? "vung" : v >= 50 ? "chua-chac" : "yeu";
                        return (
                          <td key={t.topicId} className="px-1 py-1 text-center">
                            <span
                              className={`inline-block min-w-[44px] rounded-lg px-1.5 py-1 font-bold ${masteryCellClass(status)}`}
                              title={`${t.topicName}: ${v === null ? "chưa làm" : `${v}% đúng`} (${masteryLabel(status)})`}
                            >
                              {v === null ? "—" : `${v}%`}
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                  {/* Hàng "Cả lớp" */}
                  <tr className="border-t-2 border-violet-200 bg-violet-50/60 dark:border-violet-400/30 dark:bg-violet-950/30">
                    <td className="sticky left-0 bg-violet-50 px-2 py-1.5 font-black text-violet-800 dark:bg-violet-950 dark:text-violet-200">
                      Cả lớp
                    </td>
                    {topics.map((t) => {
                      const v = heatmap.classAverage[t.topicId];
                      const status =
                        v === null ? "chua-co-du-lieu" : v >= 80 ? "vung" : v >= 50 ? "chua-chac" : "yeu";
                      return (
                        <td key={t.topicId} className="px-1 py-1 text-center">
                          <span
                            className={`inline-block min-w-[44px] rounded-lg px-1.5 py-1 font-black ring-1 ring-violet-300/60 ${masteryCellClass(status)}`}
                          >
                            {v === null ? "—" : `${v}%`}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
          <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
            Vững (từ 80%) · Chưa chắc (50–79%) · Yếu (dưới 50%) · — : chưa làm câu
            nào ở phần đó.
          </p>

          {/* Gợi ý dạy lại */}
          <div className="mt-3 space-y-2 rounded-xl bg-amber-50 p-3 dark:bg-amber-950/30">
            <h4 className="flex items-center gap-1.5 text-xs font-extrabold text-amber-800 dark:text-amber-300">
              <Lightbulb className="h-4 w-4" />
              Gợi ý dạy lại trên lớp
            </h4>
            {weakestTopicName && heatmap.weakestTopicAccuracy !== null ? (
              <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                <strong>{weakestTopicName}: {100 - heatmap.weakestTopicAccuracy}% cả lớp làm sai</strong>{" "}
                — điểm yếu chung nhất của lớp. Gợi ý mở đầu tiết sau bằng một câu
                hỏi gợi mở ở phần này trước khi dạy tiếp, rồi cho cả lớp làm lại 5
                câu ngắn ở phần đó.
              </p>
            ) : (
              <p className="text-xs text-slate-500">
                Chưa đủ dữ liệu để gợi ý — cần học sinh làm bài thêm.
              </p>
            )}
            {heatmap.atRiskStudents.length > 0 && (
              <p className="flex items-start gap-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-rose-500" />
                <span>
                  <strong>{heatmap.atRiskStudents.length} em đang tụt lại</strong> —{" "}
                  {heatmap.atRiskStudents
                    .slice(0, 6)
                    .map((s) => s.fullName)
                    .join(", ")}
                  {heatmap.atRiskStudents.length > 6 ? "..." : ""}: quá 5 ngày chưa
                  học và điểm ước lượng dưới 5,0. Thầy/cô có thể nhắc riêng hoặc
                  giao phiên luyện ngắn 5 câu cho các em bắt nhịp lại.
                </span>
              </p>
            )}
            <p className="flex items-start gap-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              <Target className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
              <span>
                Các màn hình quản lý câu hỏi và tiến độ từng em của trang quản trị
                hiện tại vẫn giữ nguyên — bản mới chỉ thêm bản đồ này.
              </span>
            </p>
          </div>
        </>
      )}
    </section>
  );
};
