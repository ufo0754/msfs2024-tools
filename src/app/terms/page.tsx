import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/terms", { title: "Terms of Use", description: `Terms of use for ${SITE_CONFIG.name}.` });
export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-12 text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
      <h1 className="text-3xl font-bold" style={{ color: "var(--ap-text)" }}>Terms of Use</h1>
      <p>All calculators and tuning suggestions on {SITE_CONFIG.name} are estimates provided as-is for planning reference.</p>
    </div>
  );
}
