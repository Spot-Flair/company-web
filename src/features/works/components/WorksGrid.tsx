import Link from "next/link";
import CardCaption from "@/components/ui/CardCaption";
import Media from "@/components/ui/Media";
import { works } from "@/features/works/data";
import "./WorksList.css";

/** Tile shapes, in order, giving the staggered three-column layout. */
const ratios = ["2/3", "3/2", "1/1", "3/2", "5/6", "1/1"];

export default function WorksGrid() {
  return (
    <section className="container wl-grid" aria-label="Case studies">
      {works.map((w, i) => (
        <Link key={w.slug} href={`/works/${w.slug}`} className="wl-item" data-cursor="View work" data-reveal>
          <div className="wl-pic">
            <Media tone={w.tone} src={w.photo} sizes="(max-width:767px) 100vw, 33vw" sx={{ aspectRatio: ratios[i % ratios.length] }} />
          </div>
          <CardCaption as="h2" className="wl-cap" title={w.title} tags={w.tags} />
        </Link>
      ))}
    </section>
  );
}
