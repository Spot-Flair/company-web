import type { Metadata } from "next";
import PageFrame from "@/components/layout/PageFrame";
import ParallaxBand from "@/components/sections/ParallaxBand";
import ServicesHero from "@/features/services/components/ServicesHero";
import ServiceRows from "@/features/services/components/ServiceRows";
import { banners } from "@/data/media";
import { pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { capabilities } from "@/features/services/data";
import { publisher } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "Software development services",
  description: "Software, web and mobile app development, UI/UX design, cloud and DevOps, generative AI and data engineering.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@graph": capabilities.map((c) => ({ "@type": "Service", name: c.title, description: c.detail, provider: publisher, areaServed: "Worldwide" })),
        }}
      />
      <ServicesHero />
      <ServiceRows />
      <ParallaxBand drift src={banners.meeting} alt="A team discussing a project around a table" />
      <PageFrame />
    </>
  );
}
