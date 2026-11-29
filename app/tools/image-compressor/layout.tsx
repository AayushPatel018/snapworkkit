import React from "react";
import type { Metadata } from "next";
import { BRAND_NAME, SITE_URL } from "@/app/lib/site";

const PAGE_URL = `${SITE_URL}/tools/image-compressor`;
const PAGE_TITLE = "Image Compressor — Compress JPG, PNG & WebP Online Free";
const PAGE_DESCRIPTION =
  "Compress JPG, PNG, and WebP photos to 20 KB, 50 KB, or 100 KB directly in your browser. 100% private with zero file uploads and no watermarks.";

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

export default function ImageCompressorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}