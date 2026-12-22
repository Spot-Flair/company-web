import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageFrame from "@/components/layout/PageFrame";
import ArticleBody from "@/features/blog/components/ArticleBody";
import ArticleHeader from "@/features/blog/components/ArticleHeader";
import AuthorCard from "@/features/blog/components/AuthorCard";
import Comments from "@/features/blog/components/Comments";
import MoreOnTopic from "@/features/blog/components/MoreOnTopic";
import PostNav from "@/features/blog/components/PostNav";
import { articles } from "@/features/blog/articles";
import { posts, publishedDate } from "@/features/blog/data";
import { findBySlug } from "@/lib/collection";
import "@/features/blog/components/Article.css";
import JsonLd from "@/components/seo/JsonLd";
import { cropped, tonePhotos } from "@/data/media";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { publisher } from "@/lib/structured-data";

// Every article is prebuilt and reads its slug at the top, so it opts out of the instant-navigation check.
export const instant = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = findBySlug(posts, slug)?.item;
  if (!post) return {};
  return pageMetadata({ title: post.title, description: post.excerpt, path: `/blog/${post.slug}`, published: publishedDate(post), photo: tonePhotos[post.tone] });
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const found = findBySlug(posts, slug);
  if (!found) notFound();
  const { item: post, prev, next, at } = found;
  const more = [1, 2, 3, 4].map(at).filter((p) => p.slug !== slug);

  return (
    <>
      <JsonLd
        data={{
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: publishedDate(post),
          image: [[1200, 675], [1200, 900], [1200, 1200]].map(([w, h]) => cropped(tonePhotos[post.tone], w, h)),
          url: absoluteUrl(`/blog/${post.slug}`),
          keywords: post.tags.join(", "),
          mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
          author: { "@type": "Organization", name: post.author, url: absoluteUrl("/team") },
          publisher,
        }}
      />
      <article className="art">
        <ArticleHeader post={post} />
        <div className="art-col">
          <ArticleBody intro={post.excerpt} article={articles[post.slug]} />
          <AuthorCard name={post.author} />
          <PostNav prev={prev} next={next} />
          <Comments />
        </div>
        <MoreOnTopic items={more} />
      </article>
      <PageFrame cta="gallery" />
    </>
  );
}
