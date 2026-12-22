/** "/ Label" above a large two-tone paragraph. */
export default function ProjectNote({ label, lead, rest, children }: { label: string; lead: string; rest: string; children?: React.ReactNode }) {
  return (
    <div>
      <p className="mono muted pj-label">/ {label}</p>
      <p className="pj-big" data-reveal>
        {lead} <span className="hl">{rest}</span>
      </p>
      {children}
    </div>
  );
}
