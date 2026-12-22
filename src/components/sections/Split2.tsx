import Box from "@mui/material/Box";

/** 3-column page grid: label/aside in column 1, content spanning 2. */
export default function Split2({ aside, children, py = true }: { aside?: React.ReactNode; children: React.ReactNode; py?: boolean }) {
  return (
    <Box component="section" className="container" sx={{ py: py ? { xs: 6, md: "clamp(70px,7vw,140px)" } : 0, display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3,1fr)" }, columnGap: "var(--gap)", rowGap: 3 }}>
      <Box>{aside}</Box>
      <Box sx={{ gridColumn: { md: "span 2" } }}>{children}</Box>
    </Box>
  );
}
