import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import MobileNav from "@/app/components/MobileNav";
import ThemeToggle from "@/app/components/ThemeToggle";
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
    default: `${BRAND_NAME} — Free Online File & Student Tools`,
    template: `%s — ${BRAND_NAME}`,
  },
  description: BRAND_TAGLINE,
  openGraph: {
    type: "website",
    siteName: BRAND_NAME,
    title: `${BRAND_NAME} — Free Online File & Student Tools`,
    description: BRAND_TAGLINE,
    url: SITE_URL,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${BRAND_NAME} — Free Online File & Student Tools`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND_NAME} — Free Online File & Student Tools`,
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
  { label: "All Tools", href: "/#all-tools" },
  { label: "Guides & Blog", href: "/blog" },
  { label: "Prompt Library", href: "/prompts" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Press", href: "/press" },
];

const NO_FOUC_THEME_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem('swk-theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || (!saved && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: NO_FOUC_THEME_SCRIPT }} />
      </head>
      <body className="min-h-dvh flex flex-col font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-teal-700 focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>

        <header className="sticky top-0 z-30 border-b border-slate-800 bg-[#0b162c]/95 backdrop-blur">
          <div className="mx-auto max-w-6xl h-16 px-4 sm:px-6 flex items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-extrabold text-lg sm:text-xl tracking-tight text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 hover:opacity-95 transition"
            >
              <Image
                src="/logo.png"
                alt={`${BRAND_NAME} logo`}
                width={36}
                height={36}
                className="h-9 w-9 rounded-lg object-contain"
                priority
              />
              <span className="font-extrabold tracking-tight text-white">
                Snap<span className="text-sky-400">Work</span>
                <span className="text-teal-400">Kit</span>
              </span>
            </Link>

            <div className="flex items-center gap-2">
              <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1">
                {PRIMARY_NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="min-h-[40px] px-3.5 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-slate-800 hover:text-teal-300 inline-flex items-center transition"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <ThemeToggle />
              <MobileNav />
            </div>
          </div>
        </header>

        <div id="main-content" className="flex-1">
          {children}
        </div>

        <footer className="border-t border-slate-800 bg-[#0b162c] text-slate-300 mt-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
              <div className="lg:col-span-4 space-y-4">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2.5 font-extrabold text-lg tracking-tight text-white hover:opacity-95 transition"
                >
                  <Image
                    src="/logo.png"
                    alt={`${BRAND_NAME} logo`}
                    width={32}
                    height={32}
                    className="h-8 w-8 rounded-lg object-contain"
                  />
                  <span className="font-extrabold tracking-tight text-white">
                    Snap<span className="text-sky-400">Work</span>
                    <span className="text-teal-400">Kit</span>
                  </span>
                </Link>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
                  Fast, free browser utilities for PDFs, passport &amp; exam photos, student
                  calculators, and developer formatting. Your files stay on your device.
                </p>

                <div className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-xs font-bold text-teal-300">
                  <span className="h-2 w-2 rounded-full bg-teal-400" aria-hidden="true" />
                  <span>Local Browser Processing • No File Uploads</span>
                </div>
              </div>

              <div className="lg:col-span-3 space-y-3">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-white">
                  PDF &amp; Image Tools
                </h2>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                  {FOOTER_POPULAR_TOOLS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="hover:text-teal-300 hover:underline transition"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-3 space-y-3">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-white">
                  Student &amp; Dev Tools
                </h2>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                  {FOOTER_STUDENT_DEV_TOOLS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="hover:text-teal-300 hover:underline transition"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-2 space-y-3">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-white">
                  Resources
                </h2>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                  {FOOTER_COMPANY_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="hover:text-teal-300 hover:underline transition"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
              <div className="flex flex-wrap items-center gap-2">
                <span>© 2026 {BRAND_NAME}. Built by Aayush Patel.</span>
                <span className="text-slate-600">•</span>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-semibold text-teal-400 hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>

              <nav
                aria-label="Legal Navigation"
                className="flex flex-wrap items-center gap-5 font-semibold text-slate-300"
              >
                <Link href="/privacy-policy" className="hover:text-teal-300 transition">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="hover:text-teal-300 transition">
                  Terms of Use
                </Link>
                <Link href="/sitemap.xml" className="hover:text-teal-300 transition">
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