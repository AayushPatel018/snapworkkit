"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getRelatedTools } from "@/app/lib/toolRegistry";
import { BRAND_NAME, SITE_URL } from "@/app/lib/site";
import {
  TOP_TOOL_GUIDES,
  type TopToolSlug,
} from "@/app/data/topToolGuides";

export interface RelatedToolLink {
  title: string;
  href: string;
  category?: string;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface ToolFaqItem {
  question: string;
  answer: string;
}

export interface ToolShellProps {
  title: string;
  description?: string;
  subtitle?: string;
  category?: string;
  accent?: string;
  breadcrumbs?: BreadcrumbItem[];
  relatedTools?: RelatedToolLink[];
  guideSection?: React.ReactNode;
  guideTitle?: string;
  guideText?: string;
  faqs?: ToolFaqItem[];
  faqSection?: React.ReactNode;
  children: React.ReactNode;
}

function resolveCategoryLabel(
  category?: string,
  accent?: string,
  breadcrumbs?: BreadcrumbItem[]
): string | undefined {
  if (category) return category;
  if (breadcrumbs && breadcrumbs.length >= 2 && breadcrumbs[1].label) {
    return breadcrumbs[1].label;
  }
  const normalized = (accent || "").toLowerCase();
  if (normalized.includes("pdf") || normalized === "blue") return "PDF Tools";
  if (normalized.includes("image") || normalized === "emerald") return "Image Tools";
  if (normalized.includes("student") || normalized === "amber" || normalized === "purple") {
    return "Student Tools";
  }
  if (normalized.includes("dev") || normalized === "indigo") return "Developer Tools";
  return undefined;
}

function resolveCategoryHref(label?: string): string {
  const normalized = (label || "").toLowerCase();
  if (normalized.includes("pdf")) {
    return "/?category=PDF+Tools#all-tools";
  }
  if (normalized.includes("image") || normalized.includes("photo")) {
    return "/?category=Image+Tools#all-tools";
  }
  if (
    normalized.includes("student") ||
    normalized.includes("calculator") ||
    normalized.includes("cgpa") ||
    normalized.includes("attendance")
  ) {
    return "/?category=Student+Tools#all-tools";
  }
  if (
    normalized.includes("developer") ||
    normalized.includes("json") ||
    normalized.includes("csv") ||
    normalized.includes("qr") ||
    normalized.includes("password") ||
    normalized.includes("text")
  ) {
    return "/?category=Developer+Tools#all-tools";
  }
  return "/#all-tools";
}

function getTopToolGuideForPath(pathname: string) {
  const slug = pathname.replace(/^\/tools\//, "").replace(/\/$/, "");
  if (Object.prototype.hasOwnProperty.call(TOP_TOOL_GUIDES, slug)) {
    return TOP_TOOL_GUIDES[slug as TopToolSlug];
  }
  return null;
}

export default function ToolShell({
  title,
  description,
  subtitle,
  category,
  accent,
  breadcrumbs,
  relatedTools,
  guideSection,
  guideTitle,
  guideText,
  faqs,
  faqSection,
  children,
}: ToolShellProps) {
  const pathname = usePathname() || "/";
  const deepGuide = getTopToolGuideForPath(pathname);
  const isBgRemover = pathname === "/tools/background-remover";

  const resolvedRelatedTools =
    relatedTools && relatedTools.length > 0
      ? relatedTools
      : getRelatedTools(pathname, 4);

  const resolvedDescription = description || subtitle || "";
  const resolvedCategory = resolveCategoryLabel(category, accent, breadcrumbs);
  const resolvedCategoryHref = resolveCategoryHref(resolvedCategory);
  const canonicalToolUrl = `${SITE_URL}${pathname === "/" ? "" : pathname}`;

  const normalizedBreadcrumbs: BreadcrumbItem[] =
    breadcrumbs && breadcrumbs.length > 0
      ? breadcrumbs.map((crumb, index) => {
          const isLast = index === breadcrumbs.length - 1;
          if (isLast || crumb.href) {
            return crumb;
          }
          return {
            ...crumb,
            href: resolveCategoryHref(crumb.label),
          };
        })
      : [
          { label: "Home", href: "/" },
          ...(resolvedCategory ? [{ label: resolvedCategory, href: resolvedCategoryHref }] : []),
          { label: title },
        ];

  const resolvedGuide = deepGuide ? (
    <div className="space-y-7">
      <div className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
          How to Use {deepGuide.name}
        </h2>
        <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-base text-slate-700 leading-relaxed">
          {deepGuide.howItWorksSteps.map((step, idx) => (
            <li key={idx}>{step}</li>
          ))}
        </ol>
      </div>

      <div className="space-y-6 border-t border-slate-200 pt-6">
        {deepGuide.sections.map((block, idx) => (
          <article key={idx} className="space-y-2.5">
            <h3 className="text-lg font-bold text-slate-900">{block.heading}</h3>
            {block.paragraphs.map((para, pIdx) => (
              <p
                key={pIdx}
                className="text-sm sm:text-base text-slate-700 leading-relaxed"
              >
                {para}
              </p>
            ))}
            {block.bullets && block.bullets.length > 0 && (
              <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-slate-700">
                {block.bullets.map((item, bIdx) => (
                  <li key={bIdx}>{item}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </div>
  ) : (
    guideSection ||
    (guideTitle && guideText ? (
      <div className="space-y-2.5">
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">{guideTitle}</h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{guideText}</p>
      </div>
    ) : null)
  );

  const customFaqs: ToolFaqItem[] = deepGuide
    ? deepGuide.faqs
    : faqs && faqs.length > 0
      ? faqs
      : [];

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: title,
    url: canonicalToolUrl,
    description: resolvedDescription,
    applicationCategory: deepGuide?.category || "UtilitiesApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    provider: {
      "@type": "Organization",
      name: BRAND_NAME,
      url: SITE_URL,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: normalizedBreadcrumbs.map((crumb, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: crumb.label,
      item: crumb.href ? `${SITE_URL}${crumb.href}` : canonicalToolUrl,
    })),
  };

  const faqSchema =
    customFaqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: customFaqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }
      : null;

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 py-7 sm:py-10 space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-slate-500">
        <ol className="flex flex-wrap items-center gap-1.5">
          {normalizedBreadcrumbs.map((crumb, index) => {
            const isLast = index === normalizedBreadcrumbs.length - 1;
            return (
              <React.Fragment key={`${crumb.label}-${index}`}>
                {index > 0 && <li aria-hidden="true">/</li>}
                <li>
                  {crumb.href && !isLast ? (
                    <Link
                      href={crumb.href}
                      className="text-teal-700 hover:text-teal-800 hover:underline font-medium transition"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className={isLast ? "font-semibold text-slate-800" : ""}>
                      {crumb.label}
                    </span>
                  )}
                </li>
              </React.Fragment>
            );
          })}
        </ol>
      </nav>

      {/* Clean Tool Header */}
      <header className="space-y-2.5 max-w-3xl">
        {resolvedCategory && (
          <Link
            href={resolvedCategoryHref}
            className="inline-flex items-center rounded-md border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-xs font-bold text-teal-800 hover:bg-teal-100 transition"
          >
            {resolvedCategory}
          </Link>
        )}

        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          {title}
        </h1>
        {resolvedDescription && (
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {resolvedDescription}
          </p>
        )}
      </header>

      {/* 2-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Tool Area */}
        <div className="lg:col-span-8 space-y-6">
          <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-2xs">
            {children}
          </section>

          {resolvedGuide && (
            <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs">
              {resolvedGuide}
            </section>
          )}

          {customFaqs.length > 0 ? (
            <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs space-y-4">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                Frequently Asked Questions
              </h2>
              <div className="divide-y divide-slate-200 text-sm text-slate-700">
                {customFaqs.map((item, idx) => (
                  <details key={item.question} className="py-3.5 first:pt-0 last:pb-0 group" open={idx === 0}>
                    <summary className="cursor-pointer list-none font-bold text-slate-900 flex items-center justify-between gap-3">
                      <span>{item.question}</span>
                      <span aria-hidden="true" className="text-teal-700 font-extrabold group-open:rotate-45 transition">
                        +
                      </span>
                    </summary>
                    <p className="mt-2 leading-relaxed">{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          ) : (
            faqSection && (
              <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs">
                {faqSection}
              </section>
            )
          )}
        </div>

        {/* Clean Right Sidebar */}
        <aside className="lg:col-span-4 space-y-5">
          {resolvedRelatedTools.length > 0 && (
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Related Tools
              </h2>
              <ul className="space-y-2">
                {resolvedRelatedTools.map((tool) => (
                  <li key={tool.href}>
                    <Link
                      href={tool.href}
                      className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 hover:border-teal-600 hover:bg-teal-50/50 transition"
                    >
                      <span className="text-sm font-bold text-slate-900">{tool.title}</span>
                      <span className="text-xs font-bold text-teal-700" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-3xl border border-teal-200/80 bg-white p-5 shadow-2xs space-y-2">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-teal-800">
              {isBgRemover ? "On-Device AI Processing" : "On-Device Processing"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {isBgRemover
                ? "Your photo stays in your browser and is never uploaded. On first run, the open-source ONNX model (~42 MB) downloads once from the CDN and caches locally for future offline use."
                : "Your files and inputs stay inside your browser tab. Nothing is uploaded to a server or saved after you close the page."}
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
