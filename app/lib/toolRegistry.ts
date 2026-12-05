import type { RelatedToolLink } from "@/app/components/ToolShell";

export interface ToolItem {
  title: string;
  shortTitle: string;
  href: string;
  category: "PDF Tools" | "Image Tools" | "Student Tools" | "Developer Tools";
  summary: string;
  accent: "blue" | "emerald" | "amber" | "indigo" | "purple";
}

export const TOOL_ITEMS: ToolItem[] = [
  {
    title: "PDF Page Studio",
    shortTitle: "PDF Page Studio",
    href: "/tools/pdf-page-studio",
    category: "PDF Tools",
    summary: "Rotate, reverse, extract or remove pages, and add page numbers.",
    accent: "blue",
  },
  {
    title: "Merge PDF",
    shortTitle: "Merge PDF",
    href: "/tools/merge-pdf",
    category: "PDF Tools",
    summary: "Combine several PDFs into one, in the order you choose.",
    accent: "blue",
  },
  {
    title: "Word to PDF Converter",
    shortTitle: "Word to PDF",
    href: "/tools/word-to-pdf",
    category: "PDF Tools",
    summary: "Convert .docx Word documents into clean, printable PDF files locally in your browser.",
    accent: "blue",
  },
  {
    title: "PDF Compressor",
    shortTitle: "Compress PDF",
    href: "/tools/pdf-compressor",
    category: "PDF Tools",
    summary: "Reduce PDF file size locally by stripping metadata and re-compressing embedded page images.",
    accent: "blue",
  },
  {
    title: "Rotate PDF Pages",
    shortTitle: "Rotate PDF",
    href: "/tools/rotate-pdf",
    category: "PDF Tools",
    summary: "Rotate PDF pages 90° or 180° permanently in your browser.",
    accent: "blue",
  },
  {
    title: "Reverse PDF Order",
    shortTitle: "Reverse PDF",
    href: "/tools/reverse-pdf",
    category: "PDF Tools",
    summary: "Flip the page sequence of any PDF document in one click.",
    accent: "blue",
  },
  {
    title: "Extract PDF Pages",
    shortTitle: "Extract Pages",
    href: "/tools/extract-pdf-pages",
    category: "PDF Tools",
    summary: "Save selected pages or page ranges as a brand-new PDF.",
    accent: "blue",
  },
  {
    title: "Remove PDF Pages",
    shortTitle: "Remove Pages",
    href: "/tools/remove-pdf-pages",
    category: "PDF Tools",
    summary: "Delete unwanted or blank pages from a PDF without uploading.",
    accent: "blue",
  },
  {
    title: "Add Page Numbers to PDF",
    shortTitle: "Add Page Numbers",
    href: "/tools/add-page-numbers",
    category: "PDF Tools",
    summary: "Stamp clean page numbers onto assignments and reports locally.",
    accent: "blue",
  },
  {
    title: "Image to PDF Converter",
    shortTitle: "Image to PDF",
    href: "/tools/image-to-pdf",
    category: "PDF Tools",
    summary: "Combine JPG and PNG scans into a single clean PDF file.",
    accent: "blue",
  },
  {
    title: "Text to PDF Generator",
    shortTitle: "Text to PDF",
    href: "/tools/text-to-pdf",
    category: "PDF Tools",
    summary: "Turn plain notes or text snippets into a formatted PDF document.",
    accent: "blue",
  },
  {
    title: "Passport Size Photo Maker",
    shortTitle: "Passport Photo",
    href: "/tools/passport-photo-maker",
    category: "Image Tools",
    summary: "Crop 2×2 inch, 35×45 mm, or 200×230 px passport photos with automatic background fill and 4×6 print sheets.",
    accent: "emerald",
  },
  {
    title: "Image Compressor",
    shortTitle: "Image Compressor",
    href: "/tools/image-compressor",
    category: "Image Tools",
    summary: "Shrink photos to 20, 50 or 100 KB for online portals and web uploads.",
    accent: "emerald",
  },
  {
    title: "Image Resizer & Format Converter",
    shortTitle: "Image Resizer",
    href: "/tools/image-resizer-converter",
    category: "Image Tools",
    summary: "Resize images by pixel dimensions and convert between JPG, PNG & WebP.",
    accent: "emerald",
  },
  {
    title: "AI Background Remover",
    shortTitle: "Remove Background",
    href: "/tools/background-remover",
    category: "Image Tools",
    summary: "Remove photo backgrounds in your browser and export transparent PNG or solid-color JPG.",
    accent: "emerald",
  },
  {
    title: "Attendance Calculator",
    shortTitle: "Attendance Calc",
    href: "/tools/attendance-calculator",
    category: "Student Tools",
    summary: "See how many classes you can skip and stay above your target attendance.",
    accent: "amber",
  },
  {
    title: "CGPA and SGPA Calculator",
    shortTitle: "CGPA Calculator",
    href: "/tools/cgpa-calculator",
    category: "Student Tools",
    summary: "Work out semester and cumulative GPA from course credits.",
    accent: "amber",
  },
  {
    title: "Markdown & Document Formatter",
    shortTitle: "Markdown Editor",
    href: "/tools/markdown-editor",
    category: "Student Tools",
    summary: "Write and format notes with live preview, then export to PDF, Word (.doc), or HTML.",
    accent: "amber",
  },
  {
    title: "Percentage Calculator",
    shortTitle: "Percentage Calc",
    href: "/tools/percentage-calculator",
    category: "Student Tools",
    summary: "Score to percentage, percentage to score, or percentage change.",
    accent: "amber",
  },
  {
    title: "Age Calculator",
    shortTitle: "Age Calculator",
    href: "/tools/age-calculator",
    category: "Student Tools",
    summary: "Calculate exact age in years, months, and days for application eligibility.",
    accent: "amber",
  },
  {
    title: "Loan EMI, Tax & SIP Calculator",
    shortTitle: "EMI & Tax Calc",
    href: "/tools/financial-calculator",
    category: "Student Tools",
    summary: "Calculate loan EMI, sales tax/GST split, and compound investment returns instantly.",
    accent: "amber",
  },
  {
    title: "CSV to JSON Converter",
    shortTitle: "CSV to JSON",
    href: "/tools/csv-json-converter",
    category: "Developer Tools",
    summary: "Convert and format CSV and JSON data locally.",
    accent: "indigo",
  },
  {
    title: "JSON Formatter & Validator",
    shortTitle: "JSON Formatter",
    href: "/tools/json-formatter",
    category: "Developer Tools",
    summary: "Beautify, minify, and validate JSON payloads offline.",
    accent: "indigo",
  },
  {
    title: "HTML / CSS / JS Code Formatter",
    shortTitle: "Code Formatter",
    href: "/tools/code-formatter",
    category: "Developer Tools",
    summary: "Beautify or minify HTML, CSS, and JavaScript snippets locally with custom indentation.",
    accent: "indigo",
  },
  {
    title: "Base64 & URL Encoder / Decoder",
    shortTitle: "Base64 & URL",
    href: "/tools/base64-url-encoder",
    category: "Developer Tools",
    summary: "Encode or decode Base64 text, URLs, and files to Data URIs locally.",
    accent: "indigo",
  },
  {
    title: "Text Case Converter & Diff Checker",
    shortTitle: "Text Case & Diff",
    href: "/tools/text-diff-case-converter",
    category: "Developer Tools",
    summary: "Convert text cases or compare two text blocks line-by-line locally.",
    accent: "indigo",
  },
  {
    title: "QR Code Studio",
    shortTitle: "QR Code Studio",
    href: "/tools/qr-code-generator",
    category: "Developer Tools",
    summary: "Make QR codes for links, text and Wi-Fi, then download.",
    accent: "indigo",
  },
  {
    title: "Password Generator",
    shortTitle: "Password Gen",
    href: "/tools/password-generator",
    category: "Developer Tools",
    summary: "Strong random passwords from browser cryptography.",
    accent: "indigo",
  },
  {
    title: "Word & Character Counter",
    shortTitle: "Word Counter",
    href: "/tools/word-counter",
    category: "Developer Tools",
    summary: "Count words, characters, sentences, and reading time live.",
    accent: "indigo",
  },
];

export function getRelatedTools(currentHref: string, limit = 3): RelatedToolLink[] {
  const current = TOOL_ITEMS.find((t) => t.href === currentHref);
  const sameCategory = TOOL_ITEMS.filter(
    (t) => t.href !== currentHref && current && t.category === current.category
  );
  const others = TOOL_ITEMS.filter(
    (t) => t.href !== currentHref && (!current || t.category !== current.category)
  );
  return [...sameCategory, ...others].slice(0, limit).map((t) => ({
    title: t.shortTitle,
    href: t.href,
    category: t.category,
  }));
}