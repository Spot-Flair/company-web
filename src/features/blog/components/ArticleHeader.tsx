import Breadcrumb from "@/components/ui/Breadcrumb";
import Media from "@/components/ui/Media";
import { altFor, tonePhotos } from "@/data/media";
import { readTime, type Post } from "@/features/blog/data";
import "./Article.css";

export default function ArticleHeader({ post }: { post: Post }) {
  return (
    <header className="container art-top">
      <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }]} current={post.title} />
      <div className="art-title">
        <p className="mono muted">{[...post.categories, ...post.tags].join(", ")}</p>
        <h1 data-split>{post.title}</h1>
        <p className="mono muted">{post.date} / {readTime(post)} read</p>
      </div>
      <Media tone={post.tone} alt={altFor(tonePhotos[post.tone])} ratio="23/10" eager sizes="100vw" data-reveal sx={{ "@media (max-width:767px)": { aspectRatio: "4/3" } }} />
    </header>
  );
}
