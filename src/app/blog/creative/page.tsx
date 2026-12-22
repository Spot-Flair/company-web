import type { Metadata } from "next";
import PageFrame from "@/components/layout/PageFrame";
import CreativeGrid from "@/features/blog/components/CreativeGrid";
import FeaturedPost from "@/features/blog/components/FeaturedPost";
import { posts } from "@/features/blog/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description: "Practical notes from the SpotFlair team on web development, design, mobile, cloud, data and AI.",
  path: "/blog",
});

export default function CreativeBlogPage() {
  return (
    <>
      <FeaturedPost post={posts[0]} />
      <CreativeGrid />
      <PageFrame />
    </>
  );
}
