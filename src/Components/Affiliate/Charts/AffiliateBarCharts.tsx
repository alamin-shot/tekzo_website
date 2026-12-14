"use client";

import { useState } from "react";
import { TrendingUp, BarChart3, Calendar } from "lucide-react";
import { useAffiliate } from "@/context/AffiliateContext";

// Mock revenue data for analyzing successful product sales
const REVENUE_DATA = {
  weekly: {
    label: "Weekly Revenue",
    total: 198700,
    growth: "+18.4%",
    avgOrder: 4140,
    items: [
      { name: "Mon", revenue: 14200, orders: 4 },
      { name: "Tue", revenue: 18500, orders: 5 },
      { name: "Wed", revenue: 24800, orders: 6 },
      { name: "Thu", revenue: 19400, orders: 5 },
      { name: "Fri", revenue: 32100, orders: 8 },
      { name: "Sat", revenue: 48500, orders: 12 },
      { name: "Sun", revenue: 41200, orders: 10 },
    ],
  },
  monthly: {
    label: "Monthly Revenue",
    total: 2255600,
    growth: "+24.2%",
    avgOrder: 4880,
    items: [
      { name: "Jan", revenue: 95000, orders: 24 },
      { name: "Feb", revenue: 112000, orders: 28 },
      { name: "Mar", revenue: 138500, orders: 32 },
      { name: "Apr", revenue: 124000, orders: 29 },
      { name: "May", revenue: 165200, orders: 36 },
      { name: "Jun", revenue: 182400, orders: 39 },
      { name: "Jul", revenue: 195000, orders: 41 },
      { name: "Aug", revenue: 210500, orders: 44 },
      { name: "Sep", revenue: 188000, orders: 38 },
      { name: "Oct", revenue: 225000, orders: 46 },
      { name: "Nov", revenue: 248000, orders: 51 },
      { name: "Dec", revenue: 272000, orders: 54 },
    ],
  },
  yearly: {
    label: "Yearly Revenue",
    total: 7200000,
    growth: "+38.6%",
    avgOrder: 5200,
    items: [
      { name: "2023", revenue: 850000, orders: 210 },
      { name: "2024", revenue: 1420000, orders: 340 },
      { name: "2025", revenue: 2180000, orders: 490 },
      { name: "2026 (YTD)", revenue: 2750000, orders: 580 },
    ],
  },
};

const PERIODS: { id: Period; label: string }[] = [
  { id: "weekly", label: "Weekly" },
  { id: "monthly", label: "Monthly" },
  { id: "yearly", label: "Yearly" },
];

type Period = keyof typeof REVENUE_DATA;

const axisMoney = (val: number) =>
  `৳${val >= 1000000 ? `${(val / 1000000).toFixed(1)}M` : val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val}`;

export default function AffiliateBarCharts() {
  const { isLight } = useAffiliate();
  const [period, setPeriod] = useState<Period>("weekly");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const currentData = REVENUE_DATA[period];
  const max = Math.max(...currentData.items.map((i) => i.revenue));
  const ticks = [1, 0.75, 0.5, 0.25, 0];

  return (
    <div className={`rounded-3xl border p-6 flex flex-col justify-between transition-all group ${
      isLight
        ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-slate-300"
        : "bg-dash-card border-dash-border shadow-xs hover:border-dash-border-focus"
    }`}>
      {/* 1. HEADER: TITLE & PERIOD TOGGLE */}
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
            ৳{currentData.total.toLocaleString()}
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
                    <p className={`font-mono text-sm font-black ${isLight ? "text-emerald-600" : "text-emerald-400"}`}>৳{item.revenue.toLocaleString()}</p>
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
        <span>Average Order: ৳{currentData.avgOrder.toLocaleString()}</span>
        <span className={`font-medium ${isLight ? "text-sky-600" : "text-sky-400"}`}>
          Verified Cleared Revenue
        </span>
      </div>
    </div>
  );
}
