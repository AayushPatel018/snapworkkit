import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/app/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Markdown & Document Formatter — Live Preview, Export PDF, Word & HTML",
  description:
    "Write and format Markdown notes, assignments, and README files with live preview and export cleanly to PDF, Word (.doc), HTML, or .md in your browser.",
  path: "/tools/markdown-editor",
});

export default function MarkdownEditorLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}