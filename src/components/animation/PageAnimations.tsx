"use client";

import { usePathname } from "next/navigation";
import { gsap, useGSAP, MOTION_OK, ScrollTrigger, SplitText } from "@/lib/gsap";

/**
 * Scroll animations for a page. Pages stay Server Components and just opt in
 * with data attributes. It is rendered at the end of each page (via PageFrame),
 * i.e. inside the page's own Suspense boundary, so its effect only runs once the
 * whole page has hydrated — GSAP never mutates DOM React still has to reconcile.
 *
 *   data-reveal="up|fade"  blur/slide-in on scroll   (data-delay="0.2")
 *   data-split             letter-by-letter blur reveal for headings
 *   data-scramble          mono label decodes on scroll
 *   data-lines             title lines slide up from a mask
 *   data-shrink            row shrinks and dims as it leaves the top
 *   data-emerge            text climbs out from behind the next block
 *   data-draw              list rules draw across, rows slide up
 *   data-rise              sharpens in step with the scroll as it enters
 *   data-tilt              row tips back, blurs and fades as it leaves the top
 *   data-count="50"        count-up number           (data-suffix="+")
 *   data-parallax="0.15"   vertical parallax on scroll
 * This keeps GSAP in a single client chunk and avoids hydrating every section.
 */
export default function PageAnimations() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Generic reveals
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          const up = el.dataset.reveal !== "fade";
          gsap.fromTo(
            el,
            { opacity: 0, y: up ? 36 : 0, filter: "blur(10px)" },
            {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 1,
              ease: "power3.out",
              delay: Number(el.dataset.delay ?? 0),
              clearProps: "filter,transform",
              scrollTrigger: { trigger: el, start: "top 92%", once: true },
            },
          );
        });

        // Headings resolve letter by letter out of a blur
        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
          // A linked heading is split inside its link, so the link keeps an accessible name.
          const target = el.querySelector("a") ?? el;
          // SplitText's aria-label is only valid on headings and links.
          const aria = target.matches("h1, h2, h3, h4, h5, h6, a") ? "auto" : "none";
          SplitText.create(target, {
            type: "words,chars",
            aria,
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.chars, {
                opacity: 0,
                filter: "blur(14px)",
                x: 8,
                duration: 0.8,
                ease: "power2.out",
                stagger: { amount: 0.9 },
                delay: Number(el.dataset.delay ?? 0),
                scrollTrigger: { trigger: el, start: "top 90%", once: true },
              }),
          });
        });

        // Titles slide up line by line from behind a mask
        gsap.utils.toArray<HTMLElement>("[data-lines]").forEach((el) => {
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.12, scrollTrigger: { trigger: el, start: "top 85%", once: true } }),
          });
        });

        // A row steps back (shrinks and dims) as it leaves; the row is the untransformed trigger.
        gsap.utils.toArray<HTMLElement>("[data-shrink]").forEach((row) => {
          gsap.fromTo(
            row.firstElementChild,
            { scale: 1, opacity: 1 },
            { scale: 0.9, opacity: 0.2, ease: "none", immediateRender: false, scrollTrigger: { trigger: row, start: "bottom 72%", end: "bottom 8%", scrub: 0.4 } },
          );
        });

        // Oversized text that climbs out from behind the block below it
        gsap.utils.toArray<HTMLElement>("[data-emerge]").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: 100, opacity: 0.2 },
            { yPercent: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "top 55%", scrub: 0.4 } },
          );
        });

        // Lists whose rules draw across while each row slides up
        gsap.utils.toArray<HTMLElement>("[data-draw]").forEach((list) => {
          const trigger = { trigger: list, start: "top 85%", once: true };
          gsap.from(list.querySelectorAll(".draw-line"), { scaleX: 0, transformOrigin: "0 50%", duration: 1, ease: "power3.inOut", stagger: 0.1, scrollTrigger: trigger });
          gsap.from(list.querySelectorAll(".draw-item"), { yPercent: 110, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.1, delay: 0.25, scrollTrigger: trigger });
        });

        // Mono labels decode from random glyphs
        gsap.utils.toArray<HTMLElement>("[data-scramble]").forEach((el) => {
          const text = el.textContent ?? "";
          gsap.to(el, {
            duration: 1.4,
            ease: "none",
            scrambleText: { text, chars: "upperCase", speed: 0.5 },
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });

        // Scrubbed rows: parts sharpen as they scroll in, then the whole row tips
        // back, blurs and fades as it leaves the top. Both follow the scroll.
        gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0.05, filter: "blur(12px)", y: 24 },
            { opacity: 1, filter: "blur(0px)", y: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 72%", scrub: 0.4 } },
          );
        });

        // The row itself is the (untransformed) trigger; its body is what tilts.
        gsap.utils.toArray<HTMLElement>("[data-tilt]").forEach((row) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "bottom 50%", end: "bottom 10%", scrub: 0.4 } });
          tl.fromTo(
            row.querySelector("[data-tilt-body]"),
            { rotationX: 0, opacity: 1, filter: "blur(0px)", transformPerspective: 1200, transformOrigin: "50% 100%" },
            { rotationX: 32, opacity: 0.15, filter: "blur(6px)", ease: "none", immediateRender: false },
            0,
          );
          tl.fromTo(row.querySelector("[data-tilt-title]"), { skewX: 0, x: 0 }, { skewX: -14, x: 16, ease: "none" }, 0);
        });

        // Count-up
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const end = Number(el.dataset.count);
          const suffix = el.dataset.suffix ?? "";
          const state = { v: 0 };
          gsap.to(state, {
            v: end,
            duration: 1.8,
            ease: "power2.out",
            onUpdate: () => (el.textContent = `${Math.round(state.v)}${suffix}`),
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });

        // Parallax
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const amount = Number(el.dataset.parallax) || 0.12;
          gsap.fromTo(
            el,
            { yPercent: -amount * 100 },
            {
              yPercent: amount * 100,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });
      return () => mm.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
