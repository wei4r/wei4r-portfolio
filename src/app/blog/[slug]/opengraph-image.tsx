import { getDefaultPost } from "@/lib/posts";
import { ogContentType, ogSize, renderPostOgImage } from "@/lib/og";

export const runtime = "edge";
export const alt = "Blog post preview";
export const size = ogSize;
export const contentType = ogContentType;

export default async function OpenGraphImage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getDefaultPost(params.slug);
  return renderPostOgImage(
    post ?? {
      title: "Blog",
      description: "Posts from wei4r",
      date: new Date().toISOString(),
      locale: "en",
    }
  );
}
