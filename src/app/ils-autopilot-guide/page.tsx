import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/ils-autopilot-guide", {
  title: "MSFS 2024 Autopilot (G1000) & ILS Landing Beginner Guide",
  description:
    "Step-by-step MSFS 2024 G1000/G3000 autopilot setup order, 5-step ILS glideslope landing guide, and 30–45 minute reserve fuel rule.",
});

const FAQS = [
  { q: "Why does my autopilot turn the wrong way or dive in MSFS 2024?", a: "Stabilize the aircraft in straight-and-level flight first, then select your Altitude target, lateral mode (HDG or NAV), and vertical mode (VS or FLC) before engaging AP." },
  { q: "When should I press APR/APP for an ILS landing?", a: "Tune the runway ILS frequency into NAV1, intercept below the glideslope at an angle of 30° or less, then press APR/APP so the plane captures Localizer and Glideslope automatically." },
];

export default function IlsAutopilotPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
        MSFS 2024 Autopilot &amp; ILS Landing Guide
      </h1>
      <GuideContext path="/ils-autopilot-guide" />
      <div className="grid gap-4 md:grid-cols-2 text-sm leading-relaxed">
        <section className="rounded-2xl border p-5 space-y-2" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
          <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>G1000 Autopilot Order</h2>
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>Trim straight and level manually first.</li>
            <li>Dial in target <strong style={{ color: "var(--ap-text)" }}>ALT</strong>.</li>
            <li>Choose lateral mode: <strong style={{ color: "var(--ap-text)" }}>HDG</strong> or <strong style={{ color: "var(--ap-text)" }}>NAV</strong> (GPS).</li>
            <li>Choose vertical mode: <strong style={{ color: "var(--ap-text)" }}>VS</strong> or <strong style={{ color: "var(--ap-text)" }}>FLC</strong>.</li>
            <li>Engage master <strong style={{ color: "var(--ap-text)" }}>AP</strong> (default key <code className="font-mono">Z</code>).</li>
          </ol>
        </section>
        <section className="rounded-2xl border p-5 space-y-2" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
          <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>5-Step ILS Approach</h2>
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>Confirm and activate runway ILS frequency on <strong style={{ color: "var(--ap-text)" }}>NAV1</strong>.</li>
            <li>Approach at ≤30° angle <strong style={{ color: "var(--ap-text)" }}>below</strong> the glideslope altitude.</li>
            <li>Press <strong style={{ color: "var(--ap-text)" }}>APR / APP</strong> mode once near localizer centerline.</li>
            <li>Verify both <strong style={{ color: "var(--ap-text)" }}>LOC</strong> and <strong style={{ color: "var(--ap-text)" }}>GS</strong> needles center and begin descending.</li>
            <li>Disconnect AP at ~100–200 ft AGL to flare manually (and always carry 30–45 min reserve fuel).</li>
          </ol>
        </section>
      </div>
      <GuideFaq items={FAQS} />
    </div>
  );
}
