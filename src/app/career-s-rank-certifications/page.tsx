import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/career-s-rank-certifications", {
  title: "MSFS 2024 Career Mode S-Rank, Certifications & Maintenance Guide",
  description:
    "Avoid early certification traps in MSFS 2024 Career Mode: save for your first Cargo company, cut repair bills with line-item Delegated Maintenance, and earn No-Skip S-Rank payouts.",
});

const FAQS = [
  { q: "Should I buy expensive certifications right away in MSFS 2024?", a: "No. Hold off on luxury jet ratings until your first Cargo company generates steady income; prioritize saving ~25,000 Cr for your starter company and discounted aircraft first." },
  { q: "How do I reduce huge Delegated Maintenance repair bills?", a: "Open individual maintenance categories instead of accepting a blanket repair—fixing only worn line items often saves substantially more credits." },
];

export default function CareerSRankPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
        MSFS 2024 S-Rank, Certifications &amp; Maintenance Tips
      </h1>
      <GuideContext path="/career-s-rank-certifications" />
      <section className="space-y-2 rounded-2xl border p-5 text-sm leading-relaxed" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong style={{ color: "var(--ap-text)" }}>Cargo over Sightseeing:</strong> Cargo contracts pay better per hour with hefty No-Skip distance bonuses and fewer repetitive loops.</li>
          <li><strong style={{ color: "var(--ap-text)" }}>Line-item Maintenance:</strong> Always expand Delegated Maintenance categories to repair only failing parts instead of clicking blanket repair.</li>
          <li><strong style={{ color: "var(--ap-text)" }}>Keep S-Rank Reputation:</strong> Avoid overspeeding flaps/gear, hit ATC check-ins, and finish flights smoothly without skipping cruise/descent legs.</li>
          <li><strong style={{ color: "var(--ap-text)" }}>Sim Rate + ATC Tip:</strong> Cancel IFR during long cruises if using Sim Rate acceleration to avoid missed-handoff reputation hits, then announce approach manually.</li>
        </ul>
      </section>
      <GuideFaq items={FAQS} />
    </div>
  );
}
