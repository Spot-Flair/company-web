/** Marks placeholder content that must be replaced before launch. */
export default function DemoBadge({ className = "" }: { className?: string }) {
  return <span className={`mono demo-badge ${className}`}>Demo data</span>;
}
