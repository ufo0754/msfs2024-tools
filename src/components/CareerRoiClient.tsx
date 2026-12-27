"use client";

import { useMemo, useState } from "react";
import { AIRCRAFT_PRESETS } from "@/lib/msfs-data";
import { trackGoal } from "@/components/AnalyticsEvents";

export function CareerRoiClient() {
  const [presetId, setPresetId] = useState(AIRCRAFT_PRESETS[3].id);
  const preset = AIRCRAFT_PRESETS.find((p) => p.id === presetId) ?? AIRCRAFT_PRESETS[0];
  const [price, setPrice] = useState(preset.price);
  const [gross, setGross] = useState(preset.grossPerHour);
  const [maint, setMaint] = useState(preset.maintPerHour);
  const [fuel, setFuel] = useState(preset.fuelPerHour);

  const selectPreset = (id: string) => {
    const next = AIRCRAFT_PRESETS.find((p) => p.id === id);
    if (!next) return;
    setPresetId(id);
    setPrice(next.price);
    setGross(next.grossPerHour);
    setMaint(next.maintPerHour);
    setFuel(next.fuelPerHour);
    trackGoal("roi_preset_changed");
  };

  const result = useMemo(() => {
    const netPerHour = gross - maint - fuel;
    const hours = netPerHour > 0 ? price / netPerHour : Infinity;
    return { netPerHour, hours };
  }, [price, gross, maint, fuel]);

  return (
    <section className="space-y-5 rounded-2xl border p-4 sm:p-6" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
      <label className="block space-y-1 text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
        <span>Editable Aircraft Preset</span>
        <select data-track="roi_preset" value={presetId} onChange={(e) => selectPreset(e.target.value)} className="h-10 w-full rounded-lg border px-2.5 text-sm" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
          {AIRCRAFT_PRESETS.map((p) => (
            <option key={p.id} value={p.id}>{p.name} — {p.company}</option>
          ))}
        </select>
      </label>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="space-y-1 text-xs" style={{ color: "var(--ap-muted)" }}>
          <span>Aircraft Cost (Cr)</span>
          <input data-track="roi_price" type="number" min={0} value={price} onChange={(e) => setPrice(Math.max(0, Number(e.target.value)))} className="h-10 w-full rounded-lg border px-2.5 text-sm font-mono" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }} />
        </label>
        <label className="space-y-1 text-xs" style={{ color: "var(--ap-muted)" }}>
          <span>Gross Payout / hr (Cr)</span>
          <input data-track="roi_gross" type="number" min={0} value={gross} onChange={(e) => setGross(Math.max(0, Number(e.target.value)))} className="h-10 w-full rounded-lg border px-2.5 text-sm font-mono" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }} />
        </label>
        <label className="space-y-1 text-xs" style={{ color: "var(--ap-muted)" }}>
          <span>Maintenance / hr (Cr)</span>
          <input data-track="roi_maint" type="number" min={0} value={maint} onChange={(e) => setMaint(Math.max(0, Number(e.target.value)))} className="h-10 w-full rounded-lg border px-2.5 text-sm font-mono" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }} />
        </label>
        <label className="space-y-1 text-xs" style={{ color: "var(--ap-muted)" }}>
          <span>Fuel / hr (Cr)</span>
          <input data-track="roi_fuel" type="number" min={0} value={fuel} onChange={(e) => setFuel(Math.max(0, Number(e.target.value)))} className="h-10 w-full rounded-lg border px-2.5 text-sm font-mono" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }} />
        </label>
      </div>

      <div aria-live="polite" className="readouts grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}>
          <p className="text-xs" style={{ color: "var(--ap-muted)" }}>Net Profit per Flight Hour</p>
          <p className="mt-1 text-2xl font-bold font-mono" style={{ color: result.netPerHour >= 0 ? "var(--ok)" : "var(--risk)" }}>
            {result.netPerHour.toLocaleString()} Cr/hr
          </p>
        </div>
        <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}>
          <p className="text-xs" style={{ color: "var(--ap-muted)" }}>Estimated Break-Even Time</p>
          <p className="mt-1 text-2xl font-bold font-mono" style={{ color: "var(--ap-text)" }}>
            {Number.isFinite(result.hours) ? `${result.hours.toFixed(1)} hrs` : "Unprofitable"}
          </p>
        </div>
      </div>

      <p className="text-xs" style={{ color: "var(--ap-muted)" }}>
        Note: Default preset values are editable planning estimates—always replace them with live marketplace and payout numbers from your current sim session.
      </p>
    </section>
  );
}
