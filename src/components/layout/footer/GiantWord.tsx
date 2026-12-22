"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import LogoMark from "@/components/ui/LogoMark";
import "@/components/layout/footer/GiantWord.css";

/**
 * Oversized company wordmark that rises in letter by letter, over a faint "shadow"
 * of the logo mark that assembles itself as the page reaches the bottom.
 */
export default function GiantWord({ word = "SpotFlair" }: { word?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".gw-char", {
          yPercent: 60,
          opacity: 0,
          filter: "blur(18px)",
          duration: 1.2,
          ease: "power3.out",
          stagger: 0.07,
          scrollTrigger: { trigger: ref.current, start: "top 95%", once: true },
        });

        const ORBIT = "185 224";
        gsap
          .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom bottom", scrub: 0.6 } })
          .fromTo(".gw-mark", { yPercent: 22, opacity: 0 }, { yPercent: 0, opacity: 1 }, 0)
          .fromTo(".lm-meteor", { x: 260, y: -260 }, { x: 0, y: 0 }, 0)
          .fromTo(".lm-ringTop", { rotation: -160, svgOrigin: ORBIT }, { rotation: 0 }, 0)
          .fromTo(".lm-ringRight", { rotation: 160, svgOrigin: ORBIT }, { rotation: 0 }, 0);
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="gw">
      <LogoMark className="gw-mark" />
      <div
        role="img"
        aria-label={word}
        style={{ position: "relative", overflow: "hidden", fontFamily: "var(--font-mono), monospace", fontWeight: 700, textTransform: "uppercase", lineHeight: 0.86, letterSpacing: 0, textAlign: "center", fontSize: "calc((100vw - 2 * var(--pad)) / 5.45)", whiteSpace: "nowrap", paddingTop: "0.04em" }}
      >
        {word.split("").map((c, i) => (
        <span key={i} className="gw-char" aria-hidden="true" style={{ display: "inline-block" }}>{c}</span>
      ))}
      </div>
    </div>
  );
}
