"use client";

import { useState } from "react";
import { PieChart as PieIcon, Award } from "lucide-react";
import { useAffiliate } from "@/context/AffiliateContext";

// Declared colors for the 4 slices: top 3 products + 4th "Other"
const COLORS = [
  "#007AFF", // #1 Top Product - Electric Blue
  "#10B981", // #2 Top Product - Emerald
  "#F59E0B", // #3 Top Product - Amber Gold
  "#8B5CF6", // #4 Other Products - Purple
];

// Product sales breakdown data for 4 sections across Daily, Weekly, Monthly, Yearly
const PIE_DATA = {
  daily: {
    label: "Daily Product Sales",
    totalSales: 62000,
    topProduct: "iPhone 16 Pro Max MagSafe Case",
    items: [
      { name: "iPhone 16 Pro Max MagSafe Case", value: 40, revenue: 24800, rank: "#1 Best Seller", color: COLORS[0] },
      { name: "Tekzo HyperCharge 65W GaN", value: 26, revenue: 16120, rank: "#2 Top Seller", color: COLORS[1] },
      { name: "AirPods Pro 2 ANC Wireless", value: 20, revenue: 12400, rank: "#3 Top Seller", color: COLORS[2] },
      { name: "Other Products", value: 14, revenue: 8680, rank: "Remaining 12 Items", color: COLORS[3] },
    ],
  },
  weekly: {
    label: "Weekly Product Sales",
    totalSales: 198700,
    topProduct: "iPhone 16 Pro Max MagSafe Case",
    items: [
      { name: "iPhone 16 Pro Max MagSafe Case", value: 38, revenue: 75500, rank: "#1 Best Seller", color: COLORS[0] },
      { name: "Anker 737 Power Bank 140W", value: 27, revenue: 53650, rank: "#2 Top Seller", color: COLORS[1] },
      { name: "Baseus Metal Gravity Car Mount", value: 21, revenue: 41720, rank: "#3 Top Seller", color: COLORS[2] },
      { name: "Other Products", value: 14, revenue: 27830, rank: "Remaining 18 Items", color: COLORS[3] },
    ],
  },
  monthly: {
    label: "Monthly Product Sales",
    totalSales: 2255600,
    topProduct: "iPhone 16 Pro Max MagSafe Case",
    items: [
      { name: "iPhone 16 Pro Max MagSafe Case", value: 35, revenue: 789460, rank: "#1 Best Seller", color: COLORS[0] },
      { name: "Apple Watch Ultra Ocean Band", value: 28, revenue: 631560, rank: "#2 Top Seller", color: COLORS[1] },
      { name: "Tekzo HyperCharge 65W GaN", value: 22, revenue: 496230, rank: "#3 Top Seller", color: COLORS[2] },
      { name: "Other Products", value: 15, revenue: 338350, rank: "Remaining 42 Items", color: COLORS[3] },
    ],
  },
  yearly: {
    label: "Yearly Product Sales",
    totalSales: 7200000,
    topProduct: "iPhone 16 Pro Series Gear",
    items: [
      { name: "iPhone 16 Pro Series Gear", value: 36, revenue: 2592000, rank: "#1 Best Seller", color: COLORS[0] },
      { name: "Tekzo Fast Charge Ecosystem", value: 29, revenue: 2088000, rank: "#2 Top Seller", color: COLORS[1] },
      { name: "AirPods & Audio Accessories", value: 21, revenue: 1512000, rank: "#3 Top Seller", color: COLORS[2] },
      { name: "Other Products", value: 14, revenue: 1008000, rank: "Remaining 86 Items", color: COLORS[3] },
    ],
  },
};

type Period = keyof typeof PIE_DATA;

const PERIODS: { id: Period; label: string }[] = [
  { id: "daily", label: "Daily" },
  { id: "weekly", label: "Weekly" },
  { id: "monthly", label: "Monthly" },
  { id: "yearly", label: "Yearly" },
];

// Donut geometry (SVG user units)
const CX = 100;
const CY = 100;
const R_OUT = 85;
const R_IN = 45;
const GAP_DEG = 3;

const polar = (r: number, deg: number) => {
  const rad = ((deg - 90) * Math.PI) / 180;
  // rounded so server and browser render identical path strings (no hydration mismatch)
  return [Math.round((CX + r * Math.cos(rad)) * 100) / 100, Math.round((CY + r * Math.sin(rad)) * 100) / 100];
};

/** Path for one donut slice between two angles (degrees, clockwise from 12 o'clock). */
function slicePath(start: number, end: number) {
  const large = end - start > 180 ? 1 : 0;
  const [x1, y1] = polar(R_OUT, start);
  const [x2, y2] = polar(R_OUT, end);
  const [x3, y3] = polar(R_IN, end);
  const [x4, y4] = polar(R_IN, start);
  return `M${x1} ${y1}A${R_OUT} ${R_OUT} 0 ${large} 1 ${x2} ${y2}L${x3} ${y3}A${R_IN} ${R_IN} 0 ${large} 0 ${x4} ${y4}Z`;
}

export default function AffiliatePieCharts() {
  const { isLight } = useAffiliate();
  const [period, setPeriod] = useState<Period>("weekly");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const currentData = PIE_DATA[period];
  const total = currentData.items.reduce((sum, i) => sum + i.value, 0) || 1;
  const slices = currentData.items.map((item, index) => {
    const start = (currentData.items.slice(0, index).reduce((sum, i) => sum + i.value, 0) / total) * 360;
    const sweep = (item.value / total) * 360;
    return { ...item, start: start + GAP_DEG / 2, end: start + sweep - GAP_DEG / 2, mid: start + sweep / 2 };
  });
  const active = activeIndex === null ? null : currentData.items[activeIndex];

  return (
    <div className={`rounded-3xl border p-6 flex flex-col justify-between transition-all group ${
      isLight
        ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-slate-300"
        : "bg-dash-card border-dash-border shadow-xs hover:border-dash-border-focus"
    }`}>
      {/* 1. HEADER: TITLE & 4-PERIOD TOGGLE */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#34C759] to-[#30D158] text-white flex items-center justify-center shadow-xs">
                <PieIcon className="w-3.5 h-3.5 text-white" />
              </div>
              <h2 className={`text-base font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                Top Selling Products
              </h2>
            </div>
            <p className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
              Market share by product referral revenue
            </p>
          </div>

          {/* Toggle for Daily, Weekly, Monthly, Yearly */}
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
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-sm"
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

        {/* Top Performer Ribbon */}
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs mb-2 ${
          isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface/80 border-dash-border"
        }`}>
          <Award className="w-4 h-4 text-amber-500 flex-shrink-0" />
          <span className={isLight ? "text-slate-500" : "text-dash-text-muted"}>Most Sold:</span>
          <strong className={`truncate ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            {currentData.topProduct}
          </strong>
        </div>
      </div>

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
                      ৳{Number(item.revenue).toLocaleString()}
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
    </div>
  );
}
