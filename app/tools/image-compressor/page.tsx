"use client";

import React, { useRef, useState } from "react";
import imageCompression from "browser-image-compression";
import ToolShell from "@/app/components/ToolShell";
import { ActionButton, AlertBox, SurfaceCard } from "@/app/components/ui";
import { getRelatedTools } from "@/app/lib/toolRegistry";

type SizePreset = "0.02" | "0.05" | "0.1" | "0.25" | "0.5" | "1";

const SIZE_PRESETS: Array<{ value: SizePreset; label: string }> = [
  { value: "0.02", label: "20 KB (Signature)" },
  { value: "0.05", label: "50 KB (Passport Photo)" },
  { value: "0.1", label: "100 KB (Document Photo)" },
  { value: "0.25", label: "250 KB (Web Upload)" },
  { value: "0.5", label: "500 KB (High Quality)" },
  { value: "1", label: "1 MB (Light Compression)" },
];

export default function ImageCompressorPage() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [targetSizeMb, setTargetSizeMb] = useState<SizePreset>("0.05");
  const [maxDimension, setMaxDimension] = useState<number>(1280);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [resultInfo, setResultInfo] = useState<{
    originalKb: string;
    compressedKb: string;
    savedPercent: number;
    downloadUrl: string;
    fileName: string;
  } | null>(null);

  const handleFilesSelected = (files: FileList | null) => {
    setErrorMessage(null);
    setResultInfo(null);
    const file = files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrorMessage("Please select a valid image file (JPG, PNG, or WebP).");
      return;
    }

    setSelectedFile(file);
  };

  const handleCompress = async () => {
    if (!selectedFile) {
      setErrorMessage("Please choose an image first.");
      return;
    }

    setErrorMessage(null);
    setIsProcessing(true);

    try {
      const options = {
        maxSizeMB: Number(targetSizeMb),
        maxWidthOrHeight: maxDimension,
        useWebWorker: true,
        fileType: "image/jpeg",
      };

      const compressedBlob = await imageCompression(selectedFile, options);
      const originalKbNum = selectedFile.size / 1024;
      const compressedKbNum = compressedBlob.size / 1024;
      const savedPercent = Math.max(
        0,
        Math.round(((originalKbNum - compressedKbNum) / originalKbNum) * 100)
      );

      const url = URL.createObjectURL(compressedBlob);
      const baseName = selectedFile.name.replace(/\.[^/.]+$/, "");

      setResultInfo({
        originalKb: `${originalKbNum.toFixed(1)} KB`,
        compressedKb: `${compressedKbNum.toFixed(1)} KB`,
        savedPercent,
        downloadUrl: url,
        fileName: `${baseName}-compressed.jpg`,
      });
    } catch {
      setErrorMessage("Unable to compress this image. Please try another JPG, PNG, or WebP file.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <ToolShell
      title="Image Compressor"
      description="Compress JPG, PNG, and WebP photos or scans locally in your browser to 20 KB, 50 KB, or 100 KB for forms and web uploads."
      category="Image Tools"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Image Tools" },
        { label: "Image Compressor" },
      ]}
      relatedTools={getRelatedTools("/tools/image-compressor", 3)}
      guideSection={
        <div className="space-y-3">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            How to Compress an Image to 20 KB, 50 KB, or 100 KB
          </h2>
          <ol className="list-decimal pl-5 space-y-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            <li>Select or drag your JPG, PNG, or WebP photo into the upload box.</li>
            <li>Choose your target file size preset (such as 50 KB for photos or 20 KB for signatures).</li>
            <li>Click Compress Image and download the optimized file directly to your device.</li>
          </ol>
        </div>
      }
      faqSection={
        <div className="space-y-3">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            Frequently Asked Questions
          </h2>
          <div className="space-y-2 text-sm text-slate-600">
            <p className="font-bold text-slate-800">Are my photos uploaded to a server?</p>
            <p>
              No. All image compression runs locally inside your browser using client-side
              workers. Your personal photos and documents never leave your device.
            </p>
          </div>
        </div>
      }
    >
      <div className="space-y-5">
        {/* Self-contained accessible Dropzone */}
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
            handleFilesSelected(e.dataTransfer.files);
          }}
          className={`rounded-2xl border-2 border-dashed px-5 py-8 text-center transition cursor-pointer flex flex-col items-center justify-center gap-2 ${
            isDragging
              ? "border-blue-600 bg-blue-50/70"
              : "border-slate-300 bg-slate-50/70 hover:border-blue-400 hover:bg-blue-50/30"
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => {
              handleFilesSelected(e.target.files);
              e.target.value = "";
            }}
            className="sr-only"
          />
          <span
            aria-hidden="true"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white text-lg font-bold"
          >
            +
          </span>
          <p className="text-sm sm:text-base font-extrabold text-slate-900">
            {selectedFile
              ? `Selected: ${selectedFile.name} (${(selectedFile.size / 1024).toFixed(1)} KB)`
              : "Drop an image here or select from your device"}
          </p>
          <p className="text-xs text-slate-500">
            Supports JPG, PNG, and WebP • 100% local browser processing
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="target-size" className="block text-xs font-bold text-slate-700">
              Target Size Preset
            </label>
            <select
              id="target-size"
              value={targetSizeMb}
              onChange={(e) => setTargetSizeMb(e.target.value as SizePreset)}
              className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
            >
              {SIZE_PRESETS.map((preset) => (
                <option key={preset.value} value={preset.value}>
                  {preset.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="max-dimension" className="block text-xs font-bold text-slate-700">
              Max Width / Height (px)
            </label>
            <select
              id="max-dimension"
              value={maxDimension}
              onChange={(e) => setMaxDimension(Number(e.target.value))}
              className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
            >
              <option value={600}>600 px (Small Form Photo)</option>
              <option value={1024}>1024 px (Balanced)</option>
              <option value={1280}>1280 px (Standard)</option>
              <option value={1920}>1920 px (Full HD)</option>
            </select>
          </div>
        </div>

        {errorMessage && <AlertBox tone="error" message={errorMessage} />}

        <div className="flex flex-wrap items-center gap-3">
          <ActionButton
            type="button"
            disabled={!selectedFile || isProcessing}
            onClick={() => void handleCompress()}
          >
            {isProcessing ? "Compressing..." : "Compress Image"}
          </ActionButton>
        </div>

        {resultInfo && (
          <SurfaceCard className="p-5 bg-emerald-50/70 border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
                Compression Complete ({resultInfo.savedPercent}% smaller)
              </p>
              <p className="text-sm text-slate-800 font-semibold">
                {resultInfo.originalKb} →{" "}
                <span className="text-emerald-700 font-extrabold">
                  {resultInfo.compressedKb}
                </span>
              </p>
            </div>
            <a
              href={resultInfo.downloadUrl}
              download={resultInfo.fileName}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold inline-flex items-center justify-center transition"
            >
              Download Compressed Image
            </a>
          </SurfaceCard>
        )}
      </div>
    </ToolShell>
  );
}