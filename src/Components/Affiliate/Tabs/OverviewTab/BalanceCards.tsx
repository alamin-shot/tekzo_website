import AvailableBalanceSection from "@/Components/Affiliate/Tabs/OverviewTab/AvailableBalanceSection";
import { TrendingUp, CheckCircle2, Clock } from "lucide-react";
import ReferredOrdersSection from "@/Components/Affiliate/Tabs/OverviewTab/ReferredOrdersSection";
import type { useOverviewTab } from "@/hooks/Affiliate/Tabs/OverviewTab/useOverviewTab";
import { formatNumber } from "@/lib/formatNumber";

type BalanceCardsProps = Pick<
  ReturnType<typeof useOverviewTab>,
  | "isLight" | "derivedStats" | "handleNavClick"
>;

export default function BalanceCards({ isLight, derivedStats, handleNavClick }: BalanceCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Available Balance */}
      <AvailableBalanceSection
        isLight={isLight}
        derivedStats={derivedStats}
        handleNavClick={handleNavClick}
      />

      {/* Lifetime Earnings */}
      <div
        className={`rounded-3xl border p-5 sm:p-6 flex flex-col justify-between transition-all group ${
            isLight
              ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-slate-300"
              : "bg-dash-card border-dash-border shadow-xs hover:border-dash-border-focus"
          }`}
      >
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className={`text-xs font-bold uppercase tracking-wider ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
              Lifetime Earnings
            </span>
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-500 text-white flex items-center justify-center shadow-[0_4px_14px_rgba(139,92,246,0.3)] ios-squircle">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
          </div>
          <div className={`text-2xl sm:text-3xl font-black tracking-tight ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            ৳{formatNumber(derivedStats?.lifetimeEarnings || 0)}
          </div>
        </div>
        <div className={`mt-4 pt-3 border-t flex items-center gap-1.5 text-xs font-medium ${
            isLight ? "border-slate-100 text-emerald-700" : "border-dash-border-subtle text-emerald-400"
          }`}>
          <CheckCircle2 className={`w-3.5 h-3.5 ${isLight ? "text-emerald-600" : "text-emerald-400"}`} />
          <span>৳{formatNumber(derivedStats?.totalPayouts || 0)} paid to bank</span>
        </div>
      </div>

      {/* Pending Clearance */}
      <div
        className={`rounded-3xl border p-5 sm:p-6 flex flex-col justify-between transition-all group ${
            isLight
              ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-slate-300"
              : "bg-dash-card border-dash-border shadow-xs hover:border-dash-border-focus"
          }`}
      >
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className={`text-xs font-bold uppercase tracking-wider ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
              Pending Clearance
            </span>
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white flex items-center justify-center shadow-[0_4px_14px_rgba(245,158,11,0.3)] ios-squircle">
              <Clock className="w-5 h-5 text-white" />
            </div>
          </div>
          <div className={`text-2xl sm:text-3xl font-black tracking-tight ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            ৳{formatNumber(derivedStats?.pendingCommissions || 0)}
          </div>
        </div>
        <div className={`mt-4 pt-3 border-t text-xs ${isLight ? "border-slate-100 text-slate-500" : "border-dash-border-subtle text-dash-text-muted"}`}>
          <span>7-day return verification window</span>
        </div>
      </div>

      {/* Referred Orders */}
      <ReferredOrdersSection
        isLight={isLight}
        derivedStats={derivedStats}
        handleNavClick={handleNavClick}
      />
    </div>
  );
}
