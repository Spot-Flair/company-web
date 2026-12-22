import type { Metadata } from "next";
import PageFrame from "@/components/layout/PageFrame";
import ParallaxBand from "@/components/sections/ParallaxBand";
import ContactHero from "@/features/contact/components/ContactHero";
import Connect from "@/features/contact/components/Connect";
import Offices from "@/features/contact/components/Offices";
import { videos } from "@/data/media";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact us",
  description: "Tell SpotFlair about your project. We work with clients worldwide.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <Connect />
      <ParallaxBand video={videos.office} tone="ink" />
      <Offices />
      <PageFrame cta="gallery" />
    </>
  );
}
