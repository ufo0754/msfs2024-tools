"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

const PATHS = {
  msstore: "%LOCALAPPDATA%\\Packages\\Microsoft.Limitless_8wekyb3d8bbwe\\LocalCache\\Packages\\Community",
  steam: "%APPDATA%\\Microsoft Flight Simulator 2024\\Packages\\Community",
} as const;

export function CommunityPathCopyClient() {
  const [store, setStore] = useState<"msstore" | "steam">("msstore");
  const [feedback, setFeedback] = useState<{ path: string; success: boolean } | null>(null);

  const path = PATHS[store];
  const copied = feedback?.path === path && feedback.success;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(path);
      const result = { path, success: true };
      setFeedback(result);
      setTimeout(() => setFeedback(current => current === result ? null : current), 1800);
    } catch {
      setFeedback({ path, success: false });
    }
  };

  return (
    <section className="space-y-4 rounded-2xl border p-4 sm:p-6" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
      <div className="flex flex-wrap gap-2">
        {(["msstore", "steam"] as const).map((k) => {
          const active = store === k;
          return (
            <button
              key={k}
              type="button"
              data-track={`community_store_${k}`}
              aria-pressed={active}
              onClick={() => setStore(k)}
              className="rounded-full border px-3.5 py-1.5 text-xs font-semibold"
              style={{
                backgroundColor: active ? "var(--ap-accent)" : "var(--ap-recessed)",
                borderColor: active ? "var(--ap-accent)" : "var(--ap-border)",
                color: active ? "var(--ap-bg)" : "var(--ap-text)",
              }}
            >
              {k === "msstore" ? "MS Store / Game Pass" : "Steam Version"}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <code className="select-all flex-1 break-all rounded-xl border px-3 py-2.5 font-mono text-xs" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
          {path}
        </code>
        <button
          type="button"
          data-track="copy_community_path"
          aria-live="polite"
          onClick={copy}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-semibold text-white"
          style={{ backgroundColor: "var(--ap-accent)" }}
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy Path"}
        </button>
      </div>
      {feedback?.path === path && !feedback.success && (
        <p role="status" className="text-sm">Clipboard unavailable. Select the path above and copy it manually.</p>
      )}
    </section>
  );
}
