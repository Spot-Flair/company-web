import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageFrame from "@/components/layout/PageFrame";
import ParallaxBand from "@/components/sections/ParallaxBand";
import NextProject from "@/features/works/components/NextProject";
import ProjectFeedback from "@/features/works/components/ProjectFeedback";
import ProjectHeader from "@/features/works/components/ProjectHeader";
import ProjectNote from "@/features/works/components/ProjectNote";
import ProjectOverview from "@/features/works/components/ProjectOverview";
import ProjectRows from "@/features/works/components/ProjectRows";
import ProjectShots from "@/features/works/components/ProjectShots";
import { projectDetails, works } from "@/features/works/data";
import { findBySlug } from "@/lib/collection";
import { pageMetadata } from "@/lib/seo";

// Every project page is prebuilt and reads its slug at the top, so it opts out of the instant-navigation check.
export const instant = false;

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const work = findBySlug(works, slug)?.item;
  if (!work) return {};
  return pageMetadata({
    title: work.title,
    description: `${work.title}: a SpotFlair design concept covering ${work.tags.join(", ")}. Not a client project.`,
    path: `/works/${work.slug}`,
  });
}

export default async function ProjectPage({ params }: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const found = findBySlug(works, slug);
  if (!found) notFound();
  const { item: work, next } = found;
  const [one, two, three, four, five, six, seven] = work.gallery;

  return (
    <>
      <ProjectHeader work={work} />
      <ParallaxBand src={work.photo} className="band-slim" />
      <ProjectOverview work={work} />
      <ProjectShots wide={one} pair={[two, three]} />
      <section className="container pj-two">
        <ProjectNote
          label="Challenge"
          lead="The challenge is to make a data-rich product feel simple."
          rest="It has to stay fast on any device while leaving room to grow with new features and users."
        />
        <ProjectRows label="Provided services" items={projectDetails.services} />
      </section>
      <ProjectShots pair={[four, five]} wide={six} wideLast />
      <section className="container pj-two">
        <ProjectNote
          label="Solution"
          lead="We would build it with modern technologies and a focus on flexibility."
          rest="Clean structure, reusable components and light animation give smooth interactions without giving up speed."
        />
        <ProjectRows label="Technologies" items={projectDetails.tech} />
      </section>
      <ParallaxBand src={seven} className="band-slim" />
      <ProjectFeedback />
      <NextProject work={next} />
      <PageFrame cta="gallery" footer="minimal" />
    </>
  );
}
