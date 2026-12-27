import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/rtx-40-50-settings", {
  title: "MSFS 2024 RTX 40 & 50 Series Settings Guide",
  description: "Recommended DLSS, Frame Generation, and VRAM-safe graphics presets for RTX 4070, 4080, 4090, and RTX 50 series GPUs.",
});
const FAQS = [{ q: "Does Frame Generation increase VRAM usage?", a: "Yes. Frame Generation allocates extra memory buffers, so ensure at least 1.5–2 GB of headroom before enabling it." }];
export default function Page() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>RTX 40 &amp; 50 Series Settings</h1>
      <GuideContext path="/rtx-40-50-settings" />
      <section className="space-y-2 rounded-2xl border p-6 text-sm" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
        <p><strong style={{ color: "var(--ap-text)" }}>12 GB Cards (e.g. RTX 4070):</strong> 1440p DLSS Quality + Frame Gen, High textures, TLOD 100.</p>
        <p><strong style={{ color: "var(--ap-text)" }}>16 GB Cards (e.g. RTX 4080 / 5080):</strong> 4K DLSS Quality + Frame Gen, Ultra textures, TLOD 150.</p>
        <p><strong style={{ color: "var(--ap-text)" }}>24 GB+ Cards:</strong> 4K Native/DLAA or DLSS Quality, Ultra textures, TLOD 200+.</p>
      </section>
      <GuideFaq items={FAQS} />
    </div>
  );
}
