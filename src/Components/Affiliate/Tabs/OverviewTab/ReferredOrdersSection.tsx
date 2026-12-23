import { ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";
import type { useOverviewTab } from "@/Components/Affiliate/Tabs/OverviewTab/hooks/useOverviewTab";

type ReferredOrdersSectionProps = Pick<
  ReturnType<typeof useOverviewTab>,
  | "isLight" | "derivedStats" | "handleNavClick"
>;

export default function ReferredOrdersSection({ isLight, derivedStats, handleNavClick }: ReferredOrdersSectionProps) {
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
            Referred Orders
          </span>
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-blue-600 text-white flex items-center justify-center shadow-[0_4px_14px_rgba(14,165,233,0.3)] ios-squircle">
            <ShoppingBag className="w-5 h-5 text-white" />
          </div>
        </div>
        <div className={`text-2xl sm:text-3xl font-black tracking-tight ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          {derivedStats?.totalOrdersCount || 0}
        </div>
      </div>
      <div className={`mt-4 pt-3 border-t flex items-center justify-between text-xs ${isLight ? "border-slate-100" : "border-dash-border-subtle"}`}>
        <span className={isLight ? "text-slate-500" : "text-dash-text-muted"}>
          Conversion: {derivedStats?.conversionRate}
        </span>
        <Link
          href="/affiliate-program/orders"
          onClick={(e) => handleNavClick(e, "/affiliate-program/orders")}
          className={`font-bold hover:underline inline-flex items-center gap-0.5 cursor-pointer ${
                isLight ? "text-sky-600 hover:text-sky-700" : "text-sky-400 hover:text-sky-300"
              }`}
        >
          View <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
