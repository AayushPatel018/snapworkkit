"use client";

import React, { useEffect, useRef, useState } from "react";
import ToolShell from "@/app/components/ToolShell";

interface PhotoPreset {
  id: string;
  label: string;
  sizeNote: string;
  widthPx: number;
  heightPx: number;
}

const PHOTO_PRESETS: PhotoPreset[] = [
  {
    id: "global-2x2-inch",
    label: "2 × 2 inch (51 × 51 mm)",
    sizeNote: "US, Global Passport & Visa • 600 × 600 px @ 300 DPI",
    widthPx: 600,
    heightPx: 600,
  },
  {
    id: "intl-35x45-mm",
    label: "35 × 45 mm (3.5 × 4.5 cm)",
    sizeNote: "UK, Schengen / EU, Asia & Global Standard • 413 × 531 px",
    widthPx: 413,
    heightPx: 531,
  },
  {
    id: "portal-200x230-px",
    label: "Online Portal Upload (200 × 230 px)",
    sizeNote: "Compact web application & admission forms • 200 × 230 px",
    widthPx: 200,
    heightPx: 230,
  },
  {
    id: "id-card-25x35-mm",
    label: "25 × 35 mm (2.5 × 3.5 cm)",
    sizeNote: "National ID, Student & Driver Card • 295 × 413 px",
    widthPx: 295,
    heightPx: 413,
  },
];

type BgOptionId = "original" | "white" | "blue" | "offwhite";

const BG_OPTIONS: Array<{ id: BgOptionId; label: string; color: string }> = [
  { id: "original", label: "Original", color: "transparent" },
  { id: "white", label: "White", color: "#ffffff" },
  { id: "blue", label: "Light Blue", color: "#dbeafe" },
  { id: "offwhite", label: "Off-White", color: "#f8fafc" },
];

export default function PassportPhotoMakerPage() {
  const [presetId, setPresetId] = useState<string>("global-2x2-inch");
  const [bgOption, setBgOption] = useState<BgOptionId>("original");
  const [zoom, setZoom] = useState<number>(1.05);
  const [offsetX, setOffsetX] = useState<number>(0);
  const [offsetY, setOffsetY] = useState<number>(0);
  const [sheetCopies, setSheetCopies] = useState<6 | 8>(8);
  const [fileName, setFileName] = useState<string>("");
  const [rawFile, setRawFile] = useState<File | null>(null);
  const [loadedImage, setLoadedImage] = useState<HTMLImageElement | null>(null);
  const [cutoutImage, setCutoutImage] = useState<HTMLImageElement | null>(null);
  const [bgBusy, setBgBusy] = useState<boolean>(false);
  const [bgStatus, setBgStatus] = useState<string>("");
  const [singlePreviewUrl, setSinglePreviewUrl] = useState<string>("");
  const [sheetPreviewUrl, setSheetPreviewUrl] = useState<string>("");
  const [singleSizeKb, setSingleSizeKb] = useState<number>(0);
  const [error, setError] = useState<string>("");

  const singleUrlRef = useRef<string | null>(null);
  const sheetUrlRef = useRef<string | null>(null);

  const activePreset =
    PHOTO_PRESETS.find((p) => p.id === presetId) || PHOTO_PRESETS[0];

  useEffect(() => {
    return () => {
      if (singleUrlRef.current) URL.revokeObjectURL(singleUrlRef.current);
      if (sheetUrlRef.current) URL.revokeObjectURL(sheetUrlRef.current);
    };
  }, []);

  const decodeBlobToImage = (blob: Blob): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("Could not decode image."));
      };
      img.src = url;
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");
    setBgStatus("");
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid JPG, PNG, or WebP photo.");
      return;
    }

    try {
      const img = await decodeBlobToImage(file);
      setRawFile(file);
      setLoadedImage(img);
      setCutoutImage(null);
      setBgOption("original");
      setFileName(file.name);
      setZoom(1.05);
      setOffsetX(0);
      setOffsetY(0);
    } catch {
      setError("Could not decode this image file.");
    }
  };

  const handleSelectBgOption = async (nextOption: BgOptionId) => {
    setBgOption(nextOption);
    setError("");

    if (nextOption === "original" || cutoutImage || !rawFile || bgBusy) {
      return;
    }

    setBgBusy(true);
    setBgStatus("Removing original background locally in your browser...");

    try {
      const { removeBackground } = await import("@imgly/background-removal");
      const cutoutBlob = await removeBackground(rawFile, {
        progress: (key: string, current: number, total: number) => {
          if (total > 0) {
            const pct = Math.min(100, Math.round((current / total) * 100));
            setBgStatus(
              key.includes("fetch")
                ? `Loading local AI model: ${pct}%`
                : `Separating subject from background: ${pct}%`
            );
          }
        },
      });
      const isolatedImg = await decodeBlobToImage(cutoutBlob);
      setCutoutImage(isolatedImg);
      setBgStatus("");
    } catch {
      setBgStatus("");
      setBgOption("original");
      setError(
        "Automatic background replacement failed on this image. You can still crop and export with the original background."
      );
    } finally {
      setBgBusy(false);
    }
  };

  useEffect(() => {
    if (!loadedImage) return;
    let cancelled = false;

    const sourceImage =
      bgOption !== "original" && cutoutImage ? cutoutImage : loadedImage;

    const activeBg =
      BG_OPTIONS.find((b) => b.id === bgOption)?.color || "#ffffff";

    // 1. Render single passport photo canvas
    const singleCanvas = document.createElement("canvas");
    singleCanvas.width = activePreset.widthPx;
    singleCanvas.height = activePreset.heightPx;
    const sCtx = singleCanvas.getContext("2d");
    if (!sCtx) return;

    sCtx.fillStyle = activeBg === "transparent" ? "#ffffff" : activeBg;
    sCtx.fillRect(0, 0, singleCanvas.width, singleCanvas.height);

    const baseScale = Math.max(
      singleCanvas.width / sourceImage.width,
      singleCanvas.height / sourceImage.height
    );
    const drawW = sourceImage.width * baseScale * zoom;
    const drawH = sourceImage.height * baseScale * zoom;
    const drawX =
      (singleCanvas.width - drawW) / 2 + (offsetX / 100) * singleCanvas.width;
    const drawY =
      (singleCanvas.height - drawH) / 2 + (offsetY / 100) * singleCanvas.height;

    sCtx.drawImage(sourceImage, drawX, drawY, drawW, drawH);

    // 2. Render 4x6 inch printable sheet (1800 x 1200 px landscape @ 300 DPI)
    const sheetCanvas = document.createElement("canvas");
    sheetCanvas.width = 1800;
    sheetCanvas.height = 1200;
    const shCtx = sheetCanvas.getContext("2d");
    if (shCtx) {
      shCtx.fillStyle = "#ffffff";
      shCtx.fillRect(0, 0, sheetCanvas.width, sheetCanvas.height);

      const cols = sheetCopies === 8 ? 4 : 3;
      const rows = 2;
      const cellW = Math.floor(sheetCanvas.width / cols);
      const cellH = Math.floor(sheetCanvas.height / rows);
      const pad = 28;
      const maxTileW = cellW - pad * 2;
      const maxTileH = cellH - pad * 2;
      const fitScale = Math.min(
        maxTileW / singleCanvas.width,
        maxTileH / singleCanvas.height
      );
      const tileW = Math.round(singleCanvas.width * fitScale);
      const tileH = Math.round(singleCanvas.height * fitScale);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * cellW + Math.round((cellW - tileW) / 2);
          const y = r * cellH + Math.round((cellH - tileH) / 2);
          shCtx.drawImage(singleCanvas, x, y, tileW, tileH);
          shCtx.strokeStyle = "#cbd5e1";
          shCtx.lineWidth = 2;
          shCtx.strokeRect(x, y, tileW, tileH);
        }
      }
    }

    singleCanvas.toBlob(
      (blob) => {
        if (!blob || cancelled) return;
        const url = URL.createObjectURL(blob);
        if (singleUrlRef.current) URL.revokeObjectURL(singleUrlRef.current);
        singleUrlRef.current = url;
        setSinglePreviewUrl(url);
        setSingleSizeKb(Math.max(1, Math.round(blob.size / 1024)));
      },
      "image/jpeg",
      0.92
    );

    sheetCanvas.toBlob(
      (blob) => {
        if (!blob || cancelled) return;
        const url = URL.createObjectURL(blob);
        if (sheetUrlRef.current) URL.revokeObjectURL(sheetUrlRef.current);
        sheetUrlRef.current = url;
        setSheetPreviewUrl(url);
      },
      "image/jpeg",
      0.94
    );

    return () => {
      cancelled = true;
    };
  }, [
    loadedImage,
    cutoutImage,
    activePreset,
    bgOption,
    zoom,
    offsetX,
    offsetY,
    sheetCopies,
  ]);

  const baseName = fileName ? fileName.replace(/\.[^.]+$/, "") : "passport-photo";

  return (
    <ToolShell
      title="Passport Size Photo Maker"
      description="Create standard 2×2 inch, 35×45 mm, or 200×230 px passport and visa photos with automatic background replacement and a printable 4×6 sheet."
      category="Image Tools"
      guideTitle="How to Create Compliant Passport & Visa Photos"
      guideText="Upload a well-lit front-facing portrait, choose an international passport or ID dimension preset (2×2 inch for US and global visas, 35×45 mm for UK, EU/Schengen, and Asia), and pick White, Light Blue, or Off-White to automatically replace your existing background locally in your browser. Download either a single JPG for online portals or an 8-photo 4×6 inch sheet at 300 DPI for printing."
      faqs={[
        {
          question: "Which size should I choose for international passports and visas?",
          answer:
            "Choose 2 × 2 inch (51 × 51 mm / 600 × 600 px) for US, Canadian, and global visa applications, or 35 × 45 mm (413 × 531 px) for UK, Schengen/European, Australian, and Asian passport standards.",
        },
        {
          question: "How does background replacement work?",
          answer:
            "When you select White, Light Blue, or Off-White, SnapWorkKit runs local browser segmentation to separate you from your original background and fills the new solid backdrop behind you without uploading your photo.",
        },
      ]}
    >
      <div className="space-y-6">
        <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-blue-300 bg-blue-50/50 p-6 text-center hover:border-blue-500 transition cursor-pointer">
          <span className="text-sm sm:text-base font-extrabold text-slate-900">
            {fileName ? `Selected: ${fileName}` : "Upload your portrait photo (JPG, PNG, WebP)"}
          </span>
          <span className="text-xs text-slate-600 mt-1">
            Processed 100% locally in your browser • Your photo never leaves your device
          </span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => void handleFileChange(e)}
            className="sr-only"
          />
        </label>

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm font-semibold text-rose-800"
          >
            {error}
          </div>
        )}

        {/* Size Presets */}
        <div className="space-y-2">
          <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-600">
            1. Choose Photo Dimensions
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {PHOTO_PRESETS.map((preset) => {
              const active = preset.id === presetId;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setPresetId(preset.id)}
                  className={`rounded-xl border p-3 text-left transition cursor-pointer ${
                    active
                      ? "border-blue-600 bg-blue-50/80 ring-1 ring-blue-600"
                      : "border-slate-200 bg-slate-50/60 hover:bg-slate-100"
                  }`}
                >
                  <div className="text-xs sm:text-sm font-extrabold text-slate-900">
                    {preset.label}
                  </div>
                  <div className="text-[11px] font-medium text-slate-500 mt-0.5">
                    {preset.sizeNote}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Background Fill + Sheet Layout */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
              2. Background:
            </span>
            {BG_OPTIONS.map((bg) => (
              <button
                key={bg.id}
                type="button"
                disabled={bgBusy}
                onClick={() => void handleSelectBgOption(bg.id)}
                className={`min-h-[36px] inline-flex items-center gap-2 rounded-xl px-3 py-1 text-xs font-bold border transition cursor-pointer disabled:opacity-60 ${
                  bgOption === bg.id
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {bg.id !== "original" && (
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-slate-300"
                    style={{ backgroundColor: bg.color }}
                    aria-hidden="true"
                  />
                )}
                <span>{bg.label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
              4×6 Sheet:
            </span>
            {([8, 6] as const).map((count) => (
              <button
                key={count}
                type="button"
                onClick={() => setSheetCopies(count)}
                className={`min-h-[36px] rounded-xl px-3 py-1 text-xs font-bold border transition cursor-pointer ${
                  sheetCopies === count
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {count} Photos
              </button>
            ))}
          </div>
        </div>

        {bgBusy && (
          <div className="rounded-xl border border-blue-200 bg-blue-50/80 px-4 py-3 text-xs sm:text-sm font-semibold text-blue-800">
            {bgStatus || "Updating background..."}
          </div>
        )}

        {loadedImage && singlePreviewUrl && (
          <div className="space-y-5 pt-2 border-t border-slate-100">
            {/* Framing Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="space-y-1 text-xs font-bold text-slate-700">
                <span>Zoom ({Math.round(zoom * 100)}%)</span>
                <input
                  type="range"
                  min={0.7}
                  max={2.2}
                  step={0.02}
                  value={zoom}
                  onChange={(e) => setZoom(parseFloat(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </label>

              <label className="space-y-1 text-xs font-bold text-slate-700">
                <span>Horizontal ({offsetX}%)</span>
                <input
                  type="range"
                  min={-40}
                  max={40}
                  step={1}
                  value={offsetX}
                  onChange={(e) => setOffsetX(parseInt(e.target.value, 10))}
                  className="w-full accent-blue-600"
                />
              </label>

              <label className="space-y-1 text-xs font-bold text-slate-700">
                <span>Vertical ({offsetY}%)</span>
                <input
                  type="range"
                  min={-40}
                  max={40}
                  step={1}
                  value={offsetY}
                  onChange={(e) => setOffsetY(parseInt(e.target.value, 10))}
                  className="w-full accent-blue-600"
                />
              </label>
            </div>

            {/* Previews */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
              <div className="sm:col-span-5 space-y-2">
                <span className="block text-xs font-bold text-slate-600">
                  Single Photo ({activePreset.widthPx}×{activePreset.heightPx} px • ~{singleSizeKb} KB)
                </span>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={singlePreviewUrl}
                    alt="Single passport photo preview"
                    className="max-h-56 w-auto rounded-lg border border-slate-300 shadow-2xs"
                  />
                </div>
                <a
                  href={singlePreviewUrl}
                  download={`${baseName}-passport.jpg`}
                  className="min-h-[44px] w-full inline-flex items-center justify-center rounded-xl bg-blue-600 px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-blue-700 transition"
                >
                  Download Single Photo (JPG)
                </a>
              </div>

              {sheetPreviewUrl && (
                <div className="sm:col-span-7 space-y-2">
                  <span className="block text-xs font-bold text-slate-600">
                    4×6 Inch Print Sheet ({sheetCopies} Copies • 300 DPI)
                  </span>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 flex items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={sheetPreviewUrl}
                      alt="4x6 printable passport photo sheet"
                      className="max-h-56 w-auto rounded-lg border border-slate-300 shadow-2xs"
                    />
                  </div>
                  <a
                    href={sheetPreviewUrl}
                    download={`${baseName}-4x6-sheet-${sheetCopies}up.jpg`}
                    className="min-h-[44px] w-full inline-flex items-center justify-center rounded-xl border border-blue-600 bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-blue-700 hover:bg-blue-50 transition"
                  >
                    Download 4×6 Print Sheet ({sheetCopies} Photos)
                  </a>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </ToolShell>
  );
}