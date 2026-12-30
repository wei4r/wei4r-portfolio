import Link from "next/link";
import { PostCard } from "../components/blog/PostCard";
import { getAllTags, getIndexEntries } from "@/lib/posts";

export default function BlogIndexPage() {
  const entries = getIndexEntries();
  const tags = getAllTags();

  return (
    <div>
      <div className="mb-10">
        <h1 className="mb-3 text-4xl font-bold leading-tight text-[#1f1d1a]">
          Blog
        </h1>
        <p className="max-w-prose text-lg leading-relaxed text-[#3f3c37]">
          Newest first. Each post can be published in English, Traditional
          Chinese, or both.
        </p>
        <p className="mt-2 text-sm">
          <a
            href="/blog/rss.xml"
            className="blog-hit text-[#8a5a00] underline-offset-2 hover:underline"
          >
            RSS feed
          </a>
        </p>
      </div>

      {tags.length > 0 ? (
        <nav aria-label="Tags" className="mb-8">
          <ul className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li key={tag.slug}>
                <Link
                  href={`/blog/tags/${tag.slug}`}
                  className="blog-hit rounded-full border border-[#d9d2c5] px-3 text-sm text-[#3f3c37] hover:border-[#8a5a00] hover:text-[#1f1d1a]"
                >
                  {tag.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      {entries.length === 0 ? (
        <p className="text-[#3f3c37]">No posts yet.</p>
      ) : (
        <div className="flex flex-col gap-6">
          {entries.map(({ primary, versions }) => (
            <PostCard
              key={primary.slug}
              post={primary}
              versions={versions}
              tone="light"
            />
          ))}
        </div>
      )}
    </div>
  );
}
