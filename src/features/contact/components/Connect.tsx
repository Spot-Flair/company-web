import DrawList from "@/components/ui/DrawList";
import ExternalLink from "@/components/ui/ExternalLink";
import NumberedRow from "@/components/ui/NumberedRow";
import { site } from "@/data/site";
import "@/features/contact/contact.css";

/** Large email address rising from behind the brand panel of social links. */
export default function Connect() {
  return (
    <>
      <div className="container ct-mail">
        <a href={`mailto:${site.email}`} data-emerge data-cursor="Write to us" style={{ fontSize: `calc((100vw - 2 * var(--pad)) / ${(site.email.length * 0.605).toFixed(2)})` }}>
          {site.email}
        </a>
      </div>
      <section className="ct-connect" aria-labelledby="ct-connect">
        <div className="container ct-two">
          <h2 id="ct-connect" className="ct-title" data-lines>Connect</h2>
          <DrawList
            items={site.socials.map((s, i) => ({
              key: s.label,
              content: (
                <ExternalLink href={s.href} className="ct-social">
                  <NumberedRow index={i} label={s.label} size={18} />
                </ExternalLink>
              ),
            }))}
          />
        </div>
      </section>
    </>
  );
}
