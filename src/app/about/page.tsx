import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import ParallaxBand from "@/components/sections/ParallaxBand";
import PageFrame from "@/components/layout/PageFrame";
import Studio from "@/features/about/components/Studio";
import Principles from "@/features/about/components/Principles";
import People from "@/features/about/components/People";
import NewsPreview from "@/features/blog/components/NewsPreview";
import { videos } from "@/data/media";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About our software studio",
  description: "Meet SpotFlair, a software startup that designs and builds web, mobile and cloud products for businesses worldwide.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        current="About us"
        label="Studio"
        center
        title={<>Creating engaging <span className="hl">user experiences</span> and design <span className="hl">solutions</span></>}
      />
      <ParallaxBand tone="fire" video={videos.night} className="band-about" />
      <Studio />
      <Principles />
      <People />
      <NewsPreview />
      <PageFrame />
    </>
  );
}
