import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import MobileNav from "@/app/components/MobileNav";
import ConsentBanner from "@/app/components/ConsentBanner";
import ServiceWorkerRegister from "@/app/components/ServiceWorkerRegister";
import {
  BRAND_NAME,
  BRAND_TAGLINE,
  CONTACT_EMAIL,
  PRIMARY_NAV_LINKS,
  SITE_URL,
} from "@/app/lib/site";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND_NAME} — Free Online File Tools`,
    template: `%s — ${BRAND_NAME}`,
  },
  description: BRAND_TAGLINE,
  openGraph: {
    type: "website",
    siteName: BRAND_NAME,
    title: `${BRAND_NAME} — Free Online File Tools`,
    description: BRAND_TAGLINE,
    url: SITE_URL,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${BRAND_NAME} — Free Online File Tools`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND_NAME} — Free Online File Tools`,
    description: BRAND_TAGLINE,
    images: ["/opengraph-image"],
  },
};

const FOOTER_POPULAR_TOOLS = [
  { label: "Merge PDF", href: "/tools/merge-pdf" },
  { label: "Word to PDF", href: "/tools/word-to-pdf" },
  { label: "PDF Compressor", href: "/tools/pdf-compressor" },
  { label: "Passport Photo Maker", href: "/tools/passport-photo-maker" },
  { label: "Image Compressor", href: "/tools/image-compressor" },
  { label: "AI Background Remover", href: "/tools/background-remover" },
];

const FOOTER_STUDENT_DEV_TOOLS = [
  { label: "Attendance Calculator", href: "/tools/attendance-calculator" },
  { label: "CGPA & SGPA Calculator", href: "/tools/cgpa-calculator" },
  { label: "Markdown Formatter", href: "/tools/markdown-editor" },
  { label: "JSON Formatter", href: "/tools/json-formatter" },
  { label: "HTML / CSS / JS Formatter", href: "/tools/code-formatter" },
];

const FOOTER_COMPANY_LINKS = [
  { label: "All 29 Tools", href: "/#all-tools" },
  { label: "Guides & Blog", href: "/blog" },
  { label: "Prompt Library", href: "/prompts" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Press", href: "/press" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`theme-ocean ${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      data-theme="ocean"
    >
      <body className="min-h-dvh flex flex-col bg-[#cfe2fb] text-slate-900 font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-blue-600 focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>

        <header className="sticky top-0 z-30 border-b border-blue-200/80 bg-[#bad5f8]/95 backdrop-blur">
          <div className="mx-auto max-w-6xl h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-extrabold text-lg sm:text-xl tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 hover:opacity-90 transition"
            >
              <Image
                src="/logo.png"
                alt={`${BRAND_NAME} logo`}
                width={36}
                height={36}
                className="h-9 w-auto rounded-lg object-contain"
                priority
              />
              <span className="font-extrabold tracking-tight text-slate-950">
                Snap<span className="text-blue-800">Work</span>Kit
              </span>
            </Link>

            <div className="flex items-center gap-2">
              <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1">
                {PRIMARY_NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="min-h-[40px] px-3.5 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-blue-100/80 hover:text-slate-900 inline-flex items-center transition"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <MobileNav />
            </div>
          </div>
        </header>

        <div id="main-content" className="flex-1">
          {children}
        </div>

        <footer className="border-t border-blue-200/90 bg-[#bad5f8] mt-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-blue-200/80">
              {/* Column 1: Brand Logo & Privacy Promise */}
              <div className="lg:col-span-4 space-y-4">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2.5 font-extrabold text-lg tracking-tight text-slate-900 hover:opacity-90 transition"
                >
                  <Image
                    src="/logo.png"
                    alt={`${BRAND_NAME} logo`}
                    width={32}
                    height={32}
                    className="h-8 w-auto rounded-lg object-contain"
                  />
                  <span className="font-extrabold tracking-tight text-slate-950">
                    Snap<span className="text-blue-800">Work</span>Kit
                  </span>
                </Link>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed max-w-sm">
                  Fast, free browser utilities for PDFs, passport &amp; web photos, student
                  calculators, and developer formatting. Every file stays on your device.
                </p>

                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/90 px-3 py-1 text-xs font-bold text-emerald-800">
                  <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
                  <span>100% On-Device • Zero Server Uploads</span>
                </div>
              </div>

              {/* Column 2: PDF & Image Tools */}
              <div className="lg:col-span-3 space-y-3">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                  PDF &amp; Image Tools
                </h2>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  {FOOTER_POPULAR_TOOLS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="hover:text-blue-800 hover:underline transition"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 3: Student & Dev Tools */}
              <div className="lg:col-span-3 space-y-3">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                  Student &amp; Dev Tools
                </h2>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  {FOOTER_STUDENT_DEV_TOOLS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="hover:text-blue-800 hover:underline transition"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 4: Resources & Legal */}
              <div className="lg:col-span-2 space-y-3">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                  Resources
                </h2>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  {FOOTER_COMPANY_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="hover:text-blue-800 hover:underline transition"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Legal & Contact Bar */}
            <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-700">
              <div className="flex flex-wrap items-center gap-2">
                <span>
                  © 2026 {BRAND_NAME}. Built by Aayush Patel.
                </span>
                <span className="text-slate-500">•</span>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-semibold text-blue-800 hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>

              <nav aria-label="Legal Navigation" className="flex flex-wrap items-center gap-5 font-semibold">
                <Link href="/privacy-policy" className="hover:text-blue-800 transition">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="hover:text-blue-800 transition">
                  Terms of Use
                </Link>
                <Link href="/sitemap.xml" className="hover:text-blue-800 transition">
                  Sitemap
                </Link>
              </nav>
            </div>
          </div>
        </footer>

        <ConsentBanner />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}