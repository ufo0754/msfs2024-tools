import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url.replace(/\/$/, "");
  return [
    { url: `${base}/`, lastModified: "2026-12-27", changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/career-roi-calculator`, lastModified: "2026-12-27", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/career-companies-guide`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/passive-income-chart`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/community-folder-simbrief`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.95 },
    { url: `${base}/career-s-rank-certifications`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/tod-crosswind-calculator`, lastModified: "2026-12-27", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/sim-updates-patch-notes`, lastModified: "2026-12-27", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/fsltl-freeware-xbox`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/ils-autopilot-guide`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/vram-stutter-fix`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/vr-openxr-guide`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/autofps-presets`, lastModified: "2026-12-25", changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/rtx-40-50-settings`, lastModified: "2026-12-25", changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/controls-hotas-mapping`, lastModified: "2026-12-25", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/pc-crash-troubleshooting`, lastModified: "2026-12-25", changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/about`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/privacy`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/terms`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/contact`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.3 },
  ];
}
