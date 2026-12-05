import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/app/lib/seo";
import { BRAND_NAME, CONTACT_EMAIL } from "@/app/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How SnapWorkKit protects your files with client-side browser processing and discloses localStorage, contact form handling, analytics, and advertising cookies.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-8 sm:py-12 space-y-6">
      <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
        <header className="space-y-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
            Last Updated: December 2026
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Privacy Policy
          </h1>
        </header>

        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-slate-900">
            1. Local Browser File Processing (Zero Server Uploads)
          </h2>
          <p>
            When you use PDF, image, text, QR code, password, or calculator tools on {BRAND_NAME},
            your files and form inputs are processed strictly inside your local web browser. We do
            not upload, store, view, or transmit your documents or photos to any backend server.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-slate-900">
            2. Browser Storage (localStorage &amp; Service Worker Cache)
          </h2>
          <p>
            {BRAND_NAME} uses your browser&apos;s <code>localStorage</code> solely to remember your
            selected color theme (<code>snapworkkit-theme</code>) and cookie/privacy notice
            acknowledgment. Static application assets may be cached locally by a Service Worker to
            improve loading speed. You can clear this data anytime in your browser settings.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-slate-900">
            3. Contact Form Submissions (Web3Forms)
          </h2>
          <p>
            If you voluntarily submit a message through our Contact page, your name, email address,
            topic, and message text are transmitted securely via <strong>Web3Forms</strong> to deliver
            your inquiry to our support inbox (<code>{CONTACT_EMAIL}</code>). We use this data only
            to respond to your request.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-slate-900">
            4. Analytics &amp; Future Advertising (Google AdSense)
          </h2>
          <p>
            We may use privacy-friendly aggregated analytics to measure page performance and tool
            reliability. Once enabled, third-party advertising partners such as{" "}
            <strong>Google AdSense</strong> may use cookies or web beacons to serve relevant ads
            based on prior visits to this or other websites. Users can opt out of personalized
            advertising via Google&apos;s Ads Settings or{" "}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-semibold hover:underline"
            >
              aboutads.info
            </a>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-slate-900">5. Contact</h2>
          <p>
            For privacy questions, email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-600 font-bold hover:underline">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </section>
      </article>
    </main>
  );
}