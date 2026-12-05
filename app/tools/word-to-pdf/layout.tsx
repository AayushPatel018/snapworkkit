import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/app/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Word to PDF Converter (.docx to PDF) — Free & Private",
  description:
    "Convert Microsoft Word (.docx) documents to clean PDF files directly in your browser. Zero server uploads, no watermarks, and instant download.",
  path: "/tools/word-to-pdf",
});

export default function WordToPdfLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}