import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("title") || "Event operations and live prize draws").slice(0, 92);

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "68px 74px", background: "#F8FAF0", color: "#000000", fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 18, height: 18, borderRadius: 9, background: "#F37772" }} />
        <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-1px" }}>Raffora</span>
        <span style={{ marginLeft: "auto", fontSize: 16, letterSpacing: "3px", color: "#000000" }}>PEOPLE. MOMENTS. POSSIBILITIES.</span>
      </div>
      <div style={{ width: 960, display: "flex", fontSize: 66, lineHeight: 1.06, fontWeight: 700, letterSpacing: "-4px" }}>{title}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 20, color: "#000000" }}>
        <span style={{ width: 50, height: 2, background: "#F37772" }} />
        Event operations and live prize draws
      </div>
    </div>,
    { width: 1200, height: 630 }
  );
}
