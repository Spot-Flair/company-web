import Link from "next/link";
import Box from "@mui/material/Box";
import SectionCode from "@/components/ui/SectionCode";
import { stats } from "@/features/home/data";

export default function Intro() {
  return (
    <Box component="section" aria-label="About" className="container" sx={{ py: { xs: 8, md: "clamp(100px,9vw,170px)" } }}>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3,1fr)" }, columnGap: "var(--gap)", rowGap: 4 }}>
        <SectionCode large>A/01</SectionCode>
        <Box sx={{ gridColumn: { md: "span 2" } }}>
          <Link href="/about" data-cursor="About us" data-cursor-tone="brand" style={{ display: "inline-block" }}>
            <p className="h-md" data-reveal style={{ maxWidth: "39ch", fontSize: "clamp(22px,2.5vw,48px)", lineHeight: 1.25, fontWeight: 600, letterSpacing: "-0.01em" }}>
              From pixel-perfect designs to flawless code, <span className="hl">every aspect of our projects is crafted with care to ensure the highest standards of quality.</span>
            </p>
          </Link>
        </Box>
      </Box>

      <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0, mt: { xs: 6, md: "clamp(48px,5vw,96px)" }, ml: { md: "calc((100% + var(--gap)) / 3)" }, display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(2,1fr)" }, columnGap: "var(--gap)", rowGap: { xs: 4, md: "clamp(40px,3.6vw,70px)" } }}>
        {stats.map((s) => (
          <Box component="li" key={s.label} className="line-top" sx={{ pt: { xs: 3, md: "clamp(24px,2.4vw,44px)" } }} data-reveal>
            <span suppressHydrationWarning data-count={s.value} data-suffix={s.suffix} style={{ display: "block", fontFamily: "var(--font-mono)", fontWeight: 500, fontSize: "clamp(44px,4.6vw,88px)", lineHeight: 1, letterSpacing: "-0.03em" }}>
              {s.value}{s.suffix}
            </span>
            <span className="mono muted" style={{ display: "block", marginTop: 14, maxWidth: "26ch", fontSize: "clamp(10px,.73vw,14px)" }}>{s.label}</span>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
