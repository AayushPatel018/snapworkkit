import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { BRAND_NAME, SITE_URL } from "@/app/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${BRAND_NAME}, built by Aayush Patel to provide fast, privacy-first browser tools with zero server uploads.`,
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-8 sm:py-12 space-y-6">
      <header className="space-y-2">
        <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
          About {BRAND_NAME}
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Fast, Privacy-First Browser Utilities Built for Everyone
        </h1>
      </header>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
        <p>
          {BRAND_NAME} is an independent web utility platform built and maintained by{" "}
          <strong className="text-slate-900">Aayush Patel</strong>, a software developer and
          Master of Computer Applications (MCA) student based in Gujarat, India.
        </p>

        <p>
          Most online PDF and image utilities require uploading personal documents, IDs, or
          invoices to remote servers. {BRAND_NAME} is engineered so tools run directly inside
          your browser using modern Web APIs (such as <code>pdf-lib</code>, Canvas, and Web
          Crypto)—meaning your files never leave your device.
        </p>

        <div className="space-y-2">
          <h2 className="text-lg font-extrabold text-slate-900">What You Can Do Here</h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Merge, split, rotate, reorder, and number PDF documents locally.</li>
            <li>Compress and prepare photos for online forms and web publishing.</li>
            <li>Use practical student, financial, and developer utilities with zero sign-up.</li>
          </ul>
        </div>

        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            href="/"
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold inline-flex items-center transition"
          >
            Explore All Tools
          </Link>
          <Link
            href="/contact"
            className="min-h-[44px] px-5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-bold inline-flex items-center transition"
          >
            Contact Developer
          </Link>
        </div>
      </section>
    </main>
  );
}