"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import Media from "@/components/ui/Media";
import PostSummary from "./PostSummary";
import type { Post } from "@/features/blog/data";
import "@/features/blog/components/NewsPreview.css";

/** Article list. On a mouse, a tilted picture follows the pointer over the hovered row. */
export default function NewsPreview({ picks }: { picks: Post[] }) {
  const float = useRef<HTMLDivElement>(null);
  const move = useRef<Record<"x" | "y" | "r", gsap.QuickToFunc> | null>(null);
  const [active, setActive] = useState<number | null>(null);

  const router = useRouter();
  const [leaving, setLeaving] = useState(false);
  const timer = useRef<number>(undefined);

  // The followers are created once; pointer events only feed them new values.
  useGSAP(() => {
    const el = float.current;
    if (!el) return;
    gsap.set(el, { xPercent: -50, yPercent: -50 });
    move.current = {
      x: gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" }),
      y: gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" }),
      r: gsap.quickTo(el, "rotation", { duration: 0.6, ease: "power3" }),
    };
    return () => (move.current = null);
  });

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
    const to = move.current;
    if (!to || e.pointerType !== "mouse") return;
    // Start at the pointer (not from a corner) when the picture first appears.
    const from = active === null;
    to.x(e.clientX, from ? e.clientX : undefined);
    to.y(e.clientY, from ? e.clientY : undefined);
    to.r(gsap.utils.clamp(-7, 7, (i % 2 ? 2 : -3) + e.movementX * 0.35));
    if (active !== i) setActive(i);
  };

  return (
    <section aria-labelledby="news-title" className="container np">
      <div className="np-head">
        <h2 id="news-title" className="h-lg np-title">
          <span data-split>Featured</span>{" "}
          <span data-split>news</span>
        </h2>
        <Link href="/blog" className="mono np-all" data-cursor="Blog">[ News overview ]</Link>
      </div>

      <ul className="np-list" onPointerLeave={() => !leaving && setActive(null)}>
        {picks.map((p, i) => (
          <li key={p.slug} className="line-top" data-reveal>
            <Link href={`/blog/${p.slug}`} className="np-row" data-cursor-tone="hidden" onPointerMove={(e) => follow(e, i)} onClick={(e) => open(e, `/blog/${p.slug}`)}>
              <PostSummary post={p} classes={{ meta: "np-meta", title: "np-name", text: "np-text" }} />
              <Media tone={p.tone} src={p.cover} ratio="4/3" sizes="100vw" sx={{ display: { md: "none" } }} />
            </Link>
          </li>
        ))}
        <li className="line-top" />
      </ul>

      <div className="np-veil" data-on={leaving} aria-hidden="true" />

      <div ref={float} className="np-float" data-on={active !== null} aria-hidden="true">
        <div className="np-pic">
          {picks.map((p, i) => (
            <Media key={p.slug} tone={p.tone} src={p.cover} sizes="420px" sx={{ position: "absolute", inset: 0, height: "100%", opacity: active === i ? 1 : 0 }} />
          ))}
          <span className="mono">Read<br />post</span>
        </div>
      </div>

    </section>
  );
}
