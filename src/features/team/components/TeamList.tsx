import Box from "@mui/material/Box";
import Media from "@/components/ui/Media";
import { team } from "@/features/team/data";

/** Big centred names; the avatar for the hovered/active name fades in beside it. */
export default function TeamList() {
  return (
    <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0, display: "grid", gap: { xs: 4, md: "clamp(18px,2vw,40px)" } }}>
      {team.map((m) => (
        <Box component="li" key={m.name} className="team-row" data-reveal sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr auto 1fr" }, alignItems: "center", gap: { xs: 1.5, md: "var(--gap)" }, color: "var(--dim)", transition: "color .35s", "&:hover": { color: "var(--fg)" } }}>
          <span className="mono" style={{ fontSize: "clamp(9px,.62vw,12px)", order: 0 }}>{m.role}</span>
          <h3 style={{ margin: 0, fontSize: "clamp(30px,3.2vw,60px)", fontWeight: 500, letterSpacing: "-0.03em", display: "flex", alignItems: "center", gap: 18, justifyContent: "center" }}>
            {m.name}
            <Media tone={m.tone} sx={{ width: "clamp(44px,3.6vw,68px)", aspectRatio: "1", borderRadius: "50%", flexShrink: 0, opacity: 0.0, transition: "opacity .35s", ".team-row:hover &": { opacity: 1 } }} />
          </h3>
          <span />
        </Box>
      ))}
    </Box>
  );
}
