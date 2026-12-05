import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/app/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "CSV to JSON & JSON to CSV Converter — Free Offline Browser Tool",
  description:
    "Convert CSV spreadsheets to clean JSON arrays or export JSON back to CSV locally in your browser with automatic delimiter detection and zero data uploads.",
  path: "/tools/csv-json-converter",
});

export default function CsvJsonConverterLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}