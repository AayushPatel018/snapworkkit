export interface NavLinkItem {
  label: string;
  href: string;
}

const RAW_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://snapworkkit.netlify.app";

export const SITE_URL = RAW_SITE_URL.replace(/\/+$/, "");

export const BRAND_NAME = "SnapWorkKit";
export const BRAND_TAGLINE =
  "Merge and edit PDFs, compress photos, convert data and run quick calculators. Free, fast and no sign-up.";

export const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  { label: "PDF", href: "/?category=PDF+Tools#all-tools" },
  { label: "Image", href: "/?category=Image+Tools#all-tools" },
  { label: "Student", href: "/?category=Student+Tools#all-tools" },
  { label: "Developer", href: "/?category=Developer+Tools#all-tools" },
  { label: "Blog", href: "/blog" },
];