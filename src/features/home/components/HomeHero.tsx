"use client";

import { useRef } from "react";
import Link from "next/link";
import Box from "@mui/material/Box";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import Media from "@/components/ui/Media";
import ScrollHint from "@/components/ui/ScrollHint";
import ExternalLink from "@/components/ui/ExternalLink";
import { READY_EVENT } from "@/lib/intro";
import { site } from "@/data/site";
import { heroSlides } from "@/features/home/data";

export default function HomeHero() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, (context) => {
        const hero = root.current!.querySelector<HTMLElement>(".hh")!;
        const reel = root.current!.querySelector<HTMLElement>(".hr")!;
        const slides = gsap.utils.toArray<HTMLElement>(".hr-slide", reel);

        // The reel rests small behind the title, holds there for the first part of the scroll,
        // then expands quickly into its full-width place.
        gsap.fromTo(
          reel,
          {
            y: () => -(hero.offsetHeight + reel.offsetHeight) / 2,
            scale: () => (window.innerWidth < 768 ? 0.62 : 0.366),
          },
          {
            y: 0,
            scale: 1,
            ease: "power3.in",
            scrollTrigger: { trigger: hero, start: "top top", end: "+=52%", scrub: 0.5, invalidateOnRefresh: true },
          },
        );

        // Runs later (after the intro), so it is added to the context to be reverted with it.
        const start = () => context.add(() => {
          gsap
            .timeline()
            .from(".hh-line > span", { yPercent: 110, duration: 1.2, ease: "power4.out", stagger: 0.12 })
            .from(".hr-in", { scale: 0.6, opacity: 0, duration: 1.2, ease: "power4.out" }, 0.1)
            .from(".hh-fade", { opacity: 0, y: 16, duration: 0.8, stagger: 0.05, ease: "power3.out" }, 0.6);

          // Montage: hard cuts, each shot easing in slowly.
          let current = 0;
          const next = () => context.add(() => {
            current = (current + 1) % slides.length;
            slides.forEach((el, i) => gsap.set(el, { autoAlpha: i === current ? 1 : 0 }));
            gsap.fromTo(slides[current], { scale: 1.08 }, { scale: 1, duration: 2.2, ease: "none" });
            gsap.delayedCall(2.2, next);
          });
          gsap.delayedCall(2.2, next);
        });

        if (document.documentElement.classList.contains("seen")) start();
        else window.addEventListener(READY_EVENT, start, { once: true });
        return () => {
          window.removeEventListener(READY_EVENT, start);
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      {/* No stacking context here: the title has to blend with the reel below. */}
      <Box
        component="section"
        className="hh"
        aria-label="Introduction"
        sx={{ position: "relative", height: "100svh", minHeight: 480, display: "grid", placeItems: "center", px: "var(--pad)" }}
      >
        <h1 className="h-hero" style={{ pointerEvents: "none", position: "relative", zIndex: 2, textAlign: "center", mixBlendMode: "difference", color: "var(--fg)", margin: 0 }}>
          <span className="hh-line" style={{ display: "block", overflow: "hidden", paddingBottom: "0.06em" }}><span style={{ display: "inline-block" }}>Innovative software</span></span>{" "}
          <span className="hh-line" style={{ display: "block", overflow: "hidden", paddingBottom: "0.06em" }}><span style={{ display: "inline-block" }}>development company</span></span>
        </h1>

        <Link href="/about" className="mono muted hh-fade hh-side" style={{ left: "var(--pad)" }} data-cursor="Studio">[ Studio ]</Link>
        <Link href="/works" className="mono muted hh-fade hh-side" style={{ right: "var(--pad)" }} data-cursor="Works">[ Works ]</Link>

        <Box sx={{ position: "absolute", left: "var(--pad)", right: "var(--pad)", bottom: { xs: 28, sm: "clamp(28px,3vw,56px)" }, display: "flex", flexDirection: { xs: "column", sm: "row" }, alignItems: { xs: "center", sm: "flex-end" }, justifyContent: "space-between", gap: 3 }}>
          <ul className="mono muted hh-fade" style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: "8px clamp(14px,1.8vw,34px)", justifyContent: "center" }}>
            {site.socials.map((s) => (
              <li key={s.label}><ExternalLink href={s.href} style={{ transition: "color .25s" }}>{s.label}</ExternalLink></li>
            ))}
          </ul>
          <ScrollHint className="hh-fade" />
        </Box>
      </Box>

      <Box className="hr" sx={{ position: "relative", zIndex: 1, width: "100%", aspectRatio: { xs: "3/4", md: "16/9" } }}>
        <Link href="/contact" className="hr-in" aria-label="Let's chat" data-cursor="Let's chat" data-cursor-tone="brand" style={{ position: "absolute", inset: 0, overflow: "hidden", display: "block" }}>
          {heroSlides.map((slide, i) => (
            <Media key={slide.tone} {...slide} sizes="100vw" eager={i === 0} className="hr-slide" sx={{ position: "absolute", inset: 0, height: "100%", visibility: i === 0 ? "visible" : "hidden" }} />
          ))}
        </Link>
      </Box>
    </div>
  );
}
