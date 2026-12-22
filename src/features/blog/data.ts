import type { Tone } from "@/data/media";
import type { Block } from "./portable";

/** What lists and cards need to know about a post. */
export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  minutes: number;
  categories: string[];
  tags: string[];
  tone: Tone;
  topic: string;
  /** Cover picture and what it shows. */
  cover: string;
  coverAlt: string;
};

/** A post with its full text, for the article page. */
export type FullPost = Post & {
  /** Muted sentence that follows the excerpt at the top of the article. */
  lead: string;
  body: Block[];
};

/** ISO form (YYYY-MM-DD) of a post's date, for search engines. */
export const publishedDate = (post: Pick<Post, "date">) => new Date(`${post.date.replace(",", "")} UTC`).toISOString().slice(0, 10);

export const readTime = (post: Post) => `${post.minutes} ${post.minutes === 1 ? "min" : "mins"}`;
