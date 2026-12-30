import Link from "next/link";
import { HtmlLang } from "./HtmlLang";
import { JsonLd } from "./JsonLd";
import { MdxContent } from "./MdxContent";
import { PostCard } from "./PostCard";
import {
  formatPostDate,
  formatReadingTime,
  getCanonicalHref,
  getPostHref,
  getPostVersions,
  getRelatedPosts,
  tagSlug,
  type Post,
} from "@/lib/posts";
import { absoluteUrl } from "@/lib/metadata";
import { SITE_AUTHOR, SITE_NAME } from "@/lib/site";
import { noto_sans_tc } from "@/app/fonts";

export function PostArticle({ post }: { post: Post }) {
  const versions = getPostVersions(post.slug);
  const otherVersion = versions.find((version) => version.locale !== post.locale);
  const related = getRelatedPosts(post);
  const canonical = absoluteUrl(getCanonicalHref(post));
  const image = absoluteUrl(
    post.cover ??
      (post.locale === "zh-TW"
        ? `/blog/${post.slug}/zh-TW/og`
        : `/blog/${post.slug}/og`)
  );
  const isZh = post.locale === "zh-TW";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: post.locale,
    url: canonical,
    mainEntityOfPage: canonical,
    image,
    author: {
      "@type": "Person",
      name: SITE_AUTHOR,
      url: "https://wei4r.com",
    },
    publisher: {
      "@type": "Person",
      name: SITE_NAME,
      url: "https://wei4r.com",
    },
    keywords: post.tags.join(", "),
  };

  return (
    <article
      lang={isZh ? "zh-Hant" : "en"}
      className={isZh ? `blog-post-zh ${noto_sans_tc.className}` : "blog-post"}
    >
      <HtmlLang lang={isZh ? "zh-Hant" : "en"} />
      <JsonLd data={jsonLd} />
      <p className="mb-2 text-sm">
        <Link
          href="/blog"
          className="blog-hit text-[#8a5a00] hover:underline"
        >
          {isZh ? "← 返回部落格" : "← Blog"}
        </Link>
      </p>
      <header className="mb-8 border-b border-[#e4ddd2] pb-8">
        <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#4a463f]">
          <time dateTime={post.date}>{formatPostDate(post.date, post.locale)}</time>
          <span>{formatReadingTime(post.metadata.readingTime, post.locale)}</span>
          <span>{isZh ? "繁體中文" : "English"}</span>
        </div>
        <h1 className="mb-4 text-4xl font-bold leading-tight text-[#1f1d1a]">
          {post.title}
        </h1>
        <p className="mb-4 text-lg leading-relaxed text-[#3f3c37]">
          {post.description}
        </p>
        {otherVersion ? (
          <p className="mb-4">
            <Link
              href={getPostHref(otherVersion)}
              hrefLang={otherVersion.locale === "zh-TW" ? "zh-Hant" : "en"}
              className="blog-hit rounded-full border border-[#8a5a00] px-4 text-sm text-[#8a5a00] hover:bg-[#8a5a00] hover:text-white"
            >
              {otherVersion.locale === "zh-TW"
                ? "閱讀繁體中文版"
                : "Read in English"}
            </Link>
          </p>
        ) : null}
        <ul className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <li key={tag}>
              <Link
                href={`/blog/tags/${tagSlug(tag)}`}
                className="blog-hit rounded-full border border-[#d9d2c5] px-3 text-sm text-[#3f3c37] hover:border-[#8a5a00] hover:text-[#1f1d1a]"
              >
                {tag}
              </Link>
            </li>
          ))}
        </ul>
      </header>

      {post.cover ? (
        // Cover paths come from frontmatter and may be any public image.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={post.cover}
          alt={post.title}
          className="mb-8 w-full rounded-xl border border-[#e4ddd2]"
        />
      ) : null}

      <div className="blog-prose prose max-w-none prose-headings:text-[#1f1d1a] prose-p:text-[#2c2a26] prose-a:text-[#8a5a00] prose-strong:text-[#1f1d1a] prose-li:text-[#2c2a26] prose-code:text-[#1f1d1a]">
        <MdxContent code={post.body} />
      </div>

      {related.length > 0 ? (
        <section className="mt-16 border-t border-[#e4ddd2] pt-8">
          <h2 className="mb-6 text-2xl font-semibold text-[#1f1d1a]">
            {isZh ? "相關文章" : "Related posts"}
          </h2>
          <div className="flex flex-col gap-4">
            {related.map((item) => (
              <PostCard key={item.permalink} post={item} tone="light" />
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
