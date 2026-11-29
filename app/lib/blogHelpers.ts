import type { BlogPost } from "@/app/data/blogPosts";

function asRecord(post: BlogPost): Record<string, unknown> {
  return post as unknown as Record<string, unknown>;
}

export function getPostSlug(post: BlogPost): string {
  return post.slug;
}

export function getPostTitle(post: BlogPost): string {
  return post.title;
}

export function getPostSummary(post: BlogPost): string {
  const record = asRecord(post);
  if (typeof record.excerpt === "string" && record.excerpt.trim().length > 0) {
    return record.excerpt.trim();
  }
  if (typeof record.summary === "string" && record.summary.trim().length > 0) {
    return record.summary.trim();
  }
  if (typeof record.description === "string" && record.description.trim().length > 0) {
    return record.description.trim();
  }
  return post.title;
}

export function getPostParagraphs(post: BlogPost): string[] {
  const record = asRecord(post);
  if (typeof record.content === "string" && record.content.trim().length > 0) {
    return record.content
      .split(/\n\n+/)
      .map((chunk: string) => chunk.trim())
      .filter((chunk: string) => chunk.length > 0);
  }
  if (Array.isArray(record.paragraphs)) {
    const items = record.paragraphs.filter(
      (item): item is string => typeof item === "string" && item.trim().length > 0
    );
    if (items.length > 0) {
      return items;
    }
  }
  if (typeof record.body === "string" && record.body.trim().length > 0) {
    return record.body
      .split(/\n\n+/)
      .map((chunk: string) => chunk.trim())
      .filter((chunk: string) => chunk.length > 0);
  }
  return [getPostSummary(post)];
}

export function getPostCategory(post: BlogPost): string {
  const record = asRecord(post);
  if (typeof record.category === "string" && record.category.trim().length > 0) {
    return record.category.trim();
  }
  return "Guide";
}

export function getPostReadTime(post: BlogPost): string {
  const record = asRecord(post);
  if (typeof record.readTime === "string" && record.readTime.trim().length > 0) {
    return record.readTime.trim();
  }
  return "4 min read";
}

export function getPostToolHref(post: BlogPost): string | null {
  const record = asRecord(post);
  if (typeof record.toolHref === "string" && record.toolHref.trim().length > 0) {
    return record.toolHref.trim();
  }
  return null;
}

export function getPostLastModified(post: BlogPost, fallback: Date): Date {
  const record = asRecord(post);
  const rawDate = record.updatedAt ?? record.date ?? record.publishedAt;
  if (typeof rawDate === "string" || typeof rawDate === "number") {
    const parsed = new Date(rawDate);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed;
    }
  }
  return fallback;
}