import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { VramOptimizerClient } from "@/components/VramOptimizerClient";
import { VRAM_REFERENCE_ROWS } from "@/lib/msfs-data";

export const metadata = pageMetadata("/", {
  title: "MSFS 2024 VRAM Calculator, TLOD & VR OpenXR Optimizer",
  description:
    "Interactive Microsoft Flight Simulator 2024 VRAM budget calculator and TLOD/OLOD preset optimizer for 8GB–24GB GPUs, 1080p/1440p/4K flat displays, and VR headsets.",
});

const FAQS = [
  {
    q: "How much VRAM does MSFS 2024 need for smooth 1440p or VR flights?",
    a: "12 GB handles 1440p High settings comfortably with moderate TLOD (100–125). For 4K, heavy airliners, or VR headsets, 16 GB or 24 GB gives much safer headroom against camera-pan stutters.",
  },
  {
    q: "Are the VRAM numbers exact benchmarks?",
    a: "No. They are planning estimates designed to highlight overflow risk early so you know when to lower Texture Resolution, Pre-Caching, or TLOD before launching a long flight.",
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--ap-accent)" }}>
          VRAM Budget · VR OpenXR · Career ROI
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          MSFS 2024 VRAM Budget &amp; TLOD Optimizer
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Size your GPU VRAM margin before switching aircraft, airports, or VR headsets—and keep Career Mode profitable with our editable ROI calculator.
        </p>
        <div className="flex flex-wrap gap-2.5 pt-1">
          <Link href="/career-roi-calculator" className="rounded-lg px-4 py-2 text-xs font-semibold text-white" style={{ backgroundColor: "var(--ap-accent)" }}>Career ROI Calculator</Link>
          <Link href="/vr-openxr-guide" className="rounded-lg border px-4 py-2 text-xs font-semibold" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>VR OpenXR Guide</Link>
        </div>
      </div>

      <VramOptimizerClient />
      <GuideContext path="/" />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>Quick VRAM Preset Reference Table</h2>
        <div className="overflow-x-auto rounded-xl border" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
          <table className="w-full min-w-[540px] text-left text-xs">
            <thead style={{ backgroundColor: "var(--ap-recessed)" }}>
              <tr>
                <th className="px-4 py-2.5 font-semibold">GPU VRAM</th>
                <th className="px-4 py-2.5 font-semibold">1080p Flat</th>
                <th className="px-4 py-2.5 font-semibold">1440p Flat</th>
                <th className="px-4 py-2.5 font-semibold">VR OpenXR</th>
              </tr>
            </thead>
            <tbody>
              {VRAM_REFERENCE_ROWS.map((r) => (
                <tr key={r.vram} className="border-t" style={{ borderColor: "var(--ap-border)" }}>
                  <td className="px-4 py-2 font-mono font-semibold" style={{ color: "var(--ap-text)" }}>{r.vram}</td>
                  <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{r.flat1080}</td>
                  <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{r.flat1440}</td>
                  <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{r.vr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <GuideFaq items={FAQS} />
    </div>
  );
}
