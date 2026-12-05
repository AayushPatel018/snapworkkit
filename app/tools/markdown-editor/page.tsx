"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import ToolShell from "@/app/components/ToolShell";

const SAMPLE_MARKDOWN = `# Project Synopsis — SnapWorkKit

## 1. Overview
**SnapWorkKit** is a privacy-first suite of browser utilities designed for students and developers.

### Key Features
- 100% local browser processing
- Zero server file uploads
- Instant mobile-friendly interface

## 2. How to Use
1. Write or paste your formatted notes on the left.
2. Inspect the live formatted preview on the right.
3. Export as **PDF**, **Word (.doc)**, or **HTML**.
`;

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderInline(text: string): string {
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-slate-100 font-mono text-xs">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

function markdownToHtml(md: string): string {
  const lines = md.split(/\r?\n/);
  const out: string[] = [];
  let inUl = false;
  let inOl = false;

  const closeLists = () => {
    if (inUl) {
      out.push("</ul>");
      inUl = false;
    }
    if (inOl) {
      out.push("</ol>");
      inOl = false;
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      closeLists();
      continue;
    }
    if (trimmed.startsWith("### ")) {
      closeLists();
      out.push(`<h3 class="text-base font-bold text-slate-900 mt-3">${renderInline(trimmed.slice(4))}</h3>`);
    } else if (trimmed.startsWith("## ")) {
      closeLists();
      out.push(`<h2 class="text-lg font-extrabold text-slate-900 mt-4">${renderInline(trimmed.slice(3))}</h2>`);
    } else if (trimmed.startsWith("# ")) {
      closeLists();
      out.push(`<h1 class="text-2xl font-extrabold text-slate-900 mb-2">${renderInline(trimmed.slice(2))}</h1>`);
    } else if (/^[-*]\s+/.test(trimmed)) {
      if (inOl) {
        out.push("</ol>");
        inOl = false;
      }
      if (!inUl) {
        out.push('<ul class="list-disc pl-5 space-y-1">');
        inUl = true;
      }
      out.push(`<li>${renderInline(trimmed.replace(/^[-*]\s+/, ""))}</li>`);
    } else if (/^\d+\.\s+/.test(trimmed)) {
      if (inUl) {
        out.push("</ul>");
        inUl = false;
      }
      if (!inOl) {
        out.push('<ol class="list-decimal pl-5 space-y-1">');
        inOl = true;
      }
      out.push(`<li>${renderInline(trimmed.replace(/^\d+\.\s+/, ""))}</li>`);
    } else {
      closeLists();
      out.push(`<p class="leading-relaxed">${renderInline(trimmed)}</p>`);
    }
  }
  closeLists();
  return out.join("\n");
}

export default function MarkdownEditorPage() {
  const [markdown, setMarkdown] = useState<string>(SAMPLE_MARKDOWN);
  const [statusMsg, setStatusMsg] = useState<string>("");
  const prevUrlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (prevUrlRef.current) URL.revokeObjectURL(prevUrlRef.current);
    };
  }, []);

  const previewHtml = useMemo(() => markdownToHtml(markdown), [markdown]);

  const triggerDownload = (blob: Blob, filename: string) => {
    if (prevUrlRef.current) URL.revokeObjectURL(prevUrlRef.current);
    const url = URL.createObjectURL(blob);
    prevUrlRef.current = url;
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    setStatusMsg(`Downloaded ${filename}`);
  };

  const exportHtml = () => {
    const fullDoc = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Document</title></head><body style="font-family:Arial,sans-serif;max-width:760px;margin:40px auto;line-height:1.6;">${previewHtml}</body></html>`;
    triggerDownload(new Blob([fullDoc], { type: "text/html;charset=utf-8" }), "document.html");
  };

  const exportWordDoc = () => {
    const wordHtml = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word'><head><meta charset='utf-8'></head><body style="font-family:Calibri,Arial,sans-serif;line-height:1.5;">${previewHtml}</body></html>`;
    triggerDownload(new Blob([wordHtml], { type: "application/msword" }), "formatted-document.doc");
  };

  const exportPdf = async () => {
    const pdfDoc = await PDFDocument.create();
    const regular = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

    const pageWidth = 595.28;
    const pageHeight = 841.89;
    const margin = 50;
    const maxWidth = pageWidth - margin * 2;
    let page = pdfDoc.addPage([pageWidth, pageHeight]);
    let y = pageHeight - margin;

    for (const rawLine of markdown.split(/\r?\n/)) {
      const clean = rawLine
        .replace(/^#{1,3}\s+/, "")
        .replace(/\*\*([^*]+)\*\*/g, "$1")
        .replace(/\*([^*]+)\*/g, "$1")
        .replace(/`([^`]+)`/g, "$1")
        .replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF]/g, " ")
        .trim();

      if (!clean) {
        y -= 10;
        continue;
      }

      const isHeader = rawLine.trim().startsWith("#");
      const font = isHeader ? bold : regular;
      const size = rawLine.trim().startsWith("# ") ? 16 : isHeader ? 13 : 11;
      const lineGap = size + 6;

      const words = clean.split(/\s+/);
      let current = "";
      for (const word of words) {
        const test = current ? `${current} ${word}` : word;
        if (font.widthOfTextAtSize(test, size) <= maxWidth) {
          current = test;
        } else {
          if (y < margin + lineGap) {
            page = pdfDoc.addPage([pageWidth, pageHeight]);
            y = pageHeight - margin;
          }
          page.drawText(current, { x: margin, y, size, font, color: rgb(0.08, 0.1, 0.16) });
          y -= lineGap;
          current = word;
        }
      }
      if (current) {
        if (y < margin + lineGap) {
          page = pdfDoc.addPage([pageWidth, pageHeight]);
          y = pageHeight - margin;
        }
        page.drawText(current, { x: margin, y, size, font, color: rgb(0.08, 0.1, 0.16) });
        y -= lineGap + 3;
      }
    }

    const bytes = await pdfDoc.save();
    triggerDownload(new Blob([new Uint8Array(bytes)], { type: "application/pdf" }), "formatted-document.pdf");
  };

  return (
    <ToolShell
      title="Markdown & Document Formatter"
      description="Write formatted notes, project synopses, or READMEs with live preview and export to PDF, Word (.doc), or HTML."
      category="Student Tools"
      guideTitle="Quick Formatting Shortcuts"
      guideText="Use # for main title, ## for section headings, **bold** for emphasis, and - or 1. for bullet and numbered lists. Everything renders live in your browser and exports cleanly without cloud accounts."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void exportPdf()}
            className="min-h-[40px] rounded-xl bg-blue-600 px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-blue-700 transition cursor-pointer"
          >
            Export PDF
          </button>
          <button
            type="button"
            onClick={exportWordDoc}
            className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-slate-800 hover:bg-slate-50 transition cursor-pointer"
          >
            Export Word (.doc)
          </button>
          <button
            type="button"
            onClick={exportHtml}
            className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-slate-800 hover:bg-slate-50 transition cursor-pointer"
          >
            Export HTML
          </button>
          {statusMsg && (
            <span className="text-xs font-bold text-emerald-700 ml-auto">{statusMsg}</span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="md-input"
              className="block text-xs font-extrabold uppercase tracking-wider text-slate-600"
            >
              Markdown Input
            </label>
            <textarea
              id="md-input"
              rows={14}
              value={markdown}
              onChange={(e) => setMarkdown(e.target.value)}
              className="w-full rounded-2xl border border-slate-300 bg-slate-50/70 p-3.5 font-mono text-xs sm:text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-600">
              Live Formatted Preview
            </span>
            <div
              className="min-h-[310px] rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-800 space-y-2 overflow-auto"
              dangerouslySetInnerHTML={{ __html: previewHtml }}
            />
          </div>
        </div>
      </div>
    </ToolShell>
  );
}