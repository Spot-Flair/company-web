import Link from "next/link";
import { solutions } from "@/features/home/data";
import "@/features/home/components/Solutions.css";

const icons = {
  strategy: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3.5" /></>,
  design: <><path d="M4 18C6 9 18 9 20 18" /><path d="M5 9h14" /><rect x="10" y="7" width="4" height="4" /><circle cx="4" cy="18" r="1.8" /><circle cx="20" cy="18" r="1.8" /></>,
  development: <><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M4 7.5l8 4.5 8-4.5M12 12v9" /></>,
};

/** The company statement and process steps on the brand colour. */
export default function Solutions() {
  const { statement, steps } = solutions;

  return (
    <>
      <section className="st" aria-label="What we do">
        <div className="container">
          <Link href="/about" data-cursor="About us" style={{ display: "inline-block" }}>
            <p className="st-lead" data-reveal>
              {statement.lead} <span>{statement.rest}</span>
            </p>
          </Link>
          <ul className="st-steps">
            {steps.map((s) => (
              <li key={s.title} data-reveal>
                <h3>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">{icons[s.icon]}</svg>
                  {s.title}
                </h3>
                <p>{s.text}</p>
                <p className="mono">{s.phase}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

    </>
  );
}
