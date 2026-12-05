import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/app/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "CGPA & SGPA Calculator — Credit-Weighted GPA & Percentage Converter",
  description:
    "Compute semester SGPA and cumulative CGPA from subject credits and grade points, plus convert 10-point CGPA to percentage instantly.",
  path: "/tools/cgpa-calculator",
});

export default function CgpaCalculatorLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}