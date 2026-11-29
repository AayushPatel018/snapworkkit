import React from "react";
import Link from "next/link";
import ToolBreadcrumb, { type BreadcrumbCrumb } from "@/app/components/ToolBreadcrumb";
import { PrivacyBadge, SurfaceCard } from "@/app/components/ui";

export interface RelatedToolLink {
  title: string;
  href: string;
  category: string;
}

export interface ToolShellProps {
  title: string;
  subtitle?: string;
  description?: string;
  accent?: string;
  category?: string;
  breadcrumbs?: BreadcrumbCrumb[];
  guideTitle?: string;
  guideText?: string;
  children: React.ReactNode;
  guideSection?: React.ReactNode;
  faqSection?: React.ReactNode;
  relatedTools?: RelatedToolLink[];
  adSlotLabel?: string;
}

function formatAccentCategory(raw?: string): string {
  const cleaned = raw?.trim() || "";
  if (!cleaned) return "Browser Tool";
  const lower = cleaned.toLowerCase();
  if (lower === "red") return "PDF Tools";
  if (lower === "purple") return "Image Tools";
  if (lower === "emerald") return "AI & Productivity";
  if (lower === "blue") return "Student & Calculators";
  return cleaned;
}

export default function ToolShell({
  title,
  subtitle,
  description,
  accent,
  category,
  breadcrumbs,
  guideTitle,
  guideText,
  children,
  guideSection,
  faqSection,
  relatedTools = [],
  adSlotLabel = "Sponsored Placement",
}: ToolShellProps) {
  const resolvedCategory = category?.trim() || formatAccentCategory(accent);
  const resolvedDescription = description?.trim() || subtitle?.trim() || "";

  const resolvedBreadcrumbs: BreadcrumbCrumb[] =
    breadcrumbs && breadcrumbs.length > 0
      ? breadcrumbs
      : [
          { label: "Home", href: "/" },
          { label: resolvedCategory },
          { label: title },
        ];

  const resolvedGuideContent: React.ReactNode =
    guideSection ??
    (guideTitle || guideText ? (
      <div className="space-y-2">
        {guideTitle && (
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            {guideTitle}
          </h2>
        )}
        {guideText && (
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {guideText}
          </p>
        )}
      </div>
    ) : null);

  return (
    <main className="mx-auto max-w-5xl px-4 sm:px-6 py-7 sm:py-11 space-y-7">
      {/* Header: Tool-First Hierarchy */}
      <header className="space-y-3">
        <ToolBreadcrumb items={resolvedBreadcrumbs} />

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
            {resolvedCategory}
          </span>
          <PrivacyBadge />
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
          {title}
        </h1>
        {resolvedDescription && (
          <p className="max-w-3xl text-sm sm:text-base text-slate-600 leading-relaxed">
            {resolvedDescription}
          </p>
        )}
      </header>

      {/* Primary Interactive Tool Workspace */}
      <SurfaceCard className="p-5 sm:p-7">{children}</SurfaceCard>

      {/* Reserved Non-Intrusive Ad Slot Container (Fixed Min-Height to Prevent CLS, Never Near Primary CTA) */}
      <div
        aria-label={adSlotLabel}
        data-ad-slot="tool-below-workspace"
        className="min-h-[90px] w-full rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-3 flex items-center justify-center text-[11px] font-medium text-slate-500"
      >
        <span>{adSlotLabel}</span>
      </div>

      {/* Unique Tool Guide */}
      {resolvedGuideContent && (
        <SurfaceCard className="p-5 sm:p-7 space-y-3">{resolvedGuideContent}</SurfaceCard>
      )}

      {/* Unique Tool FAQ */}
      {faqSection && (
        <SurfaceCard className="p-5 sm:p-7 space-y-4">{faqSection}</SurfaceCard>
      )}

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <SurfaceCard className="p-5 sm:p-7 space-y-4">
          <h2 className="text-lg font-extrabold text-slate-900">
            Related Browser Tools
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {relatedTools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="min-h-[44px] rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 hover:border-blue-400 hover:bg-blue-50/50 transition flex flex-col justify-center"
              >
                <span className="text-[11px] font-bold text-blue-600">
                  {tool.category}
                </span>
                <span className="text-sm font-bold text-slate-900">
                  {tool.title} →
                </span>
              </Link>
            ))}
          </div>
        </SurfaceCard>
      )}
    </main>
  );
}