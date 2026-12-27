import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/sim-updates-patch-notes", {
  title: "MSFS 2024 Sim Updates (SU5, SU6 & SU7.4) Patch Notes Summary",
  description:
    "Key highlights from MSFS 2024 2026 Sim Updates: SU5 career/input fixes, SU6 (1.8.14.0) DA40 NG brakes, SU7 (1.9.18.0) Air Races & STOL Drag, WASM memory & Safe Mode.",
});

const UPDATES = [
  { ver: "SU 7 & 7.1–7.4 (Oct–Dec 2026)", verNum: "1.9.18.0+", notes: "Free return of National Championship Air Races (Roswell course + STOL Drag), wake turbulence & engine wear physics, and stability hotfixes." },
  { ver: "SU 6 (Aug 2026)", verNum: "1.8.14.0", notes: "Fixed notoriously weak brakes (e.g. Diamond DA40 NG), general memory optimizations, and aircraft flight-model tuning." },
  { ver: "SU 5 (Apr 2026)", verNum: "Major QoL", notes: "Large stability pass covering Career Mode, control/HOTAS icon assignments, Safe Mode launch recovery, and WASM gauge memory cuts." },
] as const;

const FAQS = [
  { q: "What does Safe Mode do after a crash in MSFS 2024?", a: "Safe Mode temporarily disables Community folder add-ons and ported MSFS 2020 Marketplace packages so you can isolate faulty mods on startup." },
];

export default function SimUpdatesPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
        MSFS 2024 Sim Updates &amp; Patch Notes (2026)
      </h1>
      <GuideContext path="/sim-updates-patch-notes" />
      <div className="overflow-x-auto rounded-xl border" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
        <table className="w-full min-w-[540px] text-left text-xs">
          <thead style={{ backgroundColor: "var(--ap-recessed)" }}>
            <tr>
              <th className="px-4 py-2.5 font-semibold">Sim Update</th>
              <th className="px-4 py-2.5 font-semibold">Version</th>
              <th className="px-4 py-2.5 font-semibold">Major Highlights</th>
            </tr>
          </thead>
          <tbody>
            {UPDATES.map((u) => (
              <tr key={u.ver} className="border-t" style={{ borderColor: "var(--ap-border)" }}>
                <td className="px-4 py-2 font-medium" style={{ color: "var(--ap-text)" }}>{u.ver}</td>
                <td className="px-4 py-2 font-mono" style={{ color: "var(--ap-accent)" }}>{u.verNum}</td>
                <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{u.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <section className="rounded-2xl border p-5 space-y-2 text-xs leading-relaxed" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
        <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>Official Release Sources</h2>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <a className="underline underline-offset-2" style={{ color: "var(--ap-text)" }} href="https://store.steampowered.com/news/app/2537590/view/679640408561549576" target="_blank" rel="noopener noreferrer">
              Sim Update 7.2 Release Notes [1.9.24.0] - Available Now (Nov 5, 2026)
            </a>
          </li>
          <li>
            <a className="underline underline-offset-2" style={{ color: "var(--ap-text)" }} href="https://store.steampowered.com/news/app/2537590/view/688650672310059881" target="_blank" rel="noopener noreferrer">
              December 10th, 2026 MSFS Weekly Briefing
            </a>
          </li>
          <li>
            <a className="underline underline-offset-2" style={{ color: "var(--ap-text)" }} href="https://store.steampowered.com/news/app/2537590" target="_blank" rel="noopener noreferrer">
              Official MSFS 2024 Steam News Hub
            </a>
          </li>
        </ul>
      </section>
      <GuideFaq items={FAQS} />
    </div>
  );
}
