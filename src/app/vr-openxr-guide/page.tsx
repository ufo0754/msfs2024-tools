import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/vr-openxr-guide", {
  title: "MSFS 2024 VR OpenXR Optimization Guide",
  description: "Tuning presets for MSFS 2024 in VR across Quest 3, Pimax, and Reverb G2 using OpenXR and DLSS.",
});
const FAQS = [{ q: "What TLOD should I run in MSFS 2024 VR?", a: "Start at TLOD 50–100 for smooth approach frames before increasing resolution scaling or cloud quality." }];
export default function Page() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>MSFS 2024 VR OpenXR Guide</h1>
      <GuideContext path="/vr-openxr-guide" />
      <section className="space-y-3 rounded-2xl border p-6 text-sm leading-relaxed" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
        <p>Keep <strong style={{ color: "var(--ap-text)" }}>DLSS Quality or Balanced</strong> enabled first to read cockpit glass displays clearly while trimming pixel cost. Pair with Medium volumetric clouds and TLOD 50–100 on 12 GB cards.</p>
      </section>
      <GuideFaq items={FAQS} />
    </div>
  );
}
