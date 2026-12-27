import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { CareerRoiClient } from "@/components/CareerRoiClient";
import { AIRCRAFT_PRESETS } from "@/lib/msfs-data";

export const metadata = pageMetadata("/career-roi-calculator", {
  title: "MSFS 2024 Career Mode Aircraft ROI Calculator",
  description:
    "Calculate net hourly profit and break-even flight hours for MSFS 2024 Career Mode aircraft: starter Cessna 172, Cirrus Vision Jet G2, and Pilatus PC-12 NGX.",
});

const FAQS = [
  {
    q: "Should I sell my first discounted Cessna 172 in Career Mode?",
    a: "No. Your initial aircraft purchase comes with a massive one-time startup discount (~25,950 Cr used). Selling it means replacing it later at full market price (~490k–500k Cr).",
  },
];

export default function CareerRoiPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>MSFS 2024 Career Mode ROI Calculator</h1>
        <p className="max-w-2xl text-sm" style={{ color: "var(--ap-muted)" }}>Compare purchase price, maintenance, and fuel overhead to see how many flight hours each plane takes to pay itself back.</p>
      </div>
      <CareerRoiClient />
      <GuideContext path="/career-roi-calculator" />
      <div className="overflow-x-auto rounded-xl border" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
        <table className="w-full min-w-[540px] text-left text-xs">
          <thead style={{ backgroundColor: "var(--ap-recessed)" }}>
            <tr>
              <th className="px-4 py-2.5 font-semibold">Aircraft</th>
              <th className="px-4 py-2.5 font-semibold">Company</th>
              <th className="px-4 py-2.5 font-semibold">Ref. Price (Cr)</th>
              <th className="px-4 py-2.5 font-semibold">Strategy Note</th>
            </tr>
          </thead>
          <tbody>
            {AIRCRAFT_PRESETS.map((p) => (
              <tr key={p.id} className="border-t" style={{ borderColor: "var(--ap-border)" }}>
                <td className="px-4 py-2 font-medium" style={{ color: "var(--ap-text)" }}>{p.name}</td>
                <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{p.company}</td>
                <td className="px-4 py-2 font-mono">{p.price.toLocaleString()}</td>
                <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{p.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <GuideFaq items={FAQS} />
    </div>
  );
}
