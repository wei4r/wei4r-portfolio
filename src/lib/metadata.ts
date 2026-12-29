import type { Metadata } from "next";
import {
  getCanonicalHref,
  getLanguageAlternates,
  getOgImagePath,
  type Post,
} from "@/lib/posts";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export function buildPostMetadata(post: Post): Metadata {
  const canonical = getCanonicalHref(post);
  const image = absoluteUrl(getOgImagePath(post));
  const languages = getLanguageAlternates(post.slug);

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      type: "article",
      url: canonical,
      title: post.title,
      description: post.description,
      siteName: SITE_NAME,
      locale: post.locale === "zh-TW" ? "zh_TW" : "en_US",
      publishedTime: post.date,
      tags: post.tags,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [image],
    },
  };
}

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}
