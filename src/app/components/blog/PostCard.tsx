import Link from "next/link";
import {
  formatPostDate,
  formatReadingTime,
  getPostHref,
  tagSlug,
  type Post,
} from "@/lib/posts";
import { noto_sans_tc, space_mono } from "@/app/fonts";

export function PostCard({
  post,
  versions,
}: {
  post: Post;
  versions?: Post[];
}) {
  const languageVersions = versions ?? [post];
  const isZh = post.locale === "zh-TW";

  return (
    <article
      lang={isZh ? "zh-Hant" : "en"}
      className={`post-card ${isZh ? noto_sans_tc.className : ""}`}
    >
      <h2 className={isZh ? undefined : space_mono.className}>
        <Link href={getPostHref(post)} className="post-card-link">
          {post.title}
        </Link>
      </h2>
      <p>{post.description}</p>
      <div className={`post-card-meta ${space_mono.className}`}>
        <time dateTime={post.date}>{formatPostDate(post.date, post.locale)}</time>
        <span>{formatReadingTime(post.metadata.readingTime, post.locale)}</span>
        {languageVersions.length > 1 ? (
          <span className="post-card-langs">
            {languageVersions.map((version) => (
              <Link
                key={version.locale}
                href={getPostHref(version)}
                hrefLang={version.locale === "zh-TW" ? "zh-Hant" : "en"}
              >
                {version.locale === "zh-TW" ? "繁體中文" : "English"}
              </Link>
            ))}
          </span>
        ) : (
          <span>{isZh ? "繁體中文" : "English"}</span>
        )}
      </div>
      <ul className="post-card-tags">
        {post.tags.map((tag) => (
          <li key={tag}>
            <Link href={`/blog/tags/${tagSlug(tag)}`} className={space_mono.className}>
              {tag}
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
