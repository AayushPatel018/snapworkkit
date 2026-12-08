// app/components/ToolStructuredData.tsx
import { BRAND_NAME, SITE_URL } from "@/app/lib/site";

export interface ToolFaqItem {
  question: string;
  answer: string;
}

export interface ToolStructuredDataProps {
  name: string;
  description: string;
  slug: string;
  category: "UtilitiesApplication" | "MultimediaApplication" | "EducationalApplication" | "DeveloperApplication";
  faqs: ToolFaqItem[];
}

export default function ToolStructuredData({
  name,
  description,
  slug,
  category,
  faqs,
}: ToolStructuredDataProps) {
  const toolUrl = `${SITE_URL}/tools/${slug}`;

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    url: toolUrl,
    description,
    applicationCategory: category,
    operatingSystem: "Any (Web Browser)",
    browserRequirements: "Requires JavaScript and HTML5",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    publisher: {
      "@type": "Organization",
      name: BRAND_NAME,
      url: SITE_URL,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name,
        item: toolUrl,
      },
    ],
  };

  const faqSchema =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
    </>
  );
}