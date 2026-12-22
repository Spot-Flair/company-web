import Link from "next/link";
import type { Link as LinkData } from "@/data/site";

export function ColumnLabel({ children }: { children: string }) {
  return <p className="mono muted foot-label">/ {children}</p>;
}

export default function FooterColumn({ links }: { links: LinkData[] }) {
  return (
    <ul className="foot-list">
      {links.map((l) => (
        <li key={l.label}>
          <Link href={l.href} className="foot-link foot-big">{l.label}</Link>
        </li>
      ))}
    </ul>
  );
}
