import Link from "next/link";

/** "[ Write a line ] / Let's talk about your project", shared by both closing bands. */
export default function CtaHeading({ cursor, style }: { cursor: string; style?: React.CSSProperties }) {
  return (
    <>
      <p className="mono cta-eyebrow" data-reveal="fade">[ Write a line ]</p>
      <h2 id="cta-title" className="h-lg" data-split style={style}>
        <Link href="/contact" data-cursor={cursor} style={{ display: "inline-block" }}>
          Let&apos;s talk about{" "}
          <br />
          your project
        </Link>
      </h2>
    </>
  );
}
