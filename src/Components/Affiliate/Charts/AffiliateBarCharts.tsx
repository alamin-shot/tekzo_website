"use client";

import { Calendar } from "lucide-react";
import { axisMoney } from "@/helpers/Affiliate/Charts/AffiliateBarCharts/affiliateBarCharts.helpers";
import { useAffiliateBarCharts } from "@/hooks/Affiliate/Charts/AffiliateBarCharts/useAffiliateBarCharts";
import RevenueChartHeader from "@/Components/Affiliate/Charts/AffiliateBarCharts/RevenueChartHeader";
import { formatNumber } from "@/lib/formatNumber";

export default function AffiliateBarCharts() {
  const { isLight, period, setPeriod, currentData, ticks, max, setHoveredIndex, hoveredIndex } = useAffiliateBarCharts();

  return (
    <div className={`rounded-3xl border p-6 flex flex-col justify-between transition-all group ${
      isLight
        ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-slate-300"
        : "bg-dash-card border-dash-border shadow-xs hover:border-dash-border-focus"
    }`}>
      {/* 1. HEADER: TITLE & PERIOD TOGGLE */}
      <RevenueChartHeader
        isLight={isLight}
        period={period}
        setPeriod={setPeriod}
        currentData={currentData}
      />

      {/* 3. BAR CHART (plain HTML, no chart library) */}
      <div className="relative mt-4 h-[240px] w-full select-none pl-11 sm:h-[270px]" role="img" aria-label={`${currentData.label} by ${period === "yearly" ? "year" : period === "monthly" ? "month" : "day"}`}>
        {ticks.map((t) => (
          <div key={t} aria-hidden className="absolute inset-x-0 flex items-center gap-2" style={{ bottom: `calc(${t} * (100% - 24px) + 24px - 6px)` }}>
            <span className={`w-9 text-right text-[10px] ${isLight ? "text-slate-400" : "text-dash-text-muted"}`}>{axisMoney(max * t)}</span>
            <span className={`h-px flex-1 border-t border-dashed ${isLight ? "border-slate-200" : "border-white/[0.06]"}`} />
          </div>
        ))}
        <ul className="relative flex h-full items-end gap-1.5 sm:gap-2.5" onMouseLeave={() => setHoveredIndex(null)}>
          {currentData.items.map((item, index) => {
            const active = hoveredIndex === index;
            return (
              <li key={item.name} className="relative flex h-full flex-1 flex-col items-center justify-end" onMouseEnter={() => setHoveredIndex(index)}>
                {active ? (
                  <div className={`absolute z-10 -translate-y-2 whitespace-nowrap rounded-xl border px-3 py-2 text-xs shadow-2xl ${isLight ? "bg-white border-slate-200 text-slate-900" : "bg-dash-card border-dash-border text-white"}`} style={{ bottom: `calc(${item.revenue / max} * (100% - 24px) + 24px)` }}>
                    <p className={`flex items-center gap-1.5 text-[11px] font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                      <Calendar className={`h-3 w-3 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
                      {item.name}
                    </p>
                    <p className={`font-mono text-sm font-black ${isLight ? "text-emerald-600" : "text-emerald-400"}`}>৳{formatNumber(item.revenue)}</p>
                    <p className={`text-[10px] ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>{item.orders} successfully sold orders</p>
                  </div>
                ) : null}
                <div
                  className={`ov-animate-grow-up w-full max-w-[44px] rounded-t-[6px] transition-colors duration-200 ${active ? "bg-gradient-to-b from-sky-400 to-sky-600" : "bg-gradient-to-b from-[#007AFF] to-[#0A84FF]/65"}`}
                  style={{ height: `calc(${item.revenue / max} * (100% - 24px))` }}
                />
                <span className={`mt-2 h-4 truncate text-[10px] sm:text-[11px] ${isLight ? "text-slate-400" : "text-dash-text-muted"}`}>{item.name}</span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* 4. BOTTOM INFO FOOTER */}
      <div className={`mt-4 pt-3 border-t flex items-center justify-between text-xs ${
        isLight ? "border-slate-100 text-slate-500" : "border-dash-border-subtle text-dash-text-muted"
      }`}>
        <span>Average Order: ৳{formatNumber(currentData.avgOrder)}</span>
        <span className={`font-medium ${isLight ? "text-sky-600" : "text-sky-400"}`}>
          Verified Cleared Revenue
        </span>
      </div>
    </div>
  );
}
