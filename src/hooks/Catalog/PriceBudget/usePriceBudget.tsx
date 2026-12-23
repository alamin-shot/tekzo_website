import { useMemo, useState } from "react";
import { niceCeil, fmt } from "@/helpers/Catalog/PriceBudget/priceBudget.helpers";
import { STEP_FLOOR } from "@/data/Catalog/PriceBudget/priceBudget.data";
import { normalizeRange, cleanPrice } from "@/helpers/Catalog/catalogFilters";
import { ChevronsLeftRight } from "lucide-react";

interface UsePriceBudgetParams {
  prices: number[] | undefined;
  fallbackCeiling: number;
  max: string;
  min: string;
  onChange: (min: string, max: string) => void;
  barCount: number;
  compact: boolean;
}

export function usePriceBudget({ prices, fallbackCeiling, max, min, onChange, barCount, compact }: UsePriceBudgetParams) {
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

  return {
    average, setOpen, open, commit, heights, ceiling, lo, hi, handle, step, setDraft,
    rangeCls, box, draft,
  };
}
