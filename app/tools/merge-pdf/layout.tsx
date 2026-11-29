import type { Metadata } from "next";
import type { ReactNode } from "react";
import { buildPageMetadata } from "@/app/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Merge PDF Online Free",
  description:
    "Combine two or more PDF files into one document for free. Works in your browser with no upload and no sign-up.",
  path: "/tools/merge-pdf",
});

export default function MergePdfLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}