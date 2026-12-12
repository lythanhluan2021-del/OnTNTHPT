"use client";

import React, { useMemo, useState } from "react";
import katex from "katex";
import { splitCodeSegments } from "@/lib/codeSegments";
import { CodeBlock } from "@/components/UI/CodeBlock";

interface LatexRendererProps {
  content: string;
  className?: string;
}

export const LatexRenderer: React.FC<LatexRendererProps> = ({
  content,
  className = "",
}) => {
  const segments = useMemo(() => splitCodeSegments(content || ""), [content]);
  const hasCode = segments.some((s) => s.type === "code");
  // Câu code hai ngôn ngữ Python/C++: hiện 2 tab để học sinh chọn một
  // ngôn ngữ xem, thay vì xếp cả hai đoạn code dài phải kéo lên xuống
  // (thầy yêu cầu 12/12/2026). Hook phải đứng trước mọi return sớm,
  // nếu không chuyển câu code <-> câu thường sẽ sập trang (12/12/2026).
  const grouped = useMemo(() => groupDualCode(segments), [segments]);

  if (!hasCode) {
    return (
      <span
        className={`leading-relaxed inline-block ${className}`}
        dangerouslySetInnerHTML={{ __html: renderTextHtml(content || "") }}
      />
    );
  }

  return (
    <span className={`leading-relaxed inline-block w-full ${className}`}>
      {grouped.map((item, i) =>
        item.kind === "dual" ? (
          <DualCodeTabs key={i} blocks={item.blocks} />
        ) : item.seg.type === "code" ? (
          <CodeBlock key={i} code={item.seg.code} language={item.seg.language} />
        ) : (
          <span
            key={i}
            dangerouslySetInnerHTML={{
              __html: renderTextHtml(item.seg.text.replace(/^\n+|\n+$/g, "")),
            }}
          />
        )
      )}
    </span>
  );
};

type Seg = ReturnType<typeof splitCodeSegments>[number];
type GroupedItem =
  | { kind: "single"; seg: Seg }
  | { kind: "dual"; blocks: { language: "python" | "cpp"; code: string }[] };

const LANG_LABEL_TEXT =
  /^\s*(đoạn chương trình|chương trình|mã|viết bằng|ngôn ngữ|lập trình|tương đương|hàm|python|c\+\+|nnlt|nn\b|#|\/\/|:|\s)+$/i;

function isLangLabel(text: string): boolean {
  const t = text.trim();
  if (t.length > 90 || t.includes("?")) return false;
  if (LANG_LABEL_TEXT.test(t)) return true;
  // Nhãn dài hơn: chứa Python/C++, không phải câu hỏi, và hoặc kết thúc
  // bằng dấu hai chấm hoặc bắt đầu bằng "Đoạn chương trình"/"Hàm"
  // (nhãn thiếu dấu hai chấm và lỗi OCR vẫn nhận diện được).
  return (
    /(python|c\+\+)/i.test(t) &&
    (/:\s*$/.test(t) || /^(đoạn chương|hàm)\b/i.test(t))
  );
}

function groupDualCode(segments: Seg[]): GroupedItem[] {
  const items: GroupedItem[] = [];
  let i = 0;
  while (i < segments.length) {
    const seg = segments[i];
    if (seg.type === "code" && (seg.language === "python" || seg.language === "cpp")) {
      // Gom các khối Python/C++ kề nhau, chỉ cách nhau bởi nhãn ngôn ngữ ngắn.
      const blocks: { language: "python" | "cpp"; code: string }[] = [
        { language: seg.language, code: seg.code },
      ];
      let j = i + 1;
      while (j < segments.length) {
        const next = segments[j];
        if (
          next.type === "code" &&
          (next.language === "python" || next.language === "cpp") &&
          !blocks.some((b) => b.language === next.language)
        ) {
          blocks.push({ language: next.language, code: next.code });
          j++;
          continue;
        }
        if (
          next.type === "text" &&
          next.text.trim().length <= 80 &&
          isLangLabel(next.text)
        ) {
          j++;
          continue;
        }
        break;
      }
      if (blocks.length >= 2) {
        // Nhãn ngôn ngữ đứng ngay trước khối đầu cũng bỏ (tab đã ghi rõ).
        const prev = items[items.length - 1];
        if (
          prev?.kind === "single" &&
          prev.seg.type === "text" &&
          prev.seg.text.trim().length <= 80 &&
          isLangLabel(prev.seg.text)
        ) {
          items.pop();
        }
        items.push({ kind: "dual", blocks });
        i = j;
        continue;
      }
    }
    items.push({ kind: "single", seg });
    i++;
  }
  return items;
}

const DualCodeTabs: React.FC<{
  blocks: { language: "python" | "cpp"; code: string }[];
}> = ({ blocks }) => {
  const [active, setActive] = useState(0);
  const current = blocks[Math.min(active, blocks.length - 1)];
  return (
    <span className="block my-2">
      <span className="flex gap-1.5 mb-1.5" role="tablist" aria-label="Chọn ngôn ngữ lập trình">
        {blocks.map((b, idx) => (
          <button
            key={b.language}
            type="button"
            role="tab"
            aria-selected={idx === active}
            onClick={(e) => {
              e.stopPropagation();
              setActive(idx);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold border transition-all ${
              idx === active
                ? "bg-blue-600 text-white border-blue-600 shadow"
                : "bg-white dark:bg-white/10 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-white/20 hover:border-blue-400"
            }`}
          >
            {b.language === "python" ? "Python" : "C++"}
          </button>
        ))}
      </span>
      <CodeBlock code={current.code} language={current.language} />
    </span>
  );
};

function renderTextHtml(content: string): string {
    if (!content) return "";

    let text = content;
    const placeholders: { id: string; html: string }[] = [];

    const stash = (html: string) => {
      const id = `__RENDER_TOKEN_${placeholders.length}__`;
      placeholders.push({ id, html });
      return id;
    };

    // Nội dung bên trong thẻ định dạng/markdown phải escape trước khi chèn
    // vào HTML (chống XSS từ câu hỏi nhập ngoài: <b><img onerror=...>).
    const esc = (v: string) =>
      String(v)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

    // 1. Display math: $$ ... $$ hoặc \[ ... \]
    text = text.replace(/\$\$([\s\S]*?)\$\$/g, (_, math) => {
      try {
        return stash(
          katex.renderToString(math.trim(), {
            displayMode: true,
            throwOnError: false,
          })
        );
      } catch {
        return `$$${math}$$`;
      }
    });

    text = text.replace(/\\\[([\s\S]*?)\\\]/g, (_, math) => {
      try {
        return stash(
          katex.renderToString(math.trim(), {
            displayMode: true,
            throwOnError: false,
          })
        );
      } catch {
        return `\\[${math}\\]`;
      }
    });

    // 2. Inline math: \( ... \)
    text = text.replace(/\\\(([\s\S]*?)\\\)/g, (_, math) => {
      try {
        return stash(
          katex.renderToString(math.trim(), {
            displayMode: false,
            throwOnError: false,
          })
        );
      } catch {
        return `\\(${math}\\)`;
      }
    });

    // 3. Inline math: $ ... $ (không nhầm với ký tự tiền tệ $100 hay dấu cách)
    text = text.replace(/\$([^\$\n]+?)\$/g, (_, math) => {
      try {
        return stash(
          katex.renderToString(math.trim(), {
            displayMode: false,
            throwOnError: false,
          })
        );
      } catch {
        return `$${math}$`;
      }
    });

    // 4. Bắt thêm các công thức phân số \frac{...}{...} nếu người dùng hoặc tài liệu chưa kịp bọc $
    text = text.replace(/(\\frac\{[^{}]+\}\{[^{}]+\}(?:\s*(?:\\cdot|\\times|\*|\+|-)?\s*(?:\([^\)]+\)|[a-zA-Z0-9]+))?)/g, (match) => {
      try {
        return stash(
          katex.renderToString(match.trim(), {
            displayMode: false,
            throwOnError: false,
          })
        );
      } catch {
        return match;
      }
    });

    // 5. Bảo toàn các thẻ định dạng văn bản hợp lệ và hỗ trợ markdown: <sup>, <sub>, <b>, <strong>, **, *, `
    text = text.replace(/<sup>([\s\S]*?)<\/sup>/gi, (_, inner) => {
      return stash(`<sup class="font-semibold text-[0.8em] relative -top-1">${esc(inner)}</sup>`);
    });
    text = text.replace(/<sub>([\s\S]*?)<\/sub>/gi, (_, inner) => {
      return stash(`<sub class="font-semibold text-[0.8em] relative -bottom-1">${esc(inner)}</sub>`);
    });
    text = text.replace(/<b>([\s\S]*?)<\/b>/gi, (_, inner) => {
      return stash(`<strong class="font-bold text-slate-900 dark:text-white">${esc(inner)}</strong>`);
    });
    text = text.replace(/<strong>([\s\S]*?)<\/strong>/gi, (_, inner) => {
      return stash(`<strong class="font-bold text-slate-900 dark:text-white">${esc(inner)}</strong>`);
    });

    // 5.1 Inline code markdown: `...`
    text = text.replace(/`([^`\n]+)`/g, (_, code) => {
      return stash(`<code class="font-mono text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 px-1 py-0.5 rounded text-[0.88em] border border-blue-200 dark:border-blue-800">${esc(code)}</code>`);
    });

    // 5.2 Bold markdown: **...**
    text = text.replace(/\*\*([^*\n]+)\*\*/g, (_, inner) => {
      return stash(`<strong class="font-bold text-slate-900 dark:text-white">${esc(inner)}</strong>`);
    });

    // 5.3 Italic markdown: *...* — chỉ khi dấu * đứng tách riêng: mở sau đầu
    // chuỗi/khoảng trắng/dấu mở và đóng trước khoảng trắng/dấu đóng/cuối chuỗi.
    // Dấu * dính giữa chữ/số (phép nhân trong code, vd R*R, 3*3) KHÔNG phải
    // in nghiêng — giữ nguyên để công thức Python hiển thị đúng (PY-48, PY-49).
    // Tiêu đề tiếng Anh dạng *...* đứng riêng dòng vẫn in nghiêng như cũ.
    text = text.replace(/(?<![\p{L}\p{N}_*])\*([^*\n]+?)\*(?![\p{L}\p{N}_*])/gu, (_, inner) => {
      return stash(`<em class="italic text-slate-800 dark:text-slate-200">${esc(inner)}</em>`);
    });

    // 6. Tự động nhận diện ký hiệu số mũ dạng X^2, R^2, x^n khi không ở trong KaTeX
    text = text.replace(/([a-zA-Z0-9)\]])\^([0-9a-zA-Z+-]+)/g, (_, base, exp) => {
      return stash(`${esc(base)}<sup class="font-semibold text-[0.8em] relative -top-1">${esc(exp)}</sup>`);
    });

    // 6.5. Nhận diện ảnh markdown: ![alt](src) hoặc ảnh minh họa inline/block
    // - Ảnh đứng một mình trên dòng riêng (có \n hoặc đầu/cuối nội dung bao quanh)
    //   -> khối lớn căn giữa, xem rõ sơ đồ/biểu mẫu/giao diện.
    // - Ảnh nằm giữa câu (icon, nút lệnh...) -> ảnh nhỏ inline để không phá vỡ
    //   dòng chữ (trước đây mọi ảnh có src chứa "image"/"/chuyende" đều bị ép
    //   thành khối lớn, nên icon 51x48 ở 12E MC-24 và nút lệnh 86x32 ở 12F
    //   MC-131 hiển thị sai dạng khối giữa câu).
    // - Cả hai dạng đều có data-zoomable="true": QuestionCard bắt click vào ảnh
    //   để mở ImageZoomModal (dùng chung với ảnh lý thuyết).
    text = text.replace(
      /!\[([^\]]*)\]\(([^)]+)\)/g,
      (match, alt, src, offset, fullText) => {
        const safeAlt = String(alt || "Hình minh họa").replace(/"/g, "&quot;");
        const rawSrc = String(src || "").trim();
        // Chỉ cho ảnh nội bộ hoặc https; chặn javascript:/data: từ nội dung nhập ngoài.
        const safeSrc = (/^\//.test(rawSrc) || /^https:\/\//i.test(rawSrc)
          ? rawSrc
          : ""
        ).replace(/"/g, "&quot;");
        const before = fullText.slice(0, offset);
        const after = fullText.slice(offset + match.length);
        const standalone =
          /(^|\n)\s*$/.test(before) && /^\s*(\n|$)/.test(after);
        if (standalone) {
          return stash(
            `<span class="block my-3 text-center"><img src="${safeSrc}" alt="${safeAlt}" loading="lazy" decoding="async" data-zoomable="true" class="inline-block max-h-72 w-auto max-w-full h-auto object-contain rounded-xl border border-slate-300/80 dark:border-slate-600 shadow-md bg-white p-1 hover:shadow-lg transition-all cursor-zoom-in" /></span>`
          );
        }
        return stash(
          `<img src="${safeSrc}" alt="${safeAlt}" loading="lazy" decoding="async" data-zoomable="true" class="inline-block max-h-12 sm:max-h-14 w-auto max-w-full h-auto align-middle mx-1 rounded-md border border-slate-300/70 dark:border-slate-600 shadow-sm bg-white p-0.5 cursor-zoom-in" />`
        );
      }
    );

    // 7. Nhận diện các thẻ HTML trong Tin học 12 (ví dụ: <p>, <h1>, <a>, <img>, <table>, <html>, <head>, <title>, <form>, <input>, v.v.)
    // và các placeholder lập trình (ví dụ: <giá trị>, <điều kiện>, <tên biến>)
    text = text.replace(/<(\s*\/?[a-zA-Z\p{L}1-6!][^<>\n]*?)>/gu, (_, tagContent) => {
      const escapedTag = tagContent
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
      return stash(
        `<code class="font-mono text-blue-700 bg-white px-1.5 py-0.5 rounded text-[0.88em] font-semibold border border-blue-200 shadow-sm inline-block mx-0.5">&lt;${escapedTag}&gt;</code>`
      );
    });

    // 8. Thoát an toàn mọi ký tự < và > tự do còn lại (tránh lỗi DOM x < y, a > b)
    text = text.replace(/</g, "&lt;").replace(/>/g, "&gt;");

    // 9. Khôi phục toàn bộ các token an toàn (KaTeX, Code badge HTML, Formatting)
    for (const { id, html } of placeholders) {
      text = text.replace(id, () => html);
    }

    // 10. Chuyển ký tự xuống dòng thành <br />, giữ thụt lề đầu dòng
    // (mã Python trong đề bài cần thụt lề mới đọc đúng khối lệnh)
    text = text
      .replace(/\n( +)/g, (_, spaces: string) => "<br />" + "&nbsp;".repeat(spaces.length))
      .replace(/\n/g, "<br />");

    return text;
}
