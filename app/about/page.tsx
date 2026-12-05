import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/app/lib/seo";
import { BRAND_NAME, CONTACT_EMAIL, SITE_URL } from "@/app/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: `About ${BRAND_NAME} — Privacy-First Browser Utilities`,
  description: `Learn how ${BRAND_NAME} processes PDFs, images, academic calculations, and developer utilities 100% locally in your browser with zero server uploads.`,
  path: "/about",
});

export default function AboutPage() {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND_NAME,
    url: SITE_URL,
    founder: {
      "@type": "Person",
      name: "Aayush Patel",
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: CONTACT_EMAIL,
      contactType: "customer support",
    },
  };

  return (
    <main className="mx-auto max-w-4xl px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />

      <header className="space-y-3">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
          About {BRAND_NAME}
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Fast, private everyday tools built for the modern web
        </h1>
        <p className="text-sm sm:text-lg text-slate-600 leading-relaxed">
          {BRAND_NAME} is a collection of 29 browser-based PDF, image, student, and developer
          utilities created for people worldwide who want quick results without uploading personal
          documents to unknown cloud servers.
        </p>
      </header>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs space-y-4">
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
          Why On-Device Processing Matters
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Every day, students, job seekers, and professionals combine transcripts, resize
          passport photos, compress scans, and format code snippets. Most online utilities require
          uploading those files to remote servers before processing them.
        </p>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {BRAND_NAME} runs directly inside your browser tab using client-side Web APIs, HTML5
          Canvas, WebAssembly, and local libraries. Your files stay in your device&apos;s memory,
          work on mobile and desktop browsers without sign-ups or watermarks, and disappear the
          moment you close the tab.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-1.5">
          <h2 className="text-base font-extrabold text-slate-900">Zero File Uploads</h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            PDFs, portraits, and data files never leave your browser. No server storage or hidden
            retention.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-1.5">
          <h2 className="text-base font-extrabold text-slate-900">Free &amp; Accessible</h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            No account walls, no daily usage locks, and clean responsive controls built for phones
            and laptops alike.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-1.5">
          <h2 className="text-base font-extrabold text-slate-900">Built &amp; Maintained</h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Developed and maintained by Aayush Patel, with continuous updates across all 29 tools
            and practical guides.
          </p>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
            Have a tool suggestion or question?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Reach out anytime at{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-bold text-blue-600 hover:underline"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            or use our contact page.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/#all-tools"
            className="min-h-[44px] inline-flex items-center rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700 transition"
          >
            Explore All Tools
          </Link>
          <Link
            href="/contact"
            className="min-h-[44px] inline-flex items-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-50 transition"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}