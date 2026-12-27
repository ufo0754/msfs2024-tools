import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/career-companies-guide", {
  title: "MSFS 2024 Career Companies Progression Guide",
  description: "Best starting company progression in MSFS 2024 Career Mode from Flightseeing and Light Cargo to Pilatus PC-12 Medium Cargo.",
});
const FAQS = [{ q: "Which aircraft gives the best mid-game ROI?", a: "The Pilatus PC-12 NGX is widely favored for Medium Cargo and VIP missions thanks to strong payload, speed, and consistent contract availability." }];
export default function Page() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>MSFS 2024 Career Companies Guide</h1>
      <GuideContext path="/career-companies-guide" />
      <section className="space-y-3 rounded-2xl border p-6 text-sm leading-relaxed" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
        <ol className="list-decimal space-y-2 pl-5">
          <li><strong style={{ color: "var(--ap-text)" }}>Keep your starter C172:</strong> Exploit the first-purchase discount (~25,950 Cr used) and hold it forever for low-risk passive income.</li>
          <li><strong style={{ color: "var(--ap-text)" }}>Avoid early luxury traps:</strong> Jumping into expensive jets too early can stall cash flow due to steep maintenance costs.</li>
          <li><strong style={{ color: "var(--ap-text)" }}>Scale to the PC-12 NGX:</strong> Unlock Medium Cargo / VIP routes once you have a multi-million credit buffer for repairs and insurance.</li>
        </ol>
      </section>
      <GuideFaq items={FAQS} />
    </div>
  );
}
