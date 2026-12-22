"use client";

import { useRef } from "react";
import Media from "@/components/ui/Media";
import { photos } from "@/data/media";
import { disciplines } from "@/data/site";
import CtaHeading from "./CtaHeading";
import { useFallingTags } from "./useFallingTags";
import "./TalkBand.css";

/** Closing band on the brand colour. The discipline tags fall into it. */
export default function TalkBand() {
  const root = useRef<HTMLElement>(null);
  useFallingTags(root);

  return (
    <section ref={root} aria-labelledby="cta-title" className="tb">
      <Media src={photos.datacenter} grain={false} sizes="100vw" sx={{ position: "absolute", inset: 0, height: "100%", background: "none", filter: "grayscale(1) contrast(1.15)", mixBlendMode: "multiply", opacity: 0.55 }} />
      <div className="tb-glow" aria-hidden="true" />
      <div className="tb-copy">
        <CtaHeading cursor="Contact" />
      </div>
      <ul aria-label="Disciplines" className="tb-tags">
        {disciplines.map((t) => (
          <li key={t} className="tb-tag mono">
            {t}
          </li>
        ))}
      </ul>
    </section>
  );
}
