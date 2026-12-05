import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/app/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "PDF Page Studio — Rotate, Reorder, Extract & Number PDFs Locally",
  description:
    "Organize PDF pages in your browser: rotate 90°/180°, reverse page order, extract or delete pages, and stamp page numbers with zero server uploads.",
  path: "/tools/pdf-page-studio",
});

export default function PdfPageStudioLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}