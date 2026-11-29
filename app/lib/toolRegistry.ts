import type { RelatedToolLink } from "@/app/components/ToolShell";

export interface ToolItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: "PDF Tools" | "Image Tools" | "Student Tools" | "Developer Tools";
  summary: string;
  href: string;
  featured?: boolean;
}

export const TOOL_ITEMS: ToolItem[] = [
  {
    slug: "pdf-page-studio",
    title: "PDF Page Studio (Rotate, Reverse, Extract & Number)",
    shortTitle: "PDF Page Studio",
    category: "PDF Tools",
    summary:
      "Rotate pages, reverse page order, extract page ranges, remove pages, or add page numbers locally in your browser.",
    href: "/tools/pdf-page-studio",
    featured: true,
  },
  {
    slug: "merge-pdf",
    title: "Merge PDF Files",
    shortTitle: "Merge PDF",
    category: "PDF Tools",
    summary: "Combine multiple PDF files into a single document directly in your browser.",
    href: "/tools/merge-pdf",
    featured: true,
  },
  {
    slug: "image-compressor",
    title: "Exam Form Image Compressor",
    shortTitle: "Image Compressor",
    category: "Image Tools",
    summary: "Compress photos and scans locally while checking dimensions and output size.",
    href: "/tools/image-compressor",
    featured: true,
  },
  {
    slug: "attendance-calculator",
    title: "75% Attendance Calculator",
    shortTitle: "Attendance Calc",
    category: "Student Tools",
    summary: "Calculate attendance percentage and see how many classes you can attend or skip.",
    href: "/tools/attendance-calculator",
    featured: true,
  },
  {
    slug: "cgpa-calculator",
    title: "CGPA & SGPA Calculator",
    shortTitle: "CGPA Calculator",
    category: "Student Tools",
    summary: "Compute semester SGPA and cumulative CGPA from subject credits and grade points.",
    href: "/tools/cgpa-calculator",
    featured: true,
  },
  {
    slug: "percentage-calculator",
    title: "Marks & Percentage Calculator",
    shortTitle: "Percentage Calc",
    category: "Student Tools",
    summary: "Calculate exam percentage, marks from percentage, or percentage change for forms.",
    href: "/tools/percentage-calculator",
    featured: true,
  },
  {
    slug: "csv-json-converter",
    title: "CSV to JSON Converter & Formatter",
    shortTitle: "CSV ↔ JSON",
    category: "Developer Tools",
    summary: "Convert CSV to formatted JSON or JSON arrays to CSV locally with instant copy.",
    href: "/tools/csv-json-converter",
    featured: true,
  },
  {
    slug: "qr-code-generator",
    title: "QR Code Studio",
    shortTitle: "QR Studio",
    category: "Developer Tools",
    summary: "Generate and download clean QR codes for links, text, and Wi-Fi details.",
    href: "/tools/qr-code-generator",
  },
  {
    slug: "password-generator",
    title: "Strong Password Generator",
    shortTitle: "Password Gen",
    category: "Developer Tools",
    summary: "Create strong random passwords locally using browser cryptographic randomness.",
    href: "/tools/password-generator",
  },
];

export function getRelatedTools(currentHref: string, limit = 3): RelatedToolLink[] {
  return TOOL_ITEMS.filter((item) => item.href !== currentHref)
    .slice(0, limit)
    .map((item) => ({
      title: item.shortTitle,
      href: item.href,
      category: item.category,
    }));
}