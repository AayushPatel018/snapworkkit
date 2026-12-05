import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { BLOG_POSTS } from "@/app/data/blogPosts";
import {
  getPostCategory,
  getPostReadTime,
  getPostSlug,
  getPostSummary,
  getPostTitle,
  getPostToolHref,
} from "@/app/lib/blogHelpers";
import { buildPageMetadata } from "@/app/lib/seo";
import { BRAND_NAME } from "@/app/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Guides & Tool Walkthroughs",
  description:
    "Step-by-step tutorials on merging PDFs privately, resizing photos to 20KB/50KB for Indian exam forms, calculating 75% attendance, CGPA, EMI, and browser utilities.",
  path: "/blog",
});

export default function BlogIndexPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <header className="space-y-2">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
          {BRAND_NAME} Guides
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Practical Guides &amp; Tool Walkthroughs
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
          Step-by-step tutorials to handle PDFs, images, calculations, and everyday tasks
          directly in your browser.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {BLOG_POSTS.map((post) => {
          const slug = getPostSlug(post);
          const title = getPostTitle(post);
          const summary = getPostSummary(post);
          const category = getPostCategory(post);
          const readTime = getPostReadTime(post);
          const toolHref = getPostToolHref(post);

          return (
            <article
              key={slug}
              className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 font-medium">
                  <span>{category}</span>
                  <span>{readTime}</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                  <Link href={`/blog/${slug}`} className="hover:text-blue-600 transition">
                    {title}
                  </Link>
                </h2>
                <p className="text-sm text-slate-600 line-clamp-3">{summary}</p>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs font-bold text-blue-600">
                <Link href={`/blog/${slug}`} className="hover:underline">
                  Read article →
                </Link>
                {toolHref && (
                  <Link
                    href={toolHref}
                    className="text-slate-600 hover:text-slate-900 transition"
                  >
                    Open tool
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}