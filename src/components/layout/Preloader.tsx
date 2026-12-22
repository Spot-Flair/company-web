"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { READY_EVENT, SEEN_KEY } from "@/lib/intro";
import LogoMark from "@/components/ui/LogoMark";
import "@/components/layout/Preloader.css";

/** Centre of the dot, in the mark's viewBox units. */
const DOT = "110 296";

/**
 * First-visit loading animation: starting from an empty screen, the flare flies
 * in and the rest of the logo mark bursts out where it lands. Server-rendered visible (no content flash); `html.seen`, set
 * from sessionStorage by the inline head script, hides it on later visits.
 */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const done = () => {
        sessionStorage.setItem(SEEN_KEY, "1");
        document.documentElement.classList.add("seen");
        window.dispatchEvent(new Event(READY_EVENT));
      };
      if (document.documentElement.classList.contains("seen")) return done();
      if (prefersReducedMotion()) return done();

      const HIT = 0.9;

      gsap
        .timeline({ onComplete: done })
        // the flare flies in from off screen and collides with it
        .fromTo(".lm-meteor", { x: 1400, y: -1400, scale: 1.6, opacity: 0, svgOrigin: DOT }, { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.75, ease: "power3.in" }, HIT - 0.75)
        // impact: recoil; the dot, rings, shockwave and spark burst out
        .to(".pl-stage", { x: -22, y: 22, duration: 0.08, ease: "power2.out" }, HIT)
        .to(".pl-stage", { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1.1, 0.35)" }, HIT + 0.08)
        .fromTo(".lm-planet", { scale: 0, opacity: 0, svgOrigin: DOT }, { scale: 1, opacity: 1, duration: 0.55, ease: "back.out(3)" }, HIT)
        .fromTo([".lm-ringTop", ".lm-ringRight"], { scale: 0.4, opacity: 0, svgOrigin: "185 224" }, { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.6)" }, HIT)
        .fromTo(".pl-wave", { scale: 0.2, opacity: 1 }, { scale: 4.5, opacity: 0, duration: 0.8, ease: "power2.out", immediateRender: false }, HIT)
        .fromTo(".lm-spark", { scale: 0, rotation: -180, opacity: 0, svgOrigin: "178 223" }, { scale: 1, rotation: 0, opacity: 1, duration: 0.55, ease: "back.out(3)" }, HIT + 0.05)
        // leave
        .to(".pl-stage", { scale: 0.82, duration: 0.25, ease: "power2.out" }, 2.1)
        .to(".pl-stage", { scale: 14, opacity: 0, duration: 0.7, ease: "power3.in" }, 2.35)
        .to(root.current, { opacity: 0, duration: 0.35 }, 2.75)
        // Same moves, played faster: visitors (and speed tests) see the page sooner.
        .timeScale(2);
    },
    { scope: root },
  );

  return (
    <div ref={root} className="preloader" aria-hidden="true">
      <div className="pl-stage">
        <span className="pl-wave" />
        <LogoMark className="pl-mark" />
      </div>
    </div>
  );
}
