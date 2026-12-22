import type { Metadata } from "next";
import PageFrame from "@/components/layout/PageFrame";
import ParallaxBand from "@/components/sections/ParallaxBand";
import ClientWords from "@/features/testimonials/components/ClientWords";
import WorksHeader from "@/features/works/components/WorksHeader";
import WorksGrid from "@/features/works/components/WorksGrid";
import { works } from "@/features/works/data";
import { videos } from "@/data/media";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Design and software projects",
  description: "Concept projects showing how SpotFlair designs and builds dashboards, AI assistants, mobile apps and platforms.",
  path: "/works",
});

export default function WorksPage() {
  return (
    <>
      <WorksHeader count={works.length} />
      <WorksGrid />
      <ParallaxBand video={videos.typing} tone="ink" />
      <ClientWords />
      <PageFrame cta="gallery" />
    </>
  );
}
