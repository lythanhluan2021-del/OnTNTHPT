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
const CSS_RULE_ONELINE = /^\s*[.#]?[A-Za-z][\w\-.,\s#:\[\]="\'*]*\{[^}]*\}\s*$/;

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

  // Khai báo kiểu / cout / return; kiểu C++ (kể cả thụt lề trong hàm).
  if (/^(int|double|float|char|bool|long|string|vector)\b.*[;{]\s*$/.test(t)) return "cpp";
  if (/^(cout|cin)\b/.test(t)) return "cpp";
  if (/^(return|break|continue)\b.*;\s*$/.test(t)) return "cpp";
  // Dòng điều khiển kiểu C++: for/while/if có ngoặc và dấu ; hoặc { —
  // phải nhận diện trước từ khóa Python cùng tên.
  if (/^(for|while|if)\s*\(/.test(t) && (/[;{]/.test(t) || /\)\s*$/.test(t)) && !/:\s*$/.test(t)) {
    return "cpp";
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

  // 2. Trong từng đoạn chữ, tách HTML dồn một dòng trước, rồi tìm các dãy
  // dòng code liền mạch trong phần chữ còn lại.
  const segments: ContentSegment[] = [];
  for (const part of fenceParts) {
    if (part.type === "code") {
      segments.push(part);
      continue;
    }
    for (const sub of extractInlineHtmlRuns(part.text)) {
      if (sub.type === "code") segments.push(sub);
      else {
        const crammed = extractCrammedCode(sub.text) || extractInlineCssSql(sub.text);
        if (crammed) segments.push(...crammed);
        else segments.push(...splitTextPart(sub.text));
      }
    }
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

// --- HTML dồn một dòng -------------------------------------------------------
//
// Đề gốc thường viết cả đoạn HTML trên một dòng giữa câu văn (vd
// "...đoạn mã này? <html> <body> <h1>Heading 1</h1> ... </html>") nên bộ
// nhận diện theo dòng bỏ sót, học sinh thấy một dãy chip thẻ khó đọc (thầy
// phản hồi 12/12/2026). Tách dãy từ 4 thẻ trở lên thành khối code và dàn
// lại dòng/thụt lề CHỈ để hiển thị — không sửa nội dung câu hỏi trong ngân
// hàng. Thẻ đơn lẻ giữa câu văn (vd phương án "thẻ <h2> không có nội
// dung") giữ dạng chip như cũ.

const HTML_TAG_RE = new RegExp(`</?(?:${HTML_TAGS})\\b[^>]*>`, "gi");
const VOID_TAGS = new Set(["br", "hr", "img", "meta", "link", "input", "source"]);

function reflowHtml(run: string): string {
  const tokens = run.match(/<[^>]+>|[^<]+/g) || [];
  const lines: string[] = [];
  let depth = 0;
  for (const raw of tokens) {
    const tok = raw.trim();
    if (!tok) continue;
    if (!tok.startsWith("<")) {
      // Nội dung CSS trong <style>: dàn từng rule một dòng.
      if (tok.includes("{") && tok.includes("}")) {
        for (const rule of tok.split("}")) {
          const r = rule.trim();
          if (r) lines.push("  ".repeat(depth) + r + " }");
        }
      } else {
        lines.push("  ".repeat(depth) + tok);
      }
      continue;
    }
    const nameMatch = /^<\/?\s*([a-zA-Z][\w-]*)/.exec(tok);
    const name = (nameMatch?.[1] || "").toLowerCase();
    const isClose = /^<\//.test(tok);
    const isVoid = VOID_TAGS.has(name) || /\/>$/.test(tok);
    if (isClose) depth = Math.max(0, depth - 1);
    lines.push("  ".repeat(depth) + tok);
    if (!isClose && !isVoid) depth++;
  }
  return lines.join("\n");
}

function extractInlineHtmlRuns(text: string): ContentSegment[] {
  // HTML đã xuống dòng sẵn thì để bộ nhận diện theo dòng xử lý cả khối,
  // tránh tách nửa chip nửa khối (câu form CLB, thầy chụp 12/12/2026).
  if (text.includes("\n")) return [{ type: "text", text }];
  const tags = [...text.matchAll(HTML_TAG_RE)];
  if (tags.length < 4) return [{ type: "text", text }];

  // Gom các thẻ gần nhau thành dãy: khoảng chữ giữa hai thẻ phải ngắn và
  // không phải câu văn tiếng Việt (không dấu, không dấu câu kết thúc).
  interface Run { start: number; end: number; count: number }
  const runs: Run[] = [];
  let cur: Run | null = null;
  for (const t of tags) {
    const start = t.index ?? 0;
    const end = start + t[0].length;
    if (!cur) {
      cur = { start, end, count: 1 };
      continue;
    }
    const gap = text.slice(cur.end, start);
    if (gap.length <= 60 && !VI_DIACRITICS.test(gap) && !/[.!?]\s/.test(gap)) {
      cur.end = end;
      cur.count++;
    } else {
      runs.push(cur);
      cur = { start, end, count: 1 };
    }
  }
  if (cur) runs.push(cur);

  const bigRuns = runs.filter((r) => r.count >= 4);
  if (bigRuns.length === 0) return [{ type: "text", text }];

  const segments: ContentSegment[] = [];
  let pos = 0;
  for (const run of bigRuns) {
    if (run.start > pos) segments.push({ type: "text", text: text.slice(pos, run.start) });
    segments.push({
      type: "code",
      language: "html",
      code: reflowHtml(text.slice(run.start, run.end)),
    });
    pos = run.end;
  }
  if (pos < text.length) segments.push({ type: "text", text: text.slice(pos) });
  return segments;
}

// --- Code Python/C++ dồn một dòng -------------------------------------------
//
// Đề hai cột Python/C++ bị bóc tách dồn thành một đoạn văn xen kẽ hai ngôn
// ngữ, hoặc đoạn Python đánh số dòng dồn một dòng (rà toàn ngân hàng
// 12/12/2026: 50 câu). Tách từng lệnh, phân loại Python/C++, dàn dòng thụt
// lề CHỈ để hiển thị — không sửa nội dung ngân hàng. Chỉ áp dụng khi chắc
// chắn: có tiêu đề Python/C++ hoặc >= 3 lệnh Python liền mạch.

const TRAILING_PROSE =
  /\s+(Phương án|Kết quả|Đáp án|Sau khi|Sau đây|Hãy|Em hãy|Một học sinh|Một số|Các ý|Khi nhập|Giá trị|Đoạn chương trình trên|Đoạn mã trên|Chương trình trên|Giả sử|Với mảng|sum nhận|Biên soạn bởi)/;

interface Stmt { lang: "python" | "cpp"; text: string }

const CPP_FORBID =
  "#include|\\bprint\\s*\\(|\\bfor\\s+\\w+\\s+in\\b|\\bdef\\s|\\s+(?:int|double|float|char|bool|long|string|vector|cout|cin|using)\\b|\\s+for\\s*\\(|\\s+if\\s*\\(|\\s+return\\b|\\s+\\w+\\s*(?:\\+=|-=|\\+\\+|--|=)(?!=)";
const CPP_STMT = new RegExp(
  "^(#include\\s*<[^>]+>|using\\s+namespace\\s+std\\s*;|(?:int|double|float|char|bool|long|string|vector\\s*<[^>]+>)\\s+(?:(?!#include|\\bprint\\s*\\(|\\bfor\\s+\\w+\\s+in\\b|\\bdef\\s)[^;{])*(?:\\{[^}]*\\}\\s*;|[;{])|cout\\b[^;]*;|cin\\b[^;]*;|for\\s*\\((?:[^()]|\\([^()]*\\))*\\)\\s*\\{?|while\\s*\\((?:[^()]|\\([^()]*\\))*\\)\\s*\\{?|if\\s*\\((?:[^()]|\\([^()]*\\))*\\)\\s*\\{?|else\\s*\\{?|return\\b(?:(?!" +
    CPP_FORBID +
    ")[^;])*;|break\\s*;|continue\\s*;|\\}|[A-Za-z_]\\w*(?:\\[[^\\]]*\\])?\\s*(?:\\+\\+|--|\\+=|-=|\\*=|\\/=|=)(?:(?!" +
    CPP_FORBID +
    ")[^;])*;|[A-Za-z_]\\w*\\.[A-Za-z_]\\w*\\s*\\([^)]*\\)\\s*;|printf\\b[^;]*;)"
);
const PY_STMT =
  /^(import\s+[\w.]+|def\s+\w+\s*\([^)]*\)\s*:|for\s+.+?:|while\s+.+?:|if\s+.+?:|elif\s+.+?:|else\s*:|print\s*\((?:[^()]|\([^()]*\))*\)|return\s+\S+(?:\s*[+\-*/%–]\s*\S+)*|break|continue|[\w,\s]+(?:\+=|-=|\*=|\/=|=)\s*(?:\[[^\]]*\]|\{[^}]*\}|"(?:[^"]*)"|'(?:[^']*)'|[^\s,]*\("[^"]*"\)[^\s,]*|[^\s,]+(?:\s*,\s*[^\s,]+)*(?:\s*(?:\*\*|\/\/|[+\-*/%<>]=?)\s*[^\s,]+)*))/;

function tokenizeCrammed(region: string): Stmt[] {
  const stmts: Stmt[] = [];
  let rest = region.trim();
  let guard = 0;
  while (rest && guard++ < 200) {
    rest = rest.replace(/^\s+/, "");
    if (!rest) break;
    // Số thứ tự dòng của bảng gốc ("1 a = ... 2 dem = ...") — bỏ qua.
    const lineNo = /^(\d{1,2})\s+(?=[A-Za-z_#}])/.exec(rest);
    if (lineNo && stmts.length >= 0 && /^(def|for|while|if|print|return|int|string|cout|#include|[A-Za-z_]\w*\s*(=|\+=))/.test(rest.slice(lineNo[0].length))) {
      rest = rest.slice(lineNo[0].length);
      continue;
    }
    const cpp = CPP_STMT.exec(rest);
    const py = PY_STMT.exec(rest);
    // Ưu tiên C++ khi lệnh có dấu hiệu C++ rõ (; << khai báo kiểu { }).
    if (cpp && (!py || /[;{]|<<|>>|#include|^(int|double|float|char|bool|long|string|vector|cout|cin|using)\b/.test(cpp[1]) || (/^(for|while|if)\s*\(/.test(cpp[1]) && !/:\s*$/.test(cpp[1])))) {
      stmts.push({ lang: "cpp", text: cpp[1].trim() });
      rest = rest.slice(cpp[1].length);
      continue;
    }
    if (py) {
      let t = py[1].trim();
      // Cắt phần thừa nếu lệnh Python nuốt cả lệnh C++ kế tiếp.
      const cut = /\s+(?=(?:(?:int|double|string|char|float|bool|long)\s+\w|cout\b|cin\b|#include|using\b))/.exec(t);
      if (cut && !/^(for|while|if|def)\b/.test(t)) t = t.slice(0, cut.index).trim();
      stmts.push({ lang: "python", text: t });
      rest = rest.slice(t.length);
      continue;
    }
    // Không nhận diện được: bỏ một từ để tránh vòng lặp vô hạn.
    const word = /^\S+\s*/.exec(rest);
    if (!word) break;
    rest = rest.slice(word[0].length);
  }
  return stmts;
}

function indentPython(stmts: string[]): string {
  const lines: string[] = [];
  let depth = 0;
  for (const s of stmts) {
    if (/^(else|elif)\b/.test(s)) depth = Math.max(0, depth - 1);
    lines.push("    ".repeat(depth) + s);
    if (/:\s*$/.test(s)) depth++;
    else if (/^(return|break|continue)\b/.test(s) && depth > 0) depth--;
  }
  return lines.join("\n");
}

function indentCpp(stmts: string[]): string {
  const lines: string[] = [];
  let depth = 0;
  for (const s of stmts) {
    if (s === "}") depth = Math.max(0, depth - 1);
    lines.push("    ".repeat(depth) + s);
    if (/\{\s*$/.test(s)) depth++;
  }
  return lines.join("\n");
}

function extractCrammedCode(text: string): ContentSegment[] | null {
  const hasDualHeader =
    (/python/i.test(text) && /C\+\+/.test(text)) ||
    ((text.match(/C\+\+/g) || []).length >= 2 && /\bcout\b|\bint\s+\w+\s*=/.test(text));
  const pyMarkers = (text.match(/\b(def|for|while|if|print|return)\b/g) || []).length;
  if (!hasDualHeader && pyMarkers < 2) return null;
  if (text.includes("\n")) return null; // đã có dòng riêng thì để bộ theo dòng xử lý

  // Điểm bắt đầu code: sau lần nhắc tiêu đề ngôn ngữ cuối cùng ở đầu đề,
  // hoặc lệnh đầu tiên nếu không có tiêu đề kép.
  const headerRe = /(Python|C\+\+|Pytho|NNLT C\+\+|NN C\+\+)\s*:?\s*/g;
  let hm: RegExpExecArray | null;
  let lastHeaderEnd = -1;
  while ((hm = headerRe.exec(text)) !== null) {
    if (hm.index > text.length * 0.6) break;
    lastHeaderEnd = hm.index + hm[0].length;
  }
  const codeStartRe =
    /(?:^|\s)(def\s+\w+\s*\(|for\s+\w+\s+in\s|while\s|if\s|print\s*\(|import\s|#include|[A-Za-z_]\w*(?:\s*,\s*\w+)*\s*(?:\+=|-=|=)\s*\S)/;
  // Thử lần lượt: sau tiêu đề cuối, rồi từ đầu đề (trường hợp tiêu đề
  // Python/C++ nằm xen giữa hai đoạn code như "# Hàm viết bằng Python...
  // // Hàm viết bằng C++...").
  const candidates =
    hasDualHeader && lastHeaderEnd > 0 ? [lastHeaderEnd, 0] : [0];
  for (const searchFrom of candidates) {
    const cs = codeStartRe.exec(text.slice(searchFrom));
    if (!cs) continue;
    const start = searchFrom + cs.index + (cs[0].startsWith(" ") ? 1 : 0);
    let intro = text.slice(0, start).replace(/\s+\d{1,2}\s*$/, "").trim();
    if (hasDualHeader) {
      intro = intro
        .replace(/(?:Đoạn chương trình|Chương trình|Đoạn mã|Mã|Dòng|VIẾT BẰNG NNLT|Viết bằng ngôn ngữ|Ngôn ngữ|Python|C\+\+|Pytho)[^:]*?(?:Python|C\+\+|Py thon)?\s*:?\s*$/i, "")
        .trim();
    }

    let region = text.slice(start).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
    let trailing = "";
    const tp = TRAILING_PROSE.exec(region);
    if (tp && tp.index > 10) {
      trailing = region.slice(tp.index).trim();
      region = region.slice(0, tp.index);
    }
    const stmts = tokenizeCrammed(region);
    const py = hasDualHeader
      ? stmts.filter((s) => s.lang === "python").map((s) => s.text)
      : stmts.map((s) => s.text);
    const cpp = hasDualHeader
      ? stmts.filter((s) => s.lang === "cpp").map((s) => s.text)
      : [];
    if (py.length + cpp.length < 3) continue;
    if (hasDualHeader && (py.length === 0 || cpp.length === 0)) continue;

    const segments: ContentSegment[] = [];
    if (intro) segments.push({ type: "text", text: intro });
    if (py.length > 0) {
      if (cpp.length > 0) segments.push({ type: "text", text: "\nPython:" });
      segments.push({ type: "code", language: "python", code: indentPython(py) });
    }
    if (cpp.length > 0) {
      if (py.length > 0) segments.push({ type: "text", text: "\nC++:" });
      segments.push({ type: "code", language: "cpp", code: indentCpp(cpp) });
    }
    if (trailing) segments.push({ type: "text", text: trailing });
    return segments;
  }
  return null;
}

// CSS/SQL dồn một dòng giữa câu văn: tách thành khối, dàn mỗi khai báo /
// mệnh đề một dòng (chỉ hiển thị). Rule CSS một khai báo đơn lẻ giữ chip.
function extractInlineCssSql(text: string): ContentSegment[] | null {
  if (text.includes("\n")) return null;
  const ruleRe = /([.#]?[A-Za-z][\w\-.,\s#:\[\]="']*?)\{([^{}]*)\}/g;
  const rules = [...text.matchAll(ruleRe)].filter(
    (m) =>
      new RegExp(`(?:${CSS_PROPERTIES})\\s*:`, "i").test(m[2]) ||
      // Phương án CSS sai cú pháp có chủ đích (vd background_color) vẫn là
      // code: toàn bộ nội dung là một rule thì nhận diện luôn.
      (text.trim() === m[0].trim() && /[\w-]+\s*:/.test(m[2]))
  );
  const declCount = rules.reduce(
    (acc, m) => acc + m[2].split(";").filter((d) => d.includes(":")).length,
    0
  );
  // Rule CSS là toàn bộ nội dung (phương án chỉ chứa code) cũng thành khối
  // dù chỉ một khai báo — để 4 phương án định dạng đồng nhất, không phương
  // án nào nổi bật hơn phương án khác (thầy chụp 12/12/2026).
  const wholeTextIsRule =
    rules.length === 1 && text.trim() === rules[0][0].trim();
  if (rules.length >= 1 && (declCount >= 2 || wholeTextIsRule)) {
    const first = rules[0];
    const lastRule = rules[rules.length - 1];
    const start = first.index ?? 0;
    const end = (lastRule.index ?? 0) + lastRule[0].length;
    const code = rules
      .map((m) => {
        const decls = m[2]
          .split(";")
          .map((d) => d.trim())
          .filter(Boolean)
          .map((d) => `    ${d};`)
          .join("\n");
        return `${m[1].trim()} {\n${decls}\n}`;
      })
      .join("\n");
    const segments: ContentSegment[] = [];
    const intro = text.slice(0, start).trim();
    const trailing = text.slice(end).trim();
    if (intro) segments.push({ type: "text", text: intro });
    segments.push({ type: "code", language: "css", code });
    if (trailing) segments.push({ type: "text", text: trailing });
    return segments;
  }
  const sqlMatch =
    /\b(SELECT\b.+?\bFROM\b.+?)(?=\s+(?:Phương án|Kết quả|Đáp án|Hãy|Sau đây)\b|$)/i.exec(text);
  if (sqlMatch && /\b(WHERE|GROUP BY|ORDER BY|JOIN|HAVING)\b/i.test(sqlMatch[1])) {
    const start = sqlMatch.index;
    const code = sqlMatch[1]
      .trim()
      .replace(/\s+(FROM|WHERE|GROUP BY|ORDER BY|HAVING|INNER JOIN|LEFT JOIN|RIGHT JOIN|JOIN|ON|AND|OR)\b/gi, "\n$1");
    const segments: ContentSegment[] = [];
    const intro = text.slice(0, start).trim();
    const trailing = text.slice(start + sqlMatch[1].length).trim();
    if (intro) segments.push({ type: "text", text: intro });
    segments.push({ type: "code", language: "sql", code });
    if (trailing) segments.push({ type: "text", text: trailing });
    return segments;
  }
  return null;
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
      // Trong khối C++, dòng đóng ngoặc / lệnh kết thúc ; vẫn thuộc khối
      // dù bộ nhận diện từng dòng xếp nhầm sang CSS/Python.
      const cppContinuation =
        kind === "cpp" &&
        (k === "css" || k === "python" || k === "text") &&
        /[;{}]\s*$/.test(lines[j].trim());
      if (
        !htmlContinuation &&
        !cppContinuation &&
        (k === "text" || !compatible(kind, k))
      )
        break;
      runKinds.push(
        htmlContinuation ? "html" : cppContinuation ? "cpp" : (k as CodeLanguage)
      );
      lastCode = j;
      j++;
    }
    const codeLines = lines.slice(i, lastCode + 1);
    const nonBlank = codeLines.filter((l) => l.trim()).length;
    // Chỉ khối từ 2 dòng trở lên mới thành khối code kiểu trình soạn thảo;
    // đoạn code một dòng (kể cả trong phương án) giữ dạng chữ/chip như cũ.
    const singleCssRule =
      kind === "css" &&
      (codeLines.join(" ").match(/;/g) || []).length >= 2;
    if (nonBlank >= 2 || singleCssRule) {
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
