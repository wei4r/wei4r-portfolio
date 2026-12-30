import Link from "next/link";
import {
  formatPostDate,
  formatReadingTime,
  getPostHref,
  tagSlug,
  type Post,
} from "@/lib/posts";
import { noto_sans_tc } from "@/app/fonts";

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
            <li key={primary.slug} className="w-full md:w-[min(100%,22rem)]">
              <article
                lang={isZh ? "zh-Hant" : "en"}
                className={`flex h-full flex-col rounded-xl border border-[#33353F] bg-[#181818] p-6 ${
                  isZh ? noto_sans_tc.className : ""
                }`}
              >
                <div className="mb-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#ADB7BE]">
                  <time dateTime={primary.date}>
                    {formatPostDate(primary.date, primary.locale)}
                  </time>
                  <span>
                    {formatReadingTime(
                      primary.metadata.readingTime,
                      primary.locale
                    )}
                  </span>
                </div>
                {versions.length > 1 ? (
                  <div className="mb-2 flex flex-wrap gap-x-3">
                    {versions.map((version) => (
                      <Link
                        key={version.locale}
                        href={getPostHref(version)}
                        hrefLang={version.locale === "zh-TW" ? "zh-Hant" : "en"}
                        className="blog-hit text-sm text-yellow-500 hover:text-yellow-400"
                      >
                        {version.locale === "zh-TW" ? "繁體中文" : "English"}
                      </Link>
                    ))}
                  </div>
                ) : null}
                <h3 className="mb-2 text-xl font-semibold leading-snug text-white">
                  <Link
                    href={getPostHref(primary)}
                    className="blog-hit hover:text-yellow-500"
                  >
                    {primary.title}
                  </Link>
                </h3>
                <p className="mb-4 flex-1 leading-relaxed text-[#ADB7BE]">
                  {primary.description}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {primary.tags.map((tag) => (
                    <li key={tag}>
                      <Link
                        href={`/blog/tags/${tagSlug(tag)}`}
                        className="blog-hit rounded-full border border-[#33353F] px-3 text-sm text-[#ADB7BE] hover:border-yellow-500 hover:text-white"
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
        <Link
          href="/blog"
          className="blog-hit text-yellow-500 hover:text-yellow-400"
        >
          View all posts
        </Link>
      </p>
    </section>
  );
}
