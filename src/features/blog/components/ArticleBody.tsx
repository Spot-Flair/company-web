import Media from "@/components/ui/Media";
import { photos } from "@/data/media";

const sections = [
  ["start", "Where We Begin"],
  ["learned", "What We Learned"],
  ["workflow", "How It Fits Our Workflow"],
  ["challenges", "The Challenges"],
  ["keep", "Why We Keep Doing It"],
  ["final", "Final Thoughts"],
] as const;

const [start, learned, workflow, challenges, keep, final] = sections;

function Shot({ src, label, ratio = "3/2" }: { src: string; label: string; ratio?: string }) {
  return (
    <figure className="art-shot" data-reveal>
      <Media src={src} alt={label} ratio={ratio} sizes="(max-width: 1023px) 100vw, 55vw" />
      <figcaption className="mono">Stock photo</figcaption>
    </figure>
  );
}

/** Article text shared by every post until real articles are written. */
export default function ArticleBody({ intro }: { intro: string }) {
  return (
    <>
      <p className="art-lead" data-reveal>
        {intro} <span>Here is how we approach it on real projects, what has worked for us, and where we still take extra care.</span>
      </p>
      <p>
        Good software starts with a few clear decisions made early. The questions below look simple, but the answers shape how fast a product ships and how easy it is to change later.
      </p>

      <nav className="art-toc" aria-label="Table of contents">
        <p className="mono muted">/ Table of contents:</p>
        {sections.map(([id, name]) => (
          <a key={id} href={`#${id}`}>{name}</a>
        ))}
      </nav>

      <h2 id={start[0]}>{start[1]}</h2>
      <p>We start with the people who will use the product. We list what they need to do, then pick the simplest technology that lets them do it quickly and reliably.</p>

      <blockquote className="art-quote">
        <p>Build the smallest thing that works. <span>Then measure it, and let what you learn decide what comes next.</span></p>
        <cite className="mono muted">/ SpotFlair team</cite>
      </blockquote>

      <p>Working in small steps feels slower on the first day. It rarely is, because risky assumptions are tested early instead of at launch.</p>

      <h2 id={learned[0]}>{learned[1]}</h2>
      <p>Three things come up on almost every project:</p>
      <ol>
        <li>Speed matters from the start<ul><li>Slow screens are harder to fix late.</li><li>Test on a mid-range phone, not only a laptop.</li></ul></li>
        <li>Plans change<ul><li>Keep parts small so they can be replaced.</li><li>Write down why a choice was made.</li></ul></li>
        <li>Ownership needs a clear answer<ul><li>Who looks after it after launch?</li><li>Can a new developer run it in a day?</li></ul></li>
      </ol>

      <Shot src={photos.codeB} label="Code on a screen" />

      <h2 id={workflow[0]}>{workflow[1]}</h2>
      <p>This is not a separate phase. It is part of how each week is planned:</p>
      <h3>Planning</h3>
      <p>We agree what will be shown at the end of the week, so progress is something you can click rather than a status report.</p>
      <h3>Building</h3>
      <p>Changes are small and reviewed. Automated checks run on every one of them before it goes anywhere near your users.</p>
      <h3>Releasing</h3>
      <p>Releases are routine and reversible. If something looks wrong, we roll back first and investigate second.</p>

      <div className="art-pair">
        <Shot src={photos.wireframe} label="Interface sketches" ratio="1/1" />
        <Shot src={photos.whiteboard} label="Planning on a whiteboard" ratio="1/1" />
      </div>

      <h2 id={challenges[0]}>{challenges[1]}</h2>
      <p><strong>Scope.</strong> New ideas arrive all the time. We note them and decide together, instead of slipping them in.</p>
      <p><strong>Consistency.</strong> Single screens are easy. Keeping a whole product feeling the same takes shared components.</p>
      <p><strong>Time.</strong> Testing and polish take longer than people expect, so we plan for them.</p>

      <h2 id={keep[0]}>{keep[1]}</h2>
      <p>This way of working does not remove hard decisions. Instead, it:</p>
      <ul>
        <li>shows problems while they are still cheap to fix;</li>
        <li>keeps you involved without long meetings;</li>
        <li>leaves a codebase your own team can take over.</li>
      </ul>

      <h2 id={final[0]}>{final[1]}</h2>
      <p>Pick clear goals, ship in small steps and keep listening. If you want to talk through your own product, <a href="/contact">send us a line</a>.</p>
    </>
  );
}
