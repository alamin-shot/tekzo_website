import { PieChart as PieIcon, Award } from "lucide-react";
import { PERIODS } from "@/Components/Affiliate/Charts/AffiliatePieCharts/affiliatePieCharts.data";
import type { useAffiliatePieCharts } from "@/Components/Affiliate/Charts/AffiliatePieCharts/hooks/useAffiliatePieCharts";

type TopSellingProductsListProps = Pick<
  ReturnType<typeof useAffiliatePieCharts>,
  | "isLight" | "period" | "setPeriod" | "currentData"
>;

export default function TopSellingProductsList({ isLight, period, setPeriod, currentData }: TopSellingProductsListProps) {
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#34C759] to-[#30D158] text-white flex items-center justify-center shadow-xs">
              <PieIcon className="w-3.5 h-3.5 text-white" />
            </div>
            <h2 className={`text-base font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              Top Selling Products
            </h2>
          </div>
          <p className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Market share by product referral revenue
          </p>
        </div>

        {/* Toggle for Daily, Weekly, Monthly, Yearly */}
        <div className={`inline-flex items-center p-1 rounded-xl border shadow-xs self-start sm:self-auto ${
            isLight ? "bg-slate-100 border-slate-200" : "bg-dash-surface border-dash-border"
          }`}>
          {PERIODS.map((item) => {
            const isActive = period === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setPeriod(item.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-sm"
                      : isLight
                        ? "text-slate-600 hover:text-slate-900"
                        : "text-dash-text-muted hover:text-dash-text-primary"
                  }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Top Performer Ribbon */}
      <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs mb-2 ${
          isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface/80 border-dash-border"
        }`}>
        <Award className="w-4 h-4 text-amber-500 flex-shrink-0" />
        <span className={isLight ? "text-slate-500" : "text-dash-text-muted"}>Most Sold:</span>
        <strong className={`truncate ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          {currentData.topProduct}
        </strong>
      </div>
    </div>
  );
}
