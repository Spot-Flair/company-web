import type { MetadataRoute } from "next";
import { publishedDate } from "@/features/blog/data";
import { getPosts } from "@/features/blog/posts";
import { works } from "@/features/works/data";
import { absoluteUrl } from "@/lib/seo";

const pages = ["/", "/about", "/services", "/works", "/blog", "/team", "/pricing", "/faq", "/contact"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();

  return [
    ...pages.map((path) => ({ url: absoluteUrl(path) })),
    ...works.map((w) => ({ url: absoluteUrl(`/works/${w.slug}`) })),
    ...posts.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}`), lastModified: publishedDate(p) })),
  ];
}
