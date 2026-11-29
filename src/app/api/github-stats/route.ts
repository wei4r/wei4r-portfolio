import { NextResponse } from "next/server";

export const revalidate = 3600;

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

async function commitsInRepoSince(repoName: string, since: string): Promise<number> {
  const url = `https://api.github.com/repos/wei4r/${encodeURIComponent(repoName)}/commits?since=${encodeURIComponent(since)}&per_page=1`;
  const response = await fetch(url, {
    headers: githubHeaders(),
    next: { revalidate: 3600 },
  });
  if (!response.ok) {
    return 0;
  }

  const link = response.headers.get("link");
  if (link) {
    const match = link.match(/[?&]page=(\d+)>;\s*rel="last"/);
    if (match) {
      return parseInt(match[1], 10);
    }
  }

  const body: unknown = await response.json();
  return Array.isArray(body) && body.length > 0 ? 1 : 0;
}

export async function GET() {
  try {
    const reposResponse = await fetch("https://api.github.com/users/wei4r/repos?per_page=100", {
      headers: githubHeaders(),
      next: { revalidate: 3600 },
    });
    if (!reposResponse.ok) {
      return NextResponse.json({ commits: 0 });
    }

    const repos: unknown = await reposResponse.json();
    if (!Array.isArray(repos)) {
      return NextResponse.json({ commits: 0 });
    }

    const since = oneWeekAgoIso();
    const counts = await Promise.all(
      repos
        .filter((repo): repo is GitHubRepo => {
          return typeof repo === "object" && repo !== null && typeof (repo as GitHubRepo).name === "string";
        })
        .map((repo) => commitsInRepoSince(repo.name, since))
    );

    const commits = counts.reduce((sum, count) => sum + count, 0);
    return NextResponse.json({ commits });
  } catch (error) {
    console.error("Error fetching commits this week:", error);
    return NextResponse.json({ commits: 0 });
  }
}
