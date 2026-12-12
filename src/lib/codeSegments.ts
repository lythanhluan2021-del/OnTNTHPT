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
  "html|head|body|title|meta|link|style|script|div|span|p|a|img|ul|ol|li|table|thead|tbody|tr|td|th|form|input|button|select|option|textarea|label|h[1-6]|br|hr|strong|em|b|i|u|section|article|header|footer|nav|main|figure|figcaption|video|audio|source|iframe|dl|dt|dd|tt|il|strike|photo|hl|mark|del|sub|sup";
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
  // Một số đề gốc bóc tách HTML dạng &lt;form&gt; — đưa về thẻ thật để
  // nhận diện khối/chip như các câu khác (rà 12/12/2026 tối).
  content = content.replace(/&lt;(\/?[a-zA-Z][^&]*?)&gt;/g, "<$1>");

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
  // Toàn bộ nội dung là HTML (phương án chỉ chứa mã, kể cả thẻ sai có
  // chủ đích như <il>, <tt>, <type...>) thì thành khối luôn để 4
  // phương án đồng nhất, không phương án đúng/sai nào nổi bật vì định
  // dạng (rà 12/12/2026 tối).
  const trimmed = text.trim();
  const watermark = /\s*Trang \d+\/\d+\s*[–-]\s*Mã đề \d+\s*$/.exec(trimmed);
  const htmlWhole = watermark ? trimmed.slice(0, watermark.index).trim() : trimmed;
  if (/^</.test(htmlWhole) && />\.?$/.test(htmlWhole)) {
    const tagLike = htmlWhole.match(/<\/?[a-zA-Z][^>]*>/g) || [];
    const outside = htmlWhole.replace(/<[^>]*>/g, " ");
    const outsideWords = outside.trim().split(/\s+/).filter(Boolean).length;
    // Từ 4 thẻ trở lên, hoặc cặp thẻ có nội dung chữ thật
    // (<th>Sản phẩm - Loại hàng</th>), mới thành khối: cặp thẻ rỗng
    // một dòng (<textarea></textarea>) giữ chip như phương án một thẻ
    // (<input...>) để đồng nhất trong cùng câu.
    if (
      (tagLike.length >= 4 || (tagLike.length >= 2 && outsideWords >= 3)) &&
      outsideWords <= 8 &&
      !/thẻ/i.test(outside)
    ) {
      return [{ type: "code", language: "html", code: reflowHtml(htmlWhole.replace(/\.$/, "")) }];
    }
  }
  const tags = [...text.matchAll(HTML_TAG_RE)];
  if (tags.length < 4) return [{ type: "text", text }];

  // Gom các thẻ gần nhau thành dãy: khoảng chữ giữa hai thẻ phải ngắn và
  // không phải câu văn tiếng Việt (không dấu, không dấu câu kết thúc).
  interface Run { start: number; end: number; count: number; viWords: number }
  const runs: Run[] = [];
  let cur: Run | null = null;
  for (const t of tags) {
    const start = t.index ?? 0;
    const end = start + t[0].length;
    if (!cur) {
      cur = { start, end, count: 1, viWords: 0 };
      continue;
    }
    const gap = text.slice(cur.end, start);
    // Chữ tiếng Việt ngắn nằm trong thẻ ("<td>Dòng 1</td>") là nội dung
    // HTML thật, vẫn thuộc dãy code; câu văn nhắc thẻ ("3 cặp thẻ <tr>")
    // hoặc đoạn chữ dài thì không (rà 12/12/2026 tối: phương án bảng
    // HTML chỉ 1/4 thành khối vì chữ "Dòng" có dấu).
    const gapWords = gap.trim().split(/\s+/).filter(Boolean).length;
    // Khoảng giữa <style> và </style> là CSS (kèm số dòng của bảng
    // gốc) — vẫn thuộc dãy code HTML.
    const gapIsCss =
      /^[\s\d]*([.#*]?[\w-]+(\s*,\s*[.#]?[\w-]+)*\s*\{[^{}]*\}\s*(\/\*[^*]*\*\/\s*)?[\d\s]*)+$/.test(gap);
    const gapIsCodeContent =
      gapIsCss ||
      (!/[{}]/.test(gap) &&
        !/thẻ/i.test(gap) &&
        (!VI_DIACRITICS.test(gap) || gapWords <= 6));
    if (
      gap.length <= (gapIsCss ? 240 : 60) &&
      gapIsCodeContent &&
      (gapIsCss || !/[.!?]\s/.test(gap))
    ) {
      cur.end = end;
      cur.count++;
      if (VI_DIACRITICS.test(gap)) cur.viWords += gapWords;
    } else {
      runs.push(cur);
      cur = { start, end, count: 1, viWords: 0 };
    }
  }
  if (cur) runs.push(cur);

  // Câu văn nhắc nhiều thẻ ("Chỉ phần tử <li> đầu tiên trong danh sách
  // <ul> nằm trong <div>...") toàn thẻ mở, nằm giữa câu văn — không
  // phải khối code. Đoạn HTML thật có thẻ đóng, hoặc đứng đầu/sau dấu
  // hai chấm của câu dẫn. Dãy toàn thẻ định dạng chữ (<u>, <i>, <em>)
  // trong câu văn cũng không phải khối code.
  const bigRuns = runs.filter((r) => {
    if (r.count < 4) return false;
    const runText = text.slice(r.start, r.end);
    const names = [...runText.matchAll(/<\/?\s*([a-zA-Z][\w-]*)/g)].map((m) =>
      m[1].toLowerCase()
    );
    const formattingOnly = names.every((n) =>
      ["u", "i", "em", "strong", "b", "mark", "del", "strike", "sub", "sup"].includes(n)
    );
    if (formattingOnly) return false;
    const closing = (runText.match(/<\//g) || []).length;
    const before = text.slice(0, r.start).trimEnd();
    if (r.start <= 2 || before.endsWith(":")) return true;
    // Dãy thẻ nằm giữa câu văn (phương án "Hợp kim <i>titan</i> cứng
    // nhất... <h3>...</h3>") là câu văn có thẻ, không phải khối code,
    // trừ khi chữ giữa các thẻ rất ít. Dãy dài từ 8 thẻ là đoạn mã
    // thật dù câu dẫn không có dấu hai chấm.
    return closing >= 2 && (r.viWords <= 4 || r.count >= 8);
  });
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
  /\s+(Phương án|Kết quả|Đáp án|Sau khi|Sau đây|Hãy|Em hãy|Một học sinh|Một số|Các ý|Khi nhập|Giá trị|Đoạn chương trình trên|Đoạn mã trên|Chương trình trên|Giả sử|Với mảng|sum nhận|Biên soạn bởi|Dòng lệnh nào|Câu lệnh nào|Dòng nào|Ý nào|Phát biểu nào|Nhận xét nào)/;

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
  /^(import\s+[\w.]+|def\s+\w+\s*\([^)]*\)\s*:|for\s+.+?:|while\s+.+?:|if\s+.+?:|elif\s+.+?:|else\s*:|print\s*\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)|[A-Za-z_]\w*(?:\.[A-Za-z_]\w*)+\s*\((?:[^()]|\([^()]*\))*\)|return\s+\S+(?:\s*[+\-*/%–]\s*\S+)*|break|continue|[\w,\s]+(?:\+=|-=|\*=|\/=|=)\s*(?:\[[^\]]*\]|\{[^}]*\}|"(?:[^"]*)"|'(?:[^']*)'|[^\s,]*\("[^"]*"\)[^\s,]*|[^\s,]+(?:\s*,\s*[^\s,]+)*(?:\s*(?:\*\*|\/\/|[+\-*/%<>]=?)\s*[^\s,]+)*))/;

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
    // "if (i % 3 == 0) and (i % 9 != 0):" là Python, không phải C++
    // (Thamkhao3-TF-04 bị mất cụm "and (i % 9 != 0)").
    const pyIfAnd =
      py &&
      cpp &&
      /^(if|while)\s*\(/.test(cpp[1]) &&
      /^\s*(and|or)\b/.test(rest.slice(cpp[1].length));
    // Ưu tiên C++ khi lệnh có dấu hiệu C++ rõ (; << khai báo kiểu { }).
    if (!pyIfAnd && cpp && (!py || /[;{]|<<|>>|#include|^(int|double|float|char|bool|long|string|vector|cout|cin|using)\b/.test(cpp[1]) || (/^(for|while|if)\s*\(/.test(cpp[1]) && !/:\s*$/.test(cpp[1])))) {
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
  // Đoạn HTML dài (form nhiều thuộc tính action=/method=/for=) không
  // phải code Python dồn dòng — để bộ nhận diện HTML xử lý
  // (D63-TF-05 bị tách thành khối Python mất thẻ, rà 12/12/2026 tối).
  if ((text.match(HTML_TAG_RE) || []).length >= 4) return null;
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
      // Chỉ cắt nhãn ngôn ngữ ở cuối phần dẫn, không cắt qua dấu ?/. của
      // câu hỏi (trước đây nuốt mất "hoặc C++ để tìm hiểu... dưới đây?"
      // ở D51-MC-23, D62-TF-01 — rà 12/12/2026 tối).
      const labelRe =
        /(?:(?:Đoạn chương trình|Chương trình|Đoạn mã|Hàm|Dòng|Mã|VIẾT BẰNG NNLT|Viết bằng|Ngôn ngữ)[^:?.]{0,50}?(?:Python|C\+\+|C\/C\+\+|Py thon)|(?:Python|C\+\+)\s*:)\s*:?\s*$/i;
      intro = intro.replace(labelRe, "").replace(labelRe, "").trim();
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
  // Nhiều dòng mà là cả đoạn HTML/CSS thì để bộ theo dòng xử lý cả khối;
  // CSS/SQL một dòng sau câu dẫn xuống dòng vẫn tách được ở đây
  // (rà 12/12/2026 tối: ý Đ/S chứa SELECT một dòng không thành khối).
  if (text.includes("\n") && (text.match(HTML_TAG_RE) || []).length >= 4) return null;
  const wholeTrimmed = text.trim().replace(/[;.]\s*$/, "");
  const ruleRe = /([.#*]?[A-Za-z*][\w\-.,\s#:\[\]="']*?)\{([^{}]*)\}/g;
  const rules = [...text.matchAll(ruleRe)].filter(
    (m) =>
      new RegExp(`(?:${CSS_PROPERTIES})\\s*:`, "i").test(m[2]) ||
      // Phương án CSS sai cú pháp có chủ đích (vd background_color,
      // background.color, "background – color", thừa ";" cuối) vẫn là
      // code: toàn bộ nội dung là một rule thì nhận diện luôn, để 4
      // phương án đồng nhất (B20-D06-MC-17).
      (wholeTrimmed === m[0].trim() && m[2].includes(":"))
  );
  const declCount = rules.reduce(
    (acc, m) => acc + m[2].split(";").filter((d) => d.includes(":")).length,
    0
  );
  // Rule CSS là toàn bộ nội dung (phương án chỉ chứa code) cũng thành khối
  // dù chỉ một khai báo — để 4 phương án định dạng đồng nhất, không phương
  // án nào nổi bật hơn phương án khác (thầy chụp 12/12/2026).
  const wholeTextIsRule =
    rules.length === 1 && wholeTrimmed === rules[0][0].trim();
  // Giữa các rule còn chữ/rule không nhận diện được (vd "* {color:
  // green;}" bộ chọn toàn cục, hoặc HTML/CSS hai cột dồn dòng) thì
  // không tách, tránh làm mất nội dung khi hiển thị.
  const hasGapBetweenRules = rules.some((m, idx) => {
    if (idx === 0) return false;
    const prevEnd = (rules[idx - 1].index ?? 0) + rules[idx - 1][0].length;
    return text.slice(prevEnd, m.index ?? 0).trim().length > 0;
  });
  const firstRuleStart = rules[0]?.index ?? 0;
  const inStyleContext = /<style|CSS/i.test(text.slice(0, firstRuleStart));
  if (
    !hasGapBetweenRules &&
    rules.length >= 1 &&
    (declCount >= 2 || wholeTextIsRule || (declCount >= 1 && inStyleContext))
  ) {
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
    if (trailing && !/^[;.]$/.test(trailing)) segments.push({ type: "text", text: trailing });
    return segments;
  }
  // Toàn bộ nội dung là một câu lệnh SQL (kể cả sai cú pháp có chủ
  // đích: MODIFY/CHANGE thay UPDATE, COUNT FROM thiếu SELECT, SELECT
  // ... ON thay FROM) thì thành khối như các phương án SQL khác.
  const wholeSql = text.trim().replace(/^[‘’"']|[‘’"']$/g, "").trim();
  if (
    !wholeSql.includes("\n") &&
    wholeSql.length >= 12 &&
    /^(SELECT|UPDATE|INSERT|DELETE|MODIFY|CHANGE|ALTER|COUNT|SUM|AVG|DROP|TRUNCATE|ADD|REMOVE|SET|CREATE|MAKE)\b/.test(wholeSql) &&
    /\b(FROM|SET|INTO|WHERE|ON|TABLE|COLUMN|DATABASE|VALUES|INDEX)\b|=/.test(wholeSql) &&
    !VI_DIACRITICS.test(
      wholeSql.replace(/'[^']*'|‘[^’]*’|&lt;[^&]*&gt;|<[^>]*>/g, "")
    )
  ) {
    const code = wholeSql.replace(
      /\s+(FROM|WHERE|GROUP BY|ORDER BY|HAVING|INNER JOIN|LEFT JOIN|RIGHT JOIN|JOIN|ON|AND|OR|SET)\b/gi,
      "\n$1"
    );
    return [{ type: "code", language: "sql", code }];
  }
  const sqlMatch =
    /\b(SELECT\b.+?\bFROM\b.+?)(?=\s+(?:Phương án|Kết quả|Đáp án|Hãy|Sau đây)\b|\n|$)/i.exec(text);
  if (sqlMatch) {
    const start = sqlMatch.index;
    const before = text.slice(0, start);
    // Câu SQL là toàn bộ phương án, hoặc đứng sau dấu ":"/xuống dòng của
    // câu dẫn, thì thành khối kể cả khi sai cú pháp có chủ đích
    // (SORT BY, ARRANGE BY, thiếu WHERE...) — nếu không, phương án sai
    // đứng dạng chữ thường nổi bật giữa 3 khối code (11F-MC-46/66/120).
    const isWholeOrAfterIntro =
      before.trim().replace(/^[‘’"']$/, "") === "" ||
      /[:：]\s*$/.test(before) ||
      /\n\s*$/.test(before);
    const hasClause = /\b(WHERE|GROUP BY|ORDER BY|JOIN|HAVING)\b/i.test(sqlMatch[1]);
    if (isWholeOrAfterIntro || hasClause) {
      const code = sqlMatch[1]
        .trim()
        .replace(/\s+(FROM|WHERE|GROUP BY|ORDER BY|HAVING|INNER JOIN|LEFT JOIN|RIGHT JOIN|JOIN|ON|AND|OR)\b/gi, "\n$1");
      const segments: ContentSegment[] = [];
      const intro = before.trim();
      const trailing = text.slice(start + sqlMatch[1].length).trim();
      if (intro && !/^[‘’"']$/.test(intro)) segments.push({ type: "text", text: intro });
      segments.push({ type: "code", language: "sql", code });
      if (trailing && !/^[‘’"';.]$/.test(trailing)) segments.push({ type: "text", text: trailing });
      return segments;
    }
  }
  return null;
}

function splitTextPart(text: string): ContentSegment[] {
  let lines = text.split("\n");
  // Code đánh số dòng của bảng gốc ("1 <head> <style>", "1. a = [...]"):
  // bỏ số thứ tự để nhận diện + hiển thị như code thật, khi có từ 3 dòng
  // đánh số liên tiếp và phần sau số là code (TS26-L2-TF-01,
  // B20-D06-TF-04 — rà 12/12/2026 tối).
  const numbered = lines.map((l) => /^\s*\d{1,2}[.)]?\s+(\S.*)$/.exec(l));
  const numberedCode = numbered.filter(
    (m) => m && classifyLine(m[1]) !== "text"
  ).length;
  if (numberedCode >= 3) {
    lines = lines.map((l, idx) => (numbered[idx] ? numbered[idx]![1] : l));
  }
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
      // Trong khối Python, dòng "return ...;" bị xếp sang C++ vì dấu ;
      // vẫn thuộc khối Python (B20-D04-MC-04).
      const pyContinuation =
        kind === "python" &&
        k === "cpp" &&
        /^(return|break|continue)\b.*;\s*$/.test(lines[j].trim());
      if (
        !htmlContinuation &&
        !cppContinuation &&
        !pyContinuation &&
        (k === "text" || !compatible(kind, k))
      )
        break;
      runKinds.push(
        htmlContinuation
          ? "html"
          : cppContinuation
            ? "cpp"
            : pyContinuation
              ? "python"
              : (k as CodeLanguage)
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
    // Một dòng SQL/HTML nguyên vẹn đứng riêng sau câu dẫn cũng là khối
    // code (ý Đ/S chứa SELECT một dòng, dòng <tr><td>...</td></tr>),
    // không để dạng chữ thường lẫn với câu văn.
    const singleSqlLine =
      kind === "sql" &&
      /^\s*(SELECT\b.+\bFROM\b|UPDATE\b.+\bSET\b|INSERT\s+INTO\b|DELETE\s+FROM\b)/i.test(codeLines[0]);
    const singleHtmlLine =
      kind === "html" &&
      (codeLines[0].match(HTML_TAG_RE) || []).length >= 4 &&
      !/^<[^>]+>(,\s*<[^>]+>)+\.?\s*$/.test(codeLines[0].trim());
    if (nonBlank >= 2 || singleCssRule || singleSqlLine || singleHtmlLine) {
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
