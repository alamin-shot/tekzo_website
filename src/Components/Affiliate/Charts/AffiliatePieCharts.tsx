"use client";

import {
  R_OUT,
  R_IN
} from "@/Components/Affiliate/Charts/AffiliatePieCharts/affiliatePieCharts.data";
import {
  polar,
  slicePath,
} from "@/Components/Affiliate/Charts/AffiliatePieCharts/affiliatePieCharts.helpers";
import { useAffiliatePieCharts } from "@/Components/Affiliate/Charts/AffiliatePieCharts/hooks/useAffiliatePieCharts";
import AffiliatePieChartsList from "@/Components/Affiliate/Charts/AffiliatePieCharts/AffiliatePieChartsList";
import TopSellingProductsList from "@/Components/Affiliate/Charts/AffiliatePieCharts/TopSellingProductsList";

export default function AffiliatePieCharts() {
  const { isLight, period, setPeriod, currentData, slices, activeIndex, setActiveIndex, active } = useAffiliatePieCharts();

  return (
    <div className={`rounded-3xl border p-6 flex flex-col justify-between transition-all group ${
      isLight
        ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-slate-300"
        : "bg-dash-card border-dash-border shadow-xs hover:border-dash-border-focus"
    }`}>
      {/* 1. HEADER: TITLE & 4-PERIOD TOGGLE */}
      <TopSellingProductsList
        isLight={isLight}
        period={period}
        setPeriod={setPeriod}
        currentData={currentData}
      />

      {/* 2. DONUT CHART (plain SVG, only % labels inside slices) */}
      <div className="relative flex h-[210px] w-full select-none items-center justify-center sm:h-[230px]">
        <svg viewBox="0 0 200 200" className="h-full max-h-[200px] w-auto overflow-visible" role="img" aria-label={`${currentData.label}: ${currentData.items.map((i) => `${i.name} ${i.value}%`).join(", ")}`}>
          {slices.map((slice, index) => {
            const [lx, ly] = polar((R_OUT + R_IN) / 2, slice.mid);
            const dim = activeIndex !== null && activeIndex !== index;
            return (
              <g
                key={slice.name}
                className="cursor-pointer transition-all duration-200"
                style={{ opacity: dim ? 0.55 : 1, transform: activeIndex === index ? "scale(1.04)" : "scale(1)", transformOrigin: "100px 100px" }}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                <path d={slicePath(slice.start, slice.end)} fill={slice.color} stroke={isLight ? "#ffffff" : "rgba(12, 20, 36, 0.8)"} strokeWidth={2} />
                <text x={lx} y={ly} fill="#ffffff" textAnchor="middle" dominantBaseline="central" className="pointer-events-none font-mono text-[11px] font-black drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
                  {slice.value}%
                </text>
              </g>
            );
          })}
        </svg>
        {/* centre readout replaces the hover tooltip */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className={`font-mono text-sm font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            {active ? `${active.value}%` : `৳${(currentData.totalSales / 1000).toFixed(0)}k`}
          </span>
          <span className={`max-w-[80px] truncate text-[9px] ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            {active ? active.rank : "total"}
          </span>
        </div>
      </div>

      {/* 3. PRODUCT BREAKDOWN LEGEND BELOW (PRODUCT NAME & % DECLARED WITH COLOR) */}
      <AffiliatePieChartsList
        isLight={isLight}
        currentData={currentData}
        activeIndex={activeIndex}
        setActiveIndex={setActiveIndex}
      />
    </div>
  );
}
