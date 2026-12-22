import Box from "@mui/material/Box";
import Breadcrumb from "@/components/ui/Breadcrumb";

type Props = {
  /** Page name shown at the end of the breadcrumb. */
  current: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  tags?: string[];
  count?: number;
  label?: string;
  center?: boolean;
  minHeight?: string;
};

/** Shared inner-page hero: breadcrumb → big title → lead + tag columns. */
export default function PageHero({ current, title, sub, tags, count, label, center, minHeight = "min(100svh, 62vw)" }: Props) {
  return (
    <Box component="section" className="container" sx={{ position: "relative", minHeight: { xs: "88svh", md: minHeight }, display: "flex", flexDirection: "column", pt: "calc(var(--header-h) + 8px)", pb: { xs: 5, md: "clamp(28px,3vw,56px)" } }}>
      <Breadcrumb current={current} />
      <Box sx={{ my: "auto", py: 6, textAlign: center ? "center" : "left", display: "grid", gap: "clamp(20px,2.4vw,44px)", justifyItems: center ? "center" : "start" }}>
        {label && <span className="mono muted">[ {label} ]</span>}
        <h1 className="h-xl" data-split style={{ fontSize: "clamp(40px,5.2vw,100px)", maxWidth: center ? "14ch" : undefined }}>
          {title}
          {count != null && <sup className="mono" style={{ fontSize: "0.32em", color: "var(--dim)", marginLeft: 8, letterSpacing: 0, verticalAlign: "super" }}>({count})</sup>}
        </h1>
        {sub && <p className="lead" data-reveal style={{ fontSize: "clamp(18px,1.5vw,28px)", maxWidth: "26ch" }}>{sub}</p>}
        {tags && (
          <Box component="ul" data-reveal="fade" className="mono muted" sx={{ listStyle: "none", p: 0, m: 0, display: "grid", gridTemplateColumns: "repeat(2,max-content)", columnGap: "clamp(24px,4vw,80px)", rowGap: 0 }}>
            {tags.map((t) => <li key={t}>{t}</li>)}
          </Box>
        )}
      </Box>
    </Box>
  );
}
