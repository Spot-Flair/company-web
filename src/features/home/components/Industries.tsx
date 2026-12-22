import Box from "@mui/material/Box";
import Media from "@/components/ui/Media";
import Tags from "@/components/ui/Tags";
import Highlight from "@/components/ui/Highlight";
import { industries } from "@/features/home/data";

const grid = {
  fintech: { gridColumn: { xs: "1", md: "1" }, gridRow: { xs: "auto", md: "1 / span 2" } },
  ai: { gridColumn: { xs: "1", sm: "1 / -1", md: "2 / span 2" }, gridRow: "auto" },
  cyber: { gridColumn: { xs: "1", sm: "auto" }, gridRow: "auto" },
  games: { gridColumn: { xs: "1", sm: "auto" }, gridRow: "auto" },
} as const;

export default function Industries() {
  return (
    <Box component="section" aria-labelledby="industries-title" className="container" sx={{ pb: { xs: 8, md: "clamp(100px,9vw,170px)" } }}>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2,1fr)", md: "repeat(3,1fr)" }, gap: "var(--gap)" }}>
        <h2 id="industries-title" className="sr-only">Industries we work with</h2>
        {industries.map((c) => (
          <Box
            key={c.id}
            component="article"
            data-reveal
            sx={{ ...grid[c.id as keyof typeof grid], position: "relative", overflow: "hidden", background: "var(--surface)", minHeight: { xs: 420, md: c.id === "fintech" ? 0 : "clamp(360px,26vw,500px)" }, p: "clamp(24px,2.1vw,40px)", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 3 }}
          >
            <Media tone={c.tone} src={c.src} sx={{ position: "absolute", inset: 0, opacity: c.id === "cyber" ? 0.9 : c.id === "fintech" ? 0.35 : 0.55, height: "100%", zIndex: 0 }} data-parallax="0.04" />
            <Box sx={{ position: "relative", zIndex: 1, display: "grid", gap: 3 }}>
              <h3 className="h-md" style={{ fontSize: "clamp(26px,2vw,38px)" }}>{c.title}</h3>
              <Tags items={c.tags} />
            </Box>
            <Box sx={{ position: "relative", zIndex: 1, maxWidth: { xs: "100%", md: c.id === "ai" ? "50%" : "78%" } }}>
              <Highlight lead={c.text} rest={c.rest} />
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
