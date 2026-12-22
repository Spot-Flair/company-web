import Link from "next/link";
import Box from "@mui/material/Box";
import { ArrowRight, Check } from "@/components/ui/Icons";
import type { Plan } from "@/features/pricing/data";

export default function PlanCard({ plan }: { plan: Plan }) {
  return (
    <Box component="article" className="enter" sx={{ background: plan.featured ? "var(--surface)" : "transparent", border: "1px solid var(--line)", p: "clamp(24px,2vw,40px)", display: "flex", flexDirection: "column", gap: 3 }}>
      <h2 className="h-md">{plan.name}</h2>
      <p className="muted" style={{ margin: 0, minHeight: "4.2em" }}>{plan.desc}</p>
      <p style={{ margin: 0, display: "flex", alignItems: "baseline", gap: 4 }}>
        <span className="mono" style={{ alignSelf: "flex-start" }}>$</span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "clamp(52px,5vw,96px)", lineHeight: 1, letterSpacing: "-0.04em" }}>{plan.price}</span>
        <span className="mono muted">{plan.per}</span>
      </p>
      <span className="mono muted">{plan.time}</span>
      <Link href="/contact" className="mono btn btn-outline" data-cursor="Let's talk" style={{ display: "flex", justifyContent: "space-between" }}>
        Start project <ArrowRight />
      </Link>
      <div>
        <p style={{ margin: "0 0 12px", fontWeight: 600 }}>What&apos;s included:</p>
        <ul className="mono muted" style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8 }}>
          {plan.items.map((item) => (
            <li key={item} style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <Check />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <Link href="/contact" style={{ marginTop: "auto", textDecoration: "underline", textUnderlineOffset: 4, fontWeight: 600 }}>Need more info? Let&apos;s talk.</Link>
    </Box>
  );
}
