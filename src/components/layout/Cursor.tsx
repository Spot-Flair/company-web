"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import "@/components/layout/Cursor.css";

/**
 * Custom cursor (fine pointers only). Elements can opt in with
 * data-cursor="View work" to morph the dot into a labelled disc.
 */
export default function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(hover: hover) and (pointer: fine)", () => {
      const el = root.current!;
      document.documentElement.classList.add("has-cursor");

      gsap.set(el, { xPercent: -50, yPercent: -50, opacity: 0 });
      // quickTo reuses one tween per property, instead of creating one on every pointer move.
      const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });
      const fadeTo = gsap.quickTo(el, "opacity", { duration: 0.2 });

      const move = (e: PointerEvent) => {
        xTo(e.clientX);
        yTo(e.clientY);
        fadeTo(1);
      };

      const over = (e: PointerEvent) => {
        const target = (e.target as Element | null)?.closest<HTMLElement>("[data-cursor], a, button, input, textarea, [role=button]");
        const text = target?.dataset.cursor;
        if (label.current) label.current.textContent = text ?? "";
        el.dataset.state = text ? "label" : target ? "link" : "idle";
        el.dataset.tone = target?.dataset.cursorTone ?? "";
      };

      const leave = () => fadeTo(0);

      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("pointerover", over, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
      return () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerover", over);
        document.documentElement.removeEventListener("pointerleave", leave);
        document.documentElement.classList.remove("has-cursor");
      };
    });
    return () => mm.revert();
  });

  return (
    <div ref={root} className="cursor" data-state="idle" aria-hidden="true">
      <span ref={label} className="mono" />
    </div>
  );
}
