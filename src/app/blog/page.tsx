import Link from "next/link";
import { PostCard } from "../components/blog/PostCard";
import { getAllTags, getIndexEntries, tagHref } from "@/lib/posts";
import { space_mono } from "../fonts";

export default function BlogIndexPage() {
  const entries = getIndexEntries();
  const tags = getAllTags();

  return (
    <div>
      <header className="blog-index-header">
        <h1 className={space_mono.className}>Blog</h1>
        <div className="blog-index-actions">
          <a href="/blog/rss.xml" className={space_mono.className}>
            RSS
          </a>
        </div>
      </header>

      {tags.length > 0 ? (
        <nav aria-label="Tags" className="blog-tag-nav">
          <ul>
            {tags.map((tag) => (
              <li key={tag.slug}>
                <Link href={tagHref(tag.slug)} className={space_mono.className}>
                  {tag.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      {entries.length === 0 ? (
        <div className="blog-empty">
          <p>First posts coming soon.</p>
          <a href="/blog/rss.xml" className={space_mono.className}>
            RSS
          </a>
        </div>
      ) : (
        <div className="blog-card-list">
          {entries.map(({ primary, versions }) => (
            <PostCard
              key={primary.slug}
              post={primary}
              versions={versions}
            />
          ))}
        </div>
      )}
    </div>
  );
}
