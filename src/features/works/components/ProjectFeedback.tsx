import DemoBadge from "@/components/ui/DemoBadge";
import { isDemo, testimonials } from "@/features/testimonials/data";
import "./Project.css";

export default function ProjectFeedback() {
  const feedback = testimonials[1];
  if (!feedback) return null;

  return (
    <section className="container pj-quote" aria-label="Client feedback" data-nosnippet={isDemo || undefined}>
      <p className="mono muted pj-label">
        / Client&apos;s feedback {isDemo && <DemoBadge className="pj-demo" />}
      </p>
      <blockquote data-reveal>
        {feedback.quote} <span className="hl">{feedback.rest}</span>
      </blockquote>
      <p className="mono muted" data-reveal="fade">
        <b>{feedback.name}</b>
        {feedback.role} in {feedback.company}
      </p>
    </section>
  );
}
