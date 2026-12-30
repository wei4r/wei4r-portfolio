import Link from "next/link";
import { formatPostDate, getPostHref, tagSlug, type Post } from "@/lib/posts";

export function PostCard({
  post,
  versions,
  tone = "dark",
}: {
  post: Post;
  versions?: Post[];
  tone?: "dark" | "light";
}) {
  const languageVersions = versions ?? [post];
  const light = tone === "light";

  return (
    <article
      className={
        light
          ? "rounded-xl border border-[#e4ddd2] bg-[#fffdf9] p-6"
          : "rounded-xl border border-[#33353F] bg-[#181818] p-6"
      }
    >
      <div
        className={`mb-3 flex flex-wrap items-center gap-2 text-sm ${
          light ? "text-[#4a463f]" : "text-[#ADB7BE]"
        }`}
      >
        <time dateTime={post.date}>{formatPostDate(post.date, post.locale)}</time>
        <span aria-hidden="true">·</span>
        <span>{post.metadata.readingTime} min read</span>
        {languageVersions.length > 1 ? (
          <>
            <span aria-hidden="true">·</span>
            <span className="flex gap-2">
              {languageVersions.map((version) => (
                <Link
                  key={version.locale}
                  href={getPostHref(version)}
                  className={
                    light
                      ? "text-[#8a5a00] hover:underline"
                      : "text-yellow-500 hover:text-yellow-400"
                  }
                >
                  {version.locale === "zh-TW" ? "繁體中文" : "English"}
                </Link>
              ))}
            </span>
          </>
        ) : (
          <>
            <span aria-hidden="true">·</span>
            <span>{post.locale === "zh-TW" ? "繁體中文" : "English"}</span>
          </>
        )}
      </div>
      <h2
        className={`mb-2 text-2xl font-semibold ${
          light ? "text-[#1f1d1a]" : "text-white"
        }`}
      >
        <Link
          href={getPostHref(post)}
          className={light ? "hover:text-[#8a5a00]" : "hover:text-yellow-500"}
        >
          {post.title}
        </Link>
      </h2>
      <p className={`mb-4 ${light ? "text-[#3f3c37]" : "text-[#ADB7BE]"}`}>
        {post.description}
      </p>
      <ul className="flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <li key={tag}>
            <Link
              href={`/blog/tags/${tagSlug(tag)}`}
              className={
                light
                  ? "rounded-full border border-[#d9d2c5] px-3 py-1 text-sm text-[#3f3c37] hover:border-[#8a5a00] hover:text-[#1f1d1a]"
                  : "rounded-full border border-[#33353F] px-3 py-1 text-sm text-[#ADB7BE] hover:border-yellow-500 hover:text-white"
              }
            >
              {tag}
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
