"use client";

import React, { useState } from "react";
import ToolShell from "@/app/components/ToolShell";

type CodeLang = "html" | "css" | "js";

function formatHtml(raw: string, indentStr: string): string {
  const tokens = raw
    .replace(/>\s+</g, "><")
    .replace(/(<[^>]+>)/g, "\n$1\n")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  let level = 0;
  const voidTags = /^<(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr|!DOCTYPE)/i;
  const out: string[] = [];

  for (const token of tokens) {
    if (token.startsWith("</")) {
      level = Math.max(0, level - 1);
      out.push(`${indentStr.repeat(level)}${token}`);
    } else if (token.startsWith("<") && !token.endsWith("/>") && !voidTags.test(token)) {
      out.push(`${indentStr.repeat(level)}${token}`);
      level++;
    } else {
      out.push(`${indentStr.repeat(level)}${token}`);
    }
  }
  return out.join("\n");
}

function formatBracesCode(raw: string, indentStr: string): string {
  const normalized = raw
    .replace(/\s*\{\s*/g, " {\n")
    .replace(/\s*\}\s*/g, "\n}\n")
    .replace(/;\s*/g, ";\n");

  const lines = normalized
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  let level = 0;
  const out: string[] = [];

  for (const line of lines) {
    if (line.startsWith("}")) {
      level = Math.max(0, level - 1);
    }
    out.push(`${indentStr.repeat(level)}${line}`);
    if (line.endsWith("{")) {
      level++;
    }
  }
  return out.join("\n");
}

function minifyCode(raw: string, lang: CodeLang): string {
  if (lang === "html") {
    return raw
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/>\s+</g, "><")
      .replace(/\s{2,}/g, " ")
      .trim();
  }
  return raw
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s*([{}:;,=()<>])\s*/g, "$1")
    .replace(/\s{2,}/g, " ")
    .trim();
}

export default function CodeFormatterPage() {
  const [lang, setLang] = useState<CodeLang>("html");
  const [indentSize, setIndentSize] = useState<"2" | "4">("2");
  const [input, setInput] = useState<string>(
    '<div class="card"><h2>Hello SnapWorkKit</h2><p>Fast local formatting.</p></div>'
  );
  const [output, setOutput] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);

  const handleBeautify = () => {
    const indentStr = indentSize === "4" ? "    " : "  ";
    const formatted =
      lang === "html"
        ? formatHtml(input, indentStr)
        : formatBracesCode(input, indentStr);
    setOutput(formatted);
    setCopied(false);
  };

  const handleMinify = () => {
    setOutput(minifyCode(input, lang));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
  };

  return (
    <ToolShell
      title="HTML / CSS / JS Code Formatter"
      description="Beautify or minify HTML, CSS, and JavaScript code snippets locally in your browser."
      category="Developer Tools"
      guideTitle="Clean Code Formatting Without External Servers"
      guideText="Paste minified or unformatted HTML, CSS, or JavaScript snippets to re-indent nested blocks cleanly or strip whitespace and comments into a compact single-line string—without sending proprietary source code to third-party formatters."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {(["html", "css", "js"] as CodeLang[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setLang(item)}
              className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-extrabold uppercase border transition cursor-pointer ${
                lang === item
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              {item}
            </button>
          ))}

          <select
            aria-label="Indentation spaces"
            value={indentSize}
            onChange={(e) => setIndentSize(e.target.value as "2" | "4")}
            className="min-h-[38px] rounded-xl border border-slate-300 bg-white px-3 text-xs font-bold text-slate-800"
          >
            <option value="2">2 Spaces</option>
            <option value="4">4 Spaces</option>
          </select>

          <button
            type="button"
            onClick={handleBeautify}
            className="min-h-[38px] rounded-xl bg-blue-600 px-4 py-1.5 text-xs sm:text-sm font-bold text-white hover:bg-blue-700 transition cursor-pointer"
          >
            Beautify
          </button>
          <button
            type="button"
            onClick={handleMinify}
            className="min-h-[38px] rounded-xl border border-slate-300 bg-white px-4 py-1.5 text-xs sm:text-sm font-bold text-slate-800 hover:bg-slate-50 transition cursor-pointer"
          >
            Minify
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="code-input"
              className="block text-xs font-extrabold uppercase tracking-wider text-slate-600"
            >
              Input Code
            </label>
            <textarea
              id="code-input"
              rows={12}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full rounded-2xl border border-slate-300 bg-slate-50/70 p-3.5 font-mono text-xs text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="code-output"
                className="block text-xs font-extrabold uppercase tracking-wider text-slate-600"
              >
                Formatted Output
              </label>
              {output && (
                <button
                  type="button"
                  onClick={() => void handleCopy()}
                  className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
                >
                  {copied ? "Copied!" : "Copy"}
                </button>
              )}
            </div>
            <textarea
              id="code-output"
              rows={12}
              readOnly
              value={output}
              placeholder="Click Beautify or Minify..."
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3.5 font-mono text-xs text-slate-900"
            />
          </div>
        </div>
      </div>
    </ToolShell>
  );
}