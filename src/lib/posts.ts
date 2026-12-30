import type { Post } from "../../.velite";
import postsJson from "../../.velite/posts.json";

export const posts = postsJson as Post[];

export type { Post };
export type Locale = "en" | "zh-TW";

export type TocItem = {
  title: string;
  url: string;
  depth: 2 | 3;
};

export function flattenToc(
  entries: Post["toc"] | undefined,
  depth: 2 | 3 = 2
): TocItem[] {
  if (!entries) {
    return [];
  }
  const items: TocItem[] = [];
  for (const entry of entries) {
    items.push({ title: entry.title, url: entry.url, depth });
    if (entry.items?.length) {
      items.push(...flattenToc(entry.items, 3));
    }
  }
  return items;
}

export const LOCALES: Locale[] = ["en", "zh-TW"];

export function tagSlug(tag: string): string {
  return tag.trim().toLowerCase().replace(/\s+/g, "-");
}

export function tagHref(tag: string): string {
  return `/blog/tags/${encodeURIComponent(tagSlug(tag))}`;
}

export function decodeTagParam(tag: string): string {
  try {
    return decodeURIComponent(tag);
  } catch {
    return tag;
  }
}

export function formatPostDate(date: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "zh-TW" ? "zh-TW" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}

export function formatReadingTime(minutes: number, locale: Locale): string {
  const rounded = Math.max(1, Math.round(minutes));
  return locale === "zh-TW" ? `${rounded} 分鐘閱讀` : `${rounded} min read`;
}

export function getPublishedPosts(): Post[] {
  return posts
    .filter((post) => !post.draft)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
}

export function getPost(slug: string, locale: Locale): Post | undefined {
  return getPublishedPosts().find(
    (post) => post.slug === slug && post.locale === locale
  );
}

export function getPostVersions(slug: string): Post[] {
  return getPublishedPosts().filter((post) => post.slug === slug);
}

export function getDefaultPost(slug: string): Post | undefined {
  return getPost(slug, "en") ?? getPost(slug, "zh-TW");
}

export function hasEnglishVersion(slug: string): boolean {
  return getPostVersions(slug).some((version) => version.locale === "en");
}

export function getPostHref(post: Pick<Post, "slug" | "locale">): string {
  if (post.locale === "zh-TW" && hasEnglishVersion(post.slug)) {
    return `/blog/${post.slug}/zh-TW`;
  }
  return `/blog/${post.slug}`;
}

export function getCanonicalHref(post: Post): string {
  return getPostHref(post);
}

export function getLanguageAlternates(slug: string): Record<string, string> {
  const versions = getPostVersions(slug);
  const languages: Record<string, string> = {};
  for (const version of versions) {
    languages[version.locale] = getPostHref(version);
  }
  const english = versions.find((version) => version.locale === "en");
  languages["x-default"] = english
    ? getPostHref(english)
    : versions[0]
      ? getCanonicalHref(versions[0])
      : `/blog/${slug}`;
  return languages;
}

export function getAllTags(): { slug: string; label: string; count: number }[] {
  const tags = new Map<string, { slug: string; label: string; count: number }>();
  const seen = new Set<string>();
  for (const post of getPublishedPosts()) {
    for (const tag of post.tags) {
      const slug = tagSlug(tag);
      const key = `${post.slug}:${slug}`;
      if (seen.has(key)) {
        continue;
      }
      seen.add(key);
      const existing = tags.get(slug);
      if (existing) {
        existing.count += 1;
      } else {
        tags.set(slug, { slug, label: tag, count: 1 });
      }
    }
  }
  return Array.from(tags.values()).sort((a, b) => a.label.localeCompare(b.label));
}

export function getTagEntries(tag: string): { primary: Post; versions: Post[] }[] {
  const slug = tagSlug(tag);
  return getIndexEntries().filter(({ versions }) =>
    versions.some((post) => post.tags.some((item) => tagSlug(item) === slug))
  );
}

export function getRelatedPosts(post: Post, limit = 3): Post[] {
  const candidates = getPublishedPosts().filter(
    (item) => item.slug !== post.slug
  );
  const sameLocale = candidates.filter((item) => item.locale === post.locale);
  const pool = sameLocale.length > 0 ? sameLocale : candidates;
  const postTags = new Set(post.tags.map(tagSlug));

  const scored = pool
    .map((item) => ({
      post: item,
      score: item.tags.filter((tag) => postTags.has(tagSlug(tag))).length,
    }))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return +new Date(b.post.date) - +new Date(a.post.date);
    });

  const related = scored.filter((item) => item.score > 0).map((item) => item.post);
  if (related.length >= limit) {
    return related.slice(0, limit);
  }

  const fallback = pool.filter(
    (item) => !related.some((relatedPost) => relatedPost.permalink === item.permalink)
  );
  return [...related, ...fallback].slice(0, limit);
}

export function getIndexEntries(): { primary: Post; versions: Post[] }[] {
  const grouped = new Map<string, Post[]>();
  for (const post of getPublishedPosts()) {
    const versions = grouped.get(post.slug) ?? [];
    versions.push(post);
    grouped.set(post.slug, versions);
  }

  return Array.from(grouped.values())
    .map((versions) => {
      const primary =
        versions.find((version) => version.locale === "en") ?? versions[0];
      return { primary, versions };
    })
    .sort((a, b) => +new Date(b.primary.date) - +new Date(a.primary.date));
}

export function getOgImagePath(post: Post): string {
  if (post.cover) {
    return post.cover;
  }
  return `${getPostHref(post)}/og`;
}
