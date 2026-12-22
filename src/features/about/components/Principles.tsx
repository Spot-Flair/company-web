import Box from "@mui/material/Box";
import Tags from "@/components/ui/Tags";
import { pad2 } from "@/lib/format";
import { principles } from "@/features/about/data";
import "@/features/about/about.css";

export default function Principles() {
  return (
    <Box component="section" aria-label="Principles" className="container" sx={{ pb: { xs: 8, md: "clamp(100px,9vw,170px)" } }}>
      <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {principles.map((p, i) => (
          <li key={p.title} className="line-top about-award" data-reveal data-cursor="Let's talk" data-cursor-tone="brand">
            <h3>{p.title}</h3>
            <Tags items={p.tags} />
            <span className="mono muted">{pad2(i + 1)}</span>
          </li>
        ))}
        <li className="line-top" />
      </ul>
    </Box>
  );
}
