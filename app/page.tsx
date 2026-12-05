"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { TOOL_ITEMS, type ToolItem } from "@/app/lib/toolRegistry";

type CategoryFilter = "All" | ToolItem["category"];

const FILTER_TABS: Array<{ label: string; value: CategoryFilter }> = [
  { label: "All tools", value: "All" },
  { label: "PDF", value: "PDF Tools" },
  { label: "Image", value: "Image Tools" },
  { label: "Student", value: "Student Tools" },
  { label: "Developer", value: "Developer Tools" },
];

const MOST_USED_LINKS = [
  { label: "Merge PDF", href: "/tools/merge-pdf" },
  { label: "Image Compressor", href: "/tools/image-compressor" },
  { label: "CGPA Calculator", href: "/tools/cgpa-calculator" },
];

function getCategoryBadgeLabel(category: ToolItem["category"]): string {
  switch (category) {
    case "PDF Tools":
      return "PDF";
    case "Image Tools":
      return "IMAGE";
    case "Student Tools":
      return "STUDENT";
    case "Developer Tools":
      return "DEVELOPER";
  }
}

function getCategoryAccent(category: ToolItem["category"]): string {
  switch (category) {
    case "PDF Tools":
      return "bg-blue-50 text-blue-700 border-blue-200/80";
    case "Image Tools":
      return "bg-emerald-50 text-emerald-700 border-emerald-200/80";
    case "Student Tools":
      return "bg-amber-50 text-amber-800 border-amber-200/80";
    case "Developer Tools":
      return "bg-indigo-50 text-indigo-700 border-indigo-200/80";
  }
}

function parseCategoryFromSearch(search: string): CategoryFilter {
  const params = new URLSearchParams(search);
  const raw = params.get("category");
  if (
    raw === "PDF Tools" ||
    raw === "Image Tools" ||
    raw === "Student Tools" ||
    raw === "Developer Tools"
  ) {
    return raw;
  }
  return "All";
}

export default function HomePage() {
  const [query, setQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("All");
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const syncFromUrl = () => {
      const nextCat = parseCategoryFromSearch(window.location.search);
      setSelectedCategory(nextCat);
      if (window.location.hash === "#all-tools") {
        const el = document.getElementById("all-tools");
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    };

    syncFromUrl();

    // Intercept Next.js client-side Link pushState/replaceState updates
    const origPushState = window.history.pushState.bind(window.history);
    const origReplaceState = window.history.replaceState.bind(window.history);

    window.history.pushState = function (...args) {
      origPushState(...args);
      syncFromUrl();
    };

    window.history.replaceState = function (...args) {
      origReplaceState(...args);
      syncFromUrl();
    };

    window.addEventListener("popstate", syncFromUrl);
    window.addEventListener("hashchange", syncFromUrl);

    return () => {
      window.history.pushState = origPushState;
      window.history.replaceState = origReplaceState;
      window.removeEventListener("popstate", syncFromUrl);
      window.removeEventListener("hashchange", syncFromUrl);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOL_ITEMS.filter((tool) => {
      const matchesCategory =
        selectedCategory === "All" || tool.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        tool.title.toLowerCase().includes(q) ||
        tool.shortTitle.toLowerCase().includes(q) ||
        tool.summary.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q)
      );
    });
  }, [query, selectedCategory]);

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      {/* Figma Hero Section */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-10 shadow-2xs space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-emerald-800">
          <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
          <span>Processed in your browser. Nothing is uploaded.</span>
        </div>

        <div className="space-y-3 max-w-3xl">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
            Everyday file tools that stay on your device
          </h1>
          <p className="text-sm sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
            Merge and edit PDFs, compress photos, convert data and run quick calculators. Free,
            fast and no sign-up.
          </p>
        </div>

        {/* Search Input + Ctrl K */}
        <div className="max-w-xl space-y-3.5">
          <label htmlFor="tool-search" className="sr-only">
            Search browser tools
          </label>
          <div className="relative">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-bold"
            >
              ⌕
            </span>
            <input
              ref={searchInputRef}
              id="tool-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try: merge pdf, 50kb photo, cgpa"
              className="min-h-[48px] w-full rounded-2xl border border-slate-300 bg-slate-50/80 pl-10 pr-20 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
            />
            <kbd className="hidden sm:inline-flex items-center rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-bold text-slate-600 absolute right-3 top-1/2 -translate-y-1/2">
              Ctrl K
            </kbd>
          </div>

          {/* MOST USED Quick Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
              Most used
            </span>
            {MOST_USED_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="min-h-[34px] inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 transition"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Category Filter Tabs + Unified Tool Grid */}
      <section id="all-tools" className="space-y-5 scroll-mt-20">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="tablist" aria-label="Tool categories" className="flex flex-wrap gap-2">
            {FILTER_TABS.map((tab) => {
              const active = selectedCategory === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(tab.value)}
                  className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                    active
                      ? "bg-blue-600 text-white border-blue-600 shadow-2xs"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <span className="text-xs font-semibold text-slate-600">
            Showing {filteredTools.length} tool{filteredTools.length === 1 ? "" : "s"}
          </span>
        </div>

        {filteredTools.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-3">
            <p className="text-base font-bold text-slate-900">
              No tools matched &ldquo;{query}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("All");
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs hover:border-blue-400 hover:shadow-sm transition flex flex-col justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <div className="space-y-2.5">
                  <span
                    className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-extrabold tracking-wider ${getCategoryAccent(
                      tool.category
                    )}`}
                  >
                    {getCategoryBadgeLabel(tool.category)}
                  </span>
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-blue-600 transition">
                    {tool.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {tool.summary}
                  </p>
                </div>

                <span className="text-xs sm:text-sm font-bold text-blue-600 inline-flex items-center gap-1">
                  <span>Open tool</span>
                  <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Figma 3-Column Trust & Value Pillars */}
      <section
        aria-label="Platform highlights"
        className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2"
      >
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 space-y-1.5">
          <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 text-xs font-extrabold">
            ✓
          </div>
          <h2 className="text-base font-extrabold text-slate-900">Private by design</h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Files are processed in your browser, never on a server.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 space-y-1.5">
          <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-700 text-xs font-extrabold">
            ★
          </div>
          <h2 className="text-base font-extrabold text-slate-900">Free, no sign-up</h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Open a tool and use it. No account, no watermark.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 space-y-1.5">
          <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700 text-xs font-extrabold">
            ⚡
          </div>
          <h2 className="text-base font-extrabold text-slate-900">Works on any device</h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Phone, tablet or laptop. Chrome, Safari, Edge, Firefox.
          </p>
        </div>
      </section>
    </main>
  );
}