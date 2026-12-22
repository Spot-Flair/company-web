import type { Metadata } from "next";
import PageFrame from "@/components/layout/PageFrame";
import BlogHeader from "@/features/blog/components/BlogHeader";
import Journal from "@/features/blog/components/Journal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Software development blog",
  description: "Practical notes from the SpotFlair team on web development, design, mobile, cloud, data and AI.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <BlogHeader />
      <Journal />
      <PageFrame cta="gallery" />
    </>
  );
}
