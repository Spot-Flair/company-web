import type { Metadata } from "next";
import Link from "next/link";
import Box from "@mui/material/Box";
import PageFrame from "@/components/layout/PageFrame";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Box component="section" className="container" sx={{ minHeight: "100svh", display: "grid", placeItems: "center", textAlign: "center", pt: "var(--header-h)" }}>
        <div>
          <p className="mono muted">[ Error 404 ]</p>
          <h1 style={{ margin: "12px 0", fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: "clamp(100px,22vw,420px)", lineHeight: 0.9 }}>404</h1>
          <p className="lead" style={{ margin: "0 auto 28px", maxWidth: "28ch" }}>This page doesn&apos;t exist <span className="hl">or has moved.</span></p>
          <Link href="/" className="mono btn btn-outline" data-cursor="Home" style={{ paddingInline: 22 }}>Back to home</Link>
        </div>
      </Box>
      <PageFrame cta={false} footer="minimal" />
    </>
  );
}
