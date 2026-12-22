import Link from "next/link";
import Box from "@mui/material/Box";
import Media from "@/components/ui/Media";
import CardCaption from "@/components/ui/CardCaption";
import SectionHead from "@/components/sections/SectionHead";
import { works } from "@/features/works/data";

const pick = (slug: string) => works.find((w) => w.slug === slug)!;
const [a, b, c] = [pick("clinic-booking"), pick("ai-assistant"), pick("fintech-dashboard")];

export default function FeaturedCases() {
  return (
    <Box component="section" aria-labelledby="cases-title" className="container" sx={{ pb: { xs: 8, md: "clamp(100px,9vw,170px)" } }}>
      <Box sx={{ mb: { xs: 5, md: "clamp(50px,4.4vw,84px)" } }}>
        <SectionHead code="W/03" id="cases-title" title="Featured case studies" className="h-xl" />
      </Box>

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2,1fr)", md: "repeat(3,1fr)" }, gap: "var(--gap)", alignItems: "start" }}>
        <Link href={`/works/${a.slug}`} aria-label={a.title} data-cursor="View work" data-reveal style={{ display: "block" }}>
          <Media tone={a.tone} ratio="3/4" sx={{ "@media (min-width:1024px)": { aspectRatio: "533/706" } }} />
        </Link>
        <Link href={`/works/${b.slug}`} data-cursor="View work" data-reveal style={{ display: "block" }}>
          <Media tone={b.tone} ratio="3/2" />
          <CardCaption title={b.title} tags={b.tags} />
        </Link>
        <Link href={`/works/${c.slug}`} data-cursor="View work" data-reveal style={{ display: "block" }}>
          <Media tone={c.tone} ratio="1/1" />
          <CardCaption title={c.title} tags={c.tags} />
        </Link>
      </Box>
    </Box>
  );
}
