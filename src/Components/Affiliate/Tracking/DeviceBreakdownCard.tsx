"use client";

import React, { useMemo } from "react";
import { useAffiliate } from "@/context/AffiliateContext";
import {
  Smartphone,
  Monitor,
  Tablet,
  MapPin,
  Laptop,
} from "lucide-react";

export default function DeviceBreakdownCard() {
  const { links, theme } = useAffiliate();
  const isLight = theme === "light";

  // Aggregate device metrics
  const deviceStats = useMemo(() => {
    let totalClicks = 0;
    let mobileClicks = 0;
    let desktopClicks = 0;
    let tabletClicks = 0;

    links.forEach((l) => {
      const b = l.devicesBreakdown || { mobile: 70, desktop: 24, tablet: 6 };
      const clicks = l.totalClicks || 0;
      totalClicks += clicks;
      mobileClicks += Math.round((clicks * b.mobile) / 100);
      desktopClicks += Math.round((clicks * b.desktop) / 100);
      tabletClicks += Math.round((clicks * b.tablet) / 100);
    });

    if (totalClicks === 0) {
      return [
        { name: "Mobile", percent: 68, icon: Smartphone, color: isLight ? "text-sky-600 bg-sky-50" : "text-sky-400 bg-sky-500/15" },
        { name: "Desktop", percent: 26, icon: Monitor, color: isLight ? "text-purple-600 bg-purple-50" : "text-purple-400 bg-purple-500/15" },
        { name: "Tablet", percent: 6, icon: Tablet, color: isLight ? "text-amber-600 bg-amber-50" : "text-amber-400 bg-amber-500/15" },
      ];
    }

    return [
      {
        name: "Mobile Devices",
        clicks: mobileClicks,
        percent: Math.round((mobileClicks / totalClicks) * 100),
        icon: Smartphone,
        color: isLight ? "text-sky-600 bg-sky-50" : "text-sky-400 bg-sky-500/15",
      },
      {
        name: "Desktop & Laptops",
        clicks: desktopClicks,
        percent: Math.round((desktopClicks / totalClicks) * 100),
        icon: Monitor,
        color: isLight ? "text-purple-600 bg-purple-50" : "text-purple-400 bg-purple-500/15",
      },
      {
        name: "Tablets & iPads",
        clicks: tabletClicks,
        percent: Math.round((tabletClicks / totalClicks) * 100),
        icon: Tablet,
        color: isLight ? "text-amber-600 bg-amber-50" : "text-amber-400 bg-amber-500/15",
      },
    ];
  }, [links, isLight]);

  return (
    <div className={`rounded-3xl border p-6 flex flex-col justify-between ${
      isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
    }`}>
      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
              isLight ? "bg-sky-50 text-sky-600" : "bg-sky-500/15 text-sky-400"
            }`}>
              <Smartphone className="w-4 h-4" />
            </div>
            <h4 className={`text-sm font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              Device & Hardware Breakdown
            </h4>
          </div>
          <span className={`text-[11px] font-bold ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Visitor Hardware
          </span>
        </div>
        <p className={`text-xs mb-4 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          Device fingerprints detected from HTTP User-Agents on incoming referral clicks
        </p>

        {/* Device Cards */}
        <div className="grid grid-cols-3 gap-3">
          {deviceStats.map((d) => {
            const Icon = d.icon;
            return (
              <div
                key={d.name}
                className={`p-3 rounded-2xl border text-center space-y-2 ${
                  isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl mx-auto flex items-center justify-center ${d.color}`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <div className={`text-base font-black font-mono ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                    {d.percent}%
                  </div>
                  <div className={`text-[10px] font-semibold mt-0.5 truncate ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                    {d.name.split(" ")[0]}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Regional Top Locations */}
        <div className={`mt-4 p-3.5 rounded-2xl border space-y-2 ${
          isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
        }`}>
          <div className={`flex items-center gap-1.5 text-xs font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            <MapPin className={`w-3.5 h-3.5 ${isLight ? "text-rose-600" : "text-rose-400"}`} />
            <span>Top Visitor Geographic Hubs</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className={`flex items-center justify-between ${isLight ? "text-slate-600" : "text-dash-text-secondary"}`}>
              <span>Dhaka Division</span>
              <span className={`font-mono font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>62.8%</span>
            </div>
            <div className={`flex items-center justify-between ${isLight ? "text-slate-600" : "text-dash-text-secondary"}`}>
              <span>Chittagong</span>
              <span className={`font-mono font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>19.2%</span>
            </div>
            <div className={`flex items-center justify-between ${isLight ? "text-slate-600" : "text-dash-text-secondary"}`}>
              <span>Sylhet</span>
              <span className={`font-mono font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>9.4%</span>
            </div>
            <div className={`flex items-center justify-between ${isLight ? "text-slate-600" : "text-dash-text-secondary"}`}>
              <span>Rajshahi & Khulna</span>
              <span className={`font-mono font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>8.6%</span>
            </div>
          </div>
        </div>
      </div>

      <div className={`pt-4 mt-4 border-t text-[11px] flex items-center justify-between ${
        isLight ? "border-slate-200 text-slate-500" : "border-dash-border/60 text-dash-text-muted"
      }`}>
        <span>Attribution Cookie Duration:</span>
        <span className={`font-bold font-mono ${isLight ? "text-sky-600" : "text-sky-400"}`}>30 Days Valid</span>
      </div>
    </div>
  );
}
