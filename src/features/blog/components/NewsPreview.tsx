"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import Media from "@/components/ui/Media";
import PostSummary from "./PostSummary";
import { posts } from "@/features/blog/data";
import "@/features/blog/components/NewsPreview.css";

const picks = [posts[1], posts[2]];

/** Article list. On a mouse, a tilted picture follows the pointer over the hovered row. */
export default function NewsPreview() {
  const float = useRef<HTMLDivElement>(null);
  const move = useRef<{ x: (v: number) => void; y: (v: number) => void; r: (v: number) => void }>(null);
  const [active, setActive] = useState<number | null>(null);

  const router = useRouter();
  const [leaving, setLeaving] = useState(false);
  const timer = useRef<number>(undefined);

  // The home page stays mounted (hidden) after navigating, so reset on the way out.
  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
      setLeaving(false);
      setActive(null);
    },
    [],
  );

  // Fade to black, leaving only the hover picture, then open the article.
  const open = (e: React.MouseEvent, href: string) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || active === null) return;
    if (prefersReducedMotion()) return;
    e.preventDefault();
    setLeaving(true);
    timer.current = window.setTimeout(() => router.push(href), 650);
  };

  const follow = (e: React.PointerEvent, i: number) => {
    const el = float.current;
    if (!el || e.pointerType !== "mouse") return;
    if (!move.current) {
      gsap.set(el, { xPercent: -50, yPercent: -50, x: e.clientX, y: e.clientY });
      move.current = {
        x: gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" }),
        y: gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" }),
        r: gsap.quickTo(el, "rotation", { duration: 0.6, ease: "power3" }),
      };
    }
    move.current.x(e.clientX);
    move.current.y(e.clientY);
    move.current.r(gsap.utils.clamp(-7, 7, (i % 2 ? 2 : -3) + e.movementX * 0.35));
    if (active !== i) setActive(i);
  };

  return (
    <section aria-labelledby="news-title" className="container np">
      <div className="np-head">
        <h2 id="news-title" className="h-lg np-title">
          <span data-split>Featured</span>
          <span data-split>news</span>
        </h2>
        <Link href="/blog" className="mono np-all" data-cursor="Blog">[ News overview ]</Link>
      </div>

      <ul className="np-list" onPointerLeave={() => !leaving && setActive(null)}>
        {picks.map((p, i) => (
          <li key={p.slug} className="line-top" data-reveal>
            <Link href={`/blog/${p.slug}`} className="np-row" data-cursor-tone="hidden" onPointerMove={(e) => follow(e, i)} onClick={(e) => open(e, `/blog/${p.slug}`)}>
              <PostSummary post={p} classes={{ meta: "np-meta", title: "np-name", text: "np-text" }} />
              <Media tone={p.tone} ratio="4/3" sizes="100vw" sx={{ display: { md: "none" } }} />
            </Link>
          </li>
        ))}
        <li className="line-top" />
      </ul>

      <div className="np-veil" data-on={leaving} aria-hidden="true" />

      <div ref={float} className="np-float" data-on={active !== null} aria-hidden="true">
        <div className="np-pic">
          {picks.map((p, i) => (
            <Media key={p.slug} tone={p.tone} sizes="420px" sx={{ position: "absolute", inset: 0, height: "100%", opacity: active === i ? 1 : 0 }} />
          ))}
          <span className="mono">Read<br />post</span>
        </div>
      </div>

    </section>
  );
}
