import Link from "next/link";
import {
  formatPostDate,
  formatReadingTime,
  getPostHref,
  tagHref,
  type Post,
} from "@/lib/posts";
import { noto_sans_tc, space_mono } from "@/app/fonts";

export default function LatestPostsSection({
  entries,
}: {
  entries: { primary: Post; versions: Post[] }[];
}) {
  if (entries.length === 0) {
    return null;
  }

  return (
    <section id="latest-posts" className="scroll-mt-16 px-4 pb-8 sm:px-0">
      <h2 className="mb-8 mt-12 text-center text-4xl font-bold text-white md:mb-12">
        Latest posts
      </h2>
      <ul className="mx-auto flex max-w-5xl flex-col gap-6 md:flex-row md:flex-wrap md:justify-center md:gap-8">
        {entries.map(({ primary, versions }) => {
          const isZh = primary.locale === "zh-TW";
          return (
            <li key={primary.slug} className="w-full md:w-[min(100%,28rem)]">
              <article
                lang={isZh ? "zh-TW" : "en"}
                className={`post-card post-card-home ${
                  isZh ? noto_sans_tc.className : ""
                }`}
              >
                <h3 className={isZh ? undefined : space_mono.className}>
                  <Link href={getPostHref(primary)} className="post-card-link">
                    {primary.title}
                  </Link>
                </h3>
                <p>{primary.description}</p>
                <div className="post-card-meta">
                  <time dateTime={primary.date}>
                    {formatPostDate(primary.date, primary.locale)}
                  </time>
                  <span>
                    {formatReadingTime(
                      primary.metadata.readingTime,
                      primary.locale
                    )}
                  </span>
                  {versions.length > 1
                    ? versions.map((version) => (
                        <Link
                          key={version.locale}
                          href={getPostHref(version)}
                          hrefLang={version.locale === "zh-TW" ? "zh-TW" : "en"}
                          className="post-card-lang"
                        >
                          {version.locale === "zh-TW" ? "繁體中文" : "English"}
                        </Link>
                      ))
                    : (
                      <span>{isZh ? "繁體中文" : "English"}</span>
                    )}
                </div>
                <ul className="post-card-tags">
                  {primary.tags.map((tag) => (
                    <li key={tag}>
                      <Link
                        href={tagHref(tag)}
                        className={space_mono.className}
                      >
                        {tag}
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 text-center">
        <Link href="/blog" className={`latest-posts-all ${space_mono.className}`}>
          View all posts
        </Link>
      </p>
    </section>
  );
}
