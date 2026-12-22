import Box from "@mui/material/Box";
import Media from "@/components/ui/Media";
import { expectations } from "@/features/team/data";

export default function Expectations() {
  return (
    <Box component="section" aria-label="What to expect" className="container" sx={{ pb: { xs: 8, md: "clamp(100px,9vw,170px)" } }}>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3,1fr)" }, gap: "var(--gap)" }}>
        <div>
          <h2 className="h-md">What to expect</h2>
          <p className="mono muted" style={{ margin: "6px 0 0" }}>Working with SpotFlair</p>
        </div>
        {expectations.map((t, i) => (
          <figure key={t.title} data-reveal style={{ margin: 0, background: "var(--surface)", padding: "clamp(24px,2.2vw,44px)", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: "clamp(320px,24vw,460px)", opacity: i ? 0.9 : 1 }}>
            <blockquote style={{ margin: 0, fontSize: "clamp(17px,1.35vw,26px)", lineHeight: 1.3, fontWeight: 600, letterSpacing: "-0.01em" }}>
              {t.quote}<span className="hl">{t.rest}</span>
            </blockquote>
            <figcaption style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 40 }}>
              <Media tone={t.tone} sx={{ width: 44, height: 44, flexShrink: 0 }} />
              <span>
                <b style={{ display: "block" }}>{t.title}</b>
                <span className="mono muted" style={{ fontSize: 10 }}>{t.note}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </Box>
    </Box>
  );
}
