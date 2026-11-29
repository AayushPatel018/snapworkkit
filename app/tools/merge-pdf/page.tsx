"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { PDFDocument } from "pdf-lib";
import { AlertBox } from "@/app/components/ui";
import { getRelatedTools } from "@/app/lib/toolRegistry";

interface QueuedPdf {
  id: string;
  file: File;
  pageCount: number;
}

export default function MergePdfPage() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [items, setItems] = useState<QueuedPdf[]>([]);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isMerging, setIsMerging] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const relatedTools = getRelatedTools("/tools/merge-pdf", 3);

  const addPdfFiles = async (fileList: FileList | null) => {
    setErrorMessage(null);
    setSuccessMessage(null);
    if (!fileList || fileList.length === 0) return;

    const incoming = Array.from(fileList);
    const nextQueued: QueuedPdf[] = [];

    for (const file of incoming) {
      if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
        setErrorMessage(`"${file.name}" is not a PDF file.`);
        continue;
      }
      try {
        const buffer = await file.arrayBuffer();
        const doc = await PDFDocument.load(buffer);
        nextQueued.push({
          id: `${file.name}-${file.size}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          file,
          pageCount: doc.getPageCount(),
        });
      } catch {
        setErrorMessage(
          `Could not read "${file.name}". It may be password-protected or corrupted.`
        );
      }
    }

    if (nextQueued.length > 0) {
      setItems((prev) => [...prev, ...nextQueued]);
    }
  };

  const moveItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    setItems(copy);
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    setSuccessMessage(null);
  };

  const handleMerge = async () => {
    setErrorMessage(null);
    setSuccessMessage(null);

    if (items.length < 2) {
      setErrorMessage("Please add at least 2 PDF files to merge.");
      return;
    }

    setIsMerging(true);
    try {
      const mergedPdf = await PDFDocument.create();

      for (const item of items) {
        const bytes = await item.file.arrayBuffer();
        const sourceDoc = await PDFDocument.load(bytes);
        const copiedPages = await mergedPdf.copyPages(sourceDoc, sourceDoc.getPageIndices());
        copiedPages.forEach((page) => mergedPdf.addPage(page));
      }

      const outputBytes = await mergedPdf.save();
      const blob = new Blob([new Uint8Array(outputBytes)], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "merged-snapworkkit.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);

      setSuccessMessage(
        `Merged ${items.length} PDFs (${mergedPdf.getPageCount()} total pages) locally in your browser.`
      );
    } catch {
      setErrorMessage("Failed to merge PDFs. Please verify none of the files are encrypted.");
    } finally {
      setIsMerging(false);
    }
  };

  const totalPages = items.reduce((sum, item) => sum + item.pageCount, 0);
  const currentStep = items.length === 0 ? 1 : items.length === 1 ? 2 : 3;

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-slate-500">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-blue-600 transition">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/?category=PDF+Tools#all-tools" className="hover:text-blue-600 transition">
              PDF
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-semibold text-slate-800">Merge PDF</li>
        </ol>
      </nav>

      {/* Header */}
      <header className="space-y-2 max-w-3xl">
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Merge PDF files
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Combine PDFs into one document. Everything runs on your device, so your files stay
          private.
        </p>
      </header>

      {/* Figma 2-Column Layout (Main Workspace Left + Sidebar Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 8 Columns: Interactive Workspace + Guide + FAQ */}
        <div className="lg:col-span-8 space-y-6">
          <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-2xs space-y-5">
            {/* 3-Step Visual Stepper */}
            <ol className="grid grid-cols-3 gap-2 text-xs font-bold">
              <li
                className={`rounded-xl border px-3 py-2 flex items-center gap-2 ${
                  currentStep >= 1
                    ? "border-blue-200 bg-blue-50 text-blue-700"
                    : "border-slate-200 bg-slate-50 text-slate-500"
                }`}
              >
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white text-[11px]">
                  1
                </span>
                <span className="truncate">Add files</span>
              </li>
              <li
                className={`rounded-xl border px-3 py-2 flex items-center gap-2 ${
                  currentStep >= 2
                    ? "border-blue-200 bg-blue-50 text-blue-700"
                    : "border-slate-200 bg-slate-50 text-slate-500"
                }`}
              >
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white text-[11px]">
                  2
                </span>
                <span className="truncate">Set order</span>
              </li>
              <li
                className={`rounded-xl border px-3 py-2 flex items-center gap-2 ${
                  currentStep >= 3
                    ? "border-blue-200 bg-blue-50 text-blue-700"
                    : "border-slate-200 bg-slate-50 text-slate-500"
                }`}
              >
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white text-[11px]">
                  3
                </span>
                <span className="truncate">Merge &amp; download</span>
              </li>
            </ol>

            {/* Dropzone */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => inputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  inputRef.current?.click();
                }
              }}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                void addPdfFiles(e.dataTransfer.files);
              }}
              className={`rounded-2xl border-2 border-dashed px-5 py-8 text-center transition cursor-pointer flex flex-col items-center justify-center gap-2.5 ${
                isDragging
                  ? "border-blue-600 bg-blue-50/70"
                  : "border-slate-300 bg-slate-50/70 hover:border-blue-400 hover:bg-blue-50/30"
              }`}
            >
              <input
                ref={inputRef}
                type="file"
                accept="application/pdf,.pdf"
                multiple
                onChange={(e) => {
                  void addPdfFiles(e.target.files);
                  e.target.value = "";
                }}
                className="sr-only"
              />
              <p className="text-sm sm:text-base font-extrabold text-slate-900">
                Drop PDFs here or choose files
              </p>
              <p className="text-xs text-slate-500">
                Select two or more PDFs. Nothing is uploaded.
              </p>
              <span className="mt-1 min-h-[42px] inline-flex items-center rounded-xl bg-blue-600 px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-2xs">
                Choose PDF files
              </span>
            </div>

            {errorMessage && <AlertBox tone="error" message={errorMessage} />}
            {successMessage && <AlertBox tone="success" message={successMessage} />}

            {/* File Queue with Page Counts & Up/Down Reorder */}
            {items.length > 0 && (
              <ul aria-label="PDF files to merge" className="space-y-2">
                {items.map((item, index) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-xs sm:text-sm"
                  >
                    <div className="min-w-0 flex-1 flex items-center gap-2.5">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-100 text-blue-700 text-xs font-extrabold">
                        {index + 1}
                      </span>
                      <span className="truncate font-bold text-slate-900">{item.file.name}</span>
                      <span className="shrink-0 rounded-full bg-white border border-slate-200 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                        {item.pageCount} {item.pageCount === 1 ? "page" : "pages"}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={index === 0}
                        onClick={() => moveItem(index, -1)}
                        aria-label={`Move ${item.file.name} up`}
                        className="min-h-[36px] min-w-[36px] rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        disabled={index === items.length - 1}
                        onClick={() => moveItem(index, 1)}
                        aria-label={`Move ${item.file.name} down`}
                        className="min-h-[36px] min-w-[36px] rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.file.name}`}
                        className="min-h-[36px] min-w-[36px] rounded-lg border border-rose-200 bg-rose-50 text-xs font-bold text-rose-700 hover:bg-rose-100 cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {/* Primary Merge CTA + Privacy Note */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                disabled={items.length < 2 || isMerging}
                onClick={() => void handleMerge()}
                className="min-h-[46px] px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white text-sm font-bold transition cursor-pointer"
              >
                {isMerging
                  ? "Merging locally..."
                  : items.length > 0
                  ? `Merge ${items.length} PDF${items.length === 1 ? "" : "s"} (${totalPages} pages)`
                  : "Merge PDFs"}
              </button>

              <span className="text-xs font-semibold text-slate-500">
                Processed locally. Files stay on your device.
              </span>
            </div>
          </section>

          {/* How to Merge Guide */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs space-y-3">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
              How to merge PDF files
            </h2>
            <ol className="list-decimal pl-5 space-y-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              <li>Add two or more PDFs using the dropzone or file picker.</li>
              <li>Use the up and down arrows to set the exact page order.</li>
              <li>Press Merge and download the combined PDF immediately.</li>
            </ol>
          </section>

          {/* Collapsible FAQ Accordion (Matching Figma) */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs space-y-3">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
              Frequently asked questions
            </h2>

            <details className="group rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3">
              <summary className="cursor-pointer font-bold text-sm text-slate-900 list-none flex items-center justify-between">
                <span>Are my files uploaded anywhere?</span>
                <span className="text-slate-400 group-open:rotate-90 transition-transform">▸</span>
              </summary>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                No. Merging happens entirely inside your browser using JavaScript and{" "}
                <code>pdf-lib</code>. Your PDFs never leave your phone or computer.
              </p>
            </details>

            <details className="group rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3">
              <summary className="cursor-pointer font-bold text-sm text-slate-900 list-none flex items-center justify-between">
                <span>Can I merge password-protected PDFs?</span>
                <span className="text-slate-400 group-open:rotate-90 transition-transform">▸</span>
              </summary>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Encrypted or password-locked PDFs cannot be combined directly until you unlock
                them first, so your document security is respected.
              </p>
            </details>
          </section>
        </div>

        {/* Right 4 Columns: Related Tools + Reserved Ad Slot */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-500">
              Related tools
            </h2>
            <ul className="space-y-2">
              {relatedTools.map((tool) => (
                <li key={tool.href}>
                  <Link
                    href={tool.href}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/60 px-3.5 py-3 hover:border-blue-300 hover:bg-blue-50/40 transition"
                  >
                    <span className="text-sm font-extrabold text-slate-900">{tool.title}</span>
                    <span className="text-xs font-bold text-blue-600" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div
            aria-label="Advertisement slot"
            className="min-h-[250px] rounded-3xl border border-dashed border-slate-300 bg-slate-100/70 p-5 flex items-center justify-center text-center text-xs font-medium text-slate-500"
          >
            Ad space reserved. Shown only after AdSense approval.
          </div>
        </aside>
      </div>
    </main>
  );
}