import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = "Sushma — Creative Communication & Digital Content Designer";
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
          background: "#062b63",
          color: "#fff",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 22, letterSpacing: 6, textTransform: "uppercase", color: "#9fd0fa" }}>
            Portfolio · {site.location}
          </span>
          <div style={{ width: 22, height: 22, borderRadius: 999, background: "#3b9fef" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 170, lineHeight: 0.9, letterSpacing: -8, fontWeight: 600 }}>SUSHMA</span>
          <span style={{ marginTop: 28, fontSize: 40, color: "#eaf4ff" }}>{site.role}</span>
        </div>
        <span style={{ fontSize: 24, color: "rgba(255,255,255,0.6)", fontFamily: "sans-serif" }}>
          {site.description}
        </span>
      </div>
    ),
    size,
  );
}
