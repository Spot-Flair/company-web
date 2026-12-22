import Link from "next/link";
import Media from "@/components/ui/Media";
import { ArrowRight, Pixel } from "@/components/ui/Icons";
import { galleryPhotos, isDemo, rating, testimonials, type Testimonial } from "@/features/testimonials/data";
import DemoBadge from "@/components/ui/DemoBadge";
import "@/features/testimonials/components/ClientWords.css";

const quoteMark = [".#.#", "#.#.", "#.#."];

function Card({ t, className }: { t: Testimonial; className: string }) {
  if (!t) return null;
  return (
    <figure className={`cw-card ${className}`}>
      <div className="cw-top">
        <span className="cw-mark">
          <Pixel map={quoteMark} size={150} />
        </span>
        <Link href={t.href} className="mono cw-link">
          <span data-scramble>Project page</span> <ArrowRight />
        </Link>
      </div>
      <blockquote className="cw-quote" data-split>
        {t.quote} <span className="hl">{t.rest}</span>
      </blockquote>
      <figcaption className="cw-who">
        {t.photo ? (
          <Media src={t.photo} sizes="64px" grain={false} sx={{ width: "clamp(44px,3.6vw,58px)", aspectRatio: "1", flexShrink: 0 }} />
        ) : (
          <span className="cw-initials mono" aria-hidden="true">{t.name.split(" ").map((w) => w[0]).join("")}</span>
        )}
        <span>
          <b className="cw-name" data-split>{t.name}</b>
          <span className="mono muted cw-role" data-reveal="fade">
            {t.role} in <span style={{ color: "var(--fg)" }}>{t.company}</span>
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

function Shot({ i, className }: { i: number; className: string }) {
  return (
    <div className={`cw-shot ${className}`} data-reveal>
      <Media src={galleryPhotos[i]} ratio="1/1" sizes="(max-width:767px) 45vw, 15vw" />
    </div>
  );
}

/** Heading stays pinned while the review cards and pictures scroll over it. */
export default function ClientWords() {
  if (testimonials.length === 0) return null;
  const [a, b, c, d, e] = testimonials;

  return (
    <section aria-labelledby="words-title" className="cw">
      <div className="cw-head">
        <h2 id="words-title" className="h-lg" data-split>
          Few words{" "}
          <br />
          from our clients
        </h2>
        <p className="cw-platform" data-split>{rating.platform}</p>
        <p className="mono cw-score" data-reveal="fade">
          <span data-nosnippet={isDemo || undefined}>{rating.score}/5.0</span> <span style={{ color: "var(--brand)" }}>★★★★★</span>
        </p>
        {isDemo && <DemoBadge className="cw-demo" />}
      </div>

      <div className="cw-stream" data-nosnippet={isDemo || undefined}>
        <div className="cw-group cw-g1">
          <Card t={a} className="cw-a" />
          <Card t={b} className="cw-b" />
          <Shot i={0} className="cw-s1" />
        </div>
        <div className="cw-group cw-g2">
          <Shot i={1} className="cw-s2" />
          <Card t={c} className="cw-c" />
          <Shot i={2} className="cw-s3" />
        </div>
        <div className="cw-group cw-g3">
          <Card t={d} className="cw-d" />
          <Card t={e} className="cw-e" />
          <Shot i={3} className="cw-s4" />
        </div>
      </div>

    </section>
  );
}
