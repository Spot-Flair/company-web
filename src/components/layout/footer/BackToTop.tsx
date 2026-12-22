"use client";

import { ArrowUp } from "@/components/ui/Icons";

export default function BackToTop() {
  return (
    <button
      type="button"
      className="mono"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      style={{ background: "none", border: 0, color: "inherit", display: "inline-flex", gap: 8, alignItems: "center", padding: 0, font: "inherit", fontSize: "clamp(11px,.83vw,16px)", fontWeight: 500 }}
    >
      Back to top <ArrowUp />
    </button>
  );
}
