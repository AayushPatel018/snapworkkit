"use client";

import React, { useState } from "react";
import { degrees, PDFDocument, rgb, StandardFonts } from "pdf-lib";
import ToolShell from "@/app/components/ToolShell";
import Dropzone from "@/app/components/Dropzone";
import { ActionButton, AlertBox, ToastNotice } from "@/app/components/ui";
import { getRelatedTools } from "@/app/lib/toolRegistry";

type StudioMode = "rotate" | "reverse" | "extract" | "remove" | "number";

function parsePageRanges(input: string, totalPages: number): number[] {
  const result = new Set<number>();
  const parts = input
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  for (const part of parts) {
    if (part.includes("-")) {
      const [startRaw, endRaw] = part.split("-").map((n) => Number(n.trim()));
      if (!Number.isInteger(startRaw) || !Number.isInteger(endRaw)) continue;
      const start = Math.max(1, Math.min(startRaw, endRaw));
      const end = Math.min(totalPages, Math.max(startRaw, endRaw));
      for (let p = start; p <= end; p++) {
        result.add(p - 1);
      }
    } else {
      const pageNum = Number(part);
      if (Number.isInteger(pageNum) && pageNum >= 1 && pageNum <= totalPages) {
        result.add(pageNum - 1);
      }
    }
  }

  return Array.from(result).sort((a, b) => a - b);
}

export default function PdfPageStudioPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [mode, setMode] = useState<StudioMode>("rotate");
  const [rotationAngle, setRotationAngle] = useState<90 | 180 | 270>(90);
  const [pageRangeInput, setPageRangeInput] = useState<string>("1");
  const [numberPosition, setNumberPosition] = useState<"bottom-center" | "bottom-right">("bottom-center");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [progress, setProgress] = useState<number | null>(null);

  const triggerDownload = (bytes: Uint8Array, fileName: string) => {
    const buffer = new ArrayBuffer(bytes.byteLength);
    new Uint8Array(buffer).set(bytes);
    const blob = new Blob([buffer], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = fileName;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const handleProcessPdf = async () => {
    setErrorMessage(null);
    setStatusMessage(null);

    if (files.length === 0) {
      setErrorMessage("Please select a PDF file first.");
      return;
    }

    const file = files[0];
    setIsProcessing(true);
    setProgress(20);

    try {
      const arrayBuffer = await file.arrayBuffer();
      const sourceDoc = await PDFDocument.load(arrayBuffer, { ignoreEncryption: false });
      const totalPages = sourceDoc.getPageCount();
      setProgress(55);

      const baseName = file.name.replace(/\.pdf$/i, "");

      if (mode === "rotate") {
        const pages = sourceDoc.getPages();
        for (const page of pages) {
          const currentRotation = page.getRotation().angle;
          page.setRotation(degrees((currentRotation + rotationAngle) % 360));
        }
        setProgress(85);
        const outBytes = await sourceDoc.save();
        triggerDownload(outBytes, `${baseName}-rotated-${rotationAngle}.pdf`);
        setStatusMessage(`Rotated all ${totalPages} page(s) by ${rotationAngle}° and downloaded.`);
      } else if (mode === "reverse") {
        const reversedDoc = await PDFDocument.create();
        const indices = Array.from({ length: totalPages }, (_, i) => totalPages - 1 - i);
        const copied = await reversedDoc.copyPages(sourceDoc, indices);
        copied.forEach((p) => reversedDoc.addPage(p));
        setProgress(85);
        const outBytes = await reversedDoc.save();
        triggerDownload(outBytes, `${baseName}-reversed.pdf`);
        setStatusMessage(`Reversed page order (${totalPages} pages) and downloaded.`);
      } else if (mode === "extract") {
        const selectedIndices = parsePageRanges(pageRangeInput, totalPages);
        if (selectedIndices.length === 0) {
          throw new Error(`Enter valid page numbers between 1 and ${totalPages} (e.g., 1, 2-4).`);
        }
        const extractedDoc = await PDFDocument.create();
        const copied = await extractedDoc.copyPages(sourceDoc, selectedIndices);
        copied.forEach((p) => extractedDoc.addPage(p));
        setProgress(85);
        const outBytes = await extractedDoc.save();
        triggerDownload(outBytes, `${baseName}-extracted.pdf`);
        setStatusMessage(`Extracted ${selectedIndices.length} page(s) and downloaded.`);
      } else if (mode === "remove") {
        const removeSet = new Set(parsePageRanges(pageRangeInput, totalPages));
        if (removeSet.size === 0) {
          throw new Error(`Enter valid page numbers to remove between 1 and ${totalPages}.`);
        }
        const keepIndices = Array.from({ length: totalPages }, (_, i) => i).filter(
          (idx) => !removeSet.has(idx)
        );
        if (keepIndices.length === 0) {
          throw new Error("Cannot remove every page from the PDF.");
        }
        const keptDoc = await PDFDocument.create();
        const copied = await keptDoc.copyPages(sourceDoc, keepIndices);
        copied.forEach((p) => keptDoc.addPage(p));
        setProgress(85);
        const outBytes = await keptDoc.save();
        triggerDownload(outBytes, `${baseName}-trimmed.pdf`);
        setStatusMessage(`Removed ${removeSet.size} page(s); ${keepIndices.length} page(s) kept.`);
      } else if (mode === "number") {
        const font = await sourceDoc.embedFont(StandardFonts.HelveticaBold);
        const pages = sourceDoc.getPages();
        pages.forEach((page, index) => {
          const { width } = page.getSize();
          const label = `Page ${index + 1} of ${totalPages}`;
          const fontSize = 10;
          const textWidth = font.widthOfTextAtSize(label, fontSize);
          const x =
            numberPosition === "bottom-right"
              ? Math.max(24, width - textWidth - 28)
              : Math.max(24, (width - textWidth) / 2);

          page.drawText(label, {
            x,
            y: 18,
            size: fontSize,
            font,
            color: rgb(0.25, 0.28, 0.35),
          });
        });
        setProgress(85);
        const outBytes = await sourceDoc.save();
        triggerDownload(outBytes, `${baseName}-numbered.pdf`);
        setStatusMessage(`Added page numbers to ${totalPages} page(s) and downloaded.`);
      }

      setProgress(100);
      setToastMessage("PDF processed locally in your browser.");
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Unable to process this PDF. Check if the file is encrypted or corrupted.";
      setErrorMessage(msg);
    } finally {
      setIsProcessing(false);
    }
  };

  const modeLabels: Array<{ id: StudioMode; label: string }> = [
    { id: "rotate", label: "Rotate Pages" },
    { id: "reverse", label: "Reverse Order" },
    { id: "extract", label: "Extract Pages" },
    { id: "remove", label: "Remove Pages" },
    { id: "number", label: "Page Numbers" },
  ];

  return (
    <ToolShell
      title="PDF Page Studio"
      description="Rotate, reverse page order, extract page ranges, delete unwanted pages, or add page numbers to any PDF directly in your browser."
      category="PDF Tools"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "PDF Tools" },
        { label: "PDF Page Studio" },
      ]}
      relatedTools={getRelatedTools("/tools/pdf-page-studio", 3)}
      guideSection={
        <div className="space-y-2">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            How to Use PDF Page Studio
          </h2>
          <ol className="list-decimal pl-5 space-y-1.5 text-sm sm:text-base text-slate-600">
            <li>Select a PDF document using the dropzone above.</li>
            <li>Choose the action you need: Rotate, Reverse Order, Extract Pages, Remove Pages, or Page Numbers.</li>
            <li>Configure the angle, page range (such as 1, 3-5), or numbering placement.</li>
            <li>Click Run PDF Action to generate and download the updated PDF locally.</li>
          </ol>
        </div>
      }
      faqSection={
        <div className="space-y-3">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            Frequently Asked Questions
          </h2>
          <div className="space-y-2 text-sm text-slate-600">
            <p className="font-bold text-slate-800">Are my PDF documents uploaded to a server?</p>
            <p>No. All PDF operations run locally in your browser using pdf-lib.</p>
            <p className="font-bold text-slate-800 pt-1">How do page ranges work for Extract or Remove?</p>
            <p>Enter comma-separated page numbers or ranges starting from page 1, for example: 1, 3, 5-8.</p>
          </div>
        </div>
      }
    >
      <div className="space-y-6">
        <Dropzone
          accept="application/pdf,.pdf"
          multiple={false}
          files={files}
          onFilesChange={(next) => {
            setFiles(next);
            setStatusMessage(null);
            setErrorMessage(null);
            setProgress(null);
          }}
          label="Drop a PDF file here or choose from your device"
          helperText="Single PDF file • Processed 100% locally in your browser"
          progressPercent={progress}
          progressLabel="Updating PDF pages..."
        />

        {/* Action Mode Selector */}
        <div className="space-y-2">
          <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
            Select Page Action
          </span>
          <div className="flex flex-wrap gap-2">
            {modeLabels.map((item) => {
              const active = mode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setMode(item.id);
                    setStatusMessage(null);
                    setErrorMessage(null);
                  }}
                  className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                    active
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mode-Specific Controls */}
        {mode === "rotate" && (
          <div className="space-y-2">
            <label htmlFor="rotation-angle" className="block text-sm font-bold text-slate-800">
              Rotation Angle (Clockwise)
            </label>
            <select
              id="rotation-angle"
              value={rotationAngle}
              onChange={(e) => setRotationAngle(Number(e.target.value) as 90 | 180 | 270)}
              className="min-h-[44px] w-full sm:w-64 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-900"
            >
              <option value={90}>90° Clockwise</option>
              <option value={180}>180° (Upside Down)</option>
              <option value={270}>270° (90° Counter-Clockwise)</option>
            </select>
          </div>
        )}

        {(mode === "extract" || mode === "remove") && (
          <div className="space-y-2">
            <label htmlFor="page-range-input" className="block text-sm font-bold text-slate-800">
              {mode === "extract" ? "Pages to Extract" : "Pages to Remove"}
            </label>
            <input
              id="page-range-input"
              type="text"
              value={pageRangeInput}
              onChange={(e) => setPageRangeInput(e.target.value)}
              placeholder="e.g., 1, 2, 4-6"
              className="min-h-[44px] w-full sm:max-w-md rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
            />
          </div>
        )}

        {mode === "number" && (
          <div className="space-y-2">
            <label htmlFor="number-position" className="block text-sm font-bold text-slate-800">
              Page Number Placement
            </label>
            <select
              id="number-position"
              value={numberPosition}
              onChange={(e) =>
                setNumberPosition(e.target.value as "bottom-center" | "bottom-right")
              }
              className="min-h-[44px] w-full sm:w-64 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-900"
            >
              <option value="bottom-center">Bottom Center (Page X of Y)</option>
              <option value="bottom-right">Bottom Right (Page X of Y)</option>
            </select>
          </div>
        )}

        {errorMessage && <AlertBox tone="error" message={errorMessage} />}
        {statusMessage && <AlertBox tone="success" message={statusMessage} />}

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <ActionButton
            type="button"
            variant="primary"
            disabled={isProcessing || files.length === 0}
            onClick={handleProcessPdf}
          >
            {isProcessing ? "Processing..." : "Run PDF Action & Download"}
          </ActionButton>
          {files.length > 0 && (
            <ActionButton
              type="button"
              variant="secondary"
              disabled={isProcessing}
              onClick={() => {
                setFiles([]);
                setStatusMessage(null);
                setErrorMessage(null);
                setProgress(null);
              }}
            >
              Clear File
            </ActionButton>
          )}
        </div>
      </div>

      <ToastNotice message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </ToolShell>
  );
}