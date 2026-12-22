import Box from "@mui/material/Box";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Media from "@/components/ui/Media";

export default function TeamHero() {
  return (
    <Box component="section" sx={{ position: "relative", minHeight: "min(100svh, 56vw)", "@media (max-width:767px)": { minHeight: "90svh" }, display: "flex", flexDirection: "column", justifyContent: "space-between", isolation: "isolate", overflow: "hidden" }}>
      <Media tone="steel" sx={{ position: "absolute", inset: 0, height: "100%", zIndex: -2 }} />
      <Box sx={{ position: "absolute", inset: 0, zIndex: -1, background: "linear-gradient(180deg,color-mix(in srgb, var(--bg-deep) 20%, transparent),color-mix(in srgb, var(--bg-deep) 65%, transparent))" }} />
      <Box className="container" sx={{ pt: "calc(var(--header-h) + 8px)" }}>
        <Breadcrumb current="Team" />
      </Box>
      <Box className="container" sx={{ pb: { xs: 5, md: "clamp(28px,3vw,56px)" } }}>
        <span className="mono muted">[ Our team ]</span>
        <h1 className="h-xl" data-split style={{ marginTop: 14, fontSize: "clamp(40px,5.2vw,100px)", maxWidth: "12ch" }}>Talented minds <span className="hl">shaping our vision</span></h1>
      </Box>
    </Box>
  );
}
