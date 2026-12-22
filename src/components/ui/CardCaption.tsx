import Tags from "./Tags";

/** Title on the left, stacked tags on the right: the caption under a picture card. */
export default function CardCaption({ title, tags, as: Title = "h3", className = "" }: { title: string; tags: string[]; as?: "h2" | "h3"; className?: string }) {
  return (
    <div className={`card-caption ${className}`}>
      <Title>{title}</Title>
      <Tags items={tags} align="right" />
    </div>
  );
}
