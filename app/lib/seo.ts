import type { Metadata } from "next";
import { BRAND_NAME, BRAND_TAGLINE, SITE_URL } from "@/app/lib/site";

export interface BuildPageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImagePath?: string;
}

export function canonicalUrl(path: string): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return normalizedPath === "/" ? SITE_URL : `${SITE_URL}${normalizedPath}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  ogImagePath = "/opengraph-image",
}: BuildPageMetadataInput): Metadata {
  const url = canonicalUrl(path);
  const imageUrl = canonicalUrl(ogImagePath);

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      siteName: BRAND_NAME,
      title,
      description,
      url,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${title} — ${BRAND_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function buildFaqJsonLd(faqs: FaqItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildWebApplicationJsonLd(input: {
  name: string;
  description: string;
  path: string;
  category: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: input.name,
    description: input.description,
    url: canonicalUrl(input.path),
    applicationCategory: input.category,
    operatingSystem: "Any (Web Browser)",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    provider: {
      "@type": "Organization",
      name: BRAND_NAME,
      url: SITE_URL,
      description: BRAND_TAGLINE,
    },
  };
}