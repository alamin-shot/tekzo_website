import { Wallet, ArrowUpRight, Sparkles, RotateCcw } from "lucide-react";
import type { useTransactionsTab } from "@/hooks/Affiliate/Tabs/TransactionsTab/useTransactionsTab";
import { formatNumber } from "@/lib/formatNumber";

type BalanceCardsProps = Pick<
  ReturnType<typeof useTransactionsTab>,
  | "isLight" | "derivedStats"
>;

export default function BalanceCards({ isLight, derivedStats }: BalanceCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className={`rounded-3xl border p-5 ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
        <div className={`flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2 ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
          <span>Available Balance</span>
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-white flex items-center justify-center shadow-xs">
            <Wallet className="w-4 h-4" />
          </div>
        </div>
        <div className={`text-2xl font-black ${
            isLight ? "text-emerald-700" : "text-dash-text-primary"
          }`}>
          ৳{formatNumber(derivedStats?.availableBalance || 0)}
        </div>
        <p className={`text-[11px] mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Ready for on-demand withdrawal</p>
      </div>

      <div className={`rounded-3xl border p-5 ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
        <div className={`flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2 ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
          <span>Total Payouts</span>
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-sky-400 text-white flex items-center justify-center shadow-xs">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>
        <div className={`text-2xl font-black ${
            isLight ? "text-slate-900" : "text-dash-text-primary"
          }`}>
          ৳{formatNumber(derivedStats?.totalPayouts || 0)}
        </div>
        <p className={`text-[11px] mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Disbursed to Bank / bKash</p>
      </div>

      <div className={`rounded-3xl border p-5 ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
        <div className={`flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2 ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
          <span>Performance Bonuses</span>
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-500 to-indigo-500 text-white flex items-center justify-center shadow-xs">
            <Sparkles className="w-4 h-4" />
          </div>
        </div>
        <div className={`text-2xl font-black ${
            isLight ? "text-purple-700" : "text-dash-text-primary"
          }`}>
          ৳{formatNumber(derivedStats?.totalBonuses || 0)}
        </div>
        <p className={`text-[11px] mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Milestone & tier bonuses</p>
      </div>

      <div className={`rounded-3xl border p-5 ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
        <div className={`flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2 ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
          <span>Return Adjustments</span>
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-rose-500 to-pink-500 text-white flex items-center justify-center shadow-xs">
            <RotateCcw className="w-4 h-4" />
          </div>
        </div>
        <div className={`text-2xl font-black ${
            isLight ? "text-rose-700" : "text-dash-text-primary"
          }`}>
          ৳{formatNumber(derivedStats?.totalAdjustments || 0)}
        </div>
        <p className={`text-[11px] mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Returns deducted from earnings</p>
      </div>
    </div>
  );
}
