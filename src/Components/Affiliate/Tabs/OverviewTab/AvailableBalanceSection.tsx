import { Wallet, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { useOverviewTab } from "@/hooks/Affiliate/Tabs/OverviewTab/useOverviewTab";
import { formatNumber } from "@/lib/formatNumber";

type AvailableBalanceSectionProps = Pick<
  ReturnType<typeof useOverviewTab>,
  | "isLight" | "derivedStats" | "handleNavClick"
>;

export default function AvailableBalanceSection({ isLight, derivedStats, handleNavClick }: AvailableBalanceSectionProps) {
  return (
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
            Available Balance
          </span>
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-400 text-white flex items-center justify-center shadow-[0_4px_14px_rgba(16,185,129,0.3)] ios-squircle">
            <Wallet className="w-5 h-5 text-white" />
          </div>
        </div>
        <div className={`text-2xl sm:text-3xl font-black tracking-tight ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          ৳{formatNumber(derivedStats?.availableBalance || 0)}
        </div>
      </div>
      <div className={`mt-4 pt-3 border-t flex items-center justify-between text-xs ${isLight ? "border-slate-100" : "border-dash-border-subtle"}`}>
        <span className={isLight ? "text-slate-500" : "text-dash-text-muted"}>Ready for payout</span>
        <Link
          href="/affiliate-program/transactions?withdraw=true"
          onClick={(e) => handleNavClick(e, "/affiliate-program/transactions?withdraw=true")}
          className={`font-bold hover:underline inline-flex items-center gap-0.5 cursor-pointer ${
                isLight ? "text-sky-600 hover:text-sky-700" : "text-sky-400 hover:text-sky-300"
              }`}
        >
          Withdraw <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
