import type { Metadata } from "next";
import Box from "@mui/material/Box";
import PageHero from "@/components/sections/PageHero";
import PageFrame from "@/components/layout/PageFrame";
import PlanCard from "@/features/pricing/components/PlanCard";
import { plans } from "@/features/pricing/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Website and software pricing",
  description: "SpotFlair pricing plans for websites, UI/UX design and software development.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <PageHero
        current="Pricing"
        title="Pricing plans"
        count={plans.length}
        sub={<>Creative solutions <span className="hl">made simple</span></>}
        tags={["Websites", "UI/UX design", "Development"]}
        minHeight="min(86svh, 54vw)"
      />
      <Box component="section" className="container" sx={{ pb: { xs: 8, md: "clamp(70px,7vw,140px)" }, display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3,1fr)" }, gap: "var(--gap)", alignItems: "stretch" }}>
        {plans.map((plan) => (
          <PlanCard key={plan.name} plan={plan} />
        ))}
      </Box>
      <PageFrame />
    </>
  );
}
