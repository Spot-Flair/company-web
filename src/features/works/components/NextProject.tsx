import Link from "next/link";
import ParallaxBand from "@/components/sections/ParallaxBand";
import { ArrowRight } from "@/components/ui/Icons";
import type { Work } from "@/features/works/data";
import "./Project.css";

export default function NextProject({ work }: { work: Work }) {
  return (
    <Link href={`/works/${work.slug}`} className="pj-next" data-cursor="Next project">
      <div className="container pj-next-head">
        <div>
          <h2 data-split>Next project</h2>
          <p data-reveal>
            {work.title} <span className="hl">· {work.tags.join(", ")}</span>
          </p>
        </div>
        <span className="pj-arrow">
          <ArrowRight size={96} />
        </span>
      </div>
      <ParallaxBand src={work.photo} className="band-slim" />
    </Link>
  );
}
