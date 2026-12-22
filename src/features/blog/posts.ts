import { cacheLife, cacheTag } from "next/cache";
import { tonePhotos } from "@/data/media";
import { sanity } from "@/sanity/client";
import type { FullPost, Post } from "./data";
import type { Block } from "./portable";

type Row = Omit<Post, "date" | "minutes" | "categories" | "tone" | "cover"> & {
  publishedAt: string;
  cover: string | null;
  lead: string | null;
  words: number;
  body?: Block[];
};

// `publishedAt <= now()` lets writers publish early and have a post appear on its date.
const published = `_type == "post" && defined(slug.current) && publishedAt <= now()`;

const fields = `
  "slug": slug.current,
  title,
  excerpt,
  publishedAt,
  "author": coalesce(author, "SpotFlair team"),
  "topic": coalesce(topic, "Development"),
  "tags": coalesce(tags, []),
  "cover": cover.asset->url,
  "coverAlt": coalesce(cover.alt, title),
  lead,
  "words": count(string::split(pt::text(body), " "))
`;

const figure = `{ ..., "src": asset->url }`;
const body = `"body": body[]{
  ...,
  _type == "figure" => ${figure},
  _type == "imagePair" => { ..., left ${figure}, right ${figure} }
}`;

const sized = (url: string) => `${url}?w=1920&auto=format`;

const formatDate = (iso: string) => {
  const date = new Date(iso);
  const part = (options: Intl.DateTimeFormatOptions) => date.toLocaleDateString("en-GB", { ...options, timeZone: "UTC" });
  return `${part({ day: "2-digit" })} ${part({ month: "long" })}, ${part({ year: "numeric" })}`;
};

const toPost = ({ slug, title, excerpt, author, topic, tags, coverAlt, publishedAt, cover, words }: Row): Post => ({
  slug,
  title,
  excerpt,
  author,
  topic,
  tags,
  coverAlt,
  date: formatDate(publishedAt),
  minutes: Math.max(1, Math.round(words / 200)),
  categories: ["Blog", "Tech"],
  tone: "ink",
  cover: cover ? sized(cover) : tonePhotos.ink,
});

/**
 * All posts, newest first. Cached and refreshed about once a minute, so a post published
 * in Sanity appears without redeploying.
 */
export async function getPosts(): Promise<Post[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts");

  const rows = await sanity.fetch<Row[]>(`*[${published}] | order(publishedAt desc) {${fields}}`);
  return rows.map(toPost);
}

/** One post with its text, or null if there is no such post. */
export async function getPost(slug: string): Promise<FullPost | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts", `post:${slug}`);

  const row = await sanity.fetch<Row | null>(`*[${published} && slug.current == $slug][0] {${fields}, ${body}}`, { slug });
  return row && { ...toPost(row), lead: row.lead ?? "", body: (row.body ?? []).map(withSizes) };
}

type Figure = { src?: string };

/** Asks Sanity's image CDN for a sensible size instead of the original upload. */
function withSizes(block: Block): Block {
  const fix = (f: Figure) => ({ ...f, src: f.src && sized(f.src) });
  if (block._type === "figure") return { ...block, ...fix(block as Figure) };
  if (block._type === "imagePair") {
    const pair = block as Block & { left: Figure; right: Figure };
    return { ...pair, left: fix(pair.left), right: fix(pair.right) };
  }
  return block;
}
