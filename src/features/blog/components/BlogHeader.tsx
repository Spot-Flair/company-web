import Breadcrumb from "@/components/ui/Breadcrumb";
import { getPosts } from "@/features/blog/posts";
import "./BlogHeader.css";

export default async function BlogHeader() {
  const posts = await getPosts();
  const tags = [...new Set(posts.flatMap((p) => p.tags))].slice(0, 9);

  return (
    <header className="container jh">
      <Breadcrumb current="Blog" />
      <div className="jh-row">
        <div>
          <h1>
            <span data-split>Journal</span>
            <sup>({posts.length})</sup>
          </h1>
          <p data-reveal>
            Read what we are learning, practical notes on building software <span>written for founders and teams shipping their own products.</span>
          </p>
        </div>
        <ul className="mono muted" data-reveal="fade">
          {tags.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
    </header>
  );
}
