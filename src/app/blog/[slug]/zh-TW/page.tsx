import { notFound, redirect } from "next/navigation";
import { PostArticle } from "@/app/components/blog/PostArticle";
import { buildPostMetadata } from "@/lib/metadata";
import { getPost, getPublishedPosts, hasEnglishVersion } from "@/lib/posts";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedPosts()
    .filter((post) => post.locale === "zh-TW")
    .map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug, "zh-TW");
  if (!post) {
    return {};
  }
  return buildPostMetadata(post);
}

export default function BlogPostZhTwPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getPost(params.slug, "zh-TW");
  if (!post) {
    notFound();
  }
  if (!hasEnglishVersion(params.slug)) {
    redirect(`/blog/${params.slug}`);
  }
  return <PostArticle post={post} />;
}
