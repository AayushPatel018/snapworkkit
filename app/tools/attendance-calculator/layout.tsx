import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/app/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "75% Attendance Calculator — Check Classes Needed or Safe Bunks",
  description:
    "Calculate your current college attendance percentage and see exact lectures needed to reach 75% or how many classes you can safely skip.",
  path: "/tools/attendance-calculator",
});

export default function AttendanceCalculatorLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}