import { CheckCircle2, ShieldCheck, Clock, AlertCircle } from "lucide-react";
import type { useCommissionsTab } from "@/hooks/Affiliate/Tabs/CommissionsTab/useCommissionsTab";
import { formatNumber } from "@/lib/formatNumber";

type CommissionsTabSectionProps = Pick<
  ReturnType<typeof useCommissionsTab>,
  | "isLight" | "totals"
>;

export default function CommissionsTabSection({ isLight, totals }: CommissionsTabSectionProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className={`rounded-3xl border p-5 transition hover:border-slate-300 ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs hover:border-dash-border-focus"
        }`}>
        <div className={`flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2 ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
          <span>Approved for Payout</span>
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-white flex items-center justify-center shadow-xs">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>
        <div className={`text-2xl font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          ৳{formatNumber(totals.approved)}
        </div>
        <p className={`text-[11px] mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Available for on-demand payout</p>
      </div>

      <div className={`rounded-3xl border p-5 transition hover:border-slate-300 ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs hover:border-dash-border-focus"
        }`}>
        <div className={`flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2 ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
          <span>Disbursed to Bank</span>
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-sky-400 text-white flex items-center justify-center shadow-xs">
            <ShieldCheck className="w-4 h-4" />
          </div>
        </div>
        <div className={`text-2xl font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          ৳{formatNumber(totals.disbursed)}
        </div>
        <p className={`text-[11px] mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Completed disbursement cycles</p>
      </div>

      <div className={`rounded-3xl border p-5 transition hover:border-slate-300 ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs hover:border-dash-border-focus"
        }`}>
        <div className={`flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2 ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
          <span>Pending Clearance</span>
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-400 text-white flex items-center justify-center shadow-xs">
            <Clock className="w-4 h-4" />
          </div>
        </div>
        <div className={`text-2xl font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          ৳{formatNumber(totals.pending)}
        </div>
        <p className={`text-[11px] mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Clearing after return window</p>
      </div>

      <div className={`rounded-3xl border p-5 transition hover:border-slate-300 ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs hover:border-dash-border-focus"
        }`}>
        <div className={`flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2 ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
          <span>Reversed / Cancelled</span>
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-rose-500 to-pink-500 text-white flex items-center justify-center shadow-xs">
            <AlertCircle className="w-4 h-4" />
          </div>
        </div>
        <div className={`text-2xl font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          ৳{formatNumber(totals.reversed)}
        </div>
        <p className={`text-[11px] mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Customer returned or cancelled</p>
      </div>
    </div>
  );
}
