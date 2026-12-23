import type { SpendingBarsProps } from "@/types/props/dashboard";
import { compact } from "@/helpers/Dashboard/format";
import TrendBar from "./TrendBar";
import { BAR_LABEL_H, BAR_MAX_H } from "@/data/Dashboard/Overview/charts/trendBar.data";

const TICKS = [1, 0.5, 0];

/** The 12 monthly_spending bars with a light value axis behind them. */
export default function SpendingBars({ months, symbol }: SpendingBarsProps) {
  const max = Math.max(0, ...months.map((m) => m.total));

  return (
    <div className="relative pl-10">
      {TICKS.map((t) => (
        <div
          key={t}
          aria-hidden
          className="absolute inset-x-0 flex items-center gap-2"
          style={{ bottom: BAR_LABEL_H + t * BAR_MAX_H - 6 }}
        >
          <span className="w-8 text-right text-[10px] text-dash-text-secondary">{t ? `${symbol}${compact(max * t)}` : "0"}</span>
          <span className="h-px flex-1 border-t border-dashed border-dash-border" />
        </div>
      ))}
      <ul className="relative flex items-end gap-1.5" aria-label="Spending by month">
        {months.map((m) => (
          <TrendBar key={m.key} bar={m} max={max} symbol={symbol} />
        ))}
      </ul>
    </div>
  );
}
