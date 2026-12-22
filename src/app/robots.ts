import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

/** Open to search engines and AI crawlers alike. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: absoluteUrl("/sitemap.xml") };
}
