"use client";

import {
  Percent, Info
} from "lucide-react";
import { useCommissionsTab } from "@/Components/Affiliate/Tabs/CommissionsTab/hooks/useCommissionsTab";
import CommissionsTabSection from "@/Components/Affiliate/Tabs/CommissionsTab/CommissionsTabSection";
import CommissionIDTable from "@/Components/Affiliate/Tabs/CommissionsTab/CommissionIDTable";

export default function CommissionsTab() {
  const commissionsTab = useCommissionsTab();
  const { isLight, profile, totals } = commissionsTab;

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* 1. HEADER & POLICY BANNER */}
      <div className={`rounded-3xl border p-6 transition-all space-y-4 ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
      }`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className={`text-xl font-black tracking-tight ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              Commission Ledger & Reconciliation
            </h2>
            <p className={`text-xs mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
              Detailed tracking of every referral commission, holding schedule, and disbursement status
            </p>
          </div>
          <div className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-xs font-semibold shadow-xs ${
            isLight
              ? "bg-slate-100 border-slate-200 text-sky-700"
              : "bg-dash-surface border-dash-border text-sky-400"
          }`}>
            <Percent className="w-3.5 h-3.5" />
            <span>Tier Rate: {profile?.commissionRate || "10.0% Flat"}</span>
          </div>
        </div>

        {/* 7-Day Warranty Policy Banner */}
        <div className={`p-4 rounded-2xl border flex items-start gap-3 text-xs leading-relaxed ${
          isLight
            ? "bg-sky-50 border-sky-200 text-slate-700"
            : "bg-sky-500/10 border-sky-500/20 text-dash-text-secondary"
        }`}>
          <Info className={`w-4 h-4 flex-shrink-0 mt-0.5 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
          <div>
            <span className={`font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>Tekzo 7-Day Clearance Policy:</span> Customer gadget orders remain in <em className={`font-semibold not-italic ${isLight ? "text-amber-700" : "text-amber-400"}`}>Pending Clearance</em> for 7 days post-delivery to verify warranty inspection and exchanges. Once cleared, earnings immediately shift to <em className={`font-semibold not-italic ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>Approved</em> and become eligible for instant withdrawal.
          </div>
        </div>
      </div>

      {/* 2. SUMMARY KPI STAT CARDS (iOS SQUIRCLE ICONS) */}
      <CommissionsTabSection isLight={isLight} totals={totals} />

      {/* 3. LEDGER TABLE */}
      <CommissionIDTable commissionsTab={commissionsTab} />
    </div>
  );
}
