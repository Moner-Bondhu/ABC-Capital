import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const dynamic = "force-static";
export const alt = site.name;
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
          justifyContent: "space-between",
          background: "#11172D",
          color: "#FFFFFF",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", borderTop: "6px solid #2F4BFF", paddingTop: 24, fontSize: 40 }}>{site.name}</div>
        <div style={{ display: "flex", fontSize: 60, lineHeight: 1.1, maxWidth: 980 }}>
          Early-stage investors in health, food, care, security and the built world.
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#8497B4" }}>New York · London · Singapore · Dubai</div>
      </div>
    ),
    size,
  );
}
