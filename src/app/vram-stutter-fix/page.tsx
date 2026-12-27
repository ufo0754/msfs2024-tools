import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/vram-stutter-fix", {
  title: "MSFS 2024 VRAM Stutter Fix (8GB & 12GB GPUs)",
  description: "Stop MSFS 2024 VRAM overflow stutters when panning at airports on 8GB and 12GB graphics cards.",
});
const FAQS = [{ q: "Which setting saves the most VRAM in MSFS 2024?", a: "Texture Resolution and Off-Screen Terrain Pre-Caching have the biggest immediate impact on dedicated GPU memory consumption." }];
export default function Page() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>MSFS 2024 VRAM Stutter Fix</h1>
      <GuideContext path="/vram-stutter-fix" />
      <section className="space-y-3 rounded-2xl border p-6 text-sm leading-relaxed" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
        <ul className="list-disc space-y-2 pl-5">
          <li>Drop <strong style={{ color: "var(--ap-text)" }}>Texture Resolution</strong> down one notch if dedicated VRAM sits above 90% at the gate.</li>
          <li>Set <strong style={{ color: "var(--ap-text)" }}>Off-Screen Terrain Pre-Caching</strong> to Medium for 8GB–12GB cards.</li>
          <li>Lower <strong style={{ color: "var(--ap-text)" }}>TLOD</strong> to 50–100 at dense hand-crafted airports, then raise at cruise altitude.</li>
        </ul>
      </section>
      <GuideFaq items={FAQS} />
    </div>
  );
}
