import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/app/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Passport Size Photo Maker Online — 3.5x4.5 cm, 2x2 Inch & 4x6 Print Sheet",
  description:
    "Create Indian passport, SSC, UPSC, and visa photos in your browser. Crop, zoom, add a white or light blue background, and download a single JPG or printable 4x6 sheet.",
  path: "/tools/passport-photo-maker",
});

export default function PassportPhotoMakerLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}