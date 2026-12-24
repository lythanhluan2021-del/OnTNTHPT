"use client";
import React, { useState } from "react";
import { camNangForTopic } from "@/data/camNang";

export function CamNangView({ topicId, topicName, onPractice15, onClose }: {
  topicId: string; topicName?: string; onPractice15: () => void; onClose: () => void;
}) {
  const parts = camNangForTopic(topicId);
  const [openId, setOpenId] = useState<number | null>(parts[0]?.id ?? null);
  return (
    <div className="animate-fade-in space-y-4">
      <div className="rounded-2xl bg-white p-4 shadow dark:bg-slate-900">
        <p className="text-xs font-bold text-amber-600">📖 CẨM NANG ÔN THI TN THPT TIN HỌC</p>
        <h2 className="mt-1 text-lg font-black">{topicName || "Chuyên đề"}</h2>
        <p className="mt-1 text-sm text-slate-500">Đọc bảng ★ trước, rồi làm ngay 15 câu. Trường THPT Nguyễn Sinh Sắc – Tổ Tin học.</p>
        <button onClick={onClose} className="mt-3 rounded-xl bg-slate-100 px-4 py-2 text-sm font-bold dark:bg-slate-800">← Quay lại luyện tập</button>
      </div>
      {parts.map((part) => (
        <section key={part.id} className="overflow-hidden rounded-2xl bg-white shadow dark:bg-slate-900">
          <button onClick={() => setOpenId(openId === part.id ? null : part.id)} className="flex w-full items-center justify-between gap-3 p-4 text-left">
            <span className="font-black">Phần {part.id}: {part.title}</span><span>{openId === part.id ? "▾" : "▸"}</span>
          </button>
          {openId === part.id && (
            <div className="space-y-3 border-t p-4 dark:border-slate-800">
              {part.blocks.map((b, i) => b.type === "text" ? (
                <p key={i} className={b.text?.startsWith("★") ? "rounded-xl bg-amber-50 p-3 font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-200" : "text-sm leading-relaxed"}>{b.text?.startsWith("★") ? "★ Điểm hay ra thi — ôn các điểm này trước:" : b.text}</p>
              ) : (
                <div key={i} className="overflow-x-auto rounded-xl border dark:border-slate-700">
                  <table className="w-full min-w-[520px] text-left text-sm">
                    <tbody>{b.rows?.map((row, ri) => { const hideCol = b.rows?.[0]?.findIndex((h) => h.includes("Bằng chứng")) ?? -1; const cells = hideCol >= 0 ? row.filter((_, ci) => ci !== hideCol) : row; return (
                      <tr key={ri} className={ri === 0 ? "bg-indigo-50 font-bold dark:bg-indigo-950" : "border-t dark:border-slate-800"}>
                        {cells.map((cell, ci) => <td key={ci} className="p-2.5 align-top">{cell}</td>)}
                      </tr>); })}
                    </tbody>
                  </table>
                </div>
              ))}
              <button onClick={onPractice15} className="w-full rounded-2xl bg-indigo-600 py-4 font-black text-white shadow">Làm ngay 15 câu chuyên đề này →</button>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
