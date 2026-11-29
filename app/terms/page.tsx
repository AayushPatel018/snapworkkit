import React from "react";
import type { Metadata } from "next";
import { BRAND_NAME, SITE_URL } from "@/app/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of Use for ${BRAND_NAME} browser-based PDF, image, calculator, and developer utilities.`,
  alternates: {
    canonical: `${SITE_URL}/terms`,
  },
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-8 sm:py-12 space-y-6">
      <header className="space-y-2">
        <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
          Legal
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Terms of Use
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Last updated: November 29, 2026
        </p>
      </header>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
        <div className="space-y-2">
          <h2 className="text-lg font-extrabold text-slate-900">1. Acceptance of Terms</h2>
          <p>
            By accessing or using {BRAND_NAME} ({SITE_URL}), you agree to these Terms of Use. If
            you do not agree, please discontinue use of the website.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-extrabold text-slate-900">2. Client-Side Tool Execution</h2>
          <p>
            All file and text utilities on {BRAND_NAME} run locally inside your web browser. You
            retain full ownership of your files and inputs, and you are responsible for ensuring
            you have legal rights to process any document, image, or data you load into a tool.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-extrabold text-slate-900">
            3. Accuracy &amp; No Professional Advice
          </h2>
          <p>
            Calculators (such as attendance, CGPA, percentage, financial, or tax estimators) and
            file utilities are provided for informational and general productivity purposes only.
            Always verify critical figures and output files before submitting official forms,
            financial filings, or academic records.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-extrabold text-slate-900">4. Limitation of Liability</h2>
          <p>
            {BRAND_NAME} is provided &ldquo;as is&rdquo; without warranties of any kind. Always
            keep backups of your original files before modifying or compressing documents.
          </p>
        </div>
      </section>
    </main>
  );
}