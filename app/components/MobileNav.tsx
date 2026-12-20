"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PRIMARY_NAV_LINKS } from "@/app/lib/site";

const EXTRA_MOBILE_LINKS = [
  { label: "Prompt Library", href: "/prompts" },
  { label: "About SnapWorkKit", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="min-h-[42px] min-w-[42px] rounded-xl border border-teal-400/30 bg-teal-950/60 text-white hover:border-teal-300 hover:bg-teal-900/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300 inline-flex items-center justify-center transition cursor-pointer"
      >
        {open ? (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        )}
      </button>

      {open && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-x-0 top-16 z-40 border-b border-teal-900/60 bg-slate-900 px-4 py-5 shadow-2xl"
        >
          <nav aria-label="Mobile Navigation" className="mx-auto max-w-6xl space-y-4">
            <div className="grid grid-cols-2 gap-2">
              {PRIMARY_NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="min-h-[44px] rounded-xl border border-slate-700/80 bg-slate-800/80 px-3.5 py-2.5 text-sm font-bold text-slate-100 hover:border-teal-400 hover:text-teal-300 flex items-center"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="border-t border-slate-800 pt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold text-slate-300">
              {EXTRA_MOBILE_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="py-1.5 hover:text-teal-300"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
