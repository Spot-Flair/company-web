import Link from "next/link";
import { ArrowLeft, ArrowRight } from "@/components/ui/Icons";
import type { Post } from "@/features/blog/data";
import "./Article.css";

export default function PostNav({ prev, next }: { prev: Post; next: Post }) {
  return (
    <nav className="art-nav" aria-label="More posts">
      <Link href={`/blog/${prev.slug}`}>
        <span className="mono muted">
          <ArrowLeft /> Prev
        </span>
        <strong>{prev.title}</strong>
      </Link>
      <Link href={`/blog/${next.slug}`}>
        <span className="mono muted">
          Next <ArrowRight />
        </span>
        <strong>{next.title}</strong>
      </Link>
    </nav>
  );
}
