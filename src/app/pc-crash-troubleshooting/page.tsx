import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/pc-crash-troubleshooting", {
  title: "MSFS 2024 CTD & Crash Troubleshooting Guide",
  description: "Isolate crashes to desktop in MSFS 2024 by checking Community folder add-ons, shader caches, and GPU drivers.",
});
const FAQS = [{ q: "What is the fastest way to isolate a CTD after a sim update?", a: "Temporarily rename your Community folder and load a default Cessna 172 at a rural airstrip to verify whether an add-on caused the crash." }];
export default function Page() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>MSFS 2024 Crash Troubleshooting</h1>
      <GuideContext path="/pc-crash-troubleshooting" />
      <section className="space-y-2 rounded-2xl border p-6 text-sm" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>Temporarily rename the <code className="font-mono">Community</code> folder to rule out outdated add-ons.</li>
          <li>Clear GPU shader cache after major driver updates.</li>
          <li>Reset rolling cache if terrain tiles stall or corrupt mid-flight.</li>
        </ol>
      </section>
      <GuideFaq items={FAQS} />
    </div>
  );
}
