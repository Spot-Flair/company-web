import Link from "next/link";
import { footerShort, site } from "@/data/site";
import GiantWord from "./GiantWord";
import "./Footer.css";

export default function FooterMinimal() {
  return (
    <footer className="container foot-min">
      <nav aria-label="Footer" className="mono min-nav">
        {footerShort.map((l) => (
          <Link key={l.href} href={l.href} className="foot-link">{l.label}</Link>
        ))}
      </nav>
      <div className="mono muted min-meta">
        <p>
          {site.email}
          <br />
          {site.tagline.join(" ")}
        </p>
        <p>
          ©{site.year}
          <br />
          {site.copyright}
        </p>
      </div>
      <GiantWord />
    </footer>
  );
}
