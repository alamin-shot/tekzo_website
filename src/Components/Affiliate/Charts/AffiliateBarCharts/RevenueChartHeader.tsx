import { BarChart3, TrendingUp } from "lucide-react";
import { PERIODS } from "@/data/Affiliate/Charts/AffiliateBarCharts/affiliateBarCharts.data";
import type { useAffiliateBarCharts } from "@/hooks/Affiliate/Charts/AffiliateBarCharts/useAffiliateBarCharts";
import { formatNumber } from "@/lib/formatNumber";

type RevenueChartHeaderProps = Pick<
  ReturnType<typeof useAffiliateBarCharts>,
  | "isLight" | "period" | "setPeriod" | "currentData"
>;

export default function RevenueChartHeader({ isLight, period, setPeriod, currentData }: RevenueChartHeaderProps) {
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#007AFF] to-[#0A84FF] text-white flex items-center justify-center shadow-xs">
              <BarChart3 className="w-3.5 h-3.5 text-white" />
            </div>
            <h2 className={`text-base font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              Product Sell Revenue
            </h2>
          </div>
          <p className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Analyzing successfully generated product sales revenue
          </p>
        </div>

        {/* Timeframe Toggle Buttons (Yearly, Monthly, Weekly) */}
        <div className={`inline-flex items-center p-1 rounded-xl border shadow-xs self-start sm:self-auto ${
            isLight ? "bg-slate-100 border-slate-200" : "bg-dash-surface border-dash-border"
          }`}>
          {PERIODS.map((item) => {
            const isActive = period === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setPeriod(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-sm"
                      : isLight
                        ? "text-slate-600 hover:text-slate-900"
                        : "text-dash-text-muted hover:text-dash-text-primary"
                  }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. REVENUE METRICS BANNER */}
      <div className="flex items-baseline gap-3 mb-2">
        <div className={`text-2xl sm:text-3xl font-black font-mono tracking-tight ${
            isLight ? "text-slate-900" : "text-dash-text-primary"
          }`}>
          ৳{formatNumber(currentData.total)}
        </div>
        <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full border ${
            isLight
              ? "text-emerald-700 bg-emerald-50 border-emerald-200"
              : "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
          }`}>
          <TrendingUp className="w-3 h-3" />
          {currentData.growth}
        </span>
        <span className={`text-xs hidden sm:inline ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          vs previous {period.replace("ly", "")}
        </span>
      </div>
    </div>
  );
}
