import SectionCode from "@/components/ui/SectionCode";
import "./SectionHead.css";

/** Section code in column one, heading across the other two. */
export default function SectionHead({ code, id, title, className = "h-lg" }: { code: string; id: string; title: string; className?: string }) {
  return (
    <div className="section-head">
      <SectionCode>{code}</SectionCode>
      <h2 id={id} className={className} data-split>
        {title}
      </h2>
    </div>
  );
}
