import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/autofps-presets", {
  title: "MSFS 2024 AutoFPS Dynamic TLOD Presets",
  description: "Recommended ground-to-cruise TLOD and OLOD target presets for smoother landings and crisp cruise views.",
});
const FAQS = [{ q: "Why use lower TLOD on the ground?", a: "Airport buildings, AI traffic, and terrain draw calls peak on approach; dropping TLOD near ground level keeps frame times consistent." }];
export default function Page() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>MSFS 2024 AutoFPS Presets</h1>
      <GuideContext path="/autofps-presets" />
      <section className="space-y-2 rounded-2xl border p-6 text-sm" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
        <p><strong style={{ color: "var(--ap-text)" }}>Ground (0–1,000 ft AGL):</strong> TLOD 50–75 · OLOD 75</p>
        <p><strong style={{ color: "var(--ap-text)" }}>Climb / Approach (1,000–3,000 ft AGL):</strong> TLOD 100–125 · OLOD 100</p>
        <p><strong style={{ color: "var(--ap-text)" }}>Cruise (3,000+ ft AGL):</strong> TLOD 150–200 · OLOD 100–150</p>
      </section>
      <GuideFaq items={FAQS} />
    </div>
  );
}
