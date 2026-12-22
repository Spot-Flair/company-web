import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageFrame from "@/components/layout/PageFrame";
import ArticleBody from "@/features/blog/components/ArticleBody";
import ArticleHeader from "@/features/blog/components/ArticleHeader";
import AuthorCard from "@/features/blog/components/AuthorCard";
import Comments from "@/features/blog/components/Comments";
import MoreOnTopic from "@/features/blog/components/MoreOnTopic";
import PostNav from "@/features/blog/components/PostNav";
import { publishedDate } from "@/features/blog/data";
import { getPost, getPosts } from "@/features/blog/posts";
import { findBySlug } from "@/lib/collection";
import "@/features/blog/components/Article.css";
import JsonLd from "@/components/seo/JsonLd";
import { cropped } from "@/data/media";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { publisher } from "@/lib/structured-data";

// Articles are prebuilt (new ones on first visit) and read their slug at the top, so this opts out of the instant-navigation check.
export const instant = false;

export async function generateStaticParams() {
  const posts = await getPosts();
  // Cache Components needs at least one entry; with no posts yet, this one renders "not found".
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "coming-soon" }];
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return pageMetadata({ title: post.title, description: post.excerpt, path: `/blog/${post.slug}`, published: publishedDate(post), photo: post.cover });
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const [post, posts] = await Promise.all([getPost(slug), getPosts()]);
  const around = findBySlug(posts, slug);
  if (!post || !around) notFound();
  const { prev, next, at } = around;
  // With only a few posts the wrap-around repeats, so keep each one once.
  const more = [...new Set([1, 2, 3, 4].map(at))].filter((p) => p.slug !== slug);

  return (
    <>
      <JsonLd
        data={{
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: publishedDate(post),
          image: [[1200, 675], [1200, 900], [1200, 1200]].map(([w, h]) => cropped(post.cover, w, h)),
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
          <ArticleBody intro={post.excerpt} lead={post.lead} body={post.body} />
          <AuthorCard name={post.author} />
          {posts.length > 1 && <PostNav prev={prev} next={next} />}
          <Comments />
        </div>
        {more.length > 0 && <MoreOnTopic items={more} />}
      </article>
      <PageFrame cta="gallery" />
    </>
  );
}
