import { Package } from "lucide-react";
import type { usePromotedProductsTab } from "@/Components/Affiliate/Tabs/PromotedProductsTab/hooks/usePromotedProductsTab";

type TotalPromotedSectionProps = Pick<
  ReturnType<typeof usePromotedProductsTab>,
  | "isLight" | "summaryMetrics"
>;

export default function TotalPromotedSection({ isLight, summaryMetrics }: TotalPromotedSectionProps) {
  return (
    <div className={`rounded-2xl p-4 sm:p-5 border ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
      <div className="flex items-center justify-between">
        <span className={`text-xs font-semibold ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          Total Products
        </span>
        <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
              isLight ? "bg-sky-50 text-sky-600" : "bg-sky-500/10 text-sky-400"
            }`}>
          <Package className="w-4 h-4" />
        </div>
      </div>
      <div className="mt-2 flex items-baseline gap-2">
        <span className={`text-2xl sm:text-3xl font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          {summaryMetrics.totalPromotions}
        </span>
        <span className={`text-xs font-medium ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>
          {summaryMetrics.runningCount} active
        </span>
      </div>
    </div>
  );
}
