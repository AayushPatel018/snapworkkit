import React from "react";
import type { Metadata } from "next";
import { BRAND_NAME, SITE_URL } from "@/app/lib/site";

const PAGE_URL = `${SITE_URL}/tools/image-resizer-converter`;
const PAGE_TITLE = "Image Resizer & Format Converter — Resize Pixels & Convert JPG, PNG, WebP";
const PAGE_DESCRIPTION =
  "Resize images to exact pixel dimensions (200x230, 140x60, 1080x1080) and convert between JPG, PNG, and WebP locally in your browser with zero uploads.";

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

export default function ImageResizerConverterLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}