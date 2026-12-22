import Media from "@/components/ui/Media";
import { altFor } from "@/data/media";
import "./Project.css";

/** A contained wide picture and a pair side by side. */
export default function ProjectShots({ wide, pair, wideLast }: { wide: string; pair: string[]; wideLast?: boolean }) {
  const big = (
    <div className="pj-full" data-reveal>
      <Media src={wide} alt={altFor(wide)} ratio="16/9" sizes="100vw" />
    </div>
  );
  return (
    <section className="container pj-shots">
      {!wideLast && big}
      {pair.map((src) => (
        <div key={src} data-reveal>
          <Media src={src} alt={altFor(src)} ratio="6/5" sizes="(max-width:767px) 100vw, 50vw" />
        </div>
      ))}
      {wideLast && big}
    </section>
  );
}
