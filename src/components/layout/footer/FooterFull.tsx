import ExternalLink from "@/components/ui/ExternalLink";
import NumberedRow from "@/components/ui/NumberedRow";
import { footerDiscover, footerInfo, site } from "@/data/site";
import BackToTop from "./BackToTop";
import FooterColumn, { ColumnLabel } from "./FooterColumn";
import GiantWord from "./GiantWord";
import "./Footer.css";

export default function FooterFull() {
  return (
    <footer>
      <div className="container foot-full">
        <div className="footer-cols">
          <nav aria-label="Discover">
            <ColumnLabel>Discover</ColumnLabel>
            <FooterColumn links={footerDiscover} />
          </nav>
          <div>
            <ColumnLabel>Contact</ColumnLabel>
            <FooterColumn links={[{ label: site.email, href: `mailto:${site.email}` }]} />
            <div className="foot-info">
              <ColumnLabel>Info</ColumnLabel>
            </div>
            <FooterColumn links={footerInfo} />
          </div>
          <div>
            <ColumnLabel>Ecosystem</ColumnLabel>
            <ul className="eco-list">
              {site.socials.map((s, i) => (
                <li key={s.label}>
                  <ExternalLink href={s.href} className="eco-link">
                    <NumberedRow index={i} label={s.label} size={16} />
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="foot-top">
          <BackToTop />
        </div>
        <GiantWord />
        <div className="mono muted foot-legal">
          <span>{site.copyright}</span>
          <span>{site.summary}</span>
        </div>
      </div>
    </footer>
  );
}
