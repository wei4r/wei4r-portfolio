import Link from "next/link";
import { notFound } from "next/navigation";
import { PostCard } from "@/app/components/blog/PostCard";
import { getAllTags, getTagEntries } from "@/lib/posts";
import { space_mono } from "@/app/fonts";
import { BlogThemeToggle } from "@/app/components/blog/BlogThemeToggle";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTags().map((tag) => ({ tag: tag.slug }));
}

export function generateMetadata({ params }: { params: { tag: string } }) {
  const tag = getAllTags().find((item) => item.slug === params.tag);
  if (!tag) {
    return {};
  }
  return {
    title: `Posts tagged ${tag.label}`,
    description: `Blog posts tagged ${tag.label}.`,
    alternates: {
      canonical: `/blog/tags/${tag.slug}`,
    },
  };
}

export default function BlogTagPage({ params }: { params: { tag: string } }) {
  const tag = getAllTags().find((item) => item.slug === params.tag);
  const entries = getTagEntries(params.tag);
  if (!tag || entries.length === 0) {
    notFound();
  }

  return (
    <div>
      <p className="blog-back">
        <Link href="/blog" className={space_mono.className}>
          ← Blog
        </Link>
      </p>
      <header className="blog-index-header">
        <h1 className={space_mono.className}>{tag.label}</h1>
        <div className="blog-index-actions">
          <p className={space_mono.className}>
            {entries.length} {entries.length === 1 ? "post" : "posts"}
          </p>
          <BlogThemeToggle />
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
