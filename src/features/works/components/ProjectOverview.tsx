import Link from "next/link";
import DrawList from "@/components/ui/DrawList";
import { ArrowRight } from "@/components/ui/Icons";
import { projectDetails, type Work } from "@/features/works/data";
import ProjectNote from "./ProjectNote";
import "./Project.css";

export default function ProjectOverview({ work }: { work: Work }) {
  const details = [
    ["Name", work.title],
    ["Client", projectDetails.client],
    ["Industries", projectDetails.industries],
    ["Date", work.year],
    ["Status", "Design concept"],
  ];

  return (
    <section className="container pj-two">
      <ProjectNote
        label="Overview"
        lead="This concept shows how we would approach the product."
        rest="It illustrates our design and engineering process and is not a delivered client project."
      >
        <Link href="/contact" className="mono btn btn-brand pj-btn">
          Start a project <ArrowRight />
        </Link>
      </ProjectNote>
      <div>
        <p className="mono muted pj-label">/ Project details</p>
        <DrawList
          items={details.map(([name, value]) => ({
            key: name,
            content: (
              <p className="pj-detail">
                <b>{name}:</b>
                <span className="muted">{value}</span>
              </p>
            ),
          }))}
        />
      </div>
    </section>
  );
}
