"use client";

import { useMemo, useState } from "react";

function useNumericField(initial: number, min: number, max = Number.MAX_SAFE_INTEGER) {
  const [raw, setRaw] = useState(String(initial));
  const value = Number(raw);
  const valid = raw !== "" && Number.isSafeInteger(value) && value >= min && value <= max;
  return {
    value,
    valid,
    input: {
      value: raw,
      min,
      max: max === Number.MAX_SAFE_INTEGER ? undefined : max,
      "aria-invalid": !valid,
      onChange: (event: React.ChangeEvent<HTMLInputElement>) => setRaw(event.target.value),
    },
  };
}

export function TodCrosswindCalcClient() {
  const cruiseAltField = useNumericField(32000, 0);
  const cruiseAlt = cruiseAltField.value;
  const targetAltField = useNumericField(2000, 0);
  const targetAlt = targetAltField.value;
  const groundSpeedField = useNumericField(420, 50);
  const groundSpeed = groundSpeedField.value;
  const bufferNmField = useNumericField(10, 0, 30);
  const bufferNm = bufferNmField.value;

  const runwayNumField = useNumericField(27, 1, 36);
  const runwayNum = runwayNumField.value;
  const windDirField = useNumericField(310, 0, 360);
  const windDir = windDirField.value;
  const windSpeedField = useNumericField(18, 0, 120);
  const windSpeed = windSpeedField.value;

  const validDescent = cruiseAltField.valid && targetAltField.valid && groundSpeedField.valid && bufferNmField.valid;
  const validWind = runwayNumField.valid && windDirField.valid && windSpeedField.valid;

  const tod = useMemo(() => {
    const altToLose = Math.max(0, cruiseAlt - targetAlt);
    const descending = altToLose > 0;
    const distNm = descending ? (altToLose / 1000) * 3 + bufferNm : 0;
    const fpm = descending ? -Math.round(groundSpeed * 5) : 0;
    const mins = groundSpeed > 0 ? Math.round((distNm / groundSpeed) * 60) : 0;
    return { altToLose, distNm, fpm, mins };
  }, [cruiseAlt, targetAlt, groundSpeed, bufferNm]);

  const wind = useMemo(() => {
    const rwyHeading = runwayNum * 10;
    const diffDeg = ((windDir - rwyHeading + 540) % 360) - 180;
    const rad = (diffDeg * Math.PI) / 180;
    const headwind = Math.round(Math.cos(rad) * windSpeed);
    const crosswind = Math.round(Math.sin(rad) * windSpeed);
    return { rwyHeading, headwind, crosswind, absCross: Math.abs(crosswind), side: crosswind === 0 ? "None" : crosswind > 0 ? "Right" : "Left" };
  }, [runwayNum, windDir, windSpeed]);

  return (
    <div className="space-y-6">
      <section className="space-y-4 rounded-2xl border p-4 sm:p-6" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
        <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>Top of Descent (3:1 Rule)</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="space-y-1 text-xs" style={{ color: "var(--ap-muted)" }}>
            <span>Cruise Altitude (ft)</span>
            <input data-track="tod_cruise" type="number" {...cruiseAltField.input} className="h-10 w-full rounded-lg border px-2.5 text-sm font-mono" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }} />
          </label>
          <label className="space-y-1 text-xs" style={{ color: "var(--ap-muted)" }}>
            <span>Target Altitude (ft)</span>
            <input data-track="tod_target" type="number" {...targetAltField.input} className="h-10 w-full rounded-lg border px-2.5 text-sm font-mono" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }} />
          </label>
          <label className="space-y-1 text-xs" style={{ color: "var(--ap-muted)" }}>
            <span>Ground Speed (kts)</span>
            <input data-track="tod_gs" type="number" {...groundSpeedField.input} className="h-10 w-full rounded-lg border px-2.5 text-sm font-mono" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }} />
          </label>
          <label className="space-y-1 text-xs" style={{ color: "var(--ap-muted)" }}>
            <span>Decel Buffer (NM)</span>
            <input data-track="tod_buffer" type="number" {...bufferNmField.input} className="h-10 w-full rounded-lg border px-2.5 text-sm font-mono" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }} />
          </label>
        </div>
        <div aria-live="polite">
          {!validDescent ? (
            <p className="text-sm" style={{ color: "var(--risk)" }}>Use whole numbers. Altitudes must be nonnegative, speed at least 50 kts and buffer 0–30 NM.</p>
          ) : (
            <>
              <p className="mb-2 text-sm" style={{ color: "var(--ap-muted)" }}>
                {tod.altToLose === 0 ? "No descent required. " : ""}
                Deceleration buffer {bufferNm} NM {tod.altToLose === 0 ? "(separate)" : "(included in distance and time)"}
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}>
                  <p className="text-xs" style={{ color: "var(--ap-muted)" }}>Start Descent At</p>
                  <p className="mt-1 text-2xl font-bold font-mono" style={{ color: "var(--ap-accent)" }}>{tod.distNm.toFixed(0)} NM</p>
                </div>
                <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}>
                  <p className="text-xs" style={{ color: "var(--ap-muted)" }}>Target Descent Rate (3°)</p>
                  <p className="mt-1 text-2xl font-bold font-mono" style={{ color: "var(--ap-text)" }}>{tod.fpm} fpm</p>
                </div>
                <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}>
                  <p className="text-xs" style={{ color: "var(--ap-muted)" }}>{tod.altToLose ? "Est. Time Including Buffer" : "Est. Descent Time"}</p>
                  <p className="mt-1 text-2xl font-bold font-mono" style={{ color: "var(--ap-text)" }}>{tod.mins} min</p>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border p-4 sm:p-6" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
        <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>Runway Crosswind &amp; Headwind Component</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="space-y-1 text-xs" style={{ color: "var(--ap-muted)" }}>
            <span>Runway Number (01–36)</span>
            <input data-track="cw_runway" type="number" {...runwayNumField.input} className="h-10 w-full rounded-lg border px-2.5 text-sm font-mono" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }} />
          </label>
          <label className="space-y-1 text-xs" style={{ color: "var(--ap-muted)" }}>
            <span>Wind Direction (°)</span>
            <input data-track="cw_dir" type="number" {...windDirField.input} className="h-10 w-full rounded-lg border px-2.5 text-sm font-mono" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }} />
          </label>
          <label className="space-y-1 text-xs" style={{ color: "var(--ap-muted)" }}>
            <span>Wind Speed (kts)</span>
            <input data-track="cw_speed" type="number" {...windSpeedField.input} className="h-10 w-full rounded-lg border px-2.5 text-sm font-mono" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }} />
          </label>
        </div>
        <div aria-live="polite">
          {!validWind ? (
            <p className="text-sm" style={{ color: "var(--risk)" }}>Use whole numbers. Runway 01–36, wind direction 0–360° and speed 0–120 kts.</p>
          ) : (
            <>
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
            </>
          )}
        </div>
      </section>
    </div>
  );
}
