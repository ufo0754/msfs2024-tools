import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/passive-income-chart", {
  title: "MSFS 2024 Passive Income Aircraft Chart, Insurance & Sim Rate Tips",
  description:
    "Compare top MSFS 2024 Career Mode passive income aircraft (Cessna 208B Grand Caravan EX, C172, DA62, ES-30, PC-12 NGX), insurance costs, and Sim Rate pitfalls.",
});

const ROWS = [
  { aircraft: "Cessna 172 Skyhawk", company: "Flightseeing / Light Cargo", estHourly: "Low–Moderate", payback: "Fastest ROI% (starter discount)", note: "Keep your discounted starter plane forever for low-risk passive credits." },
  { aircraft: "Cessna 208B Grand Caravan EX", company: "Cargo / Medevac", estHourly: "~73k–77k Cr/hr*", payback: "~17–19 hrs*", note: "Top community-cited passive workhorse balancing cost and uptime." },
  { aircraft: "Diamond DA62", company: "Charter / VIP", estHourly: "Moderate–High*", payback: "Solid mid-tier", note: "Twin-engine reliability with manageable maintenance overhead." },
  { aircraft: "Heart Aerospace ES-30", company: "Passenger / Regional", estHourly: "High*", payback: "Mid-tier", note: "Popular regional passenger pick with low fuel overhead." },
  { aircraft: "Pilatus PC-12 NGX", company: "Medium Cargo / VIP", estHourly: "High*", payback: "Long-term scaler", note: "Strong pressurized workhorse once you can absorb repairs and insurance." },
] as const;

const FAQS = [
  {
    q: "How is passive income calculated in MSFS 2024 Career Mode?",
    a: "Community tracking indicates passive income accrues based on your active playtime/freelance flying hours, multiplied by each aircraft's assigned company branch and operating condition—not offline real-world clock time.",
  },
  {
    q: "Why did my insurance or wear-and-tear spike unexpectedly?",
    a: "Heavy landings, failed missions, and aggressive time compression (Sim Rate) can trigger disproportionate wear or mismatched expense calculations. Standard real-time flying gives the most predictable net profit.",
  },
];

export default function PassiveIncomeChartPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
          MSFS 2024 Passive Income Aircraft Chart
        </h1>
        <p className="max-w-2xl text-sm" style={{ color: "var(--ap-muted)" }}>
          Reference comparison of popular Career Mode fleet aircraft based on community tracking—plus insurance, wear-and-tear, and Sim Rate caveats.
        </p>
      </div>

      <GuideContext path="/passive-income-chart" />

      <div
        className="overflow-x-auto rounded-xl border"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <table className="w-full min-w-[600px] text-left text-xs">
          <thead style={{ backgroundColor: "var(--ap-recessed)" }}>
            <tr>
              <th className="px-4 py-2.5 font-semibold">Aircraft</th>
              <th className="px-4 py-2.5 font-semibold">Best Company</th>
              <th className="px-4 py-2.5 font-semibold">Est. Passive / hr</th>
              <th className="px-4 py-2.5 font-semibold">Payback Profile</th>
              <th className="px-4 py-2.5 font-semibold">Fleet Note</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.aircraft} className="border-t" style={{ borderColor: "var(--ap-border)" }}>
                <td className="px-4 py-2 font-medium" style={{ color: "var(--ap-text)" }}>{r.aircraft}</td>
                <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{r.company}</td>
                <td className="px-4 py-2 font-mono">{r.estHourly}</td>
                <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{r.payback}</td>
                <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs" style={{ color: "var(--ap-muted)" }}>
        *Figures marked with an asterisk are community-reported planning estimates from r/MicrosoftFlightSim tracking charts and fluctuate with sim economy patches and mission payouts.
      </p>

      <section
        className="space-y-2 rounded-2xl border p-5 text-sm leading-relaxed"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}
      >
        <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>
          Insurance, Maintenance &amp; Sim Rate Warnings
        </h2>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>The same aircraft earns differently depending on which company specialization it operates under (Cargo vs. VIP vs. Medevac).</li>
          <li>Cheaper planes consistently deliver faster break-even times than ultra-expensive commercial jets that suffer high acquisition cost and limited contract scaling.</li>
          <li>Avoid abusing high Sim Rate during career flights—community reports note unpredictable wear and insurance calculations compared with real-time flying.</li>
        </ul>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href="/career-roi-calculator" className="rounded-lg px-4 py-2 text-xs font-semibold text-white" style={{ backgroundColor: "var(--ap-accent)" }}>
          Open Career ROI Calculator
        </Link>
        <Link href="/career-companies-guide" className="rounded-lg border px-4 py-2 text-xs font-semibold" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
          Career Companies Guide
        </Link>
      </div>

      <GuideFaq items={FAQS} />
    </div>
  );
}
