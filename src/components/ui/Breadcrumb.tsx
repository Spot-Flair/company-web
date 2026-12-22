import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbs } from "@/lib/structured-data";

type Props = {
  /** Name of the page being viewed. */
  current: string;
  /** Links leading to it. */
  trail?: { label: string; href: string }[];
};

export default function Breadcrumb({ current, trail = [{ label: "Home", href: "/" }] }: Props) {
  return (
    <>
      <JsonLd data={breadcrumbs([...trail.map((c) => ({ name: c.label, path: c.href })), { name: current }])} />
      <nav aria-label="Breadcrumb" className="mono muted breadcrumb">
        {trail.map((c) => (
          <span key={c.href}>
            <Link href={c.href}>{c.label}</Link>
            {" / "}
          </span>
        ))}
        <span className="breadcrumb-current">{current}</span>
      </nav>
    </>
  );
}
