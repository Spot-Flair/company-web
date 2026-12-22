"use client";

import { useRef } from "react";
import Link from "next/link";
import Media from "@/components/ui/Media";
import CardCaption from "@/components/ui/CardCaption";
import type { Post } from "@/features/blog/data";
import "@/features/blog/components/MoreOnTopic.css";

/** Sideways strip of related posts: swipe on touch, drag with a mouse. */
export default function MoreOnTopic({ items }: { items: Post[] }) {
  const drag = useRef({ x: 0, left: 0, moved: false, down: false });

  return (
    <section className="mt" aria-labelledby="mt-title">
      <div className="container mt-head">
        <h2 id="mt-title" className="h-lg" data-split style={{ fontSize: "clamp(36px,4.8vw,92px)" }}>More on topic</h2>
        <Link href="/blog" className="mono" data-cursor="Blog">[ All articles ]</Link>
      </div>
      <div
        className="mt-strip"
        onPointerDown={(e) => {
          if (e.pointerType === "mouse") drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, moved: false, down: true };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d.down || !e.buttons) return;
          if (Math.abs(e.clientX - d.x) > 5) d.moved = true;
          e.currentTarget.scrollLeft = d.left - (e.clientX - d.x);
        }}
        onPointerUp={() => (drag.current.down = false)}
        onClickCapture={(e) => {
          if (drag.current.moved) e.preventDefault();
          drag.current.moved = false;
        }}
      >
        {items.map((p, i) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="mt-card" data-cursor="Read post" data-reveal draggable={false}>
            <p className="mono muted">{p.date}</p>
            <Media tone={p.tone} src={p.cover} ratio={i % 3 === 1 ? "3/3.6" : "3/2"} sizes="(max-width: 767px) 80vw, 32vw" />
            <CardCaption className="mt-cap" title={p.title} tags={p.tags} />
          </Link>
        ))}
      </div>
    </section>
  );
}
