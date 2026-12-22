/** Bold white lead with a muted tail: "<strong>Intelligent automation,</strong> and ...". */
export default function Highlight({ lead, rest, className = "lead" }: { lead: string; rest: string; className?: string }) {
  return (
    <p className={className}>
      {lead} <span className="hl">{rest}</span>
    </p>
  );
}
