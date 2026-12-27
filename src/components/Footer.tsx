import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t py-8 text-xs" style={{ backgroundColor: "var(--ap-footer-bg)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
      <div className="mx-auto max-w-5xl space-y-4 px-4 sm:px-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl space-y-1">
            <p className="font-semibold" style={{ color: "var(--ap-text)" }}>{SITE_CONFIG.name} (Steam App {SITE_CONFIG.steamAppId})</p>
            <p className="leading-relaxed">Unofficial fan-made Microsoft Flight Simulator 2024 optimization &amp; career ROI tools. Not affiliated with Microsoft or Asobo Studio.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/rtx-40-50-settings" className="hover:underline">RTX 40/50</Link>
            <Link href="/passive-income-chart" className="hover:underline">Passive Income</Link>
            <Link href="/community-folder-simbrief" className="hover:underline">SimBrief &amp; Folder</Link>
            <Link href="/career-s-rank-certifications" className="hover:underline">S-Rank Guide</Link>
            <Link href="/tod-crosswind-calculator" className="hover:underline">TOD &amp; Crosswind</Link>
            <Link href="/sim-updates-patch-notes" className="hover:underline">Sim Updates</Link>
            <Link href="/fsltl-freeware-xbox" className="hover:underline">FSLTL &amp; Xbox</Link>
            <Link href="/ils-autopilot-guide" className="hover:underline">ILS Guide</Link>
            <Link href="/controls-hotas-mapping" className="hover:underline">HOTAS</Link>
            <Link href="/pc-crash-troubleshooting" className="hover:underline">CTD Fix</Link>
            <Link href="/about" className="hover:underline">About</Link>
            <Link href="/privacy" className="hover:underline">Privacy</Link>
            <Link href="/terms" className="hover:underline">Terms</Link>
            <Link href="/contact" className="hover:underline">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
