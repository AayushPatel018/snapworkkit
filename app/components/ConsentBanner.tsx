"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const CONSENT_STORAGE_KEY = "snapworkkit_cookie_consent_v1";

export default function ConsentBanner() {
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!saved) {
        const timer = window.setTimeout(() => setVisible(true), 400);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
  }, []);

  const saveChoice = (choice: "accepted" | "essential-only") => {
    try {
      window.localStorage.setItem(
        CONSENT_STORAGE_KEY,
        JSON.stringify({ choice, updatedAt: new Date().toISOString() })
      );
    } catch {
      // Ignore storage failures
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Privacy and cookie preferences"
      className="fixed bottom-3 inset-x-3 sm:inset-x-auto sm:right-4 sm:max-w-md z-40 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl space-y-3"
    >
      <p className="text-xs sm:text-sm font-extrabold text-slate-900">
        Your Files Stay in Your Browser
      </p>
      <p className="text-xs text-slate-600 leading-relaxed">
        We never upload your files. We use minimal local storage for tool settings and optional
        analytics/ads cookies to keep {`SnapWorkKit`} free. Read our{" "}
        <Link href="/privacy-policy" className="font-bold text-blue-600 underline">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => saveChoice("accepted")}
          className="min-h-[40px] px-3.5 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 cursor-pointer"
        >
          Accept All
        </button>
        <button
          type="button"
          onClick={() => saveChoice("essential-only")}
          className="min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs font-bold hover:bg-slate-50 cursor-pointer"
        >
          Essential Only
        </button>
      </div>
    </aside>
  );
}