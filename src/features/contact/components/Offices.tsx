import { site } from "@/data/site";
import { offices } from "@/features/contact/data";
import "@/features/contact/contact.css";

export default function Offices() {
  return (
    <section className="container ct-two ct-office" aria-labelledby="ct-office">
      <h2 id="ct-office" className="ct-title" data-split>
        Welcome to our{" "}
        <br />
        office
      </h2>
      <div>
        <p className="ct-lead" data-reveal>
          We build software with clients around the world. <span className="hl">Visit us, call us or send a message, and we will plan the next step together.</span>
        </p>
        <div className="ct-offices" data-nosnippet>
          {offices.map((o) => (
            <div key={o.name} data-reveal>
              <h3>{o.name}</h3>
              <p className="mono muted">{o.lines.map((l) => <span key={l}>{l}</span>)}</p>
              <p className="mono muted">
                {o.phone && <span>{o.phone}</span>}
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
