"use client";

import { useRef } from "react";
import Box from "@mui/material/Box";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

/** Seamless horizontal loop driven by GSAP (duplicated track, -50% tween). */
export default function Marquee({
  children,
  duration = 40,
  reverse = false,
  gap = "var(--gap)",
}: {
  children: React.ReactNode;
  duration?: number;
  reverse?: boolean;
  gap?: string;
}) {
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !track.current) return;
      gsap.fromTo(
        track.current,
        { xPercent: reverse ? -50 : 0 },
        { xPercent: reverse ? 0 : -50, duration, ease: "none", repeat: -1 },
      );
    },
    { scope: track, dependencies: [duration, reverse] },
  );

  return (
    <Box sx={{ overflow: "hidden", width: "100%" }}>
      <Box ref={track} sx={{ display: "flex", width: "max-content", willChange: "transform" }}>
        {[0, 1].map((i) => (
          <Box key={i} aria-hidden={i === 1} sx={{ display: "flex", gap, pr: gap, flexShrink: 0 }}>
            {children}
          </Box>
        ))}
      </Box>
    </Box>
  );
}
