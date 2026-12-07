"use client";

import { useMemo, useState } from "react";
import { ChevronsLeftRight, Minus, Plus } from "lucide-react";
import type { PriceBudgetProps } from "@/types/props/catalogFilter";
import { cleanPrice, normalizeRange } from "@/lib/catalogFilters";

// "Price & Budget": histogram of the loaded prices with the selected span
// highlighted, two handles riding the bars' baseline, and Min / Max boxes.
// The range is drafted while dragging or typing and committed through
// `onChange` on release / Enter / blur, so the URL isn't rewritten per step.

const fmt = (n: number): string => `৳${Math.round(n).toLocaleString("en-US")}`;
const STEP_FLOOR = 100;

/** Rounds a top price up to a tidy scale end (e.g. 187,400 → 190,000). */
function niceCeil(n: number): number {
  if (n <= 0) return 0;
  const mag = 10 ** Math.max(0, Math.floor(Math.log10(n)) - 1);
  return Math.ceil(n / mag) * mag;
}

export default function PriceBudget({ min, max, prices, fallbackCeiling, onChange, title = "Price & Budget", bars: barCount = 16, compact = false, collapsible = true }: PriceBudgetProps) {
  const valid = useMemo(() => (prices ?? []).filter((p) => Number.isFinite(p) && p > 0), [prices]);
  // scale to the prices actually on show; fall back to the configured ceiling
  const ceiling = Math.max(valid.length >= 2 ? niceCeil(Math.max(...valid)) : fallbackCeiling, Number(max || 0), Number(min || 0), 1);
  const step = Math.max(STEP_FLOOR, Math.round(ceiling / 200 / STEP_FLOOR) * STEP_FLOOR);

  const [draft, setDraft] = useState({ min, max });
  const [synced, setSynced] = useState(`${min}|${max}`);
  if (`${min}|${max}` !== synced) {
    setSynced(`${min}|${max}`);
    setDraft({ min, max });
  }
  const [open, setOpen] = useState(true);

  const lo = Math.min(Number(draft.min || 0), ceiling);
  const hi = draft.max ? Math.min(Number(draft.max), ceiling) : ceiling;
  const pct = (n: number): number => (n / ceiling) * 100;

  const commit = (next = draft) => {
    const r = normalizeRange(next.min, next.max);
    if (r.min !== min || r.max !== max) onChange(r.min, r.max);
  };

  const heights = useMemo(() => {
    if (valid.length < 2) {
      // no data: a gentle placeholder silhouette
      return Array.from({ length: barCount }, (_, i) => 0.35 + 0.45 * Math.abs(Math.sin((i + 1) * 1.3)));
    }
    const counts = new Array<number>(barCount).fill(0);
    for (const p of valid) counts[Math.min(barCount - 1, Math.floor((p / ceiling) * barCount))] += 1;
    const peak = Math.max(...counts);
    // square root keeps a single tall bucket from flattening the rest
    return counts.map((c) => (peak ? 0.12 + 0.88 * Math.sqrt(c / peak) : 0.12));
  }, [valid, ceiling, barCount]);

  const average = useMemo(() => {
    const inRange = valid.filter((p) => p >= lo && p <= hi);
    return inRange.length ? inRange.reduce((a, b) => a + b, 0) / inRange.length : 0;
  }, [valid, lo, hi]);

  const box = (label: string, value: string, placeholder: string, key: "min" | "max") => (
    <label className={`flex-1 min-w-0 rounded-xl border border-gray-200 bg-white focus-within:border-[#0D7A6F] focus-within:ring-2 focus-within:ring-[#0D7A6F]/15 transition-all ${compact ? "px-3 py-1.5 flex items-center justify-between gap-2" : "px-3.5 py-2.5"}`}>
      <span className={`text-gray-500 shrink-0 ${compact ? "text-[11px]" : "block text-[12px]"}`}>{compact ? label.replace(" Price", "") : label}</span>
      <input
        type="text"
        inputMode="numeric"
        autoComplete="off"
        aria-label={label}
        placeholder={placeholder}
        value={value ? fmt(Number(value)) : ""}
        onChange={(e) => setDraft((d) => ({ ...d, [key]: cleanPrice(e.target.value) }))}
        onBlur={() => commit()}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            commit();
          }
        }}
        className={`w-full min-w-0 bg-transparent font-bold text-gray-900 placeholder:text-gray-900 focus:outline-none ${compact ? "text-[13px] text-right" : "text-[17px]"}`}
      />
    </label>
  );

  const handle = (at: number) => (
    <span
      aria-hidden
      className="pointer-events-none absolute bottom-0 translate-y-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-white shadow-[0_2px_8px_rgba(16,24,40,0.18)] ring-1 ring-gray-100 flex items-center justify-center text-[#0D7A6F]"
      style={{ left: `${pct(at)}%` }}
    >
      <ChevronsLeftRight size={13} strokeWidth={2.5} />
    </span>
  );

  // invisible native ranges on top of the custom handles give drag + keyboard
  const rangeCls =
    "pointer-events-none absolute inset-x-0 -bottom-3.5 h-7 w-full appearance-none bg-transparent opacity-0 " +
    "[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-7 [&::-webkit-slider-thumb]:h-7 [&::-webkit-slider-thumb]:cursor-grab " +
    "[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-7 [&::-moz-range-thumb]:h-7 [&::-moz-range-thumb]:cursor-grab";

  return (
    <div className="w-full">
      <div className="flex items-start gap-2">
        <div className={`min-w-0 ${compact ? "flex-1 flex items-baseline justify-between gap-2" : ""}`}>
          <p className={`font-semibold text-gray-900 ${compact ? "text-[14px]" : "text-[16px]"}`}>{title}</p>
          <p className={`text-gray-500 ${compact ? "text-[11px] truncate" : "text-[13px] mt-0.5"}`}>{average ? `Average range ${fmt(average)}` : "Set your budget"}</p>
        </div>
        {collapsible ? (
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? `Collapse ${title}` : `Expand ${title}`} className="ml-auto w-7 h-7 -mr-1 flex items-center justify-center rounded-lg text-gray-900 hover:bg-[#F4F6F8] cursor-pointer">
            {open ? <Minus size={18} strokeWidth={2.25} /> : <Plus size={18} strokeWidth={2.25} />}
          </button>
        ) : null}
      </div>

      <div className={`grid transition-[grid-template-rows,opacity] duration-300 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden">
          <div className={`relative mx-3.5 ${compact ? "mt-2 mb-4" : "mt-4 mb-6"}`} onPointerUp={() => commit()} onKeyUp={() => commit()}>
            <div className={`flex items-end gap-[3px] ${compact ? "h-9" : "h-[72px]"}`}>
              {heights.map((h, i) => {
                const mid = ((i + 0.5) / heights.length) * ceiling;
                const inRange = mid >= Math.min(lo, hi) && mid <= Math.max(lo, hi);
                return <span key={i} className={`flex-1 rounded-t-[2px] transition-colors duration-200 ${inRange ? "bg-[#0D7A6F]/75" : "bg-gray-100"}`} style={{ height: `${h * 100}%` }} />;
              })}
            </div>
            {handle(lo)}
            {handle(hi)}
            <input
              type="range"
              aria-label="Minimum price"
              min={0}
              max={ceiling}
              step={step}
              value={lo}
              onChange={(e) => {
                const v = Math.min(Number(e.target.value), hi - step);
                setDraft((d) => ({ ...d, min: v > 0 ? String(v) : "" }));
              }}
              className={rangeCls}
            />
            <input
              type="range"
              aria-label="Maximum price"
              min={0}
              max={ceiling}
              step={step}
              value={hi}
              onChange={(e) => {
                const v = Math.max(Number(e.target.value), lo + step);
                setDraft((d) => ({ ...d, max: v >= ceiling ? "" : String(v) }));
              }}
              className={rangeCls}
            />
          </div>

          <div className={`flex ${compact ? "gap-2" : "gap-2.5"}`}>
            {box("Min Price", draft.min, fmt(0), "min")}
            {box("Max Price", draft.max, fmt(ceiling), "max")}
          </div>
        </div>
      </div>
    </div>
  );
}
