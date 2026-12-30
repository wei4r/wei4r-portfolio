import Link from "next/link";
import { HtmlLang } from "./HtmlLang";
import { JsonLd } from "./JsonLd";
import { MdxContent } from "./MdxContent";
import { PostCard } from "./PostCard";
import { PostToc } from "./PostToc";
import {
  flattenToc,
  formatPostDate,
  formatReadingTime,
  getCanonicalHref,
  getPostHref,
  getPostVersions,
  getRelatedPosts,
  tagHref,
  type Post,
} from "@/lib/posts";
import { absoluteUrl } from "@/lib/metadata";
import { SITE_AUTHOR, SITE_NAME } from "@/lib/site";
import { noto_sans_tc, space_mono } from "@/app/fonts";

export function PostArticle({ post }: { post: Post }) {
  const versions = getPostVersions(post.slug);
  const otherVersion = versions.find((version) => version.locale !== post.locale);
  const related = getRelatedPosts(post);
  const canonical = absoluteUrl(getCanonicalHref(post));
  const image = absoluteUrl(post.cover ?? `${getCanonicalHref(post)}/og`);
  const isZh = post.locale === "zh-TW";
  const toc = flattenToc(post.toc);
  const showToc = toc.length >= 3;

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
    ...(post.originalUrl ? { isBasedOn: post.originalUrl } : {}),
  };

  return (
    <div className={`blog-post-layout${showToc ? " has-toc" : ""}`}>
      <article
        lang={isZh ? "zh-TW" : "en"}
        className={isZh ? `blog-post-zh ${noto_sans_tc.className}` : "blog-post"}
      >
        <HtmlLang lang={isZh ? "zh-TW" : "en"} />
        <JsonLd data={jsonLd} />
        <div className="blog-post-toolbar">
          <p className="blog-back">
            <Link href="/blog" className={space_mono.className}>
              {isZh ? "← 返回部落格" : "← Blog"}
            </Link>
          </p>
        </div>
        <header className="blog-post-header">
          <h1 className={isZh ? undefined : space_mono.className}>{post.title}</h1>
          <div className="blog-post-meta">
            <time dateTime={post.date}>{formatPostDate(post.date, post.locale)}</time>
            <span>{formatReadingTime(post.metadata.readingTime, post.locale)}</span>
            <span>{isZh ? "繁體中文" : "English"}</span>
          </div>
          <p className="blog-post-dek">{post.description}</p>
          {post.originalUrl ? (
            <p className="blog-original">
              <a
                href={post.originalUrl}
                className={space_mono.className}
                rel="noopener noreferrer"
              >
                {isZh ? "原文發表於 Dcard" : "Originally published on Dcard"}
              </a>
            </p>
          ) : null}
          {otherVersion ? (
            <p className="blog-post-switch">
              <Link
                href={getPostHref(otherVersion)}
                hrefLang={otherVersion.locale === "zh-TW" ? "zh-TW" : "en"}
                className={space_mono.className}
              >
                {otherVersion.locale === "zh-TW"
                  ? "閱讀繁體中文版"
                  : "Read in English"}
              </Link>
            </p>
          ) : null}
          <ul className="post-card-tags">
            {post.tags.map((tag) => (
              <li key={tag}>
                <Link href={tagHref(tag)} className={space_mono.className}>
                  {tag}
                </Link>
              </li>
            ))}
          </ul>
        </header>

        {showToc ? (
          <PostToc items={toc} locale={post.locale} variant="mobile" />
        ) : null}

        {post.cover ? (
          // Cover paths come from frontmatter and may be any public image.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.cover} alt={post.title} className="blog-cover" />
        ) : null}

        <div className="blog-prose prose max-w-none">
          <MdxContent code={post.body} />
        </div>

        {related.length > 0 ? (
          <section className="blog-related">
            <h2 className={space_mono.className}>
              {isZh ? "相關文章" : "Related posts"}
            </h2>
            <div className="blog-card-list">
              {related.map((item) => (
                <PostCard key={item.permalink} post={item} />
              ))}
            </div>
          </section>
        ) : null}
      </article>
      {showToc ? (
        <PostToc items={toc} locale={post.locale} variant="desktop" />
      ) : null}
    </div>
  );
}
