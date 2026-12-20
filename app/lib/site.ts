export const BRAND_NAME = "SnapWorkKit";

export const BRAND_TAGLINE =
  "Free, privacy-first browser tools for PDFs, images, students, and developers. Files are processed locally and never leave your device.";

export const CONTACT_EMAIL = "hello@snapworkkit.com";

function normalizeSiteUrl(rawUrl?: string): string {
  const fallback = "https://snapworkkit.com";
  if (!rawUrl || !rawUrl.trim()) return fallback;
  const trimmed = rawUrl.trim().replace(/\/+$/, "");
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export const ADSENSE_ENABLED =
  process.env.NEXT_PUBLIC_ADSENSE_ENABLED === "true";

export const PRIMARY_NAV_LINKS = [
  { label: "PDF", href: "/?category=PDF+Tools#all-tools" },
  { label: "Image", href: "/?category=Image+Tools#all-tools" },
  { label: "Student", href: "/?category=Student+Tools#all-tools" },
  { label: "Developer", href: "/?category=Developer+Tools#all-tools" },
  { label: "Blog", href: "/blog" },
] as const;