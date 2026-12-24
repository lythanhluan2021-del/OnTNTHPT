"use client";
import React, { useEffect, useState } from "react";
import { camNangForTopic } from "@/data/camNang";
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

export function CamNangView({ topicId, topicName, onPractice15, onClose }: {
  topicId: string; topicName?: string; onPractice15: () => void; onClose: () => void;
}) {
  const parts = camNangForTopic(topicId);
  const [openId, setOpenId] = useState<number | null>(parts[0]?.id ?? null);
  const images = Array.from(new Map(parts.flatMap((p) => INFOGRAPHICS[p.id] || []).map((x) => [x[0], x])).values());
  const [urls, setUrls] = useState<Record<string, string>>({});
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
      {images.length > 0 && (
        <div className="rounded-2xl bg-white p-3 shadow dark:bg-slate-900">
          <p className="px-1 pb-2 text-sm font-black">🖼️ Infographic ghi nhớ <span className="font-medium text-slate-500">— chạm ảnh để xem lớn</span></p>
          <div className="flex snap-x gap-3 overflow-x-auto pb-1">
            {images.map(([file, title]) => (
              <a key={file} href={urls[file] || undefined} target="_blank" rel="noreferrer" className="w-[72%] max-w-[340px] shrink-0 snap-center">
                {urls[file] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={urls[file]} alt={`Infographic: ${title}`} width={1080} height={1350} loading="lazy" decoding="async" className="aspect-[4/5] w-full rounded-xl border object-cover dark:border-slate-700" />
                ) : (
                  <span className="flex aspect-[4/5] w-full items-center justify-center rounded-xl border bg-slate-50 text-xs font-bold text-slate-400 dark:border-slate-700 dark:bg-slate-800">Đang tải hình…</span>
                )}
                <span className="block px-1 pt-1.5 text-center text-xs font-bold">{title}</span>
              </a>
            ))}
          </div>
        </div>
      )}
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
