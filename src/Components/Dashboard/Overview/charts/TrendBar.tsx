import type { TrendBarProps } from "@/types/props/dashboard";
import { compact } from "@/lib/dashboard/format";

export const BAR_MAX_H = 170; // px for the tallest month
export const BAR_LABEL_H = 34; // month pill + gap under the bars
const STUB = 10; // empty months still show a ghost stub
const MIN = 6;

/** Stacked month column: hatched = online, solid = in-store; the peak month is brand green with dots. */
export default function TrendBar({ bar, max, symbol }: TrendBarProps) {
  const scale = max ? BAR_MAX_H / max : 0;
  const online = Math.round(bar.online * scale);
  const store = Math.round(bar.inStore * scale);
  const empty = bar.total === 0;
  const top = (empty ? STUB : (online > 0 ? Math.max(online, MIN) : 0) + (store > 0 ? Math.max(store, MIN) : 0)) + 6;
  const hot = bar.isPeak || bar.isCurrent;

  const labelCls = bar.isPeak
    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
    : bar.isCurrent
      ? "bg-dash-accent/10 text-dash-accent-strong border border-dash-accent/25 font-semibold"
      : "bg-dash-pill-bg text-dash-text-secondary";

  return (
    <li className="group relative flex flex-1 flex-col items-center">
      {/* heights are data-driven, so style props are used only for them */}
      <div className="ov-wave relative flex w-full flex-col justify-end gap-1" style={{ height: BAR_MAX_H + 28 }}>
        {!empty ? (
          <div
            className={`absolute inset-x-0 z-10 flex flex-col items-center transition-opacity ${hot ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
            style={{ bottom: top }}
          >
            <span className="whitespace-nowrap rounded-lg bg-slate-900 px-1.5 py-1 text-[10px] font-semibold text-white dark:bg-white dark:text-slate-900">
              {symbol}
              {compact(bar.total)}
            </span>
            <span className="h-2.5 w-px bg-dash-text-secondary" />
          </div>
        ) : null}
        {empty ? <div className="ov-wave-ghost bg-hatch rounded-full bg-dash-pill-bg text-dash-text-primary/15" style={{ height: STUB }} /> : null}
        {online > 0 ? (
          <div
            className="bg-hatch ov-animate-grow-up rounded-[12px] bg-dash-pill-bg text-dash-text-primary/15"
            style={{ height: Math.max(online, MIN) }}
          />
        ) : null}
        {store > 0 ? (
          <div
            className={`ov-animate-grow-up rounded-[12px] transition-colors ${
              bar.isPeak ? "bg-dots bg-dash-accent text-slate-900/30" : "bg-dash-pill-bg-hover group-hover:bg-dash-text-muted/40"
            }`}
            style={{ height: Math.max(store, MIN) }}
          />
        ) : null}
      </div>
      <span className={`mt-3 rounded-full px-2 py-1 text-[10px] ${labelCls}`}>{bar.label}</span>
    </li>
  );
}
