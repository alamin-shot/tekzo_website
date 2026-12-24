import type { useAffiliatePieCharts } from "@/hooks/Affiliate/Charts/AffiliatePieCharts/useAffiliatePieCharts";
import { formatNumber } from "@/lib/formatNumber";

type AffiliatePieChartsListProps = Pick<
  ReturnType<typeof useAffiliatePieCharts>,
  | "isLight" | "currentData" | "activeIndex" | "setActiveIndex"
>;

export default function AffiliatePieChartsList({ isLight, currentData, activeIndex, setActiveIndex }: AffiliatePieChartsListProps) {
  return (
    <div className={`mt-3 pt-3 border-t space-y-2 ${isLight ? "border-slate-100" : "border-dash-border-subtle"}`}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {currentData.items.map((item, idx) => {
          const isHovered = activeIndex === idx;
          return (
            <div
              key={idx}
              onMouseEnter={() => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(null)}
              className={`p-2 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                  isLight
                    ? isHovered
                      ? "bg-slate-100 border-slate-300 shadow-xs"
                      : "bg-slate-50/80 border-slate-200 hover:bg-slate-100/70"
                    : isHovered
                      ? "bg-dash-card-hover border-dash-border shadow-xs"
                      : "bg-dash-surface/50 border-dash-border/60 hover:bg-dash-surface"
                }`}
            >
              {/* Left: Declared Color Swatch + Product Name */}
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <span className="w-3 h-3 rounded-[5px] flex-shrink-0 shadow-xs ring-1 ring-slate-200/50" style={{ backgroundColor: item.color }} />
                <div className="min-w-0">
                  <p className={`text-xs font-semibold truncate ${isLight ? "text-slate-900" : "text-dash-text-primary"}`} title={item.name}>
                    {item.name}
                  </p>
                  <p className={`text-[10px] font-mono ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                    ৳{formatNumber(Number(item.revenue))}
                  </p>
                </div>
              </div>

              {/* Right: Declared % Badge */}
              <span
                className="px-2 py-0.5 rounded-lg text-xs font-black font-mono flex-shrink-0 shadow-xs"
                style={{
                  backgroundColor: isLight ? `${item.color}15` : `${item.color}20`,
                  color: item.color,
                  border: isLight ? `1px solid ${item.color}35` : `1px solid ${item.color}40`,
                }}
              >
                {item.value}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
