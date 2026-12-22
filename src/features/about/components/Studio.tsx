import Box from "@mui/material/Box";
import Split2 from "@/components/sections/Split2";
import { pad2 } from "@/lib/format";
import { process } from "@/features/about/data";

export default function Studio() {
  return (
    <Split2 aside={<span className="mono muted">/ Studio</span>}>
      <p className="lead" data-reveal style={{ fontSize: "clamp(22px,2.2vw,42px)", lineHeight: 1.2, letterSpacing: "-0.02em", maxWidth: "28ch" }}>
        We are SpotFlair, a software startup working with clients around the world. <span className="hl">We help businesses stand out and thrive in the modern landscape, offering modern and visually impactful solutions that set your brand apart.</span>
      </p>
      <h2 className="sr-only">How we work</h2>
      <Box component="ol" sx={{ listStyle: "none", p: 0, m: "clamp(40px,5vw,90px) 0 0", display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3,1fr)" }, columnGap: "var(--gap)" }}>
        {process.map((step, i) => (
          <li key={step.title} className="line-top" data-reveal style={{ padding: "22px 0" }}>
            <span className="mono muted">{pad2(i + 1)}</span>
            <h3 className="h-md" style={{ margin: "10px 0" }}>{step.title}</h3>
            <p className="muted" style={{ margin: "0 0 14px" }}>{step.text}</p>
            <span className="mono">{step.time}</span>
          </li>
        ))}
      </Box>
    </Split2>
  );
}
