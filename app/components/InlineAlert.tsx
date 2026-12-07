"use client";

import { useEffect, useRef } from "react";

export type InlineAlertVariant = "error" | "warning" | "info" | "success";

export interface InlineAlertProps {
  variant?: InlineAlertVariant;
  title?: string;
  message: string | null;
  onDismiss?: () => void;
  focusOnOpen?: boolean;
  className?: string;
}

const VARIANT_CLASSES: Record<InlineAlertVariant, string> = {
  error: "border-red-300 bg-red-50 text-red-900",
  warning: "border-amber-300 bg-amber-50 text-amber-950",
  info: "border-sky-300 bg-sky-50 text-sky-950",
  success: "border-emerald-300 bg-emerald-50 text-emerald-950",
};

export default function InlineAlert({
  variant = "error",
  title,
  message,
  onDismiss,
  focusOnOpen = false,
  className = "",
}: InlineAlertProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (message && focusOnOpen && containerRef.current) {
      containerRef.current.focus();
    }
  }, [message, focusOnOpen]);

  if (!message) {
    return null;
  }

  const assertive = variant === "error" || variant === "warning";

  return (
    <div
      ref={containerRef}
      tabIndex={-1}
      role={assertive ? "alert" : "status"}
      aria-live={assertive ? "assertive" : "polite"}
      className={`rounded-xl border px-4 py-3 text-sm leading-relaxed flex items-start justify-between gap-3 focus:outline-2 focus:outline-offset-2 focus:outline-teal-700 ${VARIANT_CLASSES[variant]} ${className}`}
    >
      <div className="space-y-0.5">
        {title && <p className="font-bold">{title}</p>}
        <p>{message}</p>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss message"
          className="min-h-[32px] min-w-[32px] shrink-0 rounded-lg px-2 text-xs font-bold hover:bg-black/5 cursor-pointer"
        >
          ✕
        </button>
      )}
    </div>
  );
}