"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Media from "@/components/ui/Media";
import CardCaption from "@/components/ui/CardCaption";
import Pagination from "@/features/blog/components/Pagination";
import type { Post } from "@/features/blog/data";
import "@/features/blog/components/CreativeGrid.css";

const PER_PAGE = 6;
const ratios = ["3/2", "1/1", "16/9", "3/4", "3/2", "2/3"];

/** "Blog creative": staggered card grid. */
export default function CreativeGrid({ posts }: { posts: Post[] }) {
  const rest = posts.slice(1);
  const [page, setPage] = useState(0);
  const top = useRef<HTMLDivElement>(null);
  const pages = Math.ceil(rest.length / PER_PAGE);

  return (
    <div ref={top} className="container cg">
      <ul key={page}>
        {rest.slice(page * PER_PAGE, (page + 1) * PER_PAGE).map((p, i) => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}`} data-cursor="Read post">
              <p className="mono muted">{p.date}</p>
              <Media tone={p.tone} src={p.cover} ratio={ratios[i % ratios.length]} sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 30vw" />
              <CardCaption as="h2" className="cg-cap" title={p.title} tags={p.tags} />
            </Link>
          </li>
        ))}
      </ul>
      <Pagination
        page={page}
        pages={pages}
        onPage={(p) => {
          setPage(p);
          top.current?.scrollIntoView({ behavior: "smooth" });
        }}
      />
    </div>
  );
}
