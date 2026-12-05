import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/app/lib/seo";
import { BRAND_NAME, BRAND_TAGLINE, CONTACT_EMAIL, SITE_URL } from "@/app/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: `Press & Media Kit — ${BRAND_NAME}`,
  description: `Official brand overview, product facts, and media contact details for ${BRAND_NAME}, a privacy-first suite of 29 browser-based file and productivity utilities.`,
  path: "/press",
});

const PRODUCT_FACTS = [
  { label: "Product Name", value: BRAND_NAME },
  { label: "Website", value: SITE_URL },
  { label: "Category", value: "Browser-Based PDF, Image, Student & Developer Utilities" },
  { label: "Tool Count", value: "29 Free Client-Side Tools" },
  { label: "Privacy Architecture", value: "100% On-Device Processing (WebAssembly & HTML5 Canvas)" },
  { label: "Pricing & Access", value: "Free, No Sign-Up Required, Zero Watermarks" },
  { label: "Founder & Developer", value: "Aayush Patel" },
  { label: "Media & Press Contact", value: CONTACT_EMAIL },
];

export default function PressPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <header className="space-y-3">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
          Press &amp; Media Kit
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          {BRAND_NAME} Media Resources
        </h1>
        <p className="text-sm sm:text-lg text-slate-600 leading-relaxed">
          {BRAND_TAGLINE} Below you will find verified product facts, boilerplate descriptions, and
          direct contact information for journalists, bloggers, and directory editors worldwide.
        </p>
      </header>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs space-y-4">
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
          Boilerplate Description
        </h2>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          <strong>{BRAND_NAME}</strong> is a privacy-first web utility platform offering 29 free
          tools for PDF editing, passport and web photo preparation, academic calculations, and
          developer formatting. Unlike conventional online file converters that require uploading
          sensitive documents to remote servers, {BRAND_NAME} executes every operation directly inside
          the user&apos;s browser using client-side JavaScript, HTML5 Canvas, and WebAssembly—ensuring
          files never leave the device.
        </p>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs space-y-4">
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
          Key Product Facts
        </h2>
        <div className="divide-y divide-slate-200">
          {PRODUCT_FACTS.map((item) => (
            <div
              key={item.label}
              className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs sm:text-sm"
            >
              <span className="font-bold text-slate-600">{item.label}</span>
              <span className="font-semibold text-slate-900">{item.value}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
            Media Inquiries &amp; Reviews
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            For interviews, screenshots, or product listings, email{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-bold text-blue-700 hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/#all-tools"
            className="min-h-[44px] inline-flex items-center rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700 transition"
          >
            Explore All 29 Tools
          </Link>
          <Link
            href="/about"
            className="min-h-[44px] inline-flex items-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-50 transition"
          >
            About {BRAND_NAME}
          </Link>
        </div>
      </section>
    </main>
  );
}