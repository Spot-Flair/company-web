import { getPosts } from "@/features/blog/posts";
import NewsPreview from "./NewsPreview";

/** The two posts featured on the home and about pages. */
export default async function LatestNews() {
  const posts = await getPosts();
  // Skip the newest (it leads the blog page) once there are enough posts to fill both rows.
  const picks = posts.length > 2 ? posts.slice(1, 3) : posts;
  return picks.length ? <NewsPreview picks={picks} /> : null;
}
