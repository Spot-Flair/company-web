import Breadcrumb from "@/components/ui/Breadcrumb";
import ScrollHint from "@/components/ui/ScrollHint";
import Tags from "@/components/ui/Tags";
import type { Work } from "@/features/works/data";
import "./Project.css";

export default function ProjectHeader({ work }: { work: Work }) {
  return (
    <section className="container pj-head">
      <Breadcrumb trail={[{ label: "Works", href: "/works" }]} current={work.title} />
      <div className="pj-title">
        <h1 data-split>{work.title}</h1>
        <p className="pj-sub" data-reveal>
          A SpotFlair design concept <span className="hl">by our product team</span>
        </p>
        <div className="pj-tags" data-reveal="fade">
          <Tags items={work.tags} />
          <Tags items={[work.year, "Concept"]} />
        </div>
      </div>
      <ScrollHint className="pj-scroll" />
    </section>
  );
}
