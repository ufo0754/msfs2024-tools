import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/privacy", { title: "Privacy Policy", description: `Privacy policy for ${SITE_CONFIG.name}.` });
export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-12 text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
      <h1 className="text-3xl font-bold" style={{ color: "var(--ap-text)" }}>Privacy Policy</h1>
      <p>Saved VRAM presets and theme preferences stay locally in your browser via localStorage. No account registration is required.</p>
      <p>We may use aggregate analytics (GA4 / Microsoft Clarity) to measure tool reliability without collecting form text.</p>
    </div>
  );
}
