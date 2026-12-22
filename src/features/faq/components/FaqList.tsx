import { Plus } from "@/components/ui/Icons";
import { faqs } from "@/features/faq/data";
import "@/features/faq/faq.css";

export default function FaqList() {
  return (
    <div>
      {faqs.map((f, i) => (
        // The first questions are on screen at once, so they enter with CSS; the rest reveal on scroll.
        <details key={f.question} className={i < 4 ? "faq line-top enter" : "faq line-top"} data-reveal={i < 4 ? undefined : "fade"}>
          <summary>
            <span>{f.question}</span>
            <Plus />
          </summary>
          <p className="muted">{f.answer}</p>
        </details>
      ))}
      <div className="line-top" />
    </div>
  );
}
