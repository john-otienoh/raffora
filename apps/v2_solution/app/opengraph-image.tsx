import { ImageResponse } from "next/og";

// Branded fallback for social previews. Pages without their own image use this one.
export const alt = "Raffora: People. Moments. Possibilities.";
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
          padding: "72px",
          background: "#14213d",
          color: "#ffffff",
          fontFamily: "sans-serif"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px", fontSize: 30, fontWeight: 700 }}>
          <div style={{ width: 22, height: 22, borderRadius: 6, background: "#f16b5b" }} />
          Raffora
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05, maxWidth: 980 }}>
            Event technology for organisers.
          </div>
          <div style={{ fontSize: 30, color: "#a3e1ff", maxWidth: 960 }}>
            Ticketing, fundraising, auctions, prize draws and audience engagement, in one platform.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#55b588", fontWeight: 600 }}>People. Moments. Possibilities.</div>
      </div>
    ),
    { ...size }
  );
}
