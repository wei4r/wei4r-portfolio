import { NextResponse } from "next/server";

// Successes are cached at the CDN for an hour. Failures must not be: a
// route-level `revalidate` would store a rate-limit response as zero.
export const dynamic = "force-dynamic";

const SUCCESS_CACHE_CONTROL = "public, s-maxage=3600, stale-while-revalidate=3600";

interface GitHubRepo {
  name: string;
}

function githubHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "wei4r-portfolio",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

function oneWeekAgoIso(): string {
  const since = new Date();
  since.setDate(since.getDate() - 7);
  since.setMinutes(0, 0, 0);
  return since.toISOString();
}

function commitsJson(commits: number | null, cacheable: boolean) {
  return NextResponse.json(
    { commits },
    {
      headers: {
        "Cache-Control": cacheable ? SUCCESS_CACHE_CONTROL : "no-store",
      },
    }
  );
}

async function commitsInRepoSince(repoName: string, since: string): Promise<number | null> {
  const url = `https://api.github.com/repos/wei4r/${encodeURIComponent(repoName)}/commits?since=${encodeURIComponent(since)}&per_page=1`;
  const response = await fetch(url, {
    headers: githubHeaders(),
    // Only HTTP 200 responses enter the data cache. A 403/429 must be retried,
    // not remembered for an hour.
    next: { revalidate: 3600 },
  });
  if (!response.ok) {
    console.error(`GitHub commits request failed for ${repoName}: ${response.status}`);
    return null;
  }

  const link = response.headers.get("link");
  if (link) {
    const match = link.match(/[?&]page=(\d+)>;\s*rel="last"/);
    if (match) {
      return parseInt(match[1], 10);
    }
  }

  const body: unknown = await response.json();
  if (!Array.isArray(body)) {
    return null;
  }
  return body.length > 0 ? 1 : 0;
}

export async function GET() {
  try {
    const reposResponse = await fetch("https://api.github.com/users/wei4r/repos?per_page=100", {
      headers: githubHeaders(),
      next: { revalidate: 3600 },
    });
    if (!reposResponse.ok) {
      console.error("GitHub repos request failed:", reposResponse.status);
      return commitsJson(null, false);
    }

    const repos: unknown = await reposResponse.json();
    if (!Array.isArray(repos)) {
      return commitsJson(null, false);
    }

    const since = oneWeekAgoIso();
    const counts = await Promise.all(
      repos
        .filter((repo): repo is GitHubRepo => {
          return typeof repo === "object" && repo !== null && typeof (repo as GitHubRepo).name === "string";
        })
        .map((repo) => commitsInRepoSince(repo.name, since))
    );

    let commits = 0;
    for (const count of counts) {
      if (count === null) {
        return commitsJson(null, false);
      }
      commits += count;
    }

    return commitsJson(commits, true);
  } catch (error) {
    console.error("Error fetching commits this week:", error);
    return commitsJson(null, false);
  }
}
