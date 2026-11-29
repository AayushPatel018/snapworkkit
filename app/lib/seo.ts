import type { Metadata } from "next";
import { BRAND_NAME } from "@/app/lib/site";

type PageSeo = {
  /** Short title WITHOUT the brand (the layout template adds " — SnapWorkKit"). */
  title: string;
  /** Meta description, ideally 120 to 155 characters. */
  description: string;
  /** Path starting with "/", for example "/tools/merge-pdf". */
  path: string;
  type?: "website" | "article";
};

export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
}: PageSeo): Metadata {
  const fullTitle = `${title} — ${BRAND_NAME}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: BRAND_NAME,
      title: fullTitle,
      description,
      url: path,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/opengraph-image"],
    },
  };
}