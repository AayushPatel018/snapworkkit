"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getRelatedTools } from "@/app/lib/toolRegistry";
import { ADSENSE_ENABLED, BRAND_NAME, SITE_URL } from "@/app/lib/site";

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
  const resolvedRelatedTools =
    relatedTools && relatedTools.length > 0
      ? relatedTools
      : getRelatedTools(pathname, 3);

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

  const resolvedGuide =
    guideSection ||
    (guideTitle && guideText ? (
      <div className="space-y-2">
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">{guideTitle}</h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{guideText}</p>
      </div>
    ) : null);

  const effectiveFaqs: ToolFaqItem[] =
    faqs && faqs.length > 0
      ? faqs
      : !faqSection
      ? [
          {
            question: `Is ${title} free and private to use?`,
            answer: `Yes. ${title} runs 100% locally inside your web browser. Your files and inputs are never uploaded to any external server, and no account sign-up is required.`,
          },
          {
            question: `Does ${title} work on mobile phones?`,
            answer: `Yes. All ${BRAND_NAME} tools are mobile-responsive and work in Chrome, Safari, Firefox, and Edge on Android, iOS, Windows, and macOS without installing an app.`,
          },
        ]
      : [];

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: title,
    url: canonicalToolUrl,
    description: resolvedDescription,
    applicationCategory: "UtilitiesApplication",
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
    effectiveFaqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: effectiveFaqs.map((item) => ({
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
    <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-10 space-y-6">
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

      {/* Clickable Breadcrumb */}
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
                      className="text-blue-600 hover:text-blue-700 hover:underline font-medium transition"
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

      {/* Tool Header with Clickable Category Badge */}
      <header className="space-y-3 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2">
          {resolvedCategory && (
            <Link
              href={resolvedCategoryHref}
              className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 hover:bg-blue-100 hover:border-blue-300 transition"
            >
              {resolvedCategory}
            </Link>
          )}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
            <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
            <span>100% Local Browser Processing • No File Uploads</span>
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          {title}
        </h1>
        {resolvedDescription && (
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {resolvedDescription}
          </p>
        )}
      </header>

      {/* Figma 2-Column Workspace Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 8 Columns */}
        <div className="lg:col-span-8 space-y-6">
          <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-2xs">
            {children}
          </section>

          {resolvedGuide && (
            <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs">
              {resolvedGuide}
            </section>
          )}

          {faqSection ? (
            <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs">
              {faqSection}
            </section>
          ) : (
            effectiveFaqs.length > 0 && (
              <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs space-y-4">
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3 text-sm text-slate-600">
                  {effectiveFaqs.map((item) => (
                    <div key={item.question} className="space-y-1">
                      <h3 className="font-bold text-slate-900">{item.question}</h3>
                      <p className="leading-relaxed">{item.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
            )
          )}
        </div>

        {/* Right 4 Columns */}
        <aside className="lg:col-span-4 space-y-5">
          {resolvedRelatedTools.length > 0 && (
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-600">
                Related tools
              </h2>
              <ul className="space-y-2">
                {resolvedRelatedTools.map((tool) => (
                  <li key={tool.href}>
                    <Link
                      href={tool.href}
                      className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/60 px-3.5 py-3 hover:border-blue-300 hover:bg-blue-50/40 transition"
                    >
                      <span className="text-sm font-extrabold text-slate-900">{tool.title}</span>
                      <span className="text-xs font-bold text-blue-600" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {ADSENSE_ENABLED && (
            <div
              aria-label="Advertisement slot"
              className="min-h-[250px] rounded-3xl border border-dashed border-slate-300 bg-slate-100/70 p-5 flex items-center justify-center text-center text-xs font-medium text-slate-600"
            >
              Advertisement
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}