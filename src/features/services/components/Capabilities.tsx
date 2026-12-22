import Box from "@mui/material/Box";
import Media from "@/components/ui/Media";
import Highlight from "@/components/ui/Highlight";
import Tags from "@/components/ui/Tags";
import SectionHead from "@/components/sections/SectionHead";
import { capabilities } from "@/features/services/data";

export default function Capabilities() {
  return (
    <Box component="section" aria-labelledby="cap-title" className="container" sx={{ pb: { xs: 8, md: "clamp(100px,9vw,170px)" } }}>
      <Box sx={{ mb: { xs: 6, md: "clamp(60px,6vw,120px)" } }}>
        <SectionHead code="W/02" id="cap-title" title="Our capabilities" />
      </Box>

      <Box component="ol" sx={{ listStyle: "none", p: 0, m: 0 }}>
        {capabilities.map((c) => (
          <Box component="li" key={c.n} data-tilt className="line-top">
            <Box
            data-tilt-body
            sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3,1fr)" }, columnGap: "var(--gap)", rowGap: 3, py: { xs: 4, md: "clamp(28px,2.3vw,44px)" }, minHeight: { md: "clamp(340px,26vw,500px)" } }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 2 }}>
              <span className="mono muted" data-rise>[{c.n}]</span>
              <div data-tilt-title><h3 className="h-md" data-rise style={{ fontSize: "clamp(28px,2.5vw,48px)", maxWidth: "10ch" }}>{c.title}</h3></div>
            </Box>
            <Box data-rise sx={{ order: { xs: 3, md: 0 } }}>
              <Media tone={c.tone} src={c.src} ratio="534/430" sx={{ "@media (max-width:1023px)": { aspectRatio: "4/3" } }} />
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 3, order: { xs: 2, md: 0 } }}>
              <Box data-rise sx={{ maxWidth: 400, "& .lead": { fontSize: "clamp(17px,1.25vw,24px)" } }}><Highlight lead={c.text} rest={c.rest} /></Box>
              <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }} data-rise>
                <Tags items={c.tags[0]} />
                <Tags items={c.tags[1]} />
              </Box>
            </Box>
            </Box>
          </Box>
        ))}
        <Box component="li" className="line-top" aria-hidden="true" />
      </Box>
    </Box>
  );
}
