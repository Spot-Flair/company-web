import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import Split2 from "@/components/sections/Split2";
import PageFrame from "@/components/layout/PageFrame";
import FaqList from "@/features/faq/components/FaqList";
import { pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { faqs } from "@/features/faq/data";

export const metadata: Metadata = pageMetadata({
  title: "Frequently asked questions",
  description: "Answers about SpotFlair's services, timelines, process, support after launch and technology.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={{
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
        }}
      />
      <PageHero current="FAQ" title="Frequently asked questions" sub={<>Clear and concise <span className="hl">information about our services</span></>} minHeight="min(80svh, 50vw)" />
      <Split2 aside={<span className="mono muted">/ Questions</span>}>
        <FaqList />
      </Split2>
      <PageFrame />
    </>
  );
}
