export default function Tags({ items, align = "left", color = "var(--muted)" }: { items: readonly string[]; align?: "left" | "right"; color?: string }) {
  return (
    <div className="mono" style={{ color, textAlign: align }}>
      {items.map((t) => (
        <div key={t}>{t}</div>
      ))}
    </div>
  );
}
