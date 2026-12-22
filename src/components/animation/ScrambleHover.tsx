"use client";

import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/** Re-scrambles `[data-scramble-hover]` text when its link or button is hovered. */
export default function ScrambleHover() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, (context) => {
      const over = (e: PointerEvent) => {
        const host = (e.target as Element | null)?.closest("a, button");
        if (!host || (e.relatedTarget instanceof Node && host.contains(e.relatedTarget))) return;
        const el = host.querySelector<HTMLElement>("[data-scramble-hover]");
        if (!el || gsap.isTweening(el)) return;
        const text = el.dataset.text ?? el.textContent ?? "";
        el.dataset.text = text;
        context.add(() => gsap.to(el, { duration: 0.7, ease: "none", scrambleText: { text, chars: "upperCase", speed: 0.6 } }));
      };
      window.addEventListener("pointerover", over, { passive: true });
      return () => window.removeEventListener("pointerover", over);
    });
    return () => mm.revert();
  });
  return null;
}
