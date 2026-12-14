"use client";

import React, { useMemo } from "react";
import { useAffiliate } from "@/context/AffiliateContext";
import {
  Share2,
  TrendingUp,
  Youtube,
  Facebook,
  Instagram,
  Globe,
  Compass,
} from "lucide-react";

export default function TrafficSourceChart() {
  const { links, theme } = useAffiliate();
  const isLight = theme === "light";

  // Aggregate traffic sources across all links
  const aggregatedSources = useMemo(() => {
    const totals: Record<string, { clicks: number; uniques: number; orders: number; revenue: number; color: string; text: string }> = {
      YouTube: { clicks: 0, uniques: 0, orders: 0, revenue: 0, color: "bg-red-500", text: isLight ? "text-red-600" : "text-red-400" },
      Facebook: { clicks: 0, uniques: 0, orders: 0, revenue: 0, color: "bg-blue-500", text: isLight ? "text-blue-600" : "text-blue-400" },
      Instagram: { clicks: 0, uniques: 0, orders: 0, revenue: 0, color: "bg-pink-500", text: isLight ? "text-pink-600" : "text-pink-400" },
      Telegram: { clicks: 0, uniques: 0, orders: 0, revenue: 0, color: "bg-sky-500", text: isLight ? "text-sky-600" : "text-sky-400" },
      Direct: { clicks: 0, uniques: 0, orders: 0, revenue: 0, color: "bg-amber-500", text: isLight ? "text-amber-600" : "text-amber-400" },
    };

    let totalAllClicks = 0;

    links.forEach((l) => {
      if (l.sourcesBreakdown && Array.isArray(l.sourcesBreakdown)) {
        l.sourcesBreakdown.forEach((item) => {
          const key = item.source || "Direct";
          if (!totals[key]) {
            totals[key] = {
              clicks: 0,
              uniques: 0,
              orders: 0,
              revenue: 0,
              color: "bg-purple-500",
              text: isLight ? "text-purple-600" : "text-purple-400",
            };
          }
          totals[key].clicks += item.clicks || 0;
          totals[key].uniques += item.uniques || 0;
          totals[key].orders += item.orders || 0;
          totals[key].revenue += item.revenue || 0;
          totalAllClicks += item.clicks || 0;
        });
      }
    });

    return Object.entries(totals)
      .map(([name, data]) => ({
        name,
        clicks: data.clicks,
        uniques: data.uniques,
        orders: data.orders,
        revenue: data.revenue,
        percentage:
          totalAllClicks > 0
            ? Math.round((data.clicks / totalAllClicks) * 100)
            : 0,
        conversionRate:
          data.clicks > 0
            ? ((data.orders / data.clicks) * 100).toFixed(2) + "%"
            : "0.00%",
        color: data.color,
        text: data.text,
      }))
      .filter((item) => item.clicks > 0)
      .sort((a, b) => b.clicks - a.clicks);
  }, [links, isLight]);

  return (
    <div className={`rounded-3xl border p-6 flex flex-col justify-between ${
      isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
    }`}>
      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
              isLight ? "bg-purple-50 text-purple-600" : "bg-purple-500/15 text-purple-400"
            }`}>
              <Compass className="w-4 h-4" />
            </div>
            <h4 className={`text-sm font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              Traffic Sources & Channels
            </h4>
          </div>
          <span className={`text-[11px] font-bold ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Attribution Share
          </span>
        </div>
        <p className={`text-xs mb-4 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          Where your visitors originate from across social platforms, video descriptions, and bio links
        </p>

        {/* Channels Progress Stack */}
        <div className="space-y-3.5">
          {aggregatedSources.map((source) => (
            <div key={source.name} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${source.color}`}></span>
                  <span className={`font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                    {source.name}
                  </span>
                  <span className={`text-[10px] ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                    ({source.clicks.toLocaleString()} clicks • {source.orders} orders)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-[11px] font-mono ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                    CR {source.conversionRate}
                  </span>
                  <span className={`font-mono font-bold ${source.text}`}>
                    {source.percentage}%
                  </span>
                </div>
              </div>

              {/* Bar Meter */}
              <div className={`w-full h-2 rounded-full overflow-hidden border ${
                isLight ? "bg-slate-100 border-slate-200" : "bg-dash-surface border-dash-border/40"
              }`}>
                <div
                  className={`h-full rounded-full ${source.color} transition-all duration-500`}
                  style={{ width: `${Math.max(4, source.percentage)}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={`pt-4 mt-4 border-t flex items-center justify-between text-[11px] ${
        isLight ? "border-slate-200 text-slate-500" : "border-dash-border/60 text-dash-text-muted"
      }`}>
        <span>30-Day Normalized Click Distribution</span>
        <span className={`font-bold flex items-center gap-1 ${isLight ? "text-emerald-600" : "text-emerald-400"}`}>
          <TrendingUp className="w-3 h-3" /> YouTube Top Channel
        </span>
      </div>
    </div>
  );
}
