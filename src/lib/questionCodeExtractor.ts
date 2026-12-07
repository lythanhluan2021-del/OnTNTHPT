// Trích mã nguồn từ chính đề bài của câu hỏi để nạp vào IDE (Python / Web / SQL).
//
// Vấn đề gốc (thầy báo 07/12/2026): nút "Mở IDE" ở câu hỏi KHÔNG có bài tập
// gắn kèm trong map (PYTHON_QUESTION_EXERCISES / HTML_CSS_QUESTION_EXERCISES /
// SQL_QUESTION_EXERCISES) thì mở code mẫu mặc định (vd chương trình tính chu vi
// hình chữ nhật) thay vì code của câu đó — học sinh tưởng đó là code của câu hỏi.
//
// Cách sửa: khi không có entry trong map, QuestionCard dùng các hàm ở đây để
// trích khối code ngay trong `question.content` (là đề bài gốc) rồi nạp vào IDE.
// Chỉ trích khi chắc chắn là code thật (khối lệnh liền mạch, đủ dòng); câu lý
// thuyết không có code thì trả về null để giao diện ghi rõ "chưa có mã nguồn
// gắn kèm" thay vì giả vờ mở code của câu đó.

export interface ExtractedWebCode {
  html: string;
  css: string;
}

// ---------------------------------------------------------------------------
// Python
// ---------------------------------------------------------------------------

const PY_KEYWORD_START =
  /^(import|from|def|class|for|while|if|elif|else|try|except|finally|return|print|break|continue|pass|with|assert|del|global|nonlocal|lambda|raise)\b/;
// Gán thường + gán bộ (tuple): "s = 1", "k, n, T = 1, 3, 0", "L = [2, 5, 4]".
// "(?!=)" để không nhầm phép so sánh "==" thành phép gán.
const PY_ASSIGN = /^[\w,\s]+\s*=(?!=)/;
const PY_AUG_ASSIGN =
  /^[A-Za-z_]\w*(\[[^\]]*\])?\s*(\+=|-=|\*=|\/=|\/\/=|%=)/;
const PY_CALL = /^[A-Za-z_]\w*\s*\(.*\)\s*:?\s*$/;
// Dấu hiệu dòng C++/Java (không phải Python). Dấu ";" chỉ loại khi dòng ở
// cột 0 — code Python trong đề đôi khi có ";" cuối dòng do lỗi đánh máy
// (vd "return Number * 10;") nhưng vẫn là Python.
const PY_CPP_LINE =
  /(?:\bcout\b|\bcin\b|\bendl\b|^\s*(?:int|char|float|double|void|long|short|unsigned|bool)\s+\w|^\s*#include|^\s*using\s+namespace|^\s*\/\/|^\s*[{}]\s*$|\{\s*$)/;
const PY_SECTION_MARKER =
  /^\s*(Python|Đoạn chương trình (viết bằng ngôn ngữ )?Python|Chương trình Python)\s*:\s*$/i;

type PyLineKind = "code" | "blank" | "stop" | "other";

function classifyPyLine(raw: string): PyLineKind {
  const t = raw.trim();
  if (!t) return "blank";
  // Dòng nhắc tới C++ ("C++:", "Đoạn chương trình ... C++", "Python hoặc C++")
  // là ranh giới khối — cắt khối code Python tại đây.
  if (/C\+\+/i.test(t)) return "stop";
  if (PY_SECTION_MARKER.test(t)) return "stop";
  if (PY_CPP_LINE.test(t)) return "other";
  const indent = raw.length - raw.trimStart().length;
  if (indent === 0 && /;\s*$/.test(t)) return "other";
  if (PY_KEYWORD_START.test(t)) return "code";
  if (PY_ASSIGN.test(t) || PY_AUG_ASSIGN.test(t)) return "code";
  if (PY_CALL.test(t)) return "code";
  // Dòng thụt lề có chứa toán tử/lệnh gọi thì gần như chắc chắn là code.
  if (indent > 0 && /[=\(\[\.\+\-\*/%<>]/.test(t)) return "code";
  return "other";
}

// Một dòng có mở khối thụt lề không? Chỉ khi ":" là ký tự cuối dòng và sau
// dấu ":" không còn lệnh nào khác trên cùng dòng ("else: k = k + 1" thì không).
function opensPyBlock(text: string): boolean {
  return text.endsWith(":") && !/:\s+\S/.test(text);
}

// Sửa thụt lề cho code bị mất thụt lề khi trích text (vd "for i in range(1, 4):"
// rồi dòng tiếp "s += i*i" ở cột 0). Thuật toán: đi từng dòng, giữ ngăn xếp
// các khối đang mở; dòng ngay sau dòng mở khối mà thụt <= dòng mở thì lùi
// vào 1 cấp; dòng "print(" ở cột 0 sau khối thì dedent ra ngoài như cũ.
function repairPyIndent(lines: string[]): string[] {
  const parsed = lines.map((raw) => {
    const text = raw.trim();
    const indent = text ? raw.length - raw.trimStart().length : 0;
    return { indent, text };
  });
  const out: { indent: number; text: string }[] = [];
  const stack: number[] = [];
  let prevOpensBlock = false;
  let prevIndent = 0;
  for (const { indent: origIndent, text } of parsed) {
    if (!text) {
      out.push({ indent: 0, text: "" });
      continue;
    }
    let indent = origIndent;
    const isBranch = /^(else:|elif\s|elif:|except:|except\s|finally:)/.test(text);
    if (prevOpensBlock && !isBranch) {
      if (indent <= prevIndent) indent = prevIndent + 4;
      stack.push(prevIndent);
    } else if (stack.length > 0 && indent <= stack[stack.length - 1] && !isBranch) {
      while (stack.length > 0 && indent <= stack[stack.length - 1]) stack.pop();
    }
    if (isBranch && stack.length > 0) {
      while (stack.length > 0 && stack[stack.length - 1] > indent) stack.pop();
      if (stack.length > 0 && stack[stack.length - 1] === indent) stack.pop();
    }
    out.push({ indent, text });
    prevOpensBlock = opensPyBlock(text);
    prevIndent = indent;
  }
  return out.map(({ indent, text }) => (text ? " ".repeat(indent) + text : ""));
}

// Bỏ thụt lề chung của cả khối (vd toàn bộ khối trong đề bị lùi vào 9 cột).
function dedentBlock(lines: string[]): string[] {
  const indents = lines
    .filter((l) => l.trim())
    .map((l) => l.length - l.trimStart().length);
  const min = indents.length ? Math.min(...indents) : 0;
  if (min === 0) return lines;
  return lines.map((l) => (l.trim() ? l.slice(min) : ""));
}

/**
 * Trích khối code Python trong đề bài. Trả về null khi đề bài không có khối
 * code trích được (câu lý thuyết, code nằm trong ảnh, code chỉ có trong
 * phương án). Chỉ nhận khối >= 2 dòng, hoặc 1 dòng có lệnh print().
 */
export function extractPythonCode(content: string): string | null {
  const lines = content.split("\n");
  const runs: string[][] = [];
  let cur: string[] = [];
  const flush = () => {
    if (cur.length > 0) runs.push(cur);
    cur = [];
  };
  for (const ln of lines) {
    const kind = classifyPyLine(ln);
    if (kind === "code") {
      cur.push(ln);
    } else if (kind === "blank") {
      if (cur.length > 0) cur.push(ln);
    } else {
      flush();
    }
  }
  flush();

  let best: string[] | null = null;
  for (const run of runs) {
    while (run.length > 0 && !run[0].trim()) run.shift();
    while (run.length > 0 && !run[run.length - 1].trim()) run.pop();
    const codeLines = run.filter((l) => l.trim());
    const ok =
      codeLines.length >= 2 ||
      (codeLines.length === 1 && codeLines[0].includes("print("));
    if (ok && (!best || codeLines.length > best.length)) best = codeLines;
  }
  if (!best) return null;
  return dedentBlock(repairPyIndent(best)).join("\n");
}

// ---------------------------------------------------------------------------
// HTML / CSS (Web IDE)
// ---------------------------------------------------------------------------

const TAG_PAIR_RE = /<([a-zA-Z][a-zA-Z0-9]*)\b[^>]*>([\s\S]*?)<\/\1\s*>/gi;
const STYLE_BLOCK_RE = /<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi;
// Luật CSS đứng riêng ngoài thẻ <style>, vd "p.text-red {color: red; ...}".
const CSS_RULE_RE = /^[ \t]*[a-zA-Z\.#][^;{}]*\{[^}]*\}/gm;

// Chỉ nhận đoạn HTML thật, loại các "nhắc tên thẻ" trong câu lý thuyết:
// "<title> </title>" (rỗng), "<head> và </head>" (chữ "và" nằm giữa 2 thẻ).
function isRealHtmlFragment(innerText: string): boolean {
  const inner = innerText.trim();
  if (!inner) return false;
  if (/^(và|hoặc|hay)$/i.test(inner)) return false;
  if (inner.length <= 1) return false;
  return true;
}

/**
 * Trích đoạn mã HTML (+ CSS trong <style> hoặc luật CSS riêng) trong đề bài.
 * Trả về null khi đề bài chỉ nhắc tên thẻ mà không có đoạn mã thật.
 */
export function extractWebCode(content: string): ExtractedWebCode | null {
  let css = "";
  // Đưa nội dung <style>...</style> sang ô CSS, khỏi HTML.
  const withoutStyle = content.replace(STYLE_BLOCK_RE, (_m, inner: string) => {
    css += `${inner.trim()}\n`;
    return "";
  });
  const frags: string[] = [];
  for (const m of withoutStyle.matchAll(TAG_PAIR_RE)) {
    const frag = m[0].trim();
    const innerText = (m[2] || "").replace(/<[^>]*>/g, "").trim();
    if (!isRealHtmlFragment(innerText)) continue;
    // Loại các "cặp thẻ" bắt nhầm: nội dung trong thẻ lại chứa thẻ mở cùng
    // tên (vd "<a> trong đoạn code HTML sau <a href=...>...</a>" — đề viết
    // kiểu nhắc tên thẻ, câu văn xuôi lọt vào giữa 2 thẻ <a>). Đó không
    // phải đoạn mã thật. (Sửa 07/12/2026: B20-D13-MC-15 trích sai kiểu này.)
    if (new RegExp(`<${m[1]}\\b`, "i").test(m[2] || "")) continue;
    frags.push(frag);
  }
  // Luật CSS đứng riêng (không nằm trong <style>).
  for (const m of withoutStyle.matchAll(CSS_RULE_RE)) {
    css += `${m[0].trim()}\n`;
  }
  if (frags.length === 0) return null;
  return { html: frags.join("\n"), css: css.trim() };
}

// ---------------------------------------------------------------------------
// SQL (SQL Studio)
// ---------------------------------------------------------------------------

const SQL_START =
  /^\s*(SELECT|INSERT\s+INTO|UPDATE|DELETE\s+FROM|CREATE\s+TABLE|WITH)\b/i;
const SQL_CONT =
  /^\s*(FROM|WHERE|GROUP\s+BY|ORDER\s+BY|HAVING|INNER\s+JOIN|LEFT\s+JOIN|RIGHT\s+JOIN|FULL\s+JOIN|JOIN|ON|AND|OR|SET|VALUES)\b/i;
// Dấu tiếng Việt => dòng đó là câu văn xuôi, không phải dòng nối của câu lệnh.
const VI_DIACRITICS =
  /[àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđ]/;

/**
 * Trích câu lệnh SQL nhiều dòng trong đề bài (vd SELECT ... FROM ... WHERE
 * ... ORDER BY ...). Trả về null khi đề bài chỉ nhắc tên mệnh đề (WHERE,
 * INNER JOIN...) mà không có câu lệnh thật.
 */
export function extractSqlQuery(content: string): string | null {
  const lines = content.split("\n");
  const runs: string[][] = [];
  let cur: string[] = [];
  const flush = () => {
    if (cur.length > 0) runs.push(cur);
    cur = [];
  };
  for (const ln of lines) {
    const t = ln.trim();
    if (SQL_START.test(t)) {
      flush();
      cur = [ln];
      continue;
    }
    if (cur.length > 0) {
      if (SQL_CONT.test(t)) {
        cur.push(ln);
        continue;
      }
      // Dòng nối của danh sách SELECT: ngắn, kết thúc bằng dấu phẩy, không
      // chứa chữ tiếng Việt (vd "SINHVIEN.HoTen,").
      if (
        t.endsWith(",") &&
        !VI_DIACRITICS.test(t) &&
        /^[\w\.\s\(\),\'"]+,?$/.test(t)
      ) {
        cur.push(ln);
        continue;
      }
      flush();
    }
  }
  flush();

  for (const run of runs) {
    const q = run
      .map((l) => l.trim())
      .join("\n")
      .trim();
    const isSelect = /\bSELECT\b/i.test(q) && /\bFROM\b/i.test(q);
    const isDml = /^(INSERT|UPDATE|DELETE|CREATE)\b/i.test(q);
    if (isSelect || isDml) return q.endsWith(";") ? q : `${q};`;
  }
  return null;
}

// ---------------------------------------------------------------------------
// Tiêu đề thật của câu hỏi (hiện trên đầu IDE) — không dùng "Câu N" theo vị
// trí trong danh sách vì dễ gây hiểu lầm (thầy gặp ở câu Đề 3 Câu 18).
// ---------------------------------------------------------------------------

export const NO_CODE_NOTE = "chưa có mã nguồn gắn kèm";

export function buildQuestionIdeTitle(
  question: { sourceDocTitle?: string; topicName?: string },
  currentIndex: number
): string {
  if (question.sourceDocTitle) return question.sourceDocTitle;
  const topic = question.topicName || "Câu hỏi";
  return `${topic} — Câu ${currentIndex + 1}`;
}
