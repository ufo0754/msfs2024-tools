export const reviewedOn = "2026-12-27";

export const guides = {
  "/": {
    label: "VRAM & TLOD Optimizer",
    answer:
      "MSFS 2024 streams scenery dynamically, which pushes 8 GB GPUs into VRAM overflow stutters at 1440p, 4K, or VR. Lower Texture Resolution, Off-Screen Terrain Pre-Caching, and TLOD first to maintain stable headroom.",
    sources: [["Microsoft Flight Simulator 2024 on Steam", "https://store.steampowered.com/app/2537590/"]],
  },
  "/career-roi-calculator": {
    label: "Career ROI Calculator",
    answer:
      "Estimate net hourly income and break-even flight hours for Career Mode aircraft using editable baseline prices (including the discounted starter C172, Vision Jet G2, and Pilatus PC-12 NGX). Always adjust values to match your live marketplace.",
    sources: [["Microsoft Flight Simulator 2024 on Steam", "https://store.steampowered.com/app/2537590/"]],
  },
  "/career-companies-guide": {
    label: "Career Companies Guide",
    answer:
      "Never sell your first heavily discounted used Cessna 172 (~25,950 Cr) — replacing it later costs full market price (~490k–500k Cr). Scale steadily toward the Pilatus PC-12 NGX for Medium Cargo and VIP routes.",
    sources: [["Microsoft Flight Simulator 2024 on Steam", "https://store.steampowered.com/app/2537590/"]],
  },
  "/vram-stutter-fix": {
    label: "VRAM Stutter Fix",
    answer:
      "If frame times spike when turning your camera at busy airports, VRAM is spilling into system RAM. Drop Texture Resolution one tier, reduce Off-Screen Terrain Pre-Caching to Medium, and monitor actual dedicated memory usage.",
    sources: [["Microsoft Flight Simulator 2024 on Steam", "https://store.steampowered.com/app/2537590/"]],
  },
  "/vr-openxr-guide": {
    label: "VR OpenXR Guide",
    answer:
      "VR doubles rendering workload and amplifies VRAM pressure. Prioritize native runtime stability, modest TLOD (50–100), Medium clouds, and DLSS Quality/Balanced before increasing headset resolution.",
    sources: [["Microsoft Flight Simulator 2024 on Steam", "https://store.steampowered.com/app/2537590/"]],
  },
  "/autofps-presets": {
    label: "AutoFPS Presets",
    answer:
      "Dynamic TLOD/OLOD scaling keeps airport approach FPS smooth while letting terrain detail climb automatically above 2,000–3,000 ft AGL where GPU pressure eases.",
    sources: [["Microsoft Flight Simulator 2024 on Steam", "https://store.steampowered.com/app/2537590/"]],
  },
  "/rtx-40-50-settings": {
    label: "RTX 40/50 Settings",
    answer:
      "RTX 40 and 50 GPUs with 12–24 GB VRAM can pair DLSS Quality with Frame Generation on flat displays; keep VRAM headroom above 10% so heavy add-on airports never stall the pipeline.",
    sources: [["Microsoft Flight Simulator 2024 on Steam", "https://store.steampowered.com/app/2537590/"]],
  },
  "/controls-hotas-mapping": {
    label: "HOTAS & Rudder Mapping",
    answer:
      "Back up bindings by aircraft category (Single Prop, Turboprop, Airliner, Helicopter) because MSFS 2024 supports per-airframe control profiles.",
    sources: [["Microsoft Flight Simulator 2024 on Steam", "https://store.steampowered.com/app/2537590/"]],
  },
  "/pc-crash-troubleshooting": {
    label: "PC Crash Troubleshooting",
    answer:
      "When CTDs occur after updates, temporarily rename your Community folder, clear GPU shader cache, and test a default Cessna 172 at a rural airstrip before re-enabling add-ons.",
    sources: [["Microsoft Flight Simulator 2024 on Steam", "https://store.steampowered.com/app/2537590/"]],
  },
  "/passive-income-chart": {
    label: "Passive Income Chart",
    answer:
      "Community tracking shows passive income scales with active playtime, aircraft type, and company branch. Affordable workhorses like the Cessna 172 and Cessna 208B Grand Caravan EX typically pay back faster than ultra-expensive jets.",
    sources: [["Microsoft Flight Simulator 2024 on Steam", "https://store.steampowered.com/app/2537590/"]],
  },
  "/community-folder-simbrief": {
    label: "Community Folder & SimBrief",
    answer:
      "Use the exact MS Store or Steam Community folder path to install freeware and the SimBrief EFB app. Clear World Map waypoints before importing inside the cockpit tablet, and size Rolling Cache between 20 GB and 64 GB.",
    sources: [["Microsoft Flight Simulator 2024 on Steam", "https://store.steampowered.com/app/2537590/"]],
  },
  "/career-s-rank-certifications": {
    label: "S-Rank & Certifications",
    answer:
      "Skip non-essential early ratings until your first Cargo company is profitable, inspect Delegated Maintenance line-by-line to save credits, and fly No-Skip legs cleanly to stack S-Rank multipliers.",
    sources: [["Microsoft Flight Simulator 2024 on Steam", "https://store.steampowered.com/app/2537590/"]],
  },
  "/tod-crosswind-calculator": {
    label: "TOD & Crosswind Calculator",
    answer:
      "Use the 3-to-1 rule (3 NM per 1,000 ft to lose plus deceleration buffer) to find your Top of Descent, multiply ground speed by 5 for a 3° glide rate, and verify runway crosswind limits before approach.",
    sources: [["Microsoft Flight Simulator 2024 on Steam", "https://store.steampowered.com/app/2537590/"]],
  },
  "/sim-updates-patch-notes": {
    label: "Sim Updates (SU5–SU7.4)",
    answer:
      "2026 Sim Updates 5 through 7.4 brought major Career/HOTAS fixes, DA40 NG brake tuning, WASM memory reductions, Safe Mode recovery, and the free return of National Championship Air Races.",
    sources: [["Microsoft Flight Simulator 2024 on Steam", "https://store.steampowered.com/app/2537590/"]],
  },
  "/fsltl-freeware-xbox": {
    label: "FSLTL, Freeware & Xbox",
    answer:
      "Use Dev Mode Display FPS to identify MainThread vs GPU limits, shrink FSLTL liveries by ~80% with Downscaler, cap concurrent traffic at 50–60, and pair Xbox Series X with VRR.",
    sources: [["Microsoft Flight Simulator 2024 on Steam", "https://store.steampowered.com/app/2537590/"]],
  },
  "/ils-autopilot-guide": {
    label: "Autopilot & ILS Guide",
    answer:
      "Trim level first before engaging G1000 AP (ALT → HDG/NAV → VS/FLC → AP). For ILS approaches, tune NAV1, intercept below the glideslope at ≤30°, press APR/APP, and disconnect around 100–200 ft to flare.",
    sources: [["Microsoft Flight Simulator 2024 on Steam", "https://store.steampowered.com/app/2537590/"]],
  },
} as const;
