"use client";

import { useMemo, useState } from "react";

export function TodCrosswindCalcClient() {
  const [cruiseAlt, setCruiseAlt] = useState(32000);
  const [targetAlt, setTargetAlt] = useState(2000);
  const [groundSpeed, setGroundSpeed] = useState(420);
  const [bufferNm, setBufferNm] = useState(10);

  const [runwayNum, setRunwayNum] = useState(27);
  const [windDir, setWindDir] = useState(310);
  const [windSpeed, setWindSpeed] = useState(18);

  const tod = useMemo(() => {
    const altToLose = Math.max(0, cruiseAlt - targetAlt);
    const distNm = (altToLose / 1000) * 3 + bufferNm;
    const fpm = Math.round(groundSpeed * 5);
    const mins = groundSpeed > 0 ? Math.round((distNm / groundSpeed) * 60) : 0;
    return { altToLose, distNm, fpm, mins };
  }, [cruiseAlt, targetAlt, groundSpeed, bufferNm]);

  const wind = useMemo(() => {
    const rwyHeading = runwayNum * 10;
    const diffDeg = ((windDir - rwyHeading + 540) % 360) - 180;
    const rad = (diffDeg * Math.PI) / 180;
    const headwind = Math.round(Math.cos(rad) * windSpeed);
    const crosswind = Math.round(Math.sin(rad) * windSpeed);
    return { rwyHeading, headwind, crosswind, absCross: Math.abs(crosswind), side: crosswind >= 0 ? "Right" : "Left" };
  }, [runwayNum, windDir, windSpeed]);

  return (
    <div className="space-y-6">
      <section className="space-y-4 rounded-2xl border p-4 sm:p-6" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
        <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>Top of Descent (3:1 Rule)</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="space-y-1 text-xs" style={{ color: "var(--ap-muted)" }}>
            <span>Cruise Altitude (ft)</span>
            <input data-track="tod_cruise" type="number" min={0} step={1000} value={cruiseAlt} onChange={(e) => setCruiseAlt(Number(e.target.value))} className="h-10 w-full rounded-lg border px-2.5 text-sm font-mono" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }} />
          </label>
          <label className="space-y-1 text-xs" style={{ color: "var(--ap-muted)" }}>
            <span>Target Altitude (ft)</span>
            <input data-track="tod_target" type="number" min={0} step={500} value={targetAlt} onChange={(e) => setTargetAlt(Number(e.target.value))} className="h-10 w-full rounded-lg border px-2.5 text-sm font-mono" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }} />
          </label>
          <label className="space-y-1 text-xs" style={{ color: "var(--ap-muted)" }}>
            <span>Ground Speed (kts)</span>
            <input data-track="tod_gs" type="number" min={50} step={10} value={groundSpeed} onChange={(e) => setGroundSpeed(Number(e.target.value))} className="h-10 w-full rounded-lg border px-2.5 text-sm font-mono" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }} />
          </label>
          <label className="space-y-1 text-xs" style={{ color: "var(--ap-muted)" }}>
            <span>Decel Buffer (NM)</span>
            <input data-track="tod_buffer" type="number" min={0} max={30} value={bufferNm} onChange={(e) => setBufferNm(Math.max(0, Number(e.target.value)))} className="h-10 w-full rounded-lg border px-2.5 text-sm font-mono" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }} />
          </label>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}>
            <p className="text-xs" style={{ color: "var(--ap-muted)" }}>Start Descent At</p>
            <p className="mt-1 text-2xl font-bold font-mono" style={{ color: "var(--ap-accent)" }}>{tod.distNm.toFixed(0)} NM</p>
          </div>
          <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}>
            <p className="text-xs" style={{ color: "var(--ap-muted)" }}>Target Descent Rate (3°)</p>
            <p className="mt-1 text-2xl font-bold font-mono" style={{ color: "var(--ap-text)" }}>-{tod.fpm} fpm</p>
          </div>
          <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}>
            <p className="text-xs" style={{ color: "var(--ap-muted)" }}>Est. Descent Time</p>
            <p className="mt-1 text-2xl font-bold font-mono" style={{ color: "var(--ap-text)" }}>{tod.mins} min</p>
          </div>
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border p-4 sm:p-6" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
        <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>Runway Crosswind &amp; Headwind Component</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="space-y-1 text-xs" style={{ color: "var(--ap-muted)" }}>
            <span>Runway Number (01–36)</span>
            <input data-track="cw_runway" type="number" min={1} max={36} value={runwayNum} onChange={(e) => setRunwayNum(Math.max(1, Math.min(36, Number(e.target.value))))} className="h-10 w-full rounded-lg border px-2.5 text-sm font-mono" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }} />
          </label>
          <label className="space-y-1 text-xs" style={{ color: "var(--ap-muted)" }}>
            <span>Wind Direction (°)</span>
            <input data-track="cw_dir" type="number" min={0} max={360} value={windDir} onChange={(e) => setWindDir(Math.max(0, Math.min(360, Number(e.target.value))))} className="h-10 w-full rounded-lg border px-2.5 text-sm font-mono" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }} />
          </label>
          <label className="space-y-1 text-xs" style={{ color: "var(--ap-muted)" }}>
            <span>Wind Speed (kts)</span>
            <input data-track="cw_speed" type="number" min={0} max={120} value={windSpeed} onChange={(e) => setWindSpeed(Math.max(0, Number(e.target.value)))} className="h-10 w-full rounded-lg border px-2.5 text-sm font-mono" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }} />
          </label>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}>
            <p className="text-xs" style={{ color: "var(--ap-muted)" }}>{wind.headwind >= 0 ? "Headwind" : "Tailwind"} Component</p>
            <p className="mt-1 text-2xl font-bold font-mono" style={{ color: wind.headwind >= 0 ? "#10b981" : "#f59e0b" }}>{Math.abs(wind.headwind)} kts</p>
          </div>
          <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}>
            <p className="text-xs" style={{ color: "var(--ap-muted)" }}>Crosswind Component ({wind.side})</p>
            <p className="mt-1 text-2xl font-bold font-mono" style={{ color: wind.absCross >= 15 ? "#ef4444" : "var(--ap-text)" }}>{wind.absCross} kts</p>
          </div>
        </div>
      </section>
    </div>
  );
}
