"use client";

import React, { useEffect, useRef, useState } from "react";
import { PDFDocument, PDFName, PDFRawStream } from "pdf-lib";
import imageCompression from "browser-image-compression";
import ToolShell from "@/app/components/ToolShell";

type CompressionLevel = "balanced" | "strong";

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export default function PdfCompressorPage() {
  const [level, setLevel] = useState<CompressionLevel>("strong");
  const [fileName, setFileName] = useState<string>("");
  const [originalBytes, setOriginalBytes] = useState<number>(0);
  const [compressedBytes, setCompressedBytes] = useState<number>(0);
  const [downloadUrl, setDownloadUrl] = useState<string>("");
  const [busy, setBusy] = useState<boolean>(false);
  const [note, setNote] = useState<string>("");
  const [error, setError] = useState<string>("");
  const prevUrlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (prevUrlRef.current) URL.revokeObjectURL(prevUrlRef.current);
    };
  }, []);

  const handleCompress = async (file: File, selectedLevel: CompressionLevel) => {
    setError("");
    setNote("");
    setDownloadUrl("");
    setBusy(true);
    setFileName(file.name);

    try {
      const inputBuffer = await file.arrayBuffer();
      setOriginalBytes(inputBuffer.byteLength);

      const pdfDoc = await PDFDocument.load(inputBuffer, {
        ignoreEncryption: true,
        updateMetadata: false,
      });

      // Strip bulky document metadata
      pdfDoc.setTitle("");
      pdfDoc.setAuthor("");
      pdfDoc.setSubject("");
      pdfDoc.setKeywords([]);
      pdfDoc.setProducer("");
      pdfDoc.setCreator("");

      let reencodedImages = 0;

      // Re-compress embedded JPEG streams inside scanned PDFs
      const indirectObjects = pdfDoc.context.enumerateIndirectObjects();
      for (const [, obj] of indirectObjects) {
        if (obj instanceof PDFRawStream) {
          const dict = obj.dict;
          const subtype = dict.get(PDFName.of("Subtype"));
          const filter = dict.get(PDFName.of("Filter"));

          if (
            subtype === PDFName.of("Image") &&
            filter === PDFName.of("DCTDecode") &&
            obj.contents.byteLength > 25 * 1024
          ) {
            try {
              const imgFile = new File(
                [new Uint8Array(obj.contents)],
                "page.jpg",
                { type: "image/jpeg" }
              );
              const targetMaxMB =
                selectedLevel === "strong" ? 0.09 : 0.22;
              const maxDim = selectedLevel === "strong" ? 1200 : 1650;

              const compressedImg = await imageCompression(imgFile, {
                maxSizeMB: targetMaxMB,
                maxWidthOrHeight: maxDim,
                useWebWorker: false,
                initialQuality: selectedLevel === "strong" ? 0.55 : 0.75,
              });

              const newBytes = new Uint8Array(await compressedImg.arrayBuffer());
              if (newBytes.byteLength < obj.contents.byteLength) {
                (obj as unknown as { contents: Uint8Array }).contents = newBytes;
                dict.set(PDFName.of("Length"), pdfDoc.context.obj(newBytes.byteLength));
                reencodedImages++;
              }
            } catch {
              // Skip non-standard CMYK/progressive streams safely
            }
          }
        }
      }

      const outBytes = await pdfDoc.save({ useObjectStreams: true });
      const finalBytes =
        outBytes.byteLength < inputBuffer.byteLength
          ? outBytes
          : new Uint8Array(inputBuffer);

      setCompressedBytes(finalBytes.byteLength);

      if (finalBytes.byteLength >= inputBuffer.byteLength) {
        setNote(
          "This PDF is already tightly optimized (text-only or pre-compressed). Original file size preserved."
        );
      } else if (reencodedImages > 0) {
        setNote(
          `Optimized PDF structure and compressed ${reencodedImages} embedded page image${
            reencodedImages === 1 ? "" : "s"
          }.`
        );
      } else {
        setNote("Optimized PDF object streams and stripped unused metadata.");
      }

      const blob = new Blob([new Uint8Array(finalBytes)], {
        type: "application/pdf",
      });
      if (prevUrlRef.current) URL.revokeObjectURL(prevUrlRef.current);
      const url = URL.createObjectURL(blob);
      prevUrlRef.current = url;
      setDownloadUrl(url);
    } catch {
      setError("Could not process this PDF. Make sure it is not password-protected.");
    } finally {
      setBusy(false);
    }
  };

  const onFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setError("Please choose a valid .pdf file.");
      return;
    }
    void handleCompress(file, level);
  };

  const savedPercent =
    originalBytes > 0 && compressedBytes < originalBytes
      ? Math.round(((originalBytes - compressedBytes) / originalBytes) * 100)
      : 0;

  return (
    <ToolShell
      title="PDF Compressor"
      description="Reduce PDF file size locally in your browser for portal uploads, emails, and assignments."
      category="PDF Tools"
      guideTitle="How Browser PDF Compression Works"
      guideText="Scanned PDFs created from phone photos or scanner apps contain large embedded JPEG streams and bloated metadata. SnapWorkKit strips unnecessary metadata, packs cross-reference tables into compressed object streams, and re-compresses embedded JPEG scans right inside your browser—with zero server uploads."
      faqs={[
        {
          question: "Why do scanned PDFs shrink much more than text-only PDFs?",
          answer:
            "Scanned mark sheets and ID PDFs consist mostly of high-resolution photos, which can be compressed by 50%–80%. Pure text PDFs are already compact and shrink modestly.",
        },
        {
          question: "Do my PDF documents stay private?",
          answer:
            "Yes. Compression runs completely inside your browser tab without uploading files to any cloud server.",
        },
      ]}
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
            Compression Mode:
          </span>
          <button
            type="button"
            onClick={() => setLevel("balanced")}
            className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-bold border transition cursor-pointer ${
              level === "balanced"
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
            }`}
          >
            Balanced (Higher Clarity)
          </button>
          <button
            type="button"
            onClick={() => setLevel("strong")}
            className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-bold border transition cursor-pointer ${
              level === "strong"
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
            }`}
          >
            Strong (Smallest Size)
          </button>
        </div>

        <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-blue-300 bg-blue-50/50 p-7 text-center hover:border-blue-500 transition cursor-pointer">
          <span className="text-sm sm:text-base font-extrabold text-slate-900">
            {fileName ? `Selected: ${fileName}` : "Select a PDF file to compress"}
          </span>
          <span className="text-xs text-slate-600 mt-1">
            Processed locally • No file size upload limits
          </span>
          <input
            type="file"
            accept="application/pdf,.pdf"
            onChange={onFileInput}
            className="sr-only"
          />
        </label>

        {busy && (
          <p className="text-sm font-semibold text-blue-700">
            Optimizing and compressing PDF pages...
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

        {downloadUrl && (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-extrabold text-emerald-950">
                  {formatBytes(originalBytes)} → {formatBytes(compressedBytes)}{" "}
                  {savedPercent > 0 && (
                    <span className="ml-1.5 inline-flex rounded-full bg-emerald-600 px-2 py-0.5 text-xs font-bold text-white">
                      -{savedPercent}%
                    </span>
                  )}
                </p>
                {note && <p className="text-xs text-emerald-800 mt-1">{note}</p>}
              </div>

              <a
                href={downloadUrl}
                download={fileName.replace(/\.pdf$/i, "") + "-compressed.pdf"}
                className="min-h-[44px] inline-flex items-center rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700 transition"
              >
                Download Compressed PDF
              </a>
            </div>
          </div>
        )}
      </div>
    </ToolShell>
  );
}