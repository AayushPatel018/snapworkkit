import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/app/data/blogPosts";
import { getPostLastModified, getPostSlug } from "@/app/lib/blogHelpers";
import { SITE_URL } from "@/app/lib/site";

const STATIC_ROUTES: string[] = [
  "/",
  "/about",
  "/contact",
  "/press",
  "/privacy-policy",
  "/terms",
  "/prompts",
  "/blog",
  "/tools/pdf-page-studio",
  "/tools/merge-pdf",
  "/tools/extract-pdf-pages",
  "/tools/remove-pdf-pages",
  "/tools/reverse-pdf",
  "/tools/rotate-pdf",
  "/tools/add-page-numbers",
  "/tools/image-to-pdf",
  "/tools/image-compressor",
  "/tools/attendance-calculator",
  "/tools/cgpa-calculator",
  "/tools/percentage-calculator",
  "/tools/word-counter",
  "/tools/age-calculator",
  "/tools/qr-code-generator",
  "/tools/json-formatter",
  "/tools/csv-json-converter",
  "/tools/password-generator",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route: string) => ({
    url: `${SITE_URL}${route === "/" ? "" : route}`,
    lastModified: now,
    changeFrequency: route === "/" || route === "/blog" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route.startsWith("/tools/") ? 0.8 : 0.6,
  }));

  const blogEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${getPostSlug(post)}`,
    lastModified: getPostLastModified(post, now),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...blogEntries];
}