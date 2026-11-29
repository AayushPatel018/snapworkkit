"use client";

import React, { useId, useRef, useState } from "react";
import { AlertBox } from "@/app/components/ui";

export interface DropzoneProps {
  accept?: string;
  multiple?: boolean;
  files: File[];
  onFilesChange: (nextFiles: File[]) => void;
  label?: string;
  helperText?: string;
  maxFileSizeMb?: number;
  progressPercent?: number | null;
  progressLabel?: string;
  allowReorder?: boolean;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function Dropzone({
  accept,
  multiple = false,
  files,
  onFilesChange,
  label = "Drop files here or tap to select from your device",
  helperText = "100% local browser processing • Files never leave your device",
  maxFileSizeMb = 100,
  progressPercent = null,
  progressLabel = "Processing locally...",
  allowReorder = false,
}: DropzoneProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const handleIncomingFiles = (incomingList: FileList | null) => {
    setLocalError(null);
    if (!incomingList || incomingList.length === 0) return;

    const incoming = Array.from(incomingList);
    const maxBytes = maxFileSizeMb * 1024 * 1024;
    const oversized = incoming.find((f) => f.size > maxBytes);

    if (oversized) {
      setLocalError(
        `"${oversized.name}" exceeds the ${maxFileSizeMb} MB browser safety limit. Please choose a smaller file.`
      );
      return;
    }

    if (multiple) {
      onFilesChange([...files, ...incoming]);
    } else {
      onFilesChange([incoming[0]]);
    }
  };

  const handleRemoveAt = (index: number) => {
    const updated = files.filter((_, idx) => idx !== index);
    onFilesChange(updated);
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= files.length) return;
    const copy = [...files];
    const [item] = copy.splice(index, 1);
    copy.splice(target, 0, item);
    onFilesChange(copy);
  };

  return (
    <div className="space-y-3">
      <div
        role="button"
        tabIndex={0}
        aria-label={label}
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
          handleIncomingFiles(e.dataTransfer.files);
        }}
        className={`min-h-[132px] rounded-2xl border-2 border-dashed px-5 py-6 text-center transition cursor-pointer flex flex-col items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
          isDragging
            ? "border-blue-600 bg-blue-50/80"
            : "border-slate-300 bg-slate-50/70 hover:border-blue-400 hover:bg-blue-50/30"
        }`}
      >
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={(e) => {
            handleIncomingFiles(e.target.files);
            e.target.value = "";
          }}
          className="sr-only"
        />

        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white text-base font-extrabold shadow-2xs">
          +
        </span>
        <span className="text-sm sm:text-base font-bold text-slate-900">{label}</span>
        <span className="text-xs text-slate-500">{helperText}</span>
      </div>

      {localError && <AlertBox tone="error" message={localError} />}

      {typeof progressPercent === "number" && (
        <div
          role="progressbar"
          aria-valuenow={Math.round(progressPercent)}
          aria-valuemin={0}
          aria-valuemax={100}
          className="space-y-1.5 rounded-xl border border-blue-200 bg-blue-50/60 p-3"
        >
          <div className="flex items-center justify-between text-xs font-bold text-blue-900">
            <span>{progressLabel}</span>
            <span>{Math.round(progressPercent)}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-blue-200/80">
            <div
              className="h-full bg-blue-600 transition-all duration-200 motion-reduce:transition-none"
              style={{ width: `${Math.min(100, Math.max(0, progressPercent))}%` }}
            />
          </div>
        </div>
      )}

      {files.length > 0 && (
        <ul aria-label="Selected files" className="space-y-2">
          {files.map((file, idx) => (
            <li
              key={`${file.name}-${file.size}-${idx}`}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold text-slate-900">{file.name}</p>
                <p className="text-xs text-slate-500">{formatBytes(file.size)}</p>
              </div>

              <div className="flex items-center gap-1.5">
                {allowReorder && files.length > 1 && (
                  <>
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => handleMove(idx, -1)}
                      aria-label={`Move ${file.name} up`}
                      className="min-h-[38px] min-w-[38px] rounded-lg border border-slate-200 px-2 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      disabled={idx === files.length - 1}
                      onClick={() => handleMove(idx, 1)}
                      aria-label={`Move ${file.name} down`}
                      className="min-h-[38px] min-w-[38px] rounded-lg border border-slate-200 px-2 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                    >
                      ↓
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => handleRemoveAt(idx)}
                  aria-label={`Remove ${file.name}`}
                  className="min-h-[38px] px-2.5 rounded-lg border border-rose-200 bg-rose-50 text-xs font-bold text-rose-700 hover:bg-rose-100 cursor-pointer"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}