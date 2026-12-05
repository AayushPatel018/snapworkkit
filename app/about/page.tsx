import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/app/lib/seo";
import { BRAND_NAME, CONTACT_EMAIL } from "@/app/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: `About ${BRAND_NAME}`,
  description:
    "Learn how SnapWorkKit processes PDFs, images, and developer utilities 100% locally in your browser without server file uploads.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-8 sm:py-12 space-y-6">
      <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs space-y-5">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
          About {BRAND_NAME}
        </span>

        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Fast, Privacy-First Browser Utilities Built for Everyday Work
        </h1>

        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          {BRAND_NAME} is a free collection of 23 browser-based utilities created for students,
          job applicants, developers, and everyday users who need quick document, image, and
          academic calculations without uploading sensitive personal files to unknown cloud servers.
        </p>

        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 pt-2">
          How Our Zero-Upload Architecture Works
        </h2>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          Traditional online PDF mergers and photo compressors upload your mark sheets, ID cards,
          and resumes to remote servers before processing them. On {BRAND_NAME}, all file
          transformations run directly inside your device&apos;s browser memory using open web
          standards—including <strong>pdf-lib</strong>, <strong>HTML5 Canvas</strong>, and the{" "}
          <strong>Web Crypto API</strong>. Your files never leave your phone or laptop.
        </p>

        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 pt-2">
          Who Builds &amp; Maintains {BRAND_NAME}
        </h2>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          {BRAND_NAME} is independently built and maintained by <strong>Aayush Patel</strong>, a
          Master of Computer Applications (MCA) software developer based in Ahmedabad, India.
          Every tool is tested for mobile usability, WCAG AA accessibility, and offline-ready speed.
        </p>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-slate-600">
          <span>
            Questions or tool requests? Email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold text-blue-600 hover:underline">
              {CONTACT_EMAIL}
            </a>
          </span>
          <Link href="/contact" className="font-bold text-blue-600 hover:underline">
            Contact Form →
          </Link>
        </div>
      </article>
    </main>
  );
}