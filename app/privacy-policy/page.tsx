import React from "react";
import type { Metadata } from "next";
import { BRAND_NAME, SITE_URL } from "@/app/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${BRAND_NAME} protects your privacy with local browser-only file processing, minimal storage, and transparent disclosures.`,
  alternates: {
    canonical: `${SITE_URL}/privacy-policy`,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-8 sm:py-12 space-y-6">
      <header className="space-y-2">
        <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
          Privacy-First Architecture
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Privacy Policy
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Last updated: November 29, 2026
        </p>
      </header>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
        <div className="space-y-2">
          <h2 className="text-lg font-extrabold text-slate-900">
            1. Local Browser-Only File Processing
          </h2>
          <p>
            {BRAND_NAME} ({SITE_URL}) processes PDFs, images, text, and calculator inputs
            locally inside your browser. Your files are not uploaded to {BRAND_NAME} servers for
            conversion, merging, compression, or formatting.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-extrabold text-slate-900">2. Browser Local Storage</h2>
          <p>
            Certain tools may use your browser&apos;s <code>localStorage</code> to remember
            convenience settings (such as calculator inputs or UI preferences) on your device.
            You can clear this data at any time through your browser settings.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-extrabold text-slate-900">3. Contact Form Submissions</h2>
          <p>
            When you voluntarily submit the Contact form, your name, email address, topic, and
            message are transmitted to Web3Forms solely to deliver your inquiry to us. Do not
            submit confidential documents through the contact form.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-extrabold text-slate-900">
            4. Analytics, Advertising &amp; Consent
          </h2>
          <p>
            We may use privacy-conscious analytics and third-party advertising partners (such as
            Google AdSense) to keep {BRAND_NAME} free. Where required by law (including the
            EEA/UK and India&apos;s Digital Personal Data Protection Act, 2023), we request user
            consent before setting non-essential or advertising cookies.
          </p>
        </div>
      </section>
    </main>
  );
}