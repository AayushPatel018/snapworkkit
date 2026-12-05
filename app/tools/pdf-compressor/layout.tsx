import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/app/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "PDF Compressor Online — Reduce PDF File Size Locally",
  description:
    "Shrink PDF file size in your browser by stripping metadata, optimizing object streams, and re-compressing embedded JPEG page scans without uploading files.",
  path: "/tools/pdf-compressor",
});

export default function PdfCompressorLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}