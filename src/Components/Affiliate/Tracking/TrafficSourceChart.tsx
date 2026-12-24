"use client";

import {
  TrendingUp, Compass
} from "lucide-react";
import { useTrafficSourceChart } from "@/hooks/Affiliate/Tracking/TrafficSourceChart/useTrafficSourceChart";
import { formatNumber } from "@/lib/formatNumber";

export default function TrafficSourceChart() {
  const { isLight, aggregatedSources } = useTrafficSourceChart();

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
                    ({formatNumber(source.clicks)} clicks • {source.orders} orders)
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
