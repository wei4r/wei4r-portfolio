import { ImageResponse } from "next/server";
import { formatPostDate, type Post } from "@/lib/posts";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

type OgPost = Pick<Post, "title" | "description" | "date" | "locale">;

function isFontBuffer(buffer: ArrayBuffer): boolean {
  const bytes = new Uint8Array(buffer);
  if (bytes.length < 4) {
    return false;
  }
  const signature = String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3]);
  return (
    signature === "OTTO" ||
    signature === "wOFF" ||
    signature === "wOF2" ||
    (bytes[0] === 0x00 && bytes[1] === 0x01 && bytes[2] === 0x00 && bytes[3] === 0x00)
  );
}

async function loadGoogleFont(family: string, text: string): Promise<ArrayBuffer | null> {
  try {
    const cssResponse = await fetch(
      `https://fonts.googleapis.com/css2?family=${encodeURIComponent(
        family
      )}:wght@700&text=${encodeURIComponent(text)}`,
      {
        headers: {
          // Request TrueType so ImageResponse can parse the file.
          "User-Agent": "Mozilla/5.0",
        },
      }
    );
    if (!cssResponse.ok) {
      return null;
    }
    const css = await cssResponse.text();
    const match = css.match(/src: url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/);
    if (!match?.[1]) {
      return null;
    }
    const fontResponse = await fetch(match[1]);
    if (!fontResponse.ok) {
      return null;
    }
    const buffer = await fontResponse.arrayBuffer();
    return isFontBuffer(buffer) ? buffer : null;
  } catch {
    return null;
  }
}

function OgMarkup({ post }: { post: OgPost }) {
  return (
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#050912",
        color: "white",
        padding: "72px",
        fontFamily: "Noto Sans TC, Noto Sans, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 36,
          color: "#eab308",
          fontWeight: 700,
        }}
      >
        wei4r
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1.2,
          }}
        >
          {post.title}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 28,
            color: "#ADB7BE",
          }}
        >
          {post.description}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 24,
          color: "#ADB7BE",
        }}
      >
        <span>{formatPostDate(post.date, post.locale)}</span>
        <span>{post.locale === "zh-TW" ? "繁體中文" : "English"}</span>
      </div>
    </div>
  );
}

export async function renderPostOgImage(post: OgPost) {
  const fontText = `${post.title}${post.description}wei4r blog English繁體中文${formatPostDate(
    post.date,
    post.locale
  )}`;
  const [latinFont, tcFont] = await Promise.all([
    loadGoogleFont("Noto Sans", fontText),
    loadGoogleFont("Noto Sans TC", fontText),
  ]);

  const fonts = [
    latinFont
      ? { name: "Noto Sans", data: latinFont, style: "normal" as const, weight: 700 as const }
      : null,
    tcFont
      ? { name: "Noto Sans TC", data: tcFont, style: "normal" as const, weight: 700 as const }
      : null,
  ].filter((font): font is NonNullable<typeof font> => font !== null);

  try {
    return new ImageResponse(<OgMarkup post={post} />, {
      ...ogSize,
      fonts: fonts.length > 0 ? fonts : undefined,
    });
  } catch {
    return new ImageResponse(<OgMarkup post={post} />, ogSize);
  }
}
