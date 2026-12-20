import React from "react";
import type { Metadata } from "next";
import { BRAND_NAME, SITE_URL } from "@/app/lib/site";

const PAGE_URL = `${SITE_URL}/tools/code-formatter`;
const PAGE_TITLE = "HTML, CSS & JS Code Formatter Online Free";
const PAGE_DESCRIPTION =
  "Format and beautify HTML, CSS, and JavaScript code instantly in your browser. 100% client-side, fast, free, and no sign-up required.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "website",
    siteName: BRAND_NAME,
    title: `${PAGE_TITLE} | ${BRAND_NAME}`,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${PAGE_TITLE} | ${BRAND_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PAGE_TITLE} | ${BRAND_NAME}`,
    description: PAGE_DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

export default function CodeFormatterLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
