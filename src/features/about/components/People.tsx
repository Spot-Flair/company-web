import Box from "@mui/material/Box";
import Split2 from "@/components/sections/Split2";
import { facts } from "@/features/about/data";

export default function People() {
  return (
    <Split2 aside={<h2 className="h-lg" data-split>Our people</h2>}>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: "var(--gap)" }}>
        <div>
          <span className="mono muted">[ Our team ]</span>
          <p className="lead" style={{ marginTop: 14 }}>Technical experts dedicated to delivering <span className="hl">flawless, high-performing digital experiences.</span></p>
        </div>
        <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0, display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: "var(--gap)" }}>
          {facts.map((f) => (
            <li key={f.label} className="line-top" style={{ paddingTop: 20 }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "clamp(40px,4.4vw,84px)", lineHeight: 1 }}>{f.value}</span>
              <p className="mono muted" style={{ marginTop: 12 }}>{f.label}</p>
            </li>
          ))}
        </Box>
      </Box>
    </Split2>
  );
}
