"use client";

import React, { useMemo } from "react";
import type { CodeLanguage } from "@/lib/codeSegments";

// Khối mã nguồn hiển thị như trong trình soạn thảo VS Code (nền tối, tô màu
// cú pháp, số dòng) — thầy chốt 11/12/2026. Tô màu bằng bộ tách token nhẹ
// tự viết, không thêm thư viện ngoài để khỏi nặng trang học sinh.

const LANGUAGE_LABEL: Record<CodeLanguage, string> = {
  python: "Python",
  cpp: "C++",
  html: "HTML",
  css: "CSS",
  sql: "SQL",
};

// Bảng màu VS Code Dark+
const COLORS = {
  text: "#d4d4d4",
  keyword: "#569cd6",
  control: "#c586c0",
  string: "#ce9178",
  number: "#b5cea8",
  comment: "#6a9955",
  func: "#dcdcaa",
  type: "#4ec9b0",
  variable: "#9cdcfe",
  property: "#9cdcfe",
  tag: "#569cd6",
  attr: "#9cdcfe",
  selector: "#d7ba7d",
};

interface Token {
  text: string;
  color?: string;
  italic?: boolean;
}

const PY_CONTROL = new Set([
  "if", "elif", "else", "for", "while", "return", "break", "continue",
  "try", "except", "finally", "with", "as", "in", "is", "and", "or", "not",
  "pass", "raise", "yield", "lambda",
]);
const PY_KEYWORD = new Set([
  "def", "class", "import", "from", "global", "nonlocal", "assert", "del",
  "True", "False", "None",
]);
const PY_BUILTIN = new Set([
  "print", "input", "len", "range", "int", "float", "str", "list", "dict",
  "set", "tuple", "bool", "type", "sum", "min", "max", "abs", "round",
  "sorted", "enumerate", "zip", "open", "append", "split", "join", "strip",
  "upper", "lower", "format",
]);

const CPP_CONTROL = new Set([
  "if", "else", "for", "while", "do", "switch", "case", "break", "continue",
  "return", "goto",
]);
const CPP_KEYWORD = new Set([
  "int", "char", "float", "double", "void", "bool", "long", "short",
  "unsigned", "signed", "const", "static", "struct", "class", "public",
  "private", "protected", "namespace", "using", "new", "delete", "sizeof",
  "true", "false", "nullptr", "auto", "string", "cout", "cin", "endl",
]);

const SQL_KEYWORD = new Set([
  "SELECT", "FROM", "WHERE", "GROUP", "BY", "ORDER", "HAVING", "INNER",
  "LEFT", "RIGHT", "FULL", "JOIN", "ON", "AND", "OR", "NOT", "IN", "LIKE",
  "BETWEEN", "INSERT", "INTO", "VALUES", "UPDATE", "SET", "DELETE",
  "CREATE", "TABLE", "DISTINCT", "AS", "DESC", "ASC", "LIMIT", "PRIMARY",
  "KEY", "IS", "NULL", "COUNT", "SUM", "AVG", "MAX", "MIN",
]);

// Tách token theo ngôn ngữ. Thứ tự ưu tiên: chú thích > chuỗi > số >
// từ khóa/hàm/biến > còn lại.
function tokenize(code: string, language: CodeLanguage): Token[] {
  if (language === "html") return tokenizeHtml(code);

  const tokens: Token[] = [];
  const commentRe =
    language === "python" || language === "sql"
      ? /#[^\n]*|--[^\n]*/
      : language === "css"
        ? /\/\*[\s\S]*?\*\//
        : /\/\/[^\n]*|\/\*[\s\S]*?\*\//;
  const master = new RegExp(
    [
      `(?<comment>${commentRe.source})`,
      `(?<string>"(?:[^"\\\\\\n]|\\\\.)*"|'(?:[^'\\\\\\n]|\\\\.)*')`,
      `(?<number>\\b\\d+(?:\\.\\d+)?\\b)`,
      `(?<word>[A-Za-z_À-ỹ][\\wÀ-ỹ]*)`,
      `(?<other>\\s+|.)`,
    ].join("|"),
    "g"
  );

  let m: RegExpExecArray | null;
  let prevWord = "";
  while ((m = master.exec(code)) !== null) {
    const g = m.groups || {};
    const text = m[0];
    if (g.comment) {
      tokens.push({ text, color: COLORS.comment, italic: true });
    } else if (g.string) {
      tokens.push({ text, color: COLORS.string });
    } else if (g.number) {
      tokens.push({ text, color: COLORS.number });
    } else if (g.word) {
      const next = code[master.lastIndex] || "";
      let color: string | undefined;
      if (language === "python") {
        if (PY_CONTROL.has(text)) color = COLORS.control;
        else if (PY_KEYWORD.has(text)) color = COLORS.keyword;
        else if (PY_BUILTIN.has(text) || next === "(") color = COLORS.func;
        else if (prevWord === "def" || prevWord === "class") color = COLORS.func;
      } else if (language === "cpp") {
        if (CPP_CONTROL.has(text)) color = COLORS.control;
        else if (CPP_KEYWORD.has(text)) color = COLORS.keyword;
        else if (next === "(") color = COLORS.func;
      } else if (language === "sql") {
        if (SQL_KEYWORD.has(text.toUpperCase())) color = COLORS.keyword;
        else if (next === "(") color = COLORS.func;
      } else if (language === "css") {
        // Thuộc tính đứng trước dấu ":"; bộ chọn đứng trước "{"
        const rest = code.slice(master.lastIndex, master.lastIndex + 30);
        if (/^\s*:/.test(rest)) color = COLORS.property;
        else if (/^[^{]*\{/.test(rest)) color = COLORS.selector;
      }
      tokens.push({ text, color });
      prevWord = text;
    } else {
      tokens.push({ text });
      if (text.trim()) prevWord = "";
    }
  }
  return tokens;
}

function tokenizeHtml(code: string): Token[] {
  const tokens: Token[] = [];
  const master =
    /(?<comment><!--[\s\S]*?-->)|(?<tag><\/?[A-Za-z][\w-]*|\/?>)|(?<attr>[A-Za-z-]+(?=\s*=))|(?<string>"[^"\n]*"|'[^'\n]*')|(?<text>[^<]+)|(?<other><)/g;
  let m: RegExpExecArray | null;
  while ((m = master.exec(code)) !== null) {
    const g = m.groups || {};
    const text = m[0];
    if (g.comment) tokens.push({ text, color: COLORS.comment, italic: true });
    else if (g.tag) tokens.push({ text, color: COLORS.tag });
    else if (g.attr) tokens.push({ text, color: COLORS.attr });
    else if (g.string) tokens.push({ text, color: COLORS.string });
    else tokens.push({ text });
  }
  return tokens;
}

export const CodeBlock: React.FC<{ code: string; language: CodeLanguage }> = ({
  code,
  language,
}) => {
  const lines = useMemo(() => {
    const tokens = tokenize(code.replace(/\n+$/, ""), language);
    const out: Token[][] = [[]];
    for (const tok of tokens) {
      const parts = tok.text.split("\n");
      parts.forEach((part, idx) => {
        if (idx > 0) out.push([]);
        if (part) out[out.length - 1].push({ ...tok, text: part });
      });
    }
    return out;
  }, [code, language]);

  return (
    <span className="block my-2.5 w-full overflow-hidden rounded-xl border border-slate-700/60 shadow-md text-left">
      <span className="flex items-center gap-2 bg-[#252526] px-3 py-1.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="text-[11px] font-semibold tracking-wide text-slate-300">
          {LANGUAGE_LABEL[language]}
        </span>
      </span>
      <span className="block overflow-x-auto bg-[#1e1e1e] py-2">
        <span className="block min-w-max font-mono text-[13px] leading-6">
          {lines.map((lineTokens, i) => (
            <span key={i} className="flex">
              <span
                aria-hidden="true"
                className="w-10 shrink-0 select-none pr-3 text-right text-[#858585]"
              >
                {i + 1}
              </span>
              <span className="whitespace-pre pr-4" style={{ color: COLORS.text }}>
                {lineTokens.length === 0
                  ? " "
                  : lineTokens.map((tok, j) => (
                      <span
                        key={j}
                        style={{
                          color: tok.color || COLORS.text,
                          fontStyle: tok.italic ? "italic" : undefined,
                        }}
                      >
                        {tok.text}
                      </span>
                    ))}
              </span>
            </span>
          ))}
        </span>
      </span>
    </span>
  );
};
