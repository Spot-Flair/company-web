import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Media from "@/components/ui/Media";
import ScrollHint from "@/components/ui/ScrollHint";
import { readTime, type Post } from "@/features/blog/data";
import "./FeaturedPost.css";

/** Full-screen hero for one article. */
export default function FeaturedPost({ post }: { post: Post }) {
  return (
    <section className="ch">
      <Media tone={post.tone} src={post.cover} sizes="100vw" eager data-parallax="0.08" sx={{ position: "absolute", inset: "-8% 0", height: "116%", zIndex: -2 }} />
      <div className="ch-shade" />
      <div className="container ch-crumb">
        <Breadcrumb current="Blog" />
      </div>
      <div className="container ch-body">
        <Link href={`/blog/${post.slug}`} data-cursor="Read post">
          <span className="mono">[ Featured ]</span>
          <h1 data-split>{post.title}</h1>
          <p data-reveal>{post.excerpt}</p>
        </Link>
        <div className="mono ch-facts" data-reveal="fade">
          <span>{post.date}</span>
          <span>{readTime(post)} read</span>
          <span className="ch-tags">{post.tags.map((t) => <span key={t}>{t}</span>)}</span>
          <ScrollHint className="ch-scroll" />
        </div>
      </div>
    </section>
  );
}
