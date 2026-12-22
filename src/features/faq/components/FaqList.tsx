import { Plus } from "@/components/ui/Icons";
import { faqs } from "@/features/faq/data";
import "@/features/faq/faq.css";

export default function FaqList() {
  return (
    <div>
      {faqs.map((f) => (
        <details key={f.question} className="faq line-top" data-reveal="fade">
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
