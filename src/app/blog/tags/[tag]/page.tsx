import Link from "next/link";
import { notFound } from "next/navigation";
import { PostCard } from "@/app/components/blog/PostCard";
import { getAllTags, getPostsByTag } from "@/lib/posts";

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
  const posts = getPostsByTag(params.tag);
  if (!tag || posts.length === 0) {
    notFound();
  }

  return (
    <div>
      <p className="mb-4 text-sm">
        <Link href="/blog" className="text-[#8a5a00] hover:underline">
          ← Blog
        </Link>
      </p>
      <h1 className="mb-3 text-4xl font-bold text-[#1f1d1a]">#{tag.label}</h1>
      <p className="mb-8 text-[#3f3c37]">
        {posts.length} {posts.length === 1 ? "post" : "posts"}
      </p>
      <div className="flex flex-col gap-6">
        {posts.map((post) => (
          <PostCard key={post.permalink} post={post} tone="light" />
        ))}
      </div>
    </div>
  );
}
