import { Fragment } from "react";
import Link from "next/link";
import Media from "@/components/ui/Media";
import { altFor } from "@/data/media";
import type { Article } from "@/features/blog/articles";

function Shot({ src, ratio = "3/2" }: { src: string; ratio?: string }) {
  return (
    <figure className="art-shot" data-reveal>
      <Media src={src} alt={altFor(src)} ratio={ratio} sizes="(max-width: 1023px) 100vw, 55vw" />
      <figcaption className="mono">Stock photo</figcaption>
    </figure>
  );
}

const anchor = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Lays out one article: lead, contents, then its six sections. */
export default function ArticleBody({ intro, article }: { intro: string; article: Article }) {
  const { first, points, steps, risks, gains, final, shots } = article;
  const heading = (title: string) => <h2 id={anchor(title)}>{title}</h2>;

  return (
    <>
      <p className="art-lead" data-reveal>
        {intro} <span>{article.lead}</span>
      </p>
      <p>{article.opening}</p>

      <nav className="art-toc" aria-label="Table of contents">
        <p className="mono muted">/ Table of contents:</p>
        {[first, points, steps, risks, gains, final].map(({ title }) => (
          <a key={title} href={`#${anchor(title)}`}>{title}</a>
        ))}
      </nav>

      {heading(first.title)}
      <p>{first.text}</p>
      <blockquote className="art-quote">
        <p>{first.quote[0]} <span>{first.quote[1]}</span></p>
        <cite className="mono muted">/ SpotFlair team</cite>
      </blockquote>
      <p>{first.after}</p>

      {heading(points.title)}
      <p>{points.intro}</p>
      <ol>
        {points.items.map(([point, ...details]) => (
          <li key={point}>
            {point}
            <ul>{details.map((d) => <li key={d}>{d}</li>)}</ul>
          </li>
        ))}
      </ol>

      <Shot src={shots[0]} />

      {heading(steps.title)}
      <p>{steps.intro}</p>
      {steps.items.map(([title, text]) => (
        <Fragment key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </Fragment>
      ))}

      <div className="art-pair">
        <Shot src={shots[1]} ratio="1/1" />
        <Shot src={shots[2]} ratio="1/1" />
      </div>

      {heading(risks.title)}
      {risks.items.map(([title, text]) => (
        <p key={title}><strong>{title}</strong> {text}</p>
      ))}

      {heading(gains.title)}
      <p>{gains.intro}</p>
      <ul>{gains.items.map((item) => <li key={item}>{item}</li>)}</ul>

      {heading(final.title)}
      <p>{final.text} <Link href="/contact">send us a line</Link>.</p>
    </>
  );
}
