// Tách nội dung câu hỏi thành đoạn văn bản và khối mã nguồn để hiển thị
// khối mã kiểu trình soạn thảo (VS Code) — thầy yêu cầu 11/12/2026: câu
// liên quan code / web code / SQL phải định dạng như code thật soạn từ
// Sublime Text, VS Code... giúp học sinh dễ ôn.
//
// Nguyên tắc: chỉ tách khi chắc chắn là khối code thật (>= 2 dòng code liền
// mạch, hoặc khối ``` có rào, hoặc 1 dòng HTML/SQL không thể nhầm). Code
// ngắn nằm giữa câu văn (vd nhắc tên thẻ <p>, mệnh đề WHERE) giữ nguyên
// dạng chữ như cũ. Không sửa nội dung câu hỏi, chỉ tách để hiển thị.

export type CodeLanguage = "python" | "cpp" | "html" | "css" | "sql";

export type ContentSegment =
  | { type: "text"; text: string }
  | { type: "code"; language: CodeLanguage; code: string };

const VI_DIACRITICS =
  /[àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđ]/i;

// --- Nhận diện từng dòng ---------------------------------------------------

const PY_KEYWORD_START =
  /^(import|from|def|class|for|while|if|elif|else|try|except|finally|return|print|break|continue|pass|with|assert|del|global|nonlocal|lambda|raise)\b/;
const PY_ASSIGN = /^[\w,\s]+\s*=(?!=)/;
const PY_AUG_ASSIGN = /^[A-Za-z_]\w*(\[[^\]]*\])?\s*(\+=|-=|\*=|\/=|\/\/=|%=)/;
const PY_CALL = /^[A-Za-z_]\w*\s*\(.*\)\s*:?\s*$/;

const CPP_STRONG =
  /(?:#include|using\s+namespace|\bcout\b|\bcin\b|\bendl\b|^\s*(?:int|char|float|double|void|long|short|unsigned|bool|string)\s+[A-Za-z_]\w*\s*(?:[=;,\[\(]|$)|^\s*for\s*\(\s*(?:int|char|auto)\b|^\s*while\s*\(.*\)\s*\{?\s*$|^\s*[{}]\s*$|^\s*\}\s*else\b|;\s*$)/;

const HTML_TAGS =
  "html|head|body|title|meta|link|style|script|div|span|p|a|img|ul|ol|li|table|thead|tbody|tr|td|th|form|input|button|select|option|textarea|label|h[1-6]|br|hr|strong|em|b|i|u|section|article|header|footer|nav|main|figure|figcaption|video|audio|source|iframe|dl|dt|dd";
const HTML_LINE = new RegExp(`</?(?:${HTML_TAGS})\\b[^>]*>`, "i");

const CSS_PROPERTIES =
  "color|background|background-color|font-size|font-family|font-weight|font-style|text-align|text-decoration|margin|padding|border|width|height|display|position|top|left|right|bottom|float|clear|list-style|line-height|vertical-align|overflow|visibility|opacity|cursor|content|flex|grid|gap|justify-content|align-items";
const CSS_PROP_LINE = new RegExp(`^\\s*(?:${CSS_PROPERTIES})\\s*:\\s*[^;{}]+;?\\s*$`, "i");
const CSS_SELECTOR_LINE = /^\s*[.#]?[A-Za-z][\w\-.,\s#:\[\]="']*\{\s*$/;
const CSS_RULE_ONELINE = /^\s*[.#][\w-]+\s*\{[^}]*\}\s*$/;

const SQL_START =
  /^\s*(SELECT|INSERT\s+INTO|UPDATE|DELETE\s+FROM|CREATE\s+TABLE|WITH)\b/i;
const SQL_CONT =
  /^\s*(FROM|WHERE|GROUP\s+BY|ORDER\s+BY|HAVING|INNER\s+JOIN|LEFT\s+JOIN|RIGHT\s+JOIN|FULL\s+JOIN|JOIN|ON|AND|OR|SET|VALUES|LIMIT)\b/i;

type LineKind = CodeLanguage | "blank" | "text";

function classifyLine(raw: string): LineKind {
  const t = raw.trim();
  if (!t) return "blank";

  // Dòng tiêu đề mục ("Python:", "C++:", "Đoạn chương trình ... Python:")
  // là chữ, không phải code.
  if (/^(Python|C\+\+|Đoạn chương trình.*|Chương trình (Python|C\+\+))\s*:\s*$/i.test(t)) {
    return "text";
  }

  if (SQL_START.test(t) || SQL_CONT.test(t)) return "sql";
  // Dòng HTML thật bắt đầu bằng thẻ; câu văn nhắc tên thẻ giữa câu
  // ("Cặp thẻ <title> </title> chứ...") là chữ, không phải code.
  if (t.startsWith("<") && HTML_LINE.test(t)) return "html";
  if (CSS_RULE_ONELINE.test(t) || CSS_PROP_LINE.test(t) || CSS_SELECTOR_LINE.test(t)) {
    return "css";
  }
  if (t === "}" && !VI_DIACRITICS.test(t)) return "css";

  // C++ trước Python: dòng có dấu hiệu C++ rõ (cout, int x;, { }...) thì
  // không để bộ nhận diện Python bắt nhầm thành phép gán/lời gọi hàm.
  const indent = raw.length - raw.trimStart().length;
  if (CPP_STRONG.test(t) && !PY_KEYWORD_START.test(t)) {
    // Dòng Python thụt lề kết thúc bằng ";" do lỗi đánh máy vẫn là Python.
    if (!(indent > 0 && /;\s*$/.test(t) && PY_ASSIGN.test(t))) return "cpp";
  }

  if (PY_KEYWORD_START.test(t)) return "python";
  if (PY_ASSIGN.test(t) || PY_AUG_ASSIGN.test(t)) {
    // Phép gán chứa nhiều chữ tiếng Việt có dấu + khoảng trắng dài thường
    // là câu văn ("Kết quả = ...") chứ không phải code.
    if (VI_DIACRITICS.test(t) && !/["'()\[\]]/.test(t)) return "text";
    return "python";
  }
  if (PY_CALL.test(t)) return "python";
  if (indent > 0 && /[=\(\[\.\+\-\*/%<>]/.test(t) && !VI_DIACRITICS.test(t)) {
    return "python";
  }

  return "text";
}

// Hai ngôn ngữ có gộp chung một khối được không (HTML chứa CSS trong
// <style> thì vẫn là một khối web).
function compatible(a: CodeLanguage, b: CodeLanguage): boolean {
  if (a === b) return true;
  const web = (l: CodeLanguage) => l === "html" || l === "css";
  return web(a) && web(b);
}

function blockLanguage(kinds: CodeLanguage[]): CodeLanguage {
  if (kinds.includes("html")) return "html";
  const counts = new Map<CodeLanguage, number>();
  for (const k of kinds) counts.set(k, (counts.get(k) || 0) + 1);
  let best: CodeLanguage = kinds[0];
  for (const [k, n] of counts) if (n > (counts.get(best) || 0)) best = k;
  return best;
}

// --- Tách đoạn ---------------------------------------------------------------

export function splitCodeSegments(content: string): ContentSegment[] {
  if (!content) return [{ type: "text", text: content }];

  // 1. Khối có rào ```lang ... ``` tách trước.
  const fenceParts: ContentSegment[] = [];
  const fenceRe = /```(\w*)\n?([\s\S]*?)```/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = fenceRe.exec(content)) !== null) {
    if (m.index > last) fenceParts.push({ type: "text", text: content.slice(last, m.index) });
    const langRaw = (m[1] || "").toLowerCase();
    const language: CodeLanguage =
      langRaw === "sql" ? "sql"
      : langRaw === "html" ? "html"
      : langRaw === "css" ? "css"
      : langRaw === "cpp" || langRaw === "c++" || langRaw === "c" ? "cpp"
      : "python";
    fenceParts.push({ type: "code", language, code: m[2].replace(/\n$/, "") });
    last = m.index + m[0].length;
  }
  if (last < content.length) fenceParts.push({ type: "text", text: content.slice(last) });
  if (fenceParts.length === 0) fenceParts.push({ type: "text", text: content });

  // 2. Trong từng đoạn chữ, tìm các dãy dòng code liền mạch.
  const segments: ContentSegment[] = [];
  for (const part of fenceParts) {
    if (part.type === "code") {
      segments.push(part);
      continue;
    }
    segments.push(...splitTextPart(part.text));
  }

  // Gộp các đoạn chữ kề nhau, bỏ đoạn chữ rỗng ở hai đầu khối code.
  const merged: ContentSegment[] = [];
  for (const seg of segments) {
    const prev = merged[merged.length - 1];
    if (seg.type === "text" && prev?.type === "text") {
      prev.text += seg.text;
    } else {
      merged.push(seg.type === "text" ? { ...seg } : seg);
    }
  }
  return merged.filter(
    (seg) => seg.type === "code" || seg.text.trim().length > 0 || merged.length === 1
  );
}

function splitTextPart(text: string): ContentSegment[] {
  const lines = text.split("\n");
  const kinds = lines.map(classifyLine);

  const segments: ContentSegment[] = [];
  let textBuf: string[] = [];
  const flushText = () => {
    if (textBuf.length > 0) {
      segments.push({ type: "text", text: textBuf.join("\n") });
      textBuf = [];
    }
  };

  let i = 0;
  while (i < lines.length) {
    const kind = kinds[i];
    if (kind === "text" || kind === "blank") {
      textBuf.push(lines[i]);
      i++;
      continue;
    }
    // Bắt đầu một dãy code: kéo dài qua dòng code tương thích + dòng trống
    // nằm giữa (dòng trống cuối dãy bị cắt).
    let j = i;
    const runKinds: CodeLanguage[] = [];
    let lastCode = i;
    while (j < lines.length) {
      const k = kinds[j];
      if (k === "blank") {
        j++;
        continue;
      }
      // Trong khối HTML, dòng nối chứa thẻ ở giữa dòng (vd
      // 'Họ tên: <input type="text"> <br>') vẫn thuộc khối mã.
      const htmlContinuation =
        kind === "html" && k === "text" && HTML_LINE.test(lines[j].trim());
      if (!htmlContinuation && (k === "text" || !compatible(kind, k))) break;
      runKinds.push(htmlContinuation ? "html" : (k as CodeLanguage));
      lastCode = j;
      j++;
    }
    const codeLines = lines.slice(i, lastCode + 1);
    const nonBlank = codeLines.filter((l) => l.trim()).length;
    // Chỉ khối từ 2 dòng trở lên mới thành khối code kiểu trình soạn thảo;
    // đoạn code một dòng (kể cả trong phương án) giữ dạng chữ/chip như cũ.
    if (nonBlank >= 2) {
      flushText();
      segments.push({
        type: "code",
        language: blockLanguage(runKinds),
        code: dedent(codeLines).join("\n"),
      });
      i = lastCode + 1;
    } else {
      // Một dòng code đơn lẻ giữa câu văn: giữ dạng chữ như cũ.
      textBuf.push(lines[i]);
      i++;
    }
  }
  flushText();
  return segments;
}

// Bỏ thụt lề chung của cả khối (đề gốc đôi khi lùi toàn bộ khối vào sâu).
function dedent(lines: string[]): string[] {
  const indents = lines
    .filter((l) => l.trim())
    .map((l) => l.length - l.trimStart().length);
  const min = indents.length ? Math.min(...indents) : 0;
  if (min === 0) return lines;
  return lines.map((l) => (l.trim() ? l.slice(min) : ""));
}
