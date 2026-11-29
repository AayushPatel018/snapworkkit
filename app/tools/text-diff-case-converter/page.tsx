"use client";

import React, { useMemo, useState } from "react";
import ToolShell from "@/app/components/ToolShell";
import { getRelatedTools } from "@/app/lib/toolRegistry";

type ToolTab = "case" | "diff";

interface DiffRow {
  lineNumber: number;
  left: string;
  right: string;
  status: "same" | "changed" | "added" | "removed";
}

function splitWords(text: string): string[] {
  return text
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_\-]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function toTitleCase(text: string): string {
  return text
    .toLowerCase()
    .replace(/\b([a-z])/g, (char) => char.toUpperCase());
}

function toSentenceCase(text: string): string {
  return text
    .toLowerCase()
    .replace(/(^\s*[a-z]|[.!?]\s+[a-z])/g, (char) => char.toUpperCase());
}

function toCamelCase(text: string): string {
  const words = splitWords(text);
  return words
    .map((word, idx) => {
      const lower = word.toLowerCase();
      return idx === 0 ? lower : lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join("");
}

function toSnakeCase(text: string): string {
  return splitWords(text)
    .map((w) => w.toLowerCase())
    .join("_");
}

function toKebabCase(text: string): string {
  return splitWords(text)
    .map((w) => w.toLowerCase())
    .join("-");
}

export default function TextDiffCaseConverterPage() {
  const [activeTab, setActiveTab] = useState<ToolTab>("case");

  // Case Converter State
  const [sourceText, setSourceText] = useState<string>(
    "snapworkkit browser tools stay on your device"
  );
  const [copiedCase, setCopiedCase] = useState<boolean>(false);

  // Text Diff State
  const [originalText, setOriginalText] = useState<string>(
    "const apiUrl = 'http://localhost:3000';\nconst retries = 2;\nconst debug = true;"
  );
  const [modifiedText, setModifiedText] = useState<string>(
    "const apiUrl = 'https://snapworkkit.netlify.app';\nconst retries = 2;\nconst debug = false;\nconst timeoutMs = 5000;"
  );

  const diffRows = useMemo<DiffRow[]>(() => {
    const leftLines = originalText.split(/\r?\n/);
    const rightLines = modifiedText.split(/\r?\n/);
    const maxLen = Math.max(leftLines.length, rightLines.length);
    const rows: DiffRow[] = [];

    for (let i = 0; i < maxLen; i++) {
      const hasLeft = i < leftLines.length;
      const hasRight = i < rightLines.length;
      const left = hasLeft ? leftLines[i] : "";
      const right = hasRight ? rightLines[i] : "";

      let status: DiffRow["status"] = "same";
      if (!hasLeft && hasRight) status = "added";
      else if (hasLeft && !hasRight) status = "removed";
      else if (left !== right) status = "changed";

      rows.push({
        lineNumber: i + 1,
        left,
        right,
        status,
      });
    }

    return rows;
  }, [originalText, modifiedText]);

  const diffStats = useMemo(() => {
    let unchanged = 0;
    let changed = 0;
    let added = 0;
    let removed = 0;
    for (const row of diffRows) {
      if (row.status === "same") unchanged++;
      else if (row.status === "changed") changed++;
      else if (row.status === "added") added++;
      else if (row.status === "removed") removed++;
    }
    return { unchanged, changed, added, removed };
  }, [diffRows]);

  const applyTransform = (fn: (val: string) => string) => {
    setSourceText((prev) => fn(prev));
    setCopiedCase(false);
  };

  const handleCopyCase = async () => {
    if (!sourceText) return;
    try {
      await navigator.clipboard.writeText(sourceText);
      setCopiedCase(true);
      window.setTimeout(() => setCopiedCase(false), 1800);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <ToolShell
      title="Text Case Converter & Diff Checker"
      description="Convert text between UPPERCASE, lowercase, Title Case, camelCase, and snake_case, or compare two text blocks line-by-line locally."
      category="Developer Tools"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Developer Tools" },
        { label: "Text Case & Diff" },
      ]}
      relatedTools={getRelatedTools("/tools/text-diff-case-converter", 3)}
      guideSection={
        <div className="space-y-3">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            How to Convert Text Case or Compare Two Files
          </h2>
          <ol className="list-decimal pl-5 space-y-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            <li>
              Use the <strong>Case Converter</strong> tab to instantly switch headings, essays,
              or variable names between Title Case, camelCase, snake_case, and kebab-case.
            </li>
            <li>
              Switch to the <strong>Text Diff Checker</strong> tab to paste original and updated
              text or code and spot added, removed, or modified lines immediately.
            </li>
          </ol>
        </div>
      }
      faqSection={
        <div className="space-y-3">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            Frequently Asked Questions
          </h2>
          <div className="space-y-2 text-sm text-slate-600">
            <p className="font-bold text-slate-800">Is my code or text diff uploaded to a server?</p>
            <p>
              No. Both case transformations and line-by-line comparisons execute locally in
              your browser memory. Confidential notes and source code never leave your device.
            </p>
          </div>
        </div>
      }
    >
      <div className="space-y-5">
        {/* Mode Tabs */}
        <div role="tablist" aria-label="Text tool mode" className="flex flex-wrap gap-2">
          {[
            { id: "case" as const, label: "Case Converter & Cleaner" },
            { id: "diff" as const, label: "Side-by-Side Text Diff" },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                  active
                    ? "bg-blue-600 text-white border-blue-600 shadow-2xs"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* CASE CONVERTER TAB */}
        {activeTab === "case" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="case-textarea" className="block text-xs font-bold text-slate-700">
                Your Text
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!sourceText}
                  onClick={() => void handleCopyCase()}
                  className="min-h-[34px] px-3 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-blue-300 disabled:opacity-40 text-xs font-bold text-slate-800 transition cursor-pointer"
                >
                  {copiedCase ? "Copied!" : "Copy Text"}
                </button>
                <button
                  type="button"
                  onClick={() => setSourceText("")}
                  className="min-h-[34px] px-3 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 transition cursor-pointer"
                >
                  Clear
                </button>
              </div>
            </div>

            <textarea
              id="case-textarea"
              rows={6}
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              placeholder="Type or paste text to transform..."
              className="w-full rounded-2xl border border-slate-300 bg-white p-3.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => applyTransform((t) => t.toUpperCase())}
                className="min-h-[40px] px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition cursor-pointer"
              >
                UPPERCASE
              </button>
              <button
                type="button"
                onClick={() => applyTransform((t) => t.toLowerCase())}
                className="min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-800 transition cursor-pointer"
              >
                lowercase
              </button>
              <button
                type="button"
                onClick={() => applyTransform(toTitleCase)}
                className="min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-800 transition cursor-pointer"
              >
                Title Case
              </button>
              <button
                type="button"
                onClick={() => applyTransform(toSentenceCase)}
                className="min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-800 transition cursor-pointer"
              >
                Sentence case
              </button>
              <button
                type="button"
                onClick={() => applyTransform(toCamelCase)}
                className="min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-800 transition cursor-pointer"
              >
                camelCase
              </button>
              <button
                type="button"
                onClick={() => applyTransform(toSnakeCase)}
                className="min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-800 transition cursor-pointer"
              >
                snake_case
              </button>
              <button
                type="button"
                onClick={() => applyTransform(toKebabCase)}
                className="min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-800 transition cursor-pointer"
              >
                kebab-case
              </button>
              <button
                type="button"
                onClick={() => applyTransform((t) => t.replace(/[ \t]+/g, " ").trim())}
                className="min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 transition cursor-pointer"
              >
                Clean Extra Spaces
              </button>
            </div>
          </div>
        )}

        {/* DIFF CHECKER TAB */}
        {activeTab === "diff" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="diff-original" className="block text-xs font-bold text-slate-700">
                  Original Text
                </label>
                <textarea
                  id="diff-original"
                  rows={6}
                  value={originalText}
                  onChange={(e) => setOriginalText(e.target.value)}
                  className="w-full rounded-2xl border border-slate-300 bg-white p-3 font-mono text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="diff-modified" className="block text-xs font-bold text-slate-700">
                  Modified Text
                </label>
                <textarea
                  id="diff-modified"
                  rows={6}
                  value={modifiedText}
                  onChange={(e) => setModifiedText(e.target.value)}
                  className="w-full rounded-2xl border border-slate-300 bg-white p-3 font-mono text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>

            {/* Diff Summary Pills */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                {diffStats.unchanged} unchanged
              </span>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-900">
                {diffStats.changed} modified
              </span>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-800">
                +{diffStats.added} added
              </span>
              <span className="rounded-full bg-rose-100 px-3 py-1 text-rose-800">
                -{diffStats.removed} removed
              </span>
            </div>

            {/* Line-by-Line Comparison Table */}
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left font-mono text-xs border-collapse">
                <thead className="bg-slate-100 text-slate-700">
                  <tr>
                    <th className="w-12 px-3 py-2 border-b border-slate-200">#</th>
                    <th className="px-3 py-2 border-b border-slate-200">Original</th>
                    <th className="px-3 py-2 border-b border-slate-200">Modified</th>
                  </tr>
                </thead>
                <tbody>
                  {diffRows.map((row) => {
                    const rowBg =
                      row.status === "changed"
                        ? "bg-amber-50/80"
                        : row.status === "added"
                        ? "bg-emerald-50/80"
                        : row.status === "removed"
                        ? "bg-rose-50/80"
                        : "bg-white";
                    return (
                      <tr key={row.lineNumber} className={`${rowBg} border-b border-slate-100`}>
                        <td className="px-3 py-2 text-slate-500 select-none">{row.lineNumber}</td>
                        <td className="px-3 py-2 text-slate-800 whitespace-pre-wrap break-all">
                          {row.left || <span className="text-slate-400">—</span>}
                        </td>
                        <td className="px-3 py-2 text-slate-800 whitespace-pre-wrap break-all">
                          {row.right || <span className="text-slate-400">—</span>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </ToolShell>
  );
}