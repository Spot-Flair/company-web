import { pad2 } from "@/lib/format";
import { ArrowUpRight } from "./Icons";

/** "[01] Label ↗" — the inside of a link row. */
export default function NumberedRow({ index, label, size }: { index: number; label: string; size?: number }) {
  return (
    <>
      <span className="mono numbered-index">[{pad2(index + 1)}]</span>
      <span className="numbered-label">{label}</span>
      <ArrowUpRight size={size} />
    </>
  );
}
