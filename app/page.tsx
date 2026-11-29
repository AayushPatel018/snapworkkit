"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { PrivacyBadge } from "@/app/components/ui";
import { TOOL_ITEMS, type ToolItem } from "@/app/lib/toolRegistry";

type CategoryFilter = "All" | ToolItem["category"];

const CATEGORIES: CategoryFilter[] = [
  "All",
  "PDF Tools",
  "Image Tools",
  "Student Tools",
  "Developer Tools",
];

export default function HomePage() {
  const [query, setQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("All");
  const searchInputRef = useRef<HTMLInputElement | null>(null);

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
    <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      {/* Focused Hero */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-10 shadow-2xs space-y-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <PrivacyBadge />
          <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
            Free • Zero Sign-Up
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight max-w-3xl">
          Fast Browser Tools That Never Upload Your Files
        </h1>

        <p className="max-w-2xl text-sm sm:text-base text-slate-600 leading-relaxed">
          Merge, split, rotate, and number PDFs, compress photos for forms, calculate marks or
          attendance, and format developer data locally in your browser.
        </p>

        {/* Search Input with Cmd/Ctrl+K Shortcut */}
        <div className="max-w-xl">
          <label htmlFor="tool-search" className="sr-only">
            Search browser tools
          </label>
          <div className="relative">
            <input
              ref={searchInputRef}
              id="tool-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tools (e.g. Merge PDF, Compress Image, CGPA, JSON)..."
              className="min-h-[48px] w-full rounded-2xl border border-slate-300 bg-slate-50/70 pl-4 pr-20 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
            />
            <kbd className="hidden sm:inline-flex items-center rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-bold text-slate-500 absolute right-3 top-1/2 -translate-y-1/2">
              Ctrl K
            </kbd>
          </div>
        </div>
      </section>

      {/* Single Unified Directory (Eliminates 4x Duplicate Cards) */}
      <section id="all-tools" className="space-y-5 scroll-mt-20">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="tablist" aria-label="Tool categories" className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                    active
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <span className="text-xs font-semibold text-slate-500">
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
                className="group rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs hover:border-blue-400 hover:shadow-sm transition flex flex-col justify-between gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <div className="space-y-2">
                  <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700">
                    {tool.category}
                  </span>
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-blue-600 transition">
                    {tool.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {tool.summary}
                  </p>
                </div>

                <span className="text-xs sm:text-sm font-bold text-blue-600">
                  Open Tool →
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}