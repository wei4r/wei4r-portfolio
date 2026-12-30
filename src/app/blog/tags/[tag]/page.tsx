import Link from "next/link";
import { notFound } from "next/navigation";
import { HtmlLang } from "@/app/components/blog/HtmlLang";
import { PostCard } from "@/app/components/blog/PostCard";
import { decodeTagParam, getAllTags, getTagEntries, tagHref } from "@/lib/posts";
import { space_mono } from "@/app/fonts";

export const dynamicParams = true;

export function generateStaticParams() {
  return getAllTags().map((tag) => ({ tag: tag.slug }));
}

export function generateMetadata({ params }: { params: { tag: string } }) {
  const slug = decodeTagParam(params.tag);
  const tag = getAllTags().find((item) => item.slug === slug);
  if (!tag) {
    return {};
  }
  const allZh = getTagEntries(slug).every(
    ({ primary }) => primary.locale === "zh-TW"
  );
  return {
    title: allZh ? `標籤：${tag.label}` : `Posts tagged ${tag.label}`,
    description: allZh
      ? `標籤為「${tag.label}」的文章。`
      : `Blog posts tagged ${tag.label}.`,
    alternates: {
      canonical: tagHref(tag.slug),
    },
  };
}

export default function BlogTagPage({ params }: { params: { tag: string } }) {
  const slug = decodeTagParam(params.tag);
  const tag = getAllTags().find((item) => item.slug === slug);
  const entries = getTagEntries(slug);
  if (!tag || entries.length === 0) {
    notFound();
  }

  const allZh = entries.every(({ primary }) => primary.locale === "zh-TW");

  return (
    <div lang={allZh ? "zh-TW" : "en"}>
      <HtmlLang lang={allZh ? "zh-TW" : "en"} />
      <p className="blog-back">
        <Link href="/blog" className={space_mono.className}>
          {allZh ? "← 返回部落格" : "← Blog"}
        </Link>
      </p>
      <header className="blog-index-header">
        <h1 className={allZh ? undefined : space_mono.className}>{tag.label}</h1>
        <div className="blog-index-actions">
          <p className={space_mono.className}>
            {allZh
              ? `${entries.length} 篇`
              : `${entries.length} ${entries.length === 1 ? "post" : "posts"}`}
          </p>
        </div>
      </header>
      <div className="blog-card-list">
        {entries.map(({ primary, versions }) => (
          <PostCard key={primary.slug} post={primary} versions={versions} />
        ))}
      </div>
    </div>
  );
}
