import Marquee from "@/components/animation/Marquee";
import Media from "@/components/ui/Media";
import { ctaMarquee } from "@/data/site";
import CtaHeading from "./CtaHeading";
import "./CtaBand.css";

/** Closing band on the light colour, with a drifting strip of pictures. */
export default function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="cta">
      <div className="container cta-copy">
        <CtaHeading cursor="Let's talk" style={{ fontSize: "clamp(30px,3.6vw,68px)" }} />
      </div>
      <div className="cta-strip">
        <Marquee duration={60} gap="clamp(20px,3.4vw,60px)">
          {ctaMarquee.map((m, i) => (
            <figure key={m.label} style={{ alignSelf: i % 2 ? "flex-start" : "flex-end", paddingTop: i % 3 === 0 ? 0 : "clamp(16px,3.4vw,64px)" }}>
              <figcaption className="mono">{m.label}</figcaption>
              <Media tone={m.tone} src={m.src} ratio={i % 2 ? "4/5" : "1/1"} sx={{ filter: "contrast(1.02)" }} />
            </figure>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
