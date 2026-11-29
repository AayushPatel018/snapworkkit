export interface NavLinkItem {
  label: string;
  href: string;
}

const RAW_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://snapworkkit.netlify.app";

export const SITE_URL = RAW_SITE_URL.replace(/\/+$/, "");

export const BRAND_NAME = "SnapWorkKit";
export const BRAND_TAGLINE =
  "Free, privacy-first browser tools for PDFs, images, calculators, developer utilities, and AI prompts.";

export const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  { label: "PDF Studio", href: "/tools/pdf-page-studio" },
  { label: "Merge PDF", href: "/tools/merge-pdf" },
  { label: "Compress", href: "/tools/image-compressor" },
  { label: "QR Code", href: "/tools/qr-code-generator" },
  { label: "AI Prompts", href: "/prompts" },
  { label: "Blog", href: "/blog" },
];