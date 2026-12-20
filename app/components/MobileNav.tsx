"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND_NAME, PRIMARY_NAV_LINKS } from "@/app/lib/site";

export default function MobileNav() {
  const [open, setOpen] = useState<boolean>(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setOpen((prev) => !prev)}
        className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-3 text-sm font-bold text-slate-900 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer"
      >
        {open ? "✕" : "☰"}
      </button>

      {open && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-x-0 top-16 z-40 border-b border-slate-200 bg-white px-4 py-4 shadow-lg"
        >
          <div className="mx-auto max-w-6xl space-y-2">
            <p className="px-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {BRAND_NAME} Navigation
            </p>
            <nav aria-label="Mobile Navigation" className="grid grid-cols-1 gap-1.5">
              <Link
                href="/#all-tools"
                onClick={() => setOpen(false)}
                className="min-h-[44px] rounded-xl px-3.5 py-2.5 text-sm font-bold text-slate-900 hover:bg-blue-50 hover:text-blue-700 flex items-center"
              >
                Browse All Tools
              </Link>
              {PRIMARY_NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`min-h-[44px] rounded-xl px-3.5 py-2.5 text-sm font-bold flex items-center transition ${
                      isActive
                        ? "bg-blue-50 text-blue-700"
                        : "text-slate-800 hover:bg-slate-100"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}