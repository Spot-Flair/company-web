import type { Metadata } from "next";
import PageFrame from "@/components/layout/PageFrame";
import ParallaxBand from "@/components/sections/ParallaxBand";
import NewsPreview from "@/features/blog/components/NewsPreview";
import HomeHero from "@/features/home/components/HomeHero";
import Industries from "@/features/home/components/Industries";
import Intro from "@/features/home/components/Intro";
import Solutions from "@/features/home/components/Solutions";
import Capabilities from "@/features/services/components/Capabilities";
import ClientWords from "@/features/testimonials/components/ClientWords";
import FeaturedCases from "@/features/works/components/FeaturedCases";
import { banners } from "@/data/media";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "SpotFlair — Worldwide software development startup",
  description: "SpotFlair is a software development startup building web, mobile, cloud and AI products for clients worldwide.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Intro />
      <Industries />
      <Capabilities />
      <FeaturedCases />
      <Solutions />
      <ParallaxBand drift src={banners.meeting} alt="A team discussing a project around a table" />
      <ClientWords />
      <ParallaxBand drift src={banners.studio} alt="Developers working at their computers" />
      <NewsPreview />
      <PageFrame />
    </>
  );
}
