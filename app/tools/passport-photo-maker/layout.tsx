import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/app/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Passport Size Photo Maker — 2x2 Inch, 35x45 mm & 4x6 Print Sheet",
  description:
    "Create standard 2x2 inch (51x51 mm) and 35x45 mm passport and visa photos in your browser. Automatically replace backgrounds with white or light blue and export a 4x6 print sheet.",
  path: "/tools/passport-photo-maker",
});

export default function PassportPhotoMakerLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}