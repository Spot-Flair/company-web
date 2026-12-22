import type { MetadataRoute } from "next";
import { posts, publishedDate } from "@/features/blog/data";
import { works } from "@/features/works/data";
import { absoluteUrl } from "@/lib/seo";

const pages = ["/", "/about", "/services", "/works", "/blog", "/team", "/pricing", "/faq", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({ url: absoluteUrl(path) })),
    ...works.map((w) => ({ url: absoluteUrl(`/works/${w.slug}`) })),
    ...posts.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}`), lastModified: publishedDate(p) })),
  ];
}
