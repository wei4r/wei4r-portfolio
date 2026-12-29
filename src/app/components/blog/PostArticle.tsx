import Link from "next/link";
import { HtmlLang } from "./HtmlLang";
import { JsonLd } from "./JsonLd";
import { MdxContent } from "./MdxContent";
import { PostCard } from "./PostCard";
import {
  formatPostDate,
  getCanonicalHref,
  getPostHref,
  getPostVersions,
  getRelatedPosts,
  tagSlug,
  type Post,
} from "@/lib/posts";
import { absoluteUrl } from "@/lib/metadata";
import { SITE_AUTHOR, SITE_NAME } from "@/lib/site";

export function PostArticle({ post }: { post: Post }) {
  const versions = getPostVersions(post.slug);
  const otherVersion = versions.find((version) => version.locale !== post.locale);
  const related = getRelatedPosts(post);
  const canonical = absoluteUrl(getCanonicalHref(post));
  const image = post.cover
    ? absoluteUrl(post.cover)
    : absoluteUrl(
        post.locale === "zh-TW"
          ? `/blog/${post.slug}/zh-TW/opengraph-image`
          : `/blog/${post.slug}/opengraph-image`
      );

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
    <article lang={post.locale === "zh-TW" ? "zh-Hant" : "en"}>
      <HtmlLang lang={post.locale === "zh-TW" ? "zh-Hant" : "en"} />
      <JsonLd data={jsonLd} />
      <p className="mb-4 text-sm">
        <Link href="/blog" className="text-yellow-500 hover:text-yellow-400">
          ← Blog
        </Link>
      </p>
      <header className="mb-8 border-b border-[#33353F] pb-8">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-sm text-[#ADB7BE]">
          <time dateTime={post.date}>{formatPostDate(post.date, post.locale)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.metadata.readingTime} min read</span>
          <span aria-hidden="true">·</span>
          <span>{post.locale === "zh-TW" ? "繁體中文" : "English"}</span>
        </div>
        <h1 className="mb-4 text-4xl font-bold text-white">{post.title}</h1>
        <p className="mb-4 text-lg text-[#ADB7BE]">{post.description}</p>
        {otherVersion ? (
          <p className="mb-4">
            <Link
              href={getPostHref(otherVersion)}
              className="inline-flex rounded-full border border-yellow-500 px-4 py-2 text-sm text-yellow-500 hover:bg-yellow-500 hover:text-black"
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
                className="rounded-full border border-[#33353F] px-3 py-1 text-sm text-[#ADB7BE] hover:border-yellow-500 hover:text-white"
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
          alt=""
          className="mb-8 w-full rounded-xl border border-[#33353F]"
        />
      ) : null}

      <div className="prose prose-invert max-w-none prose-headings:text-white prose-a:text-yellow-500 prose-strong:text-white prose-code:text-yellow-100 prose-pre:border prose-pre:border-[#33353F] prose-pre:bg-[#181818] prose-img:rounded-lg">
        <MdxContent code={post.body} />
      </div>

      {related.length > 0 ? (
        <section className="mt-16 border-t border-[#33353F] pt-8">
          <h2 className="mb-6 text-2xl font-semibold text-white">Related posts</h2>
          <div className="flex flex-col gap-4">
            {related.map((item) => (
              <PostCard key={item.permalink} post={item} />
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
