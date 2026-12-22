import Media from "@/components/ui/Media";
import Tags from "@/components/ui/Tags";
import { altFor } from "@/data/media";
import { capabilities } from "@/features/services/data";
import "@/features/services/services.css";

export default function ServiceRows() {
  return (
    <section aria-label="Our services">
      {capabilities.map((c) => (
        <article key={c.n} className="sp-row" data-shrink>
          <div className="container sp-grid">
            <div className="sp-text">
              <div>
                <p className="mono muted sp-num">{c.n} / Services</p>
                <h2 data-lines>{c.title}</h2>
                <div className="sp-tags" data-reveal="fade">
                  <Tags items={c.tags[0]} />
                  <Tags items={c.tags[1]} />
                </div>
              </div>
              <p className="sp-lead" data-reveal>
                {c.text} {c.rest} <span className="hl">{c.detail}</span>
              </p>
            </div>
            <div className="sp-pic" data-reveal>
              <Media tone={c.tone} src={c.src} alt={altFor(c.src)} sizes="(max-width: 768px) 100vw, 45vw" sx={{ height: "100%" }} />
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
