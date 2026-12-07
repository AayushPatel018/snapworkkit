"use client";

import { useEffect, useRef } from "react";
import { ADSENSE_CLIENT, ADSENSE_ENABLED } from "@/app/lib/site";

export interface AdSlotProps {
  slotId: string;
  format?: "auto" | "horizontal" | "rectangle";
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

export default function AdSlot({
  slotId,
  format = "auto",
  className = "",
}: AdSlotProps) {
  const initializedRef = useRef(false);

  useEffect(() => {
    if (!ADSENSE_ENABLED || !ADSENSE_CLIENT || !slotId || initializedRef.current) {
      return;
    }
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      initializedRef.current = true;
    } catch {
      // Ignore ad-blocker or duplicate initialization errors
    }
  }, [slotId]);

  if (!ADSENSE_ENABLED || !ADSENSE_CLIENT || !slotId) {
    return null;
  }

  const heightReserve =
    format === "horizontal"
      ? "min-h-[90px]"
      : format === "rectangle"
        ? "min-h-[250px]"
        : "min-h-[100px]";

  return (
    <aside
      aria-label="Advertisement"
      className={`my-6 overflow-hidden rounded-xl border border-slate-200 bg-white text-center ${heightReserve} ${className}`}
    >
      <ins
        className="adsbygoogle block w-full"
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </aside>
  );
}