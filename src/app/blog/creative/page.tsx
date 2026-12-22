import type { Metadata } from "next";
import PageFrame from "@/components/layout/PageFrame";
import BlogHeader from "@/features/blog/components/BlogHeader";
import CreativeGrid from "@/features/blog/components/CreativeGrid";
import FeaturedPost from "@/features/blog/components/FeaturedPost";
import { getPosts } from "@/features/blog/posts";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description: "Practical notes from the SpotFlair team on web development, design, mobile, cloud, data and AI.",
  path: "/blog",
});

export default async function CreativeBlogPage() {
  const posts = await getPosts();

  return (
    <>
      {posts.length > 0 && <FeaturedPost post={posts[0]} />}
      {posts.length > 0 ? <CreativeGrid posts={posts} /> : <BlogHeader />}
      <PageFrame />
    </>
  );
}
