import HomePage from "./components/HomePage";
import LatestPostsSection from "./components/LatestPostsSection";
import { getIndexEntries } from "@/lib/posts";

export default function Home() {
  const latestPosts = getIndexEntries().slice(0, 3);

  return (
    <HomePage
      latestPosts={
        latestPosts.length > 0 ? (
          <LatestPostsSection entries={latestPosts} />
        ) : null
      }
    />
  );
}
