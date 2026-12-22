"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Media from "@/components/ui/Media";
import Pagination from "@/features/blog/components/Pagination";
import { ArrowUpRight } from "@/components/ui/Icons";
import { readTime, type Post } from "@/features/blog/data";
import { site } from "@/data/site";
import PostSummary from "./PostSummary";
import ExternalLink from "@/components/ui/ExternalLink";
import { pad2 } from "@/lib/format";
import "@/features/blog/components/Journal.css";

const PER_PAGE = 5;
/** "Blog standard": featured card and article rows beside a searchable sidebar. */
export default function Journal({ posts }: { posts: Post[] }) {
  const [featured, ...rest] = posts;
  const topics = [...new Set(posts.map((p) => p.topic))].map((name) => ({ name, count: posts.filter((p) => p.topic === name).length }));
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("");
  const [page, setPage] = useState(0);
  const list = useRef<HTMLDivElement>(null);

  const filtering = Boolean(query.trim() || topic);
  const matches = (filtering ? posts : rest).filter(
    (p) => (!topic || p.topic === topic) && `${p.title} ${p.excerpt} ${p.tags.join(" ")}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const pages = Math.max(1, Math.ceil(matches.length / PER_PAGE));
  const shown = matches.slice(page * PER_PAGE, (page + 1) * PER_PAGE);

  const go = (p: number) => {
    setPage(p);
    list.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="container jr">
      <div ref={list} className="jr-main">
        {!filtering && page === 0 && featured && (
          <Link href={`/blog/${featured.slug}`} className="jr-feature" data-cursor="Read post">
            <Media tone={featured.tone} src={featured.cover} sizes="(max-width: 1023px) 100vw, 65vw" sx={{ position: "absolute", inset: 0, height: "100%" }} />
            <div className="jr-over">
              <div>
                <h2>{featured.title}</h2>
                <p>{featured.excerpt}</p>
              </div>
              <div className="mono jr-facts">
                <span>{featured.date}</span>
                <span>{readTime(featured)} read</span>
                <span className="jr-tags">{featured.tags.map((t) => <span key={t}>{t}</span>)}</span>
              </div>
            </div>
          </Link>
        )}

        <ul className="jr-list" key={`${page}-${topic}`}>
          {shown.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="jr-row" data-cursor="Read post">
                <PostSummary post={p} classes={{ meta: "jr-meta", title: "jr-title", text: "jr-text" }} />
              </Link>
            </li>
          ))}
        </ul>
        {matches.length === 0 && (filtering || !featured) && (
          <p className="muted" role="status">{filtering ? "No articles match your search." : "New articles are coming soon."}</p>
        )}
        <Pagination page={page} pages={pages} onPage={go} />
      </div>

      <aside aria-label="Blog sidebar" className="jr-side">
        <input type="search" placeholder="Search" aria-label="Search articles" value={query} onChange={(e) => { setQuery(e.target.value); setPage(0); }} />

        <div>
          <p className="mono muted">/ Discover</p>
          <ul className="jr-topics">
            {topics.map((t) => (
              <li key={t.name}>
                <button type="button" aria-pressed={topic === t.name} onClick={() => { setTopic(topic === t.name ? "" : t.name); setPage(0); }}>
                  {t.name} <span className="mono muted">[{pad2(t.count)}]</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mono muted">/ Latest posts</p>
          <ul className="jr-latest">
            {rest.slice(0, 3).map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} data-cursor="Read post">
                  <Media tone={p.tone} src={p.cover} ratio="1/1" sizes="120px" />
                  <span>
                    <span className="mono muted">{p.topic}</span>
                    <b>{p.title}</b>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <Link href="/contact" className="jr-promo" data-cursor="Let's talk">
          <Media tone="crimson" ratio="1/1" sizes="380px" />
          <span className="mono">SpotFlair</span>
          <b>Have a product in mind? Let&apos;s build it.</b>
        </Link>

        <div>
          <p className="mono muted">/ About</p>
          <p className="jr-about">Notes from our team on building software, <span className="muted">with practical advice you can use on your own product.</span></p>
        </div>

        <div>
          <p className="mono muted">/ Ecosystem</p>
          <ul className="jr-links">
            {site.socials.map((s) => (
              <li key={s.label}><ExternalLink href={s.href}>{s.label} <ArrowUpRight /></ExternalLink></li>
            ))}
          </ul>
        </div>
      </aside>

    </div>
  );
}
