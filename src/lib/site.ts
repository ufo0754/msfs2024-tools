export const SITE_CONFIG = {
  name: "MSFS 2024 Tools",
  gameName: "Microsoft Flight Simulator 2024",
  fullName: "MSFS 2024 Tools — VRAM Budget Optimizer, VR OpenXR & Career ROI Calculator",
  url: "https://www.msfs2024tools.com",
  description:
    "Interactive Microsoft Flight Simulator 2024 planning tools: estimate GPU VRAM usage before flights, tune TLOD/OLOD and VR OpenXR presets, and calculate Career Mode aircraft break-even ROI.",
  email: "hello@msfs2024tools.com",
  themeKey: "msfs24_theme",
  clarityProjectId: process.env.NEXT_PUBLIC_CLARITY_ID || "zzjy80bflb",
  sameAs: (process.env.NEXT_PUBLIC_SAME_AS ?? "")
    .split(",")
    .map((u) => u.trim())
    .filter(Boolean) as readonly string[],
  steamAppId: "2537590",
  indexNowKey: "a7f3d91b4c8e2056f1b4d8a2c9e73015",
} as const;
