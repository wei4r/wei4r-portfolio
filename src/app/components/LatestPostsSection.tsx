import Link from "next/link";
import { formatPostDate, getPostHref, tagSlug, type Post } from "@/lib/posts";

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
      <h2 className="text-center text-4xl font-bold text-white mt-12 mb-8 md:mb-12">
        Latest posts
      </h2>
      <ul className="mx-auto flex max-w-5xl flex-col gap-6 md:flex-row md:flex-wrap md:justify-center md:gap-8">
        {entries.map(({ primary }) => (
          <li key={primary.slug} className="w-full md:w-[min(100%,22rem)]">
            <article className="flex h-full flex-col rounded-xl border border-[#33353F] bg-[#181818] p-6">
              <time
                dateTime={primary.date}
                className="mb-3 text-sm text-[#ADB7BE]"
              >
                {formatPostDate(primary.date, primary.locale)}
              </time>
              <h3 className="mb-2 text-xl font-semibold text-white">
                <Link
                  href={getPostHref(primary)}
                  className="hover:text-yellow-500"
                >
                  {primary.title}
                </Link>
              </h3>
              <p className="mb-4 flex-1 text-[#ADB7BE]">{primary.description}</p>
              <ul className="flex flex-wrap gap-2">
                {primary.tags.map((tag) => (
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
            </article>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-center">
        <Link
          href="/blog"
          className="text-yellow-500 hover:text-yellow-400"
        >
          View all posts
        </Link>
      </p>
    </section>
  );
}
