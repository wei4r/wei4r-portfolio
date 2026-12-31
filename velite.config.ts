import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import { defineCollection, defineConfig, s } from "velite";
import remarkHighlight from "./src/lib/remark-highlight";

const RESERVED_SLUGS = new Set(["tags", "rss.xml"]);
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function parsePostPath(filePath: string): { slug: string; locale: "en" | "zh-TW" } {
  const base = filePath.split("/").pop() ?? filePath;
  if (base.endsWith(".zh-TW")) {
    return { slug: base.slice(0, -".zh-TW".length), locale: "zh-TW" };
  }
  if (base.endsWith(".en")) {
    return { slug: base.slice(0, -".en".length), locale: "en" };
  }
  return { slug: base, locale: "en" };
}

const posts = defineCollection({
  name: "Post",
  pattern: "blog/*.{md,mdx}",
  schema: s
    .object({
      title: s.string().max(120),
      description: s.string().max(300),
      date: s.isodate(),
      tags: s.array(s.string()).min(1),
      cover: s.string().optional(),
      originalUrl: s.string().url().optional(),
      draft: s.boolean().default(false),
      metadata: s.metadata(),
      excerpt: s.excerpt(),
      toc: s.toc({ minDepth: 2, maxDepth: 3 }),
      body: s.mdx(),
      path: s.path(),
    })
    .transform((data) => {
      const { slug, locale } = parsePostPath(data.path);
      if (!SLUG_PATTERN.test(slug)) {
        throw new Error(
          `Invalid blog slug "${slug}" from ${data.path}. Use lowercase letters, numbers, and hyphens.`
        );
      }
      if (RESERVED_SLUGS.has(slug)) {
        throw new Error(`Reserved blog slug "${slug}" from ${data.path}.`);
      }
      const permalink = `/blog/${slug}`;
      return {
        ...data,
        slug,
        locale,
        permalink,
      };
    }),
});

export default defineConfig({
  root: "content",
  strict: true,
  output: {
    data: ".velite",
    assets: "public/static",
    base: "/static/",
    clean: true,
  },
  collections: { posts },
  mdx: {
    remarkPlugins: [remarkHighlight],
    rehypePlugins: [
      rehypeSlug,
      [
        rehypePrettyCode,
        {
          theme: "github-dark",
          keepBackground: true,
        },
      ],
    ],
  },
  prepare: ({ posts: items }) => {
    const seen = new Set<string>();
    for (const post of items) {
      const key = `${post.slug}:${post.locale}`;
      if (seen.has(key)) {
        throw new Error(`Duplicate blog post for ${key}.`);
      }
      seen.add(key);
    }
  },
});
