"use client";
import React, { useEffect, useRef, useState } from "react";
import { camNangForTopic, CAM_NANG_LOADERS, type CamNangBlock, type CamNangPartData } from "@/data/camNang";
import { CAM_NANG_IMAGE_LOADERS } from "@/data/camNangImages";

// 31 infographic theo cụm kiến thức (bản không số liệu tần suất, thầy chốt 24/12/2026).
// Ảnh WebP 1080×1350 đóng gói base64 từng chunk (src/data/camNangImages), tải lười từng ảnh.
const INFOGRAPHICS: Record<number, [string, string][]> = {
  1: [["01-cau-truc-trang-web", "Cấu trúc một trang web"], ["02-the-van-ban", "Thẻ văn bản"], ["03-danh-sach-bang", "Danh sách & bảng"], ["04-lien-ket-duong-dan", "Liên kết & đường dẫn"], ["05-anh-da-phuong-tien", "Ảnh & đa phương tiện"]],
  2: [["06-bieu-mau-get-post", "Biểu mẫu & GET/POST"], ["07-kieu-o-nhap-input", "Các kiểu ô nhập"], ["08-thuoc-tinh-bay", "Thuộc tính hay bị bẫy"]],
  3: [["09-css-chu-mau-don-vi", "CSS: chữ, màu & đơn vị"], ["11-hop-bo-chon-uu-tien", "Mô hình hộp, bộ chọn & ưu tiên"]],
  4: [["10-ba-cach-chen-css", "Ba cách chèn CSS"]],
  5: [["01-cau-truc-trang-web", "Cấu trúc một trang web"], ["04-lien-ket-duong-dan", "Liên kết & đường dẫn"], ["08-thuoc-tinh-bay", "Thuộc tính hay bị bẫy"], ["09-css-chu-mau-don-vi", "CSS: chữ, màu & đơn vị"]],
  6: [["12-ai-la-gi", "AI là gì?"], ["13-cac-nhanh-ai", "Các nhánh của AI"], ["14-ung-dung-canh-bao-ai", "Ứng dụng & cảnh báo AI"]],
  7: [["15-lan-wlan-wan", "LAN, WLAN, WAN"], ["16-thiet-bi-mang", "Thiết bị mạng"], ["17-giao-thuc-ip-dns", "Giao thức, IP & DNS"], ["18-goi-tin-bang-thong-chia-se", "Gói tin, băng thông & chia sẻ"]],
  8: [["19-quyen-rieng-tu", "Quyền riêng tư"], ["20-lua-dao-bao-ve-tai-khoan", "Lừa đảo & bảo vệ tài khoản"], ["21-luat-ban-quyen-van-hoa-so", "Luật, bản quyền & văn hoá số"]],
  9: [["22-ba-nhom-nghe-cntt", "Ba nhóm nghề CNTT"], ["23-google-sites-cau-truc-trang", "Google Sites & cấu trúc trang"]],
  10: [["24-csdl-he-quan-tri", "CSDL & hệ quản trị"], ["25-bang-khoa-chinh-khoa-ngoai", "Bảng, khoá chính & khoá ngoài"], ["26-truy-van-sql", "Truy vấn SQL"]],
  11: [["27-python-kieu-du-lieu-vao-ra", "Python: kiểu dữ liệu & vào–ra"], ["28-re-nhanh-vong-lap-python", "Python: rẽ nhánh & vòng lặp"], ["29-python-ham-xau-danh-sach-dung-luong", "Python: hàm, xâu, danh sách"]],
  12: [["30-chien-thuat-lam-de-24-4", "Chiến thuật làm đề 24 + 4"], ["31-ban-do-tong-quan", "Bản đồ tổng quan"]],
};


// Gom khối nội dung theo mục đánh số / Câu mẫu / Checklist để gấp-mở trên điện thoại.
function groupBlocks(blocks: CamNangBlock[]): { title: string; blocks: CamNangBlock[] }[] {
  const groups: { title: string; blocks: CamNangBlock[] }[] = [{ title: "Giới thiệu phần", blocks: [] }];
  for (const b of blocks) {
    const t = b.type === "text" ? (b.text || "") : "";
    const head = t.match(/^(\d+\. [^\n]{3,90}|Câu mẫu \d+[^:\n]*|Checklist tự kiểm[^\n]*)/);
    if (head && groups[groups.length - 1].blocks.length > 0) {
      groups.push({ title: head[1].replace(/\s*\(tự đánh dấu.*$/, ""), blocks: [] });
      const rest = t.slice(head[1].length).replace(/^[:\n\s]+/, "");
      if (rest) groups[groups.length - 1].blocks.push({ type: "text", text: rest });
    } else groups[groups.length - 1].blocks.push(b);
  }
  return groups.filter((g) => g.blocks.length > 0);
}
function BlockView({ b }: { b: CamNangBlock }) {
  if (b.type === "table") return (
    <div className="overflow-x-auto rounded-xl border dark:border-slate-700">
      <table className="w-full min-w-[520px] text-left text-sm"><tbody>
        {b.rows?.map((row, ri) => (
          <tr key={ri} className={ri === 0 ? "bg-indigo-50 font-bold dark:bg-indigo-950" : "border-t dark:border-slate-800"}>
            {row.map((cell, ci) => <td key={ci} className="whitespace-pre-wrap p-2.5 align-top">{cell}</td>)}
          </tr>))}
      </tbody></table>
    </div>);
  const t = b.text || "";
  if (t.startsWith("⚠")) return <p className="whitespace-pre-wrap rounded-xl bg-rose-50 p-3 text-sm leading-relaxed text-rose-900 dark:bg-rose-950 dark:text-rose-100">{t}</p>;
  if (t.startsWith("☐")) return <div className="space-y-1.5">{t.split("\n").filter(Boolean).map((line, i) => <p key={i} className="rounded-lg bg-emerald-50 px-3 py-2 text-sm leading-relaxed dark:bg-emerald-950">{line}</p>)}</div>;
  return <p className="whitespace-pre-wrap text-sm leading-relaxed">{t}</p>;
}

export function CamNangView({ topicId, topicName, onPractice15, onClose }: {
  topicId: string; topicName?: string; onPractice15: () => void; onClose: () => void;
}) {
  const parts = camNangForTopic(topicId);
  const [openId, setOpenId] = useState<number | null>(parts[0]?.id ?? null);
  const [partData, setPartData] = useState<Record<number, CamNangPartData>>({});
  const [openSection, setOpenSection] = useState<string | null>(null);
  useEffect(() => {
    if (openId == null || partData[openId]) return;
    let alive = true;
    CAM_NANG_LOADERS[openId]?.().then((d) => { if (alive) setPartData((m) => ({ ...m, [openId]: d })); }).catch(() => {});
    return () => { alive = false; };
  }, [openId, partData]);
  const images = Array.from(new Map(parts.flatMap((p) => INFOGRAPHICS[p.id] || []).map((x) => [x[0], x])).values());
  const [urls, setUrls] = useState<Record<string, string>>({});
  const [lightbox, setLightbox] = useState<{ partId: number; index: number } | null>(null);
  const [scale, setScale] = useState(1);
  const touch = useRef<{ x: number; dist: number } | null>(null);
  const currentImages = lightbox ? (INFOGRAPHICS[lightbox.partId] || []) : [];
  const current = lightbox ? currentImages[lightbox.index] : null;
  const move = (d: number) => { if (!lightbox) return; setScale(1); setLightbox({ ...lightbox, index: (lightbox.index + d + currentImages.length) % currentImages.length }); };
  useEffect(() => {
    if (!lightbox) return;
    const old = document.body.style.overflow; document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setLightbox(null); if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); };
    window.addEventListener("keydown", key);
    return () => { document.body.style.overflow = old; window.removeEventListener("keydown", key); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightbox]);
  useEffect(() => {
    let alive = true;
    images.forEach(([file]) => {
      CAM_NANG_IMAGE_LOADERS[file]?.().then((url) => { if (alive) setUrls((u) => ({ ...u, [file]: url })); }).catch(() => {});
    });
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicId]);
  return (
    <div className="animate-fade-in space-y-4">
      <div className="rounded-2xl bg-white p-4 shadow dark:bg-slate-900">
        <p className="text-xs font-bold text-amber-600">📖 CẨM NANG ÔN THI TN THPT TIN HỌC</p>
        <h2 className="mt-1 text-lg font-black">{topicName || "Chuyên đề"}</h2>
        <p className="mt-1 text-sm text-slate-500">Xem hình trước, đọc bảng ★, rồi làm ngay 15 câu. Trường THPT Nguyễn Sinh Sắc – Tổ Tin học.</p>
        <button onClick={onClose} className="mt-3 rounded-xl bg-slate-100 px-4 py-2 text-sm font-bold dark:bg-slate-800">← Quay lại luyện tập</button>
      </div>
      {parts.map((part) => (
        <section key={part.id} className="overflow-hidden rounded-2xl bg-white shadow dark:bg-slate-900">
          <button onClick={() => setOpenId(openId === part.id ? null : part.id)} className="flex w-full items-center justify-between gap-3 p-4 text-left">
            <span className="font-black">Phần {part.id}: {part.title}</span><span>{openId === part.id ? "▾" : "▸"}</span>
          </button>
          {openId === part.id && (
            <div className="space-y-3 border-t p-4 dark:border-slate-800">
              {(INFOGRAPHICS[part.id] || []).length > 0 && (
                <div>
                  <p className="pb-2 text-sm font-black">🖼️ Infographic ghi nhớ <span className="font-medium text-slate-500">— vuốt ngang, chạm ảnh để xem lớn</span></p>
                  <div className="flex snap-x gap-3 overflow-x-auto pb-1">
                    {(INFOGRAPHICS[part.id] || []).map(([file, title], idx) => (
                      <button type="button" key={file} disabled={!urls[file]} onClick={(e) => { e.preventDefault(); e.stopPropagation(); setScale(1); setLightbox({ partId: part.id, index: idx }); }} className="w-[78%] max-w-[340px] shrink-0 snap-center text-left">
                        {urls[file] ? <img src={urls[file]} alt={`Infographic: ${title}`} width={1080} height={1350} loading="lazy" decoding="async" className="aspect-[4/5] w-full rounded-xl border object-cover dark:border-slate-700" /> : <span className="flex aspect-[4/5] w-full items-center justify-center rounded-xl border bg-slate-50 text-xs font-bold text-slate-400 dark:border-slate-700 dark:bg-slate-800">Đang tải hình…</span>}
                        <span className="block px-1 pt-1.5 text-center text-xs font-bold">{title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {!partData[part.id] ? <p className="py-6 text-center text-sm font-bold text-slate-400">Đang tải cẩm nang chi tiết…</p> : (<>
                <p className="rounded-xl bg-amber-50 p-3 font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-200">★ Điểm hay ra thi — ôn các điểm này trước:</p>
                <BlockView b={{ type: "table", rows: partData[part.id].starRows }} />
                {groupBlocks(partData[part.id].blocks).map((g, gi) => {
                  const key = `${part.id}-${gi}`; const open = openSection === key || (openSection === null && gi === 0);
                  return (
                    <div key={key} className="overflow-hidden rounded-xl border dark:border-slate-700">
                      <button type="button" onClick={() => setOpenSection(open ? "" : key)} className="flex w-full items-center justify-between gap-3 bg-slate-50 p-3 text-left text-sm font-black dark:bg-slate-800">
                        <span>{g.title}</span><span>{open ? "▾" : "▸"}</span>
                      </button>
                      {open && <div className="space-y-3 p-3">{g.blocks.map((b, i) => <BlockView key={i} b={b} />)}</div>}
                    </div>);
                })}
              </>)}
              <button onClick={onPractice15} className="w-full rounded-2xl bg-indigo-600 py-4 font-black text-white shadow">Làm ngay 15 câu chuyên đề này →</button>
            </div>
          )}
        </section>
      ))}
      {lightbox && current && urls[current[0]] && (
        <div role="dialog" aria-modal="true" aria-label={`Xem lớn: ${current[1]}`} className="fixed inset-0 z-[100] flex flex-col bg-black/95 p-3 text-white"
          onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, dist: e.touches.length === 2 ? Math.hypot(e.touches[0].clientX-e.touches[1].clientX, e.touches[0].clientY-e.touches[1].clientY) : 0 }; }}
          onTouchMove={(e) => { if (e.touches.length === 2 && touch.current?.dist) { const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY); setScale(Math.min(3,Math.max(1,scale*d/touch.current.dist))); touch.current.dist=d; } }}
          onTouchEnd={(e) => { if (scale === 1 && touch.current && e.changedTouches[0]) { const dx=e.changedTouches[0].clientX-touch.current.x; if (Math.abs(dx)>50) move(dx<0?1:-1); } touch.current=null; }}>
          <div className="flex items-center justify-between gap-3 py-2"><p className="font-bold">{current[1]} ({lightbox.index+1}/{currentImages.length})</p><button type="button" aria-label="Đóng ảnh" onClick={() => setLightbox(null)} className="rounded-full bg-white px-4 py-2 font-black text-black">✕ Đóng</button></div>
          <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={urls[current[0]]} alt={`Infographic: ${current[1]}`} onDoubleClick={() => setScale(scale===1?2:1)} style={{ transform: `scale(${scale})` }} className="max-h-full max-w-full touch-pan-x touch-pan-y object-contain transition-transform" />
          </div>
          <div className="flex justify-between py-3"><button type="button" onClick={() => move(-1)} className="rounded-xl bg-white/15 px-5 py-3 font-black">← Trước</button><span className="self-center text-xs">Vuốt chuyển ảnh · chụm/mở hai ngón để phóng</span><button type="button" onClick={() => move(1)} className="rounded-xl bg-white/15 px-5 py-3 font-black">Sau →</button></div>
        </div>
      )}
    </div>
  );
}
