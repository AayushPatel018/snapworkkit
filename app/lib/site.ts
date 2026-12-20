function normalizeSiteUrl(value?: string): string {
  if (!value) return "";
  const cleaned = value.trim().replace(/\/+$/, "");
  if (!cleaned) return "";
  if (cleaned.startsWith("http://") || cleaned.startsWith("https://")) {
    return cleaned;
  }
  return `https://${cleaned}`;
}

export const BRAND_NAME = "SnapWorkKit";

export const BRAND_TAGLINE =
  "Free, privacy-first browser utilities for PDFs, passport & exam photos, student calculators, and developer tools. Files stay on your device.";

export const SITE_URL =
  normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL) ||
  normalizeSiteUrl(process.env.URL) ||
  normalizeSiteUrl(process.env.DEPLOY_PRIME_URL) ||
  "https://snapworkkit.netlify.app";

export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "aayushpatel.dev@gmail.com";

export const ADSENSE_ENABLED =
  process.env.NEXT_PUBLIC_ADSENSE_ENABLED === "true";

export const ADSENSE_CLIENT =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim() || "";

export const PRIMARY_NAV_LINKS = [
  { label: "PDF", href: "/#cat-pdf" },
  { label: "Image", href: "/#cat-image" },
  { label: "Student", href: "/#cat-student" },
  { label: "Developer", href: "/#cat-dev" },
  { label: "Blog", href: "/blog" },
] as const;
