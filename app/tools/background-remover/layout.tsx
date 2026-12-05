import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/app/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "AI Background Remover — Free Browser Cutout & White Passport Photo",
  description:
    "Remove image backgrounds 100% locally in your browser without uploading photos. Download transparent PNG or add a solid white/blue background for exam forms.",
  path: "/tools/background-remover",
});

export default function BackgroundRemoverLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}