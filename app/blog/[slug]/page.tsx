import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BLOG_POSTS } from "@/app/data/blogPosts";
import {
  getPostCategory,
  getPostParagraphs,
  getPostReadTime,
  getPostSlug,
  getPostSummary,
  getPostTitle,
  getPostToolHref,
} from "@/app/lib/blogHelpers";
import { BRAND_NAME, SITE_URL } from "@/app/lib/site";

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): Array<{ slug: string }> {
  return BLOG_POSTS.map((post) => ({ slug: getPostSlug(post) }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => getPostSlug(item) === slug);

  if (!post) {
    return {
      title: "Article Not Found",
    };
  }

  const title = getPostTitle(post);
  const summary = getPostSummary(post);

  return {
    title,
    description: summary,
    alternates: {
      canonical: `${SITE_URL}/blog/${getPostSlug(post)}`,
    },
  };
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => getPostSlug(item) === slug);

  if (!post) {
    notFound();
  }

  const title = getPostTitle(post);
  const summary = getPostSummary(post);
  const paragraphs = getPostParagraphs(post);
  const category = getPostCategory(post);
  const readTime = getPostReadTime(post);
  const toolHref = getPostToolHref(post);

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
        <Link href="/blog" className="hover:text-blue-600 transition">
          ← Back to Blog
        </Link>
        <span>•</span>
        <span>{category}</span>
        <span>•</span>
        <span>{readTime}</span>
      </div>

      <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs space-y-5">
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
          {title}
        </h1>

        <p className="text-sm sm:text-base font-medium text-slate-600 border-l-4 border-blue-600 pl-4">
          {summary}
        </p>

        <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed pt-2">
          {paragraphs.map((para: string, idx: number) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-slate-500">
            Published on {BRAND_NAME} • Processed locally in your browser
          </span>
          {toolHref && (
            <Link
              href={toolHref}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition"
            >
              Try Related Tool →
            </Link>
          )}
        </div>
      </article>
    </main>
  );
}