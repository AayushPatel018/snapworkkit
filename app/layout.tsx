import React from "react";
import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import MobileNav from "@/app/components/MobileNav";
import { BRAND_NAME, BRAND_TAGLINE, PRIMARY_NAV_LINKS, SITE_URL } from "@/app/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND_NAME} — Free Privacy-First Browser Tools`,
    template: `%s — ${BRAND_NAME}`,
  },
  description: BRAND_TAGLINE,
  // NOTE: no root-level `alternates.canonical`. Every page sets its own canonical,
  // otherwise all pages inherit the homepage URL as their canonical.
  openGraph: {
    type: "website",
    siteName: BRAND_NAME,
    title: `${BRAND_NAME} — Free Privacy-First Browser Tools`,
    description: BRAND_TAGLINE,
    url: SITE_URL,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${BRAND_NAME} — Free Privacy-First Browser Tools`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND_NAME} — Free Privacy-First Browser Tools`,
    description: BRAND_TAGLINE,
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#2563eb",
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: BRAND_NAME,
  url: SITE_URL,
  description: BRAND_TAGLINE,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-dvh flex flex-col bg-slate-50 text-slate-900 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-blue-600 focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>

        <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur">
          <div className="mx-auto max-w-6xl h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-extrabold text-lg sm:text-xl tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white text-xs font-black">
                SW
              </span>
              <span>{BRAND_NAME}</span>
            </Link>

            <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1.5">
              <Link
                href="/#all-tools"
                className="min-h-[40px] px-3 py-2 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-100 hover:text-slate-900 inline-flex items-center transition"
              >
                All Tools
              </Link>
              {PRIMARY_NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="min-h-[40px] px-3 py-2 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-100 hover:text-slate-900 inline-flex items-center transition"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <MobileNav />
          </div>
        </header>

        <div id="main-content" className="flex-1">
          {children}
        </div>

        <footer className="border-t border-slate-200 bg-white mt-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-8 pb-[calc(2rem+env(safe-area-inset-bottom))] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-slate-600">
            <div className="space-y-1">
              <p className="font-extrabold text-slate-900">{BRAND_NAME}</p>
              <p>100% client-side browser utilities • Your files stay on your device.</p>
            </div>

            <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-4 font-semibold">
              <Link href="/about" className="hover:text-blue-600 transition">
                About
              </Link>
              <Link href="/blog" className="hover:text-blue-600 transition">
                Blog
              </Link>
              <Link href="/press" className="hover:text-blue-600 transition">
                Press
              </Link>
              <Link href="/privacy-policy" className="hover:text-blue-600 transition">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-blue-600 transition">
                Terms
              </Link>
              <Link href="/contact" className="hover:text-blue-600 transition">
                Contact
              </Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}