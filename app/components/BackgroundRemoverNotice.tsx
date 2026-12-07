"use client";

export interface BackgroundRemoverNoticeProps {
  progressPercent: number | null;
  stageLabel: string;
}

export default function BackgroundRemoverNotice({
  progressPercent,
  stageLabel,
}: BackgroundRemoverNoticeProps) {
  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs sm:text-sm text-amber-950 space-y-1">
        <p className="font-bold">
          Privacy &amp; One-Time AI Model Download (~42 MB)
        </p>
        <p>
          Your photo is processed locally on your device and <strong>never uploaded</strong>.
          On first use, your browser downloads the open-source ONNX segmentation model
          (~42 MB) once from the model CDN and caches it locally. Subsequent photos run
          offline. On limited mobile data, use Wi-Fi for the first run.
        </p>
      </div>

      {progressPercent !== null && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-slate-200 bg-white p-4 space-y-2"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-800">
            <span>{stageLabel || "Running local AI segmentation..."}</span>
            <span>{Math.min(100, Math.max(0, Math.round(progressPercent)))}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-teal-700 transition-all duration-200"
              style={{ width: `${Math.min(100, Math.max(0, progressPercent))}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}