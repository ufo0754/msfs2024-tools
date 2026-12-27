import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/controls-hotas-mapping", {
  title: "MSFS 2024 HOTAS, Yoke & Rudder Mapping Checklist",
  description: "Organize MSFS 2024 per-aircraft control profiles cleanly across single props, turboprops, airliners, and helicopters.",
});
const FAQS = [{ q: "Why did my bindings disappear after switching planes?", a: "MSFS 2024 supports per-category control profiles. Make sure your custom profile is marked as default for that aircraft category." }];
export default function Page() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>HOTAS &amp; Rudder Mapping Checklist</h1>
      <GuideContext path="/controls-hotas-mapping" />
      <section className="space-y-2 rounded-2xl border p-6 text-sm" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
        <p>Priority axes to verify first: Ailerons, Elevator, Rudder, Throttle, Mixture/Condition Lever, Toe Brakes, Trim Wheel, and Cockpit Camera Reset.</p>
      </section>
      <GuideFaq items={FAQS} />
    </div>
  );
}
