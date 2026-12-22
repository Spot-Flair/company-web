import { ImageResponse } from "next/og";
import { site } from "@/data/site";
import { background, logo } from "@/theme/colors";

export const alt = `${site.name}: ${site.description}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The card shown when a page is shared. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background, color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 40 }}>
          <div style={{ width: 36, height: 36, borderRadius: 36, background: logo.coral }} />
          {site.name}
        </div>
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.15, maxWidth: 980 }}>{site.description}</div>
        <div style={{ display: "flex", fontSize: 30, color: logo.coral }}>{site.summary}</div>
      </div>
    ),
    size,
  );
}
