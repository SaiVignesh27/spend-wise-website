import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #111418 0%, #0E6B63 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 30, color: "#E4F2EF", letterSpacing: 4, textTransform: "uppercase" }}>
          Personal finance for India
        </div>
        <div style={{ fontSize: 96, fontWeight: 800, marginTop: 24 }}>{site.name}</div>
        <div style={{ fontSize: 40, marginTop: 16, opacity: 0.9 }}>{site.tagline}</div>
      </div>
    ),
    { ...size },
  );
}
