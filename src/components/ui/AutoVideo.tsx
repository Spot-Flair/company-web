"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { prefersReducedMotion } from "@/lib/motion";

type Props = { src: string; poster: string; sizes?: string; eager?: boolean };

const cover = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" } as const;

/**
 * Silent looping video that only downloads and plays while on screen. The poster is a
 * separate optimised image underneath, so it is resized per screen and lazy-loaded.
 */
export default function AutoVideo({ src, poster, sizes = "100vw", eager }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.play().catch(() => {});
      else el.pause();
    });
    // Videos are heavy, so they wait until the rest of the page has loaded.
    const watch = () => io.observe(el);
    if (document.readyState === "complete") watch();
    else window.addEventListener("load", watch, { once: true });
    return () => {
      window.removeEventListener("load", watch);
      io.disconnect();
    };
  }, []);

  return (
    <>
      <Image src={poster} alt="" fill sizes={sizes} {...(eager && { loading: "eager", fetchPriority: "high" })} style={{ objectFit: "cover" }} />
      <video ref={ref} src={src} muted loop playsInline preload="none" style={cover} />
    </>
  );
}
