import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import MobileNav from "@/app/components/MobileNav";
import ThemeSwitcher from "@/app/components/ThemeSwitcher";
import ConsentBanner from "@/app/components/ConsentBanner";
import ServiceWorkerRegister from "@/app/components/ServiceWorkerRegister";
import { BRAND_NAME, BRAND_TAGLINE, PRIMARY_NAV_LINKS, SITE_URL } from "@/app/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND_NAME} — Everyday File Tools That Stay on Your Device`,
    template: `%s — ${BRAND_NAME}`,
  },
  description: BRAND_TAGLINE,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    siteName: BRAND_NAME,
    title: `${BRAND_NAME} — Everyday File Tools That Stay on Your Device`,
    description: BRAND_TAGLINE,
    url: SITE_URL,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${BRAND_NAME} — Privacy-First Browser Tools`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND_NAME} — Everyday File Tools That Stay on Your Device`,
    description: BRAND_TAGLINE,
    images: ["/opengraph-image"],
  },
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var t = localStorage.getItem('snapworkkit-theme');
    var valid = (t === 'dark' || t === 'sepia' || t === 'ocean' || t === 'light') ? t : 'ocean';
    var root = document.documentElement;
    root.classList.remove('theme-light', 'theme-dark', 'theme-sepia', 'theme-ocean', 'dark');
    root.classList.add('theme-' + valid);
    if (valid === 'dark') root.classList.add('dark');
    root.dataset.theme = valid;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="theme-ocean" data-theme="ocean" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-dvh flex flex-col bg-slate-50 text-slate-900 antialiased transition-colors duration-200">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-blue-600 focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>

        <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur">
          <div className="mx-auto max-w-6xl h-16 px-4 sm:px-6 flex items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-extrabold text-lg sm:text-xl tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white text-xs font-black tracking-tighter">
                sw
              </span>
              <span>{BRAND_NAME}</span>
            </Link>

            <div className="flex items-center gap-2 sm:gap-3">
              <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1">
                {PRIMARY_NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="min-h-[40px] px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-900 inline-flex items-center transition"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <ThemeSwitcher />

              <MobileNav />
            </div>
          </div>
        </header>

        <div id="main-content" className="flex-1">
          {children}
        </div>

        <footer className="border-t border-slate-200 bg-white mt-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-slate-600">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-extrabold text-slate-900">{BRAND_NAME}</span>
              <span className="text-slate-400">•</span>
              <span>Free tools. Your files never leave your device.</span>
            </div>

            <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-5 font-semibold">
              <Link href="/about" className="hover:text-blue-600 transition">
                About
              </Link>
              <Link href="/blog" className="hover:text-blue-600 transition">
                Blog
              </Link>
              <Link href="/privacy-policy" className="hover:text-blue-600 transition">
                Privacy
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

        <ConsentBanner />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}