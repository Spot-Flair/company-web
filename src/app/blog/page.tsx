import type { Metadata } from "next";
import PageFrame from "@/components/layout/PageFrame";
import BlogHeader from "@/features/blog/components/BlogHeader";
import Journal from "@/features/blog/components/Journal";
import { getPosts } from "@/features/blog/posts";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Software development blog",
  description: "Practical notes from the SpotFlair team on web development, design, mobile, cloud, data and AI.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <>
      <BlogHeader />
      <Journal posts={posts} />
      <PageFrame cta="gallery" />
    </>
  );
}
