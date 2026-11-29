"use client";

import React, { useEffect, useRef, useState } from "react";
import ToolShell from "@/app/components/ToolShell";
import { ActionButton, AlertBox, SurfaceCard } from "@/app/components/ui";
import { getRelatedTools } from "@/app/lib/toolRegistry";

type OutputFormat = "image/jpeg" | "image/png" | "image/webp";

interface DimensionPreset {
  label: string;
  width: number;
  height: number;
}

const DIMENSION_PRESETS: DimensionPreset[] = [
  { label: "Passport Photo (200 × 230 px)", width: 200, height: 230 },
  { label: "Signature Box (140 × 60 px)", width: 140, height: 60 },
  { label: "Square Profile / Post (1080 × 1080 px)", width: 1080, height: 1080 },
  { label: "Full HD Banner (1920 × 1080 px)", width: 1920, height: 1080 },
];

function formatExtension(mime: OutputFormat): string {
  switch (mime) {
    case "image/jpeg":
      return "jpg";
    case "image/png":
      return "png";
    case "image/webp":
      return "webp";
  }
}

export default function ImageResizerConverterPage() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const [origWidth, setOrigWidth] = useState<number>(0);
  const [origHeight, setOrigHeight] = useState<number>(0);
  const [targetWidth, setTargetWidth] = useState<number>(800);
  const [targetHeight, setTargetHeight] = useState<number>(600);
  const [lockAspect, setLockAspect] = useState<boolean>(true);

  const [format, setFormat] = useState<OutputFormat>("image/jpeg");
  const [quality, setQuality] = useState<number>(0.9);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [resultInfo, setResultInfo] = useState<{
    downloadUrl: string;
    fileName: string;
    dimensions: string;
    sizeKb: string;
  } | null>(null);

  useEffect(() => {
    return () => {
      if (resultInfo?.downloadUrl) {
        URL.revokeObjectURL(resultInfo.downloadUrl);
      }
    };
  }, [resultInfo]);

  const handleFilesSelected = (files: FileList | null) => {
    setErrorMessage(null);
    setResultInfo(null);
    const file = files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrorMessage("Please select a valid image file (JPG, PNG, or WebP).");
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setOrigWidth(img.naturalWidth);
      setOrigHeight(img.naturalHeight);
      setTargetWidth(img.naturalWidth);
      setTargetHeight(img.naturalHeight);
      setSelectedFile(file);
      URL.revokeObjectURL(objectUrl);
    };
    img.onerror = () => {
      setErrorMessage("Could not read this image file. Please try another photo.");
      URL.revokeObjectURL(objectUrl);
    };
    img.src = objectUrl;
  };

  const handleWidthChange = (nextWidth: number) => {
    const cleanW = Math.max(1, Math.min(8000, Math.round(nextWidth || 1)));
    setTargetWidth(cleanW);
    if (lockAspect && origWidth > 0 && origHeight > 0) {
      setTargetHeight(Math.max(1, Math.round((cleanW * origHeight) / origWidth)));
    }
  };

  const handleHeightChange = (nextHeight: number) => {
    const cleanH = Math.max(1, Math.min(8000, Math.round(nextHeight || 1)));
    setTargetHeight(cleanH);
    if (lockAspect && origWidth > 0 && origHeight > 0) {
      setTargetWidth(Math.max(1, Math.round((cleanH * origWidth) / origHeight)));
    }
  };

  const applyPreset = (preset: DimensionPreset) => {
    setLockAspect(false);
    setTargetWidth(preset.width);
    setTargetHeight(preset.height);
    setResultInfo(null);
  };

  const handleResizeAndConvert = () => {
    if (!selectedFile) {
      setErrorMessage("Please select an image first.");
      return;
    }

    if (targetWidth < 1 || targetHeight < 1) {
      setErrorMessage("Width and height must be at least 1 pixel.");
      return;
    }

    setErrorMessage(null);
    setIsProcessing(true);

    const objectUrl = URL.createObjectURL(selectedFile);
    const img = new Image();

    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const ctx = canvas.getContext("2d");

        if (!ctx) {
          setErrorMessage("Browser canvas is unavailable on this device.");
          setIsProcessing(false);
          URL.revokeObjectURL(objectUrl);
          return;
        }

        // Fill white background for JPG so transparent PNGs don't turn black
        if (format === "image/jpeg") {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, targetWidth, targetHeight);
        }

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

        canvas.toBlob(
          (blob) => {
            URL.revokeObjectURL(objectUrl);
            setIsProcessing(false);

            if (!blob) {
              setErrorMessage("Failed to export resized image. Please try another format.");
              return;
            }

            if (resultInfo?.downloadUrl) {
              URL.revokeObjectURL(resultInfo.downloadUrl);
            }

            const downloadUrl = URL.createObjectURL(blob);
            const baseName = selectedFile.name.replace(/\.[^/.]+$/, "");
            const ext = formatExtension(format);

            setResultInfo({
              downloadUrl,
              fileName: `${baseName}-${targetWidth}x${targetHeight}.${ext}`,
              dimensions: `${targetWidth} × ${targetHeight} px`,
              sizeKb: `${(blob.size / 1024).toFixed(1)} KB`,
            });
          },
          format,
          format === "image/png" ? undefined : quality
        );
      } catch {
        URL.revokeObjectURL(objectUrl);
        setIsProcessing(false);
        setErrorMessage("An unexpected error occurred while resizing the image.");
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      setIsProcessing(false);
      setErrorMessage("Unable to load the selected image.");
    };

    img.src = objectUrl;
  };

  return (
    <ToolShell
      title="Image Resizer & Format Converter"
      description="Resize photos to exact pixel dimensions and convert between JPG, PNG, and WebP directly in your browser. Zero uploads, instant download."
      category="Image Tools"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Image Tools" },
        { label: "Image Resizer & Converter" },
      ]}
      relatedTools={getRelatedTools("/tools/image-resizer-converter", 3)}
      guideSection={
        <div className="space-y-3">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            How to Resize an Image &amp; Convert Formats Online
          </h2>
          <ol className="list-decimal pl-5 space-y-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            <li>Drop or select any JPG, PNG, or WebP image from your phone or computer.</li>
            <li>Enter your required width and height in pixels, or pick a quick form preset.</li>
            <li>Select your output format (JPG, PNG, or WebP) and click Resize &amp; Convert.</li>
          </ol>
        </div>
      }
      faqSection={
        <div className="space-y-3">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            Frequently Asked Questions
          </h2>
          <div className="space-y-2 text-sm text-slate-600">
            <p className="font-bold text-slate-800">
              What happens to transparent backgrounds when converting PNG to JPG?
            </p>
            <p>
              Since JPG does not support transparency, transparent pixels are automatically
              filled with a clean white background so your photo or signature looks crisp on
              application forms.
            </p>
          </div>
        </div>
      }
    >
      <div className="space-y-5">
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
              ? `${selectedFile.name} (${origWidth} × ${origHeight} px)`
              : "Drop an image here or select from your device"}
          </p>
          <p className="text-xs text-slate-600">
            Supports JPG, PNG, and WebP • 100% local browser processing
          </p>
        </div>

        {/* Quick Form & Social Presets */}
        <div className="space-y-2">
          <span className="block text-xs font-bold text-slate-700">Quick Dimension Presets</span>
          <div className="flex flex-wrap gap-2">
            {DIMENSION_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => applyPreset(preset)}
                className="min-h-[38px] rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 transition cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Width, Height & Aspect Ratio Lock */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="resize-width" className="block text-xs font-bold text-slate-700">
              Width (px)
            </label>
            <input
              id="resize-width"
              type="number"
              min={1}
              max={8000}
              value={targetWidth}
              onChange={(e) => handleWidthChange(Number(e.target.value))}
              className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="resize-height" className="block text-xs font-bold text-slate-700">
              Height (px)
            </label>
            <input
              id="resize-height"
              type="number"
              min={1}
              max={8000}
              value={targetHeight}
              onChange={(e) => handleHeightChange(Number(e.target.value))}
              className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
            />
          </div>
        </div>

        <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={lockAspect}
            onChange={(e) => setLockAspect(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-blue-600"
          />
          <span>Lock aspect ratio automatically</span>
        </label>

        {/* Output Format & Quality */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="output-format" className="block text-xs font-bold text-slate-700">
              Convert To Format
            </label>
            <select
              id="output-format"
              value={format}
              onChange={(e) => setFormat(e.target.value as OutputFormat)}
              className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
            >
              <option value="image/jpeg">JPG / JPEG (Best for forms &amp; photos)</option>
              <option value="image/png">PNG (Lossless &amp; transparent)</option>
              <option value="image/webp">WebP (Smallest modern web format)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="output-quality" className="block text-xs font-bold text-slate-700">
              Image Quality ({Math.round(quality * 100)}%)
            </label>
            <input
              id="output-quality"
              type="range"
              min={0.3}
              max={1}
              step={0.05}
              disabled={format === "image/png"}
              value={quality}
              onChange={(e) => setQuality(Number(e.target.value))}
              className="min-h-[44px] w-full accent-blue-600 disabled:opacity-40"
            />
          </div>
        </div>

        {errorMessage && <AlertBox tone="error" message={errorMessage} />}

        <div className="flex flex-wrap items-center gap-3">
          <ActionButton
            type="button"
            disabled={!selectedFile || isProcessing}
            onClick={handleResizeAndConvert}
          >
            {isProcessing ? "Processing..." : "Resize & Convert Image"}
          </ActionButton>
        </div>

        {resultInfo && (
          <SurfaceCard className="p-5 bg-emerald-50/70 border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
                Ready to Download ({resultInfo.dimensions} • {resultInfo.sizeKb})
              </p>
              <p className="text-sm text-slate-800 font-semibold">{resultInfo.fileName}</p>
            </div>
            <a
              href={resultInfo.downloadUrl}
              download={resultInfo.fileName}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold inline-flex items-center justify-center transition"
            >
              Download Image
            </a>
          </SurfaceCard>
        )}
      </div>
    </ToolShell>
  );
}