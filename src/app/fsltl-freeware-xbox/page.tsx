import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/fsltl-freeware-xbox", {
  title: "MSFS 2024 FSLTL VRAM Optimization, Freeware & Xbox Series X Guide",
  description:
    "Cut FSLTL traffic VRAM footprint by ~80% with Downscaler, diagnose MainThread vs GPU bottlenecks in Dev Mode, tune FlyByWire/GSX, and optimize Xbox Series X performance.",
});

const FAQS = [
  { q: "How do I cut FSLTL traffic size and VRAM usage in MSFS 2024?", a: "Run the freeware FSLTL Downscaler utility to resize 4K liveries to 1024px (shrinking ~55 GB to ~6 GB), disable default in-sim AI traffic, and cap concurrent spawns around 50–60 aircraft." },
  { q: "How can I tell if MSFS 2024 is CPU-bound or GPU-bound?", a: "Enable Developer Mode → Display FPS. 'Limited by MainThread' means CPU-bound (lower TLOD/traffic); 'Limited by GPU' means graphics-bound (lower clouds/shadows/resolution)." },
];

export default function FsltlFreewareXboxPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
        MSFS 2024 FSLTL, Freeware &amp; Xbox Series X Guide
      </h1>
      <GuideContext path="/fsltl-freeware-xbox" />
      <div className="grid gap-4 md:grid-cols-2 text-sm leading-relaxed">
        <section className="rounded-2xl border p-5 space-y-2" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
          <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>PC: FSLTL, FlyByWire &amp; GSX</h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li><strong style={{ color: "var(--ap-text)" }}>FSLTL Downscaler:</strong> Compress 4K textures to 1024px to trim folder size by ~80% (~55 GB → ~6 GB) and curb airport VRAM spikes.</li>
            <li><strong style={{ color: "var(--ap-text)" }}>Injector Cap:</strong> Turn off default MSFS traffic and cap FSLTL at ~50–60 concurrent aircraft.</li>
            <li><strong style={{ color: "var(--ap-text)" }}>Glass Cockpit Refresh:</strong> Set to Medium to ease CPU MainThread pressure in heavy airliners (FlyByWire / Fenix).</li>
          </ul>
        </section>
        <section className="rounded-2xl border p-5 space-y-2" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
          <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>Xbox Series X|S Tuning</h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Enable <strong style={{ color: "var(--ap-text)" }}>4K / VRR (Variable Refresh Rate)</strong> on compatible displays to smooth out minor frame dips.</li>
            <li>Lower online &amp; parked ground aircraft density when flying into dense handcrafted airports.</li>
            <li>Periodically clear <strong style={{ color: "var(--ap-text)" }}>Rolling Cache</strong> to prevent memory stutter buildup during long sessions.</li>
          </ul>
        </section>
      </div>
      <GuideFaq items={FAQS} />
    </div>
  );
}
