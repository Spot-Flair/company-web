import { ArrowDown } from "./Icons";

export default function ScrollHint({ className = "" }: { className?: string }) {
  return (
    <span className={`mono scroll-hint ${className}`}>
      Scroll to explore <ArrowDown />
    </span>
  );
}
