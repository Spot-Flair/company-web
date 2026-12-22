import Image from "next/image";
import ExternalLink from "@/components/ui/ExternalLink";
import { site } from "@/data/site";
import "./Article.css";

export default function AuthorCard({ name }: { name: string }) {
  return (
    <aside className="art-author" data-reveal>
      <Image src="/icon.svg" alt="" width={100} height={100} unoptimized />
      <div>
        <h2>{name}</h2>
        <p className="mono muted">Software studio</p>
        <p className="art-chips">
          {site.socials.slice(0, 2).map((s) => (
            <ExternalLink key={s.label} href={s.href} className="mono">{s.label}</ExternalLink>
          ))}
        </p>
      </div>
      <p className="muted art-bio">We design and build web, mobile and cloud software for businesses anywhere in the world, and write down what we learn along the way.</p>
    </aside>
  );
}
