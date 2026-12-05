import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/app/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Percentage Calculator — Exam Marks Percentage & Percentage Change",
  description:
    "Calculate exam marks percentage, find X% of any number, or compute percentage increase and decrease instantly in your browser.",
  path: "/tools/percentage-calculator",
});

export default function PercentageCalculatorLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}