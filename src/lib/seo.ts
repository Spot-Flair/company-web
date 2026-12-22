import type { Metadata } from "next";
import { site } from "@/data/site";

/**
 * Public address of the site, used for canonical links, the sitemap and structured data.
 * NEXT_PUBLIC_SITE_URL overrides it, for example on a staging server.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://sortflair.com").replace(/\/$/, "");

export const absoluteUrl = (path = "/") => `${siteUrl}${path === "/" ? "" : path}`;

export const ogImage = { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}: ${site.description}` };

type Page = {
  title: string;
  description: string;
  /** Canonical path, starting with "/". */
  path: string;
  /** Set for blog posts. */
  published?: string;
};

/** Title, description, canonical link and social cards for one page. */
export function pageMetadata({ title, description, path, published }: Page): Metadata {
  const home = path === "/";
  const social = home ? title : `${title} — ${site.name}`;
  return {
    title: home ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: social,
      description,
      url: path,
      siteName: site.name,
      locale: "en_US",
      images: [ogImage],
      ...(published ? { type: "article", publishedTime: published } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title: social, description, images: [ogImage.url] },
  };
}
