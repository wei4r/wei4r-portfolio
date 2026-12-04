import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const SUCCESS_CACHE_CONTROL = "public, s-maxage=3600, stale-while-revalidate=3600";

interface LeetCodeRankingResponse {
  data?: {
    userContestRanking?: { rating?: unknown } | null;
  } | null;
  errors?: unknown[];
}

function ratingJson(rating: number | null, cacheable: boolean) {
  return NextResponse.json(
    { rating },
    {
      headers: {
        "Cache-Control": cacheable ? SUCCESS_CACHE_CONTROL : "no-store",
      },
    }
  );
}

export async function GET() {
  try {
    const response = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com",
        Origin: "https://leetcode.com",
        "User-Agent": "wei4r-portfolio",
      },
      body: JSON.stringify({
        query: 'query { userContestRanking(username: "hankwei0215") { rating } }',
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("LeetCode contest request failed:", response.status);
      return ratingJson(null, false);
    }

    const body = (await response.json()) as LeetCodeRankingResponse;
    if (!body.data || (Array.isArray(body.errors) && body.errors.length > 0)) {
      console.error("LeetCode contest payload was not usable");
      return ratingJson(null, false);
    }

    const ranking = body.data.userContestRanking;
    if (ranking == null) {
      return ratingJson(null, true);
    }

    const rating = ranking.rating;
    if (typeof rating !== "number" || !Number.isFinite(rating)) {
      console.error("LeetCode contest rating was not a number");
      return ratingJson(null, false);
    }

    return ratingJson(Math.round(rating), true);
  } catch (error) {
    console.error("Error fetching LeetCode contest rating:", error);
    return ratingJson(null, false);
  }
}
