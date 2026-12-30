import Link from "next/link";
import {
  formatPostDate,
  formatReadingTime,
  getPostHref,
  tagSlug,
  type Post,
} from "@/lib/posts";
import { noto_sans_tc } from "@/app/fonts";

const chipClass = {
  light:
    "blog-hit rounded-full border border-[#d9d2c5] px-3 text-sm text-[#3f3c37] hover:border-[#8a5a00] hover:text-[#1f1d1a]",
  dark: "blog-hit rounded-full border border-[#33353F] px-3 text-sm text-[#ADB7BE] hover:border-yellow-500 hover:text-white",
};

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
  const isZh = post.locale === "zh-TW";

  return (
    <article
      lang={isZh ? "zh-Hant" : "en"}
      className={`${
        light
          ? "rounded-xl border border-[#e4ddd2] bg-[#fffdf9] p-6"
          : "rounded-xl border border-[#33353F] bg-[#181818] p-6"
      } ${isZh ? noto_sans_tc.className : ""}`}
    >
      <div
        className={`mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm ${
          light ? "text-[#4a463f]" : "text-[#ADB7BE]"
        }`}
      >
        <time dateTime={post.date}>{formatPostDate(post.date, post.locale)}</time>
        <span>{formatReadingTime(post.metadata.readingTime, post.locale)}</span>
        {languageVersions.length > 1 ? (
          <span className="flex flex-wrap gap-x-3">
            {languageVersions.map((version) => (
              <Link
                key={version.locale}
                href={getPostHref(version)}
                hrefLang={version.locale === "zh-TW" ? "zh-Hant" : "en"}
                className={`blog-hit ${
                  light
                    ? "text-[#8a5a00] hover:underline"
                    : "text-yellow-500 hover:text-yellow-400"
                }`}
              >
                {version.locale === "zh-TW" ? "繁體中文" : "English"}
              </Link>
            ))}
          </span>
        ) : (
          <span>{isZh ? "繁體中文" : "English"}</span>
        )}
      </div>
      <h2
        className={`mb-2 text-2xl font-semibold leading-snug ${
          light ? "text-[#1f1d1a]" : "text-white"
        }`}
      >
        <Link
          href={getPostHref(post)}
          className={`blog-hit ${light ? "hover:text-[#8a5a00]" : "hover:text-yellow-500"}`}
        >
          {post.title}
        </Link>
      </h2>
      <p
        className={`mb-4 leading-relaxed ${
          light ? "text-[#3f3c37]" : "text-[#ADB7BE]"
        }`}
      >
        {post.description}
      </p>
      <ul className="flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <li key={tag}>
            <Link
              href={`/blog/tags/${tagSlug(tag)}`}
              className={light ? chipClass.light : chipClass.dark}
            >
              {tag}
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
