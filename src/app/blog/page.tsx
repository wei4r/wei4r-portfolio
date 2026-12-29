import Link from "next/link";
import { PostCard } from "../components/blog/PostCard";
import { getAllTags, getIndexEntries } from "@/lib/posts";

export default function BlogIndexPage() {
  const entries = getIndexEntries();
  const tags = getAllTags();

  return (
    <div>
      <div className="mb-10">
        <p className="mb-2 text-sm uppercase tracking-[0.2em] text-yellow-500">
          Blog
        </p>
        <h1 className="mb-3 text-4xl font-bold text-white">Posts</h1>
        <p className="text-[#ADB7BE]">
          Newest first. Each post can be published in English, Traditional
          Chinese, or both.
        </p>
        <p className="mt-3 text-sm">
          <a
            href="/blog/rss.xml"
            className="text-yellow-500 hover:text-yellow-400"
          >
            RSS feed
          </a>
        </p>
      </div>

      {tags.length > 0 ? (
        <ul className="mb-8 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag.slug}>
              <Link
                href={`/blog/tags/${tag.slug}`}
                className="rounded-full border border-[#33353F] px-3 py-1 text-sm text-[#ADB7BE] hover:border-yellow-500 hover:text-white"
              >
                {tag.label}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}

      {entries.length === 0 ? (
        <p className="text-[#ADB7BE]">No posts yet.</p>
      ) : (
        <div className="flex flex-col gap-6">
          {entries.map(({ primary, versions }) => (
            <PostCard key={primary.slug} post={primary} versions={versions} />
          ))}
        </div>
      )}
    </div>
  );
}
