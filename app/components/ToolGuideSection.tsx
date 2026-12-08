import Link from "next/link";
import ToolStructuredData, {
  type ToolFaqItem,
  type ToolStructuredDataProps,
} from "@/app/components/ToolStructuredData";

export interface ToolGuideBlock {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface RelatedToolLink {
  label: string;
  href: string;
}

export interface ToolGuideContent {
  slug: string;
  name: string;
  description: string;
  category: ToolStructuredDataProps["category"];
  howItWorksSteps: string[];
  sections: ToolGuideBlock[];
  faqs: ToolFaqItem[];
  relatedTools: RelatedToolLink[];
}

interface ToolGuideSectionProps {
  guide: ToolGuideContent;
}

export default function ToolGuideSection({ guide }: ToolGuideSectionProps) {
  return (
    <section
      aria-labelledby={`guide-heading-${guide.slug}`}
      className="mt-12 space-y-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs"
    >
      <ToolStructuredData
        name={guide.name}
        description={guide.description}
        slug={guide.slug}
        category={guide.category}
        faqs={guide.faqs}
      />

      {/* Quick Step-by-Step How-To */}
      <div className="space-y-3">
        <h2
          id={`guide-heading-${guide.slug}`}
          className="text-xl sm:text-2xl font-extrabold text-slate-900"
        >
          How to Use {guide.name}
        </h2>
        <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-base text-slate-700 leading-relaxed">
          {guide.howItWorksSteps.map((step, idx) => (
            <li key={idx}>{step}</li>
          ))}
        </ol>
      </div>

      {/* Deep Domain-Specific Guide Sections */}
      <div className="space-y-6 border-t border-slate-200 pt-6">
        {guide.sections.map((block, idx) => (
          <article key={idx} className="space-y-2.5">
            <h3 className="text-lg font-bold text-slate-900">{block.heading}</h3>
            {block.paragraphs.map((para, pIdx) => (
              <p
                key={pIdx}
                className="text-sm sm:text-base text-slate-700 leading-relaxed"
              >
                {para}
              </p>
            ))}
            {block.bullets && block.bullets.length > 0 && (
              <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-slate-700">
                {block.bullets.map((item, bIdx) => (
                  <li key={bIdx}>{item}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>

      {/* Unique FAQs */}
      <div className="space-y-4 border-t border-slate-200 pt-6">
        <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
          Frequently Asked Questions
        </h3>
        <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50/70">
          {guide.faqs.map((faq, idx) => (
            <details key={idx} className="group p-4" open={idx === 0}>
              <summary className="cursor-pointer list-none font-bold text-sm sm:text-base text-slate-900 flex items-center justify-between gap-3">
                <span>{faq.question}</span>
                <span
                  aria-hidden="true"
                  className="text-teal-700 font-extrabold transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-2.5 text-sm text-slate-700 leading-relaxed">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>

      {/* Internal Cross-Links */}
      {guide.relatedTools.length > 0 && (
        <div className="border-t border-slate-200 pt-5 flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mr-1">
            Related Tools:
          </span>
          {guide.relatedTools.map((rel) => (
            <Link
              key={rel.href}
              href={rel.href}
              className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-slate-800 hover:border-teal-600 hover:text-teal-700 transition"
            >
              {rel.label}
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}