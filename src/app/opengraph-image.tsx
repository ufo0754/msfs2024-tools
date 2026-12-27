import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/lib/site";

export const alt = "MSFS 2024 Tools — VRAM Budget Optimizer & Career ROI Calculator";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", padding: 76, color: "#eef6ff", backgroundColor: "#07111f", justifyContent: "space-between", borderLeft: "22px solid #0ea5e9" }}>
      <div style={{ display: "flex", color: "#0ea5e9", fontSize: 28, letterSpacing: 4, fontWeight: 700 }}>FLIGHT SIM PLANNER · STEAM APP 2537590</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3 }}>{SITE_CONFIG.name}</div>
        <div style={{ color: "#bfd7f2", fontSize: 36 }}>VRAM Budget · VR OpenXR · Career Mode ROI Calculator</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", fontSize: 28, color: "#98b3cf" }}>msfs2024tools.com</div>
    </div>,
    size
  );
}
