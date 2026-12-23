"use client";

import {
  Link2
} from "lucide-react";
import CreateLinkModal from "../Tracking/CreateLinkModal";
import TrafficSourceChart from "../Tracking/TrafficSourceChart";
import DeviceBreakdownCard from "../Tracking/DeviceBreakdownCard";
import { useTrackingTab } from "@/Components/Affiliate/Tabs/TrackingTab/hooks/useTrackingTab";
import TrackingKpiCards from "@/Components/Affiliate/Tabs/TrackingTab/TrackingKpiCards";
import MasterPartnerReferralSection from "@/Components/Affiliate/Tabs/TrackingTab/MasterPartnerReferralSection";

export default function TrackingTab() {
  const trackingTab = useTrackingTab();
  const { isLight, setIsCreateModalOpen, aggregatedStats, isCreateModalOpen } = trackingTab;

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* 1. HEADER & PRIMARY ACTION */}
      <div className={`rounded-3xl border p-6 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
      }`}>
        <div>
          <div className="flex items-center gap-2">
            <h2 className={`text-xl font-black tracking-tight ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              Tracking Links & Attribution Engine
            </h2>
            <span className={`px-2.5 py-0.5 rounded-full font-bold text-xs border ${
              isLight ? "bg-sky-50 text-sky-700 border-sky-200" : "bg-sky-500/15 text-sky-400 border-sky-500/20"
            }`}>
              30-Day Cookie
            </span>
          </div>
          <p className={`text-xs mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Create custom trackable links for products or categories with campaign UTM tags, real-time click counting, and unique visitor metrics.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsCreateModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold text-xs shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 cursor-pointer flex-shrink-0"
        >
          <Link2 className="w-4 h-4" />
          <span>Create Link</span>
        </button>
      </div>

      {/* 2. HIGH-LEVEL KPI METRICS */}
      <TrackingKpiCards isLight={isLight} aggregatedStats={aggregatedStats} />

      {/* 3. PRIMARY IDENTIFIERS */}
      <MasterPartnerReferralSection trackingTab={trackingTab} />

      {/* 4. VISUAL TRAFFIC SOURCES & DEVICE HARDWARE ROW */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <TrafficSourceChart />
        <DeviceBreakdownCard />
      </div>

      {/* 5. CREATE LINK MODAL */}
      <CreateLinkModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </div>
  );
}
