import { getDefaultPost } from "@/lib/posts";
import { renderPostOgImage } from "@/lib/og";

export const runtime = "edge";

export async function GET(
  _request: Request,
  { params }: { params: { slug: string } }
) {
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
