import type { Metadata } from "next";
import Box from "@mui/material/Box";
import PageFrame from "@/components/layout/PageFrame";
import TeamHero from "@/features/team/components/TeamHero";
import TeamList from "@/features/team/components/TeamList";
import Expectations from "@/features/team/components/Expectations";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our software and design team",
  description: "The designers, developers and strategists behind SpotFlair.",
  path: "/team",
});

export default function TeamPage() {
  return (
    <>
      <TeamHero />
      <Box component="section" className="container" sx={{ py: { xs: 8, md: "clamp(100px,9vw,170px)" } }}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3,1fr)" }, gap: "var(--gap)", mb: { xs: 6, md: "clamp(60px,6vw,120px)" } }}>
          <h2 className="h-lg" data-split style={{ gridColumn: "span 2" }}>Dreamers and doers</h2>
          <p className="lead" data-reveal style={{ maxWidth: "24ch" }}>Creatives and strategists united by a passion <span className="hl">for crafting impactful digital solutions.</span></p>
        </Box>
        <TeamList />
      </Box>
      <Expectations />
      <PageFrame />
    </>
  );
}
