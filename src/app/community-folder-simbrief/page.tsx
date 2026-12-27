import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { CommunityPathCopyClient } from "@/components/CommunityPathCopyClient";

export const metadata = pageMetadata("/community-folder-simbrief", {
  title: "MSFS 2024 Community Folder Location, SimBrief EFB & Rolling Cache",
  description:
    "Copy the exact MSFS 2024 Community folder path (MS Store & Steam), fix SimBrief EFB import straight-line bugs, and size Rolling Cache (20–64 GB) properly.",
});

const FAQS = [
  { q: "Why does my SimBrief route import as a straight magenta line in MSFS 2024?", a: "Clear any pre-loaded waypoints on the World Map before spawning. Import your route strictly via the EFB SimBrief Dispatch app once inside the cockpit." },
  { q: "What size should Rolling Cache be set to in MSFS 2024?", a: "Most community guides recommend 20 GB to 64 GB on a fast SSD to reduce live photogrammetry and texture streaming stutters." },
];

export default function CommunitySimBriefPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
        MSFS 2024 Community Folder &amp; SimBrief EFB Guide
      </h1>
      <CommunityPathCopyClient />
      <GuideContext path="/community-folder-simbrief" />
      <section className="space-y-2 rounded-2xl border p-5 text-sm leading-relaxed" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
        <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>SimBrief EFB Quick Workflow</h2>
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>Install the free SimBrief EFB App into the <code className="font-mono">Community</code> folder path above.</li>
          <li>Generate your Operational Flight Plan on SimBrief first.</li>
          <li>Spawn cold-and-dark without World Map waypoints, open the EFB tablet, click <strong style={{ color: "var(--ap-text)" }}>SimBrief Dispatch → Import Route</strong>, and send it to avionics.</li>
        </ol>
      </section>
      <GuideFaq items={FAQS} />
    </div>
  );
}
