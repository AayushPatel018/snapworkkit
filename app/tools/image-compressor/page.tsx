"use client";

import React, { useEffect, useMemo, useState } from "react";
import imageCompression from "browser-image-compression";
import ToolShell from "@/app/components/ToolShell";
import Dropzone from "@/app/components/Dropzone";
import { ActionButton, AlertBox, ToastNotice } from "@/app/components/ui";
import { getRelatedTools } from "@/app/lib/toolRegistry";

type TargetPresetId = "20kb" | "50kb" | "100kb" | "250kb" | "custom";

interface PresetOption {
  id: TargetPresetId;
  label: string;
  targetKb?: number;
}

const TARGET_PRESETS: PresetOption[] = [
  { id: "20kb", label: "20 KB (Small Signature / Thumb)", targetKb: 20 },
  { id: "50kb", label: "50 KB (Passport Photo)", targetKb: 50 },
  { id: "100kb", label: "100 KB (Form Upload)", targetKb: 100 },
  { id: "250kb", label: "250 KB (Document / Web)", targetKb: 250 },
  { id: "custom", label: "Custom Target (KB)" },
];

function formatKb(bytes: number): string {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

export default function ImageCompressorPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [preset, setPreset] = useState<TargetPresetId>("50kb");
  const [customKb, setCustomKb] = useState<string>("50");
  const [maxWidthOrHeight, setMaxWidthOrHeight] = useState<number>(1280);
  const [compressedFile, setCompressedFile] = useState<File | null>(null);
  const [isCompressing, setIsCompressing] = useState<boolean>(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [warningMsg, setWarningMsg] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const activeSourceFile = files[0] ?? null;

  const targetKbValue = useMemo<number | null>(() => {
    if (preset === "custom") {
      const parsed = Number(customKb);
      if (!Number.isFinite(parsed) || parsed <= 0) return null;
      return parsed;
    }
    const found = TARGET_PRESETS.find((item) => item.id === preset);
    return found?.targetKb ?? null;
  }, [preset, customKb]);

  const previewUrl = useMemo<string | null>(() => {
    const fileForPreview = compressedFile ?? activeSourceFile;
    if (!fileForPreview) return null;
    return URL.createObjectURL(fileForPreview);
  }, [compressedFile, activeSourceFile]);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleCompress = async () => {
    setErrorMsg(null);
    setWarningMsg(null);

    if (!activeSourceFile) {
      setErrorMsg("Please select an image file first.");
      return;
    }

    if (targetKbValue === null) {
      setErrorMsg("Enter a valid target size in KB (greater than 0).");
      return;
    }

    setIsCompressing(true);
    setProgress(15);

    try {
      const maxSizeMb = Math.max(0.005, targetKbValue / 1024);
      const output = await imageCompression(activeSourceFile, {
        maxSizeMB: maxSizeMb,
        maxWidthOrHeight,
        useWebWorker: true,
        onProgress: (p: number) => {
          setProgress(Math.min(95, Math.max(20, p)));
        },
      });

      setCompressedFile(output);
      setProgress(100);

      const targetBytes = targetKbValue * 1024;
      if (output.size > targetBytes) {
        setWarningMsg(
          `Target size (${targetKbValue} KB) was not reached (${formatKb(output.size)} produced). Browser image compression is best-effort; try a smaller dimension limit or higher target KB.`
        );
      } else {
        setToastMsg(`Compressed to ${formatKb(output.size)} locally in your browser.`);
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Could not compress this image. Try a different JPG, PNG, or WebP file."
      );
    } finally {
      setIsCompressing(false);
    }
  };

  const handleDownload = () => {
    if (!compressedFile || !activeSourceFile) return;
    const url = URL.createObjectURL(compressedFile);
    const dotIndex = activeSourceFile.name.lastIndexOf(".");
    const baseName =
      dotIndex > 0 ? activeSourceFile.name.slice(0, dotIndex) : activeSourceFile.name;
    const ext = compressedFile.type === "image/png" ? "png" : "jpg";

    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${baseName}-compressed.${ext}`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  return (
    <ToolShell
      title="Exam Form Image Compressor"
      description="Compress JPG, PNG, and WebP photos or scans locally in your browser for application forms and uploads."
      category="Image Tools"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Image Tools" },
        { label: "Image Compressor" },
      ]}
      relatedTools={getRelatedTools("/tools/image-compressor", 3)}
      guideSection={
        <div className="space-y-2">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            How to Compress Images for Forms &amp; Uploads
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Pick a target size preset or custom KB limit, choose your maximum pixel dimension,
            and compress your image locally without uploading files to any server.
          </p>
        </div>
      }
      faqSection={
        <div className="space-y-3">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            Frequently Asked Questions
          </h2>
          <div className="space-y-2 text-sm text-slate-600">
            <p className="font-bold text-slate-800">
              Why can a compressed image sometimes stay slightly above the target KB?
            </p>
            <p>
              Client-side compression is best-effort to protect readability. Lowering max
              dimensions or adjusting the target KB helps reach smaller sizes.
            </p>
          </div>
        </div>
      }
    >
      <div className="space-y-6">
        <Dropzone
          accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
          multiple={false}
          files={files}
          onFilesChange={(next) => {
            setFiles(next);
            setCompressedFile(null);
            setErrorMsg(null);
            setWarningMsg(null);
            setProgress(null);
          }}
          label="Drop an image here or select from your device"
          helperText="Supports JPG, PNG, and WebP • 100% local browser processing"
          progressPercent={progress}
          progressLabel="Compressing image locally..."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="target-preset" className="block text-sm font-bold text-slate-800">
              Target Size Preset
            </label>
            <select
              id="target-preset"
              value={preset}
              onChange={(e) => setPreset(e.target.value as TargetPresetId)}
              className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-900"
            >
              {TARGET_PRESETS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="max-dimension" className="block text-sm font-bold text-slate-800">
              Max Width / Height (px)
            </label>
            <select
              id="max-dimension"
              value={maxWidthOrHeight}
              onChange={(e) => setMaxWidthOrHeight(Number(e.target.value))}
              className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-900"
            >
              <option value={800}>800 px (Compact Form)</option>
              <option value={1280}>1280 px (Standard)</option>
              <option value={1920}>1920 px (High Detail)</option>
            </select>
          </div>
        </div>

        {preset === "custom" && (
          <div className="space-y-1.5">
            <label htmlFor="custom-kb-input" className="block text-sm font-bold text-slate-800">
              Custom Target Size (KB)
            </label>
            <input
              id="custom-kb-input"
              type="number"
              min={5}
              step="any"
              value={customKb}
              onChange={(e) => setCustomKb(e.target.value)}
              className="min-h-[44px] w-full sm:w-60 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
            />
          </div>
        )}

        {errorMsg && <AlertBox tone="error" message={errorMsg} />}
        {warningMsg && <AlertBox tone="warning" message={warningMsg} />}

        <div className="flex flex-wrap items-center gap-3">
          <ActionButton
            type="button"
            variant="primary"
            disabled={!activeSourceFile || isCompressing}
            onClick={handleCompress}
          >
            {isCompressing ? "Compressing..." : "Compress Image"}
          </ActionButton>

          {compressedFile && (
            <ActionButton type="button" variant="secondary" onClick={handleDownload}>
              Download Compressed ({formatKb(compressedFile.size)})
            </ActionButton>
          )}
        </div>

        {activeSourceFile && (
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm">
            <div className="space-y-1">
              <p className="font-bold text-slate-900">
                Original Size: {formatKb(activeSourceFile.size)}
              </p>
              {compressedFile && (
                <p className="font-bold text-emerald-700">
                  Compressed Size: {formatKb(compressedFile.size)}
                </p>
              )}
            </div>

            {previewUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={previewUrl}
                alt="Image preview"
                className="h-24 w-24 rounded-lg border border-slate-200 object-contain bg-white"
              />
            )}
          </div>
        )}
      </div>

      <ToastNotice message={toastMsg} onDismiss={() => setToastMsg(null)} />
    </ToolShell>
  );
}