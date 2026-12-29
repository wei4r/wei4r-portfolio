import { notFound } from "next/navigation";
import { PostArticle } from "@/app/components/blog/PostArticle";
import { buildPostMetadata } from "@/lib/metadata";
import { getDefaultPost, getIndexEntries } from "@/lib/posts";

export const dynamicParams = false;

export function generateStaticParams() {
  return getIndexEntries().map(({ primary }) => ({ slug: primary.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getDefaultPost(params.slug);
  if (!post) {
    return {};
  }
  return buildPostMetadata(post);
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getDefaultPost(params.slug);
  if (!post) {
    notFound();
  }
  return <PostArticle post={post} />;
}
