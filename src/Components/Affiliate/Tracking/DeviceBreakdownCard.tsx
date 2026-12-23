"use client";

import { useDeviceBreakdownCard } from "@/Components/Affiliate/Tracking/DeviceBreakdownCard/hooks/useDeviceBreakdownCard";
import DeviceHardwareBreakdownSection from "@/Components/Affiliate/Tracking/DeviceBreakdownCard/DeviceHardwareBreakdownSection";

export default function DeviceBreakdownCard() {
  const { isLight, deviceStats } = useDeviceBreakdownCard();

  return (
    <div className={`rounded-3xl border p-6 flex flex-col justify-between ${
      isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
    }`}>
      <DeviceHardwareBreakdownSection isLight={isLight} deviceStats={deviceStats} />

      <div className={`pt-4 mt-4 border-t text-[11px] flex items-center justify-between ${
        isLight ? "border-slate-200 text-slate-500" : "border-dash-border/60 text-dash-text-muted"
      }`}>
        <span>Attribution Cookie Duration:</span>
        <span className={`font-bold font-mono ${isLight ? "text-sky-600" : "text-sky-400"}`}>30 Days Valid</span>
      </div>
    </div>
  );
}
