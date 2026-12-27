"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, Check, Save } from "lucide-react";
import { trackGoal } from "@/components/AnalyticsEvents";

const STORAGE_KEY = "msfs24_vram_v1";

export function VramOptimizerClient() {
  const [vramGb, setVramGb] = useState(12);
  const [display, setDisplay] = useState<"1080p" | "1440p" | "4k" | "vr">("1440p");
  const [aircraft, setAircraft] = useState<"ga" | "turboprop" | "airliner">("turboprop");
  const [tlod, setTlod] = useState(100);
  const [saved, setSaved] = useState(false);
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    try {
      const plan = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!plan) return;
      if ([8, 10, 12, 16, 24].includes(plan.vramGb)) setVramGb(plan.vramGb);
      if (["1080p", "1440p", "4k", "vr"].includes(plan.display)) setDisplay(plan.display);
      if (["ga", "turboprop", "airliner"].includes(plan.aircraft)) setAircraft(plan.aircraft);
      if (Number.isInteger(plan.tlod) && plan.tlod >= 25 && plan.tlod <= 250 && plan.tlod % 25 === 0) setTlod(plan.tlod);
    } catch {
      setStorageError(true);
    }
  }, []);

  const calc = useMemo(() => {
    const baseDisplay = display === "1080p" ? 5.2 : display === "1440p" ? 6.8 : display === "4k" ? 9.1 : 10.6;
    const aircraftAdd = aircraft === "ga" ? 0.6 : aircraft === "turboprop" ? 1.4 : 2.8;
    const tlodAdd = (tlod / 100) * 1.65;
    const estGb = baseDisplay + aircraftAdd + tlodAdd;
    const marginGb = vramGb - estGb;
    const usagePctRaw = (estGb / vramGb) * 100;
    const overloaded = estGb > vramGb;
    const tight = !overloaded && usagePctRaw > 88;
    return {
      estGb,
      marginGb,
      usagePctRaw,
      overloaded,
      tight,
      recTexture: overloaded ? "Medium" : tight ? "High" : "Ultra",
      recPreCache: overloaded ? "Low" : tight ? "Medium" : "High",
      recOlod: overloaded ? 75 : Math.min(150, Math.round(tlod * 0.9)),
    };
  }, [vramGb, display, aircraft, tlod]);

  const savePlan = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ vramGb, display, aircraft, tlod }));
    } catch {
      setStorageError(true);
      return;
    }
    setStorageError(false);
    setSaved(true);
    trackGoal("vram_plan_saved");
    setTimeout(() => setSaved(false), 1800);
  };

  return (
    <section onChange={() => setSaved(false)} className="space-y-5 rounded-2xl border p-4 sm:p-6" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
      <div className="setup grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="space-y-1 text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
          <span>GPU VRAM (GB)</span>
          <select data-track="vram_select" value={vramGb} onChange={(e) => setVramGb(Number(e.target.value))} className="h-10 w-full rounded-lg border px-2.5 text-sm" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
            <option value={8}>8 GB</option>
            <option value={10}>10 GB</option>
            <option value={12}>12 GB</option>
            <option value={16}>16 GB</option>
            <option value={24}>24 GB+</option>
          </select>
        </label>

        <label className="space-y-1 text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
          <span>Display / Mode</span>
          <select data-track="display_select" value={display} onChange={(e) => setDisplay(e.target.value as typeof display)} className="h-10 w-full rounded-lg border px-2.5 text-sm" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
            <option value="1080p">1080p Flat</option>
            <option value="1440p">1440p Flat</option>
            <option value="4k">4K Flat</option>
            <option value="vr">VR Headset (OpenXR)</option>
          </select>
        </label>

        <label className="space-y-1 text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
          <span>Aircraft Complexity</span>
          <select data-track="aircraft_select" value={aircraft} onChange={(e) => setAircraft(e.target.value as typeof aircraft)} className="h-10 w-full rounded-lg border px-2.5 text-sm" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
            <option value="ga">Light GA (C172)</option>
            <option value="turboprop">Turboprop / Bizjet (PC-12)</option>
            <option value="airliner">Heavy Airliner + Scenery</option>
          </select>
        </label>

        <label className="space-y-1 text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
          <span>Terrain LOD (TLOD): {tlod}</span>
          <input data-track="tlod_range" type="range" min={25} max={250} step={25} value={tlod} onChange={(e) => setTlod(Number(e.target.value))} className="mt-2.5 w-full accent-sky-500" />
        </label>
      </div>

      <div className="flight-meter" style={{ color: calc.overloaded ? "var(--risk)" : calc.tight ? "var(--caution)" : "var(--ok)" }}>
        <div className="flex flex-wrap items-center justify-between gap-1">
          <strong>VRAM budget</strong>
          <span role="status">{calc.overloaded ? "Over budget" : calc.tight ? "Near limit" : "Within budget"} · {Math.round(calc.usagePctRaw)}%</span>
        </div>
        <div className="scale"><div style={{ width: Math.min(100, calc.usagePctRaw) + "%" }} /></div>
      </div>
      <div className="readouts grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--ap-recessed)", borderColor: calc.overloaded ? "var(--risk)" : "var(--ap-border)" }}>
          <p className="text-xs" style={{ color: "var(--ap-muted)" }}>Estimated VRAM Load</p>
          <p className="mt-1 text-2xl font-bold font-mono" style={{ color: calc.overloaded ? "var(--risk)" : "var(--ap-text)" }}>{calc.estGb.toFixed(1)} GB</p>
          <p className="text-xs" style={{ color: "var(--ap-muted)" }}>{calc.usagePctRaw.toFixed(1)}% of {vramGb} GB</p>
        </div>
        <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}>
          <p className="text-xs" style={{ color: "var(--ap-muted)" }}>Headroom Margin</p>
          <p className="mt-1 text-2xl font-bold font-mono" style={{ color: calc.marginGb < 0 ? "var(--risk)" : calc.tight ? "var(--caution)" : "var(--ok)" }}>{calc.marginGb >= 0 ? `+${calc.marginGb.toFixed(1)}` : calc.marginGb.toFixed(1)} GB</p>
          <p className="text-xs" style={{ color: "var(--ap-muted)" }}>{calc.overloaded ? "Overflow risk (stutters)" : calc.tight ? "Tight buffer" : "Healthy headroom"}</p>
        </div>
        <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}>
          <p className="text-xs" style={{ color: "var(--ap-muted)" }}>Recommended Preset</p>
          <p className="mt-1 text-sm font-semibold" style={{ color: "var(--ap-text)" }}>Textures: {calc.recTexture} · Pre-Cache: {calc.recPreCache}</p>
          <p className="text-xs" style={{ color: "var(--ap-muted)" }}>Suggested OLOD: {calc.recOlod}</p>
        </div>
      </div>

      {calc.overloaded && (
        <div role="alert" style={{ color: "var(--risk)" }} className="flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
          <span>Estimated demand exceeds {vramGb} GB. Lower TLOD or switch Texture Resolution down one tier to reduce the risk of stutters.</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span role="status" className="text-xs" style={{ color: "var(--ap-muted)" }}>
          {storageError ? "Browser storage unavailable. Changes may be lost." : saved ? "Saved on this device." : "Reopen this page to resume your last saved setup."}
        </span>
        <button type="button" data-track="save_vram_plan" onClick={savePlan} className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90" style={{ backgroundColor: "var(--ap-accent)" }}>
          {saved ? <Check className="h-3.5 w-3.5" /> : <Save className="h-3.5 w-3.5" />}
          {saved ? "Plan Saved" : "Save VRAM Preset"}
        </button>
      </div>
    </section>
  );
}
