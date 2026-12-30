import Link from "next/link";
import { notFound } from "next/navigation";
import { PostCard } from "@/app/components/blog/PostCard";
import { getAllTags, getTagEntries } from "@/lib/posts";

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
      <p className="mb-2 text-sm">
        <Link
          href="/blog"
          className="blog-hit text-[#8a5a00] hover:underline"
        >
          ← Blog
        </Link>
      </p>
      <h1 className="mb-3 text-4xl font-bold leading-tight text-[#1f1d1a]">
        Posts tagged {tag.label}
      </h1>
      <p className="mb-8 text-[#3f3c37]">
        {entries.length} {entries.length === 1 ? "post" : "posts"}
      </p>
      <div className="flex flex-col gap-6">
        {entries.map(({ primary, versions }) => (
          <PostCard
            key={primary.slug}
            post={primary}
            versions={versions}
            tone="light"
          />
        ))}
      </div>
    </div>
  );
}
