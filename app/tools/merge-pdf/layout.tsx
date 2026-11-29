import React from "react";
import type { Metadata } from "next";
import { BRAND_NAME, SITE_URL } from "@/app/lib/site";

const PAGE_URL = `${SITE_URL}/tools/merge-pdf`;
const PAGE_TITLE = "Merge PDF Online Free — Combine PDF Files in Browser";
const PAGE_DESCRIPTION =
  "Combine multiple PDF files into one document in seconds. 100% private browser-based PDF merger with zero file uploads, free forever, and no sign-up.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "website",
    siteName: BRAND_NAME,
    title: `${PAGE_TITLE} — ${BRAND_NAME}`,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${PAGE_TITLE} — ${BRAND_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PAGE_TITLE} — ${BRAND_NAME}`,
    description: PAGE_DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

export default function MergePdfLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}