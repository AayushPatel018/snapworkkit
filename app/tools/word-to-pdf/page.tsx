"use client";

import React, { useEffect, useRef, useState } from "react";
import mammoth from "mammoth";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import ToolShell from "@/app/components/ToolShell";

function sanitizeForWinAnsi(text: string): string {
  return text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u2022/g, "*")
    .replace(/\u00A0/g, " ")
    .replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF]/g, " ");
}

function wrapLine(
  text: string,
  maxWidth: number,
  font: Awaited<ReturnType<PDFDocument["embedFont"]>>,
  fontSize: number
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = words[0];

  for (let i = 1; i < words.length; i++) {
    const candidate = `${current} ${words[i]}`;
    if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
    }
  }
  lines.push(current);
  return lines;
}

export default function WordToPdfPage() {
  const [fileName, setFileName] = useState<string>("");
  const [extractedPreview, setExtractedPreview] = useState<string>("");
  const [pdfUrl, setPdfUrl] = useState<string>("");
  const [pageCount, setPageCount] = useState<number>(0);
  const [busy, setBusy] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const prevUrlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (prevUrlRef.current) URL.revokeObjectURL(prevUrlRef.current);
    };
  }, []);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");
    setPdfUrl("");
    setExtractedPreview("");
    setPageCount(0);

    if (!file.name.toLowerCase().endsWith(".docx")) {
      setError("Please select a valid .docx Word document.");
      return;
    }

    setBusy(true);
    setFileName(file.name);

    try {
      const arrayBuffer = await file.arrayBuffer();
      const result = await mammoth.extractRawText({ arrayBuffer });
      const cleanText = sanitizeForWinAnsi(result.value || "").trim();

      if (!cleanText) {
        setError("No readable text found in this .docx file.");
        setBusy(false);
        return;
      }

      setExtractedPreview(cleanText.slice(0, 1200));

      const pdfDoc = await PDFDocument.create();
      const regularFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

      const pageWidth = 595.28; // A4
      const pageHeight = 841.89;
      const margin = 52;
      const maxWidth = pageWidth - margin * 2;

      let page = pdfDoc.addPage([pageWidth, pageHeight]);
      let y = pageHeight - margin;

      const paragraphs = cleanText.split(/\r?\n/);

      for (const rawPara of paragraphs) {
        const trimmed = rawPara.trim();
        if (!trimmed) {
          y -= 10;
          if (y < margin + 20) {
            page = pdfDoc.addPage([pageWidth, pageHeight]);
            y = pageHeight - margin;
          }
          continue;
        }

        const isHeading =
          trimmed.length < 75 &&
          !trimmed.endsWith(".") &&
          !trimmed.endsWith(",") &&
          trimmed === trimmed.replace(/^[a-z]/, (c) => c.toUpperCase());

        const font = isHeading ? boldFont : regularFont;
        const fontSize = isHeading ? 13 : 11;
        const lineHeight = isHeading ? 19 : 16.5;

        const lines = wrapLine(trimmed, maxWidth, font, fontSize);
        for (const line of lines) {
          if (y < margin + lineHeight) {
            page = pdfDoc.addPage([pageWidth, pageHeight]);
            y = pageHeight - margin;
          }
          page.drawText(line, {
            x: margin,
            y,
            size: fontSize,
            font,
            color: rgb(0.08, 0.11, 0.17),
          });
          y -= lineHeight;
        }
        y -= isHeading ? 6 : 4;
      }

      const pdfBytes = await pdfDoc.save({ useObjectStreams: true });
      const blob = new Blob([new Uint8Array(pdfBytes)], { type: "application/pdf" });
      if (prevUrlRef.current) URL.revokeObjectURL(prevUrlRef.current);
      const url = URL.createObjectURL(blob);
      prevUrlRef.current = url;

      setPdfUrl(url);
      setPageCount(pdfDoc.getPageCount());
    } catch {
      setError("Could not convert this Word file. Ensure it is an unencrypted .docx document.");
    } finally {
      setBusy(false);
    }
  };

  const downloadName = fileName
    ? fileName.replace(/\.docx$/i, "") + ".pdf"
    : "document.pdf";

  return (
    <ToolShell
      title="Word to PDF Converter"
      description="Convert Microsoft Word (.docx) documents into clean A4 PDF files directly inside your browser."
      category="PDF Tools"
      guideTitle="How Word to PDF Conversion Works"
      guideText="Select any standard .docx file from your phone or computer. SnapWorkKit extracts the document text structure locally using Mammoth and builds a clean A4 PDF with pdf-lib—without uploading your resume, report, or assignment to any server. Note: best suited for text documents, assignments, and reports; complex floating WordArt shapes may simplify."
      faqs={[
        {
          question: "Does this support .docx files created in Google Docs or WPS Office?",
          answer:
            "Yes. Any standard .docx file exported from Microsoft Word, Google Docs, LibreOffice Writer, or WPS Office converts cleanly.",
        },
        {
          question: "Is my Word document uploaded to convert it?",
          answer:
            "No. File parsing and PDF generation run 100% locally in your browser's memory.",
        },
      ]}
    >
      <div className="space-y-5">
        <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-blue-300 bg-blue-50/50 p-7 text-center hover:border-blue-500 transition cursor-pointer">
          <span className="text-sm sm:text-base font-extrabold text-slate-900">
            {fileName ? `Selected: ${fileName}` : "Choose a Word (.docx) file"}
          </span>
          <span className="text-xs text-slate-600 mt-1">
            Converts locally to A4 PDF • No upload
          </span>
          <input
            type="file"
            accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>

        {busy && (
          <p className="text-sm font-semibold text-blue-700">
            Converting Word document to PDF...
          </p>
        )}

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm font-semibold text-rose-800"
          >
            {error}
          </div>
        )}

        {pdfUrl && (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-extrabold text-emerald-950">
                PDF Ready ({pageCount} {pageCount === 1 ? "page" : "pages"})
              </p>
              <p className="text-xs text-emerald-800">{downloadName}</p>
            </div>
            <a
              href={pdfUrl}
              download={downloadName}
              className="min-h-[44px] inline-flex items-center rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700 transition"
            >
              Download PDF
            </a>
          </div>
        )}

        {extractedPreview && (
          <div className="space-y-1.5">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Document Text Preview
            </h2>
            <pre className="max-h-48 overflow-auto rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700 whitespace-pre-wrap font-sans">
              {extractedPreview}
              {extractedPreview.length >= 1200 ? "..." : ""}
            </pre>
          </div>
        )}
      </div>
    </ToolShell>
  );
}