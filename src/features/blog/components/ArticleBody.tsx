import { Fragment } from "react";
import Link from "next/link";
import { PortableText, toPlainText, type PortableTextBlock, type PortableTextComponents } from "@portabletext/react";
import Media from "@/components/ui/Media";
import type { Block } from "@/features/blog/portable";

type Figure = { src?: string; alt?: string; caption?: string };

function Shot({ src, alt, caption, ratio = "3/2" }: Figure & { ratio?: string }) {
  if (!src) return null;
  return (
    <figure className="art-shot" data-reveal>
      <Media src={src} alt={alt ?? ""} ratio={ratio} sizes="(max-width: 1023px) 100vw, 55vw" />
      {caption && <figcaption className="mono">{caption}</figcaption>}
    </figure>
  );
}

const anchor = (block: PortableTextBlock) => toPlainText(block).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** How each kind of Sanity block is drawn. */
const components: PortableTextComponents = {
  block: {
    h2: ({ children, value }) => <h2 id={anchor(value)}>{children}</h2>,
  },
  marks: {
    link: ({ children, value }) => <Link href={value?.href ?? "#"}>{children}</Link>,
  },
  types: {
    quote: ({ value }: { value: { lead: string; rest?: string } }) => (
      <blockquote className="art-quote">
        <p>{value.lead} <span>{value.rest}</span></p>
        <cite className="mono muted">/ SpotFlair team</cite>
      </blockquote>
    ),
    figure: ({ value }: { value: Figure }) => <Shot {...value} />,
    imagePair: ({ value }: { value: { left?: Figure; right?: Figure } }) => (
      <div className="art-pair">
        <Shot {...value.left} ratio="1/1" />
        <Shot {...value.right} ratio="1/1" />
      </div>
    ),
  },
};

const isHeading = (block: Block) => block._type === "block" && (block as PortableTextBlock).style === "h2";

/** Lays out one article: lead, opening, contents (built from the section headings), then the text. */
export default function ArticleBody({ intro, lead, body }: { intro: string; lead: string; body: Block[] }) {
  const headings = body.filter(isHeading) as PortableTextBlock[];
  const start = body.findIndex(isHeading);
  const cut = start < 0 ? body.length : start;

  return (
    <Fragment>
      <p className="art-lead" data-reveal>
        {intro} <span>{lead}</span>
      </p>
      <PortableText value={body.slice(0, cut)} components={components} />

      {headings.length > 1 && (
        <nav className="art-toc" aria-label="Table of contents">
          <p className="mono muted">/ Table of contents:</p>
          {headings.map((h) => (
            <a key={h._key} href={`#${anchor(h)}`}>{toPlainText(h)}</a>
          ))}
        </nav>
      )}

      <PortableText value={body.slice(cut)} components={components} />
    </Fragment>
  );
}
