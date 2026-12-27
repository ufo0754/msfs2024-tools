import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { TodCrosswindCalcClient } from "@/components/TodCrosswindCalcClient";

export const metadata = pageMetadata("/tod-crosswind-calculator", {
  title: "MSFS 2024 Top of Descent (TOD) & Crosswind Calculator",
  description:
    "Fast interactive flight-sim calculator for Top of Descent (3:1 rule, target FPM) and runway headwind/crosswind components in MSFS 2024.",
});

const FAQS = [
  { q: "What is the 3-to-1 rule for Top of Descent?", a: "Multiply every 1,000 feet of altitude you need to lose by 3 nautical miles, then add 10–15 NM to slow down below 250 knots under 10,000 feet." },
  { q: "How do I estimate a 3° glide descent rate quickly?", a: "Multiply your ground speed in knots by 5 (for example, 400 kts × 5 = 2,000 feet per minute)." },
];

export default function TodCrosswindPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
        MSFS 2024 Top of Descent &amp; Crosswind Calculator
      </h1>
      <TodCrosswindCalcClient />
      <GuideContext path="/tod-crosswind-calculator" />
      <GuideFaq items={FAQS} />
    </div>
  );
}
