import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = "Sushma — Creative Communication & Visual Storytelling";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#f4f0e8",
          color: "#14110f",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 22, letterSpacing: 6, textTransform: "uppercase", color: "#686159" }}>
            Portfolio · {site.location}
          </span>
          <div style={{ width: 22, height: 22, borderRadius: 999, background: "#a8472a" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 190, lineHeight: 0.9, letterSpacing: -10, fontWeight: 600 }}>Sushma</span>
          <span style={{ marginTop: 28, fontSize: 40, color: "#8f3a20", fontFamily: "Georgia, serif", fontStyle: "italic" }}>{site.role}</span>
        </div>
        <span style={{ fontSize: 24, color: "#686159" }}>
          {site.description}
        </span>
      </div>
    ),
    size,
  );
}
