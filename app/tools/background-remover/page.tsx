"use client";

import React, { useEffect, useRef, useState } from "react";
import ToolShell from "@/app/components/ToolShell";

type BgMode = "transparent" | "white" | "blue" | "custom";

export default function BackgroundRemoverPage() {
  const [fileName, setFileName] = useState<string>("");
  const [originalPreviewUrl, setOriginalPreviewUrl] = useState<string>("");
  const [cutoutBlob, setCutoutBlob] = useState<Blob | null>(null);
  const [finalPreviewUrl, setFinalPreviewUrl] = useState<string>("");
  const [bgMode, setBgMode] = useState<BgMode>("transparent");
  const [customColor, setCustomColor] = useState<string>("#f8fafc");
  const [busy, setBusy] = useState<boolean>(false);
  const [progressText, setProgressText] = useState<string>("");
  const [error, setError] = useState<string>("");

  const origUrlRef = useRef<string | null>(null);
  const finalUrlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (origUrlRef.current) URL.revokeObjectURL(origUrlRef.current);
      if (finalUrlRef.current) URL.revokeObjectURL(finalUrlRef.current);
    };
  }, []);

  // Re-composite cutout whenever background mode or color changes
  useEffect(() => {
    if (!cutoutBlob) return;
    let cancelled = false;

    const renderComposite = async () => {
      if (bgMode === "transparent") {
        const url = URL.createObjectURL(cutoutBlob);
        if (cancelled) {
          URL.revokeObjectURL(url);
          return;
        }
        if (finalUrlRef.current) URL.revokeObjectURL(finalUrlRef.current);
        finalUrlRef.current = url;
        setFinalPreviewUrl(url);
        return;
      }

      const bitmap = await createImageBitmap(cutoutBlob);
      const canvas = document.createElement("canvas");
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const fill =
        bgMode === "white"
          ? "#ffffff"
          : bgMode === "blue"
          ? "#dbeafe"
          : customColor;

      ctx.fillStyle = fill;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bitmap, 0, 0);
      bitmap.close();

      canvas.toBlob(
        (blob) => {
          if (!blob || cancelled) return;
          const url = URL.createObjectURL(blob);
          if (finalUrlRef.current) URL.revokeObjectURL(finalUrlRef.current);
          finalUrlRef.current = url;
          setFinalPreviewUrl(url);
        },
        "image/jpeg",
        0.95
      );
    };

    void renderComposite();
    return () => {
      cancelled = true;
    };
  }, [cutoutBlob, bgMode, customColor]);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");
    setCutoutBlob(null);
    setFinalPreviewUrl("");

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid JPG, PNG, or WebP image.");
      return;
    }

    if (origUrlRef.current) URL.revokeObjectURL(origUrlRef.current);
    const origUrl = URL.createObjectURL(file);
    origUrlRef.current = origUrl;
    setOriginalPreviewUrl(origUrl);
    setFileName(file.name);
    setBusy(true);
    setProgressText("Loading local AI segmentation model (first run may take 10–15s)...");

    try {
      const { removeBackground } = await import("@imgly/background-removal");
      const resultBlob = await removeBackground(file, {
        progress: (key: string, current: number, total: number) => {
          if (total > 0) {
            const pct = Math.min(100, Math.round((current / total) * 100));
            setProgressText(
              key.includes("fetch")
                ? `Downloading AI model to browser cache: ${pct}%`
                : `Removing background on device: ${pct}%`
            );
          }
        },
      });

      setCutoutBlob(resultBlob);
      setProgressText("");
    } catch {
      setError(
        "Could not process this image in your browser. Try a smaller JPG/PNG photo or check your internet connection on the first model load."
      );
    } finally {
      setBusy(false);
    }
  };

  const baseName = fileName ? fileName.replace(/\.[^.]+$/, "") : "cutout";
  const outputExt = bgMode === "transparent" ? "png" : "jpg";

  return (
    <ToolShell
      title="AI Background Remover"
      description="Remove photo backgrounds directly in your browser and export a transparent PNG or white/blue passport photo."
      category="Image Tools"
      guideTitle="How On-Device AI Background Removal Works"
      guideText="Unlike cloud background removers that upload your personal portraits to remote servers, SnapWorkKit runs an ONNX segmentation model inside your browser. On your first photo, the AI model caches locally in your browser; subsequent photos process offline in seconds. Switch between Transparent PNG and solid White or Light Blue backgrounds for SSC, UPSC, and college ID forms."
      faqs={[
        {
          question: "Why does the first image take 10–15 seconds?",
          answer:
            "On first use, your browser downloads and caches the AI segmentation weights locally so your photos never need to be uploaded to a server. After caching, removal is much faster.",
        },
        {
          question: "How do I make a white-background passport photo under 50KB?",
          answer:
            "Remove the background here, select the White Background option, download the JPG, and then run it through SnapWorkKit's Image Compressor with the 50KB preset.",
        },
      ]}
    >
      <div className="space-y-5">
        <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-blue-300 bg-blue-50/50 p-7 text-center hover:border-blue-500 transition cursor-pointer">
          <span className="text-sm sm:text-base font-extrabold text-slate-900">
            {fileName ? `Selected: ${fileName}` : "Select a photo (JPG, PNG, or WebP)"}
          </span>
          <span className="text-xs text-slate-600 mt-1">
            Processed 100% locally in your browser • Zero photo uploads
          </span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => void handleFileSelect(e)}
            className="sr-only"
          />
        </label>

        {busy && (
          <div className="rounded-xl border border-blue-200 bg-blue-50/80 px-4 py-3 text-xs sm:text-sm font-semibold text-blue-800">
            {progressText || "Processing image..."}
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm font-semibold text-rose-800"
          >
            {error}
          </div>
        )}

        {cutoutBlob && finalPreviewUrl && (
          <div className="space-y-4">
            {/* Background Fill Selector */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                Background:
              </span>
              {(
                [
                  { id: "transparent", label: "Transparent (PNG)" },
                  { id: "white", label: "White (Passport JPG)" },
                  { id: "blue", label: "Light Blue (JPG)" },
                  { id: "custom", label: "Custom Color" },
                ] as Array<{ id: BgMode; label: string }>
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setBgMode(opt.id)}
                  className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-bold border transition cursor-pointer ${
                    bgMode === opt.id
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {opt.label}
                </button>
              ))}

              {bgMode === "custom" && (
                <input
                  type="color"
                  aria-label="Custom background color"
                  value={customColor}
                  onChange={(e) => setCustomColor(e.target.value)}
                  className="h-9 w-11 rounded-lg border border-slate-300 cursor-pointer"
                />
              )}
            </div>

            {/* Before / After Comparison */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {originalPreviewUrl && (
                <div className="space-y-1.5">
                  <span className="block text-xs font-bold text-slate-500">Original</span>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-2 flex items-center justify-center min-h-[220px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={originalPreviewUrl}
                      alt="Original uploaded photo"
                      className="max-h-64 w-auto rounded-xl object-contain"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <span className="block text-xs font-bold text-slate-500">Result</span>
                <div
                  className="rounded-2xl border border-slate-200 p-2 flex items-center justify-center min-h-[220px]"
                  style={
                    bgMode === "transparent"
                      ? {
                          backgroundImage:
                            "linear-gradient(45deg, #e2e8f0 25%, transparent 25%), linear-gradient(-45deg, #e2e8f0 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #e2e8f0 75%), linear-gradient(-45deg, transparent 75%, #e2e8f0 75%)",
                          backgroundSize: "16px 16px",
                          backgroundPosition: "0 0, 0 8px, 8px -8px, -8px 0",
                        }
                      : undefined
                  }
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={finalPreviewUrl}
                    alt="Background removed result"
                    className="max-h-64 w-auto rounded-xl object-contain"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="text-xs text-slate-600">
                Need under 50KB? Download and compress in{" "}
                <a href="/tools/image-compressor" className="font-bold text-blue-600 hover:underline">
                  Image Compressor
                </a>
                .
              </span>

              <a
                href={finalPreviewUrl}
                download={`${baseName}-no-bg.${outputExt}`}
                className="min-h-[44px] inline-flex items-center rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700 transition"
              >
                Download {outputExt.toUpperCase()}
              </a>
            </div>
          </div>
        )}
      </div>
    </ToolShell>
  );
}