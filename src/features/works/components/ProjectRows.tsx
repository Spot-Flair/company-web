import DrawList from "@/components/ui/DrawList";
import "./Project.css";

/** Labelled list of titled paragraphs. */
export default function ProjectRows({ label, items }: { label: string; items: { title: string; text: string }[] }) {
  return (
    <div>
      <p className="mono muted pj-label">/ {label}</p>
      <DrawList
        items={items.map((item) => ({
          key: item.title,
          content: (
            <div className="pj-row">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ),
        }))}
      />
    </div>
  );
}
