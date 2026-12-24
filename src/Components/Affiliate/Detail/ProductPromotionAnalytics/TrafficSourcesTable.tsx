import type { useProductPromotionAnalytics } from "@/hooks/Affiliate/Detail/ProductPromotionAnalytics/useProductPromotionAnalytics";
import type { PromotedSourceRow } from "@/types/affiliate";
import { formatNumber } from "@/lib/formatNumber";

type TrafficSourcesTableProps = Pick<ReturnType<typeof useProductPromotionAnalytics>, "isLight"> & {
  sources: PromotedSourceRow[];
};

export default function TrafficSourcesTable({ isLight, sources }: TrafficSourcesTableProps) {
  return (
    <div className={`lg:col-span-2 rounded-3xl border p-5 sm:p-6 space-y-4 ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-sm"
        }`}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className={`font-bold text-base ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            Traffic Sources Breakdown
          </h3>
          <p className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Channel breakdown for clicks, uniques, purchases, and commission
          </p>
        </div>
        <span className={`text-xs font-bold ${isLight ? "text-sky-700" : "text-sky-400"}`}>
          {sources.length} Channels
        </span>
      </div>

      <div className={`overflow-x-auto rounded-xl border ${isLight ? "border-slate-200" : "border-dash-border"}`}>
        <table className="w-full text-left text-xs">
          <thead className={`text-[11px] font-bold uppercase ${
                isLight ? "bg-slate-50 text-slate-500 border-b border-slate-200" : "bg-dash-surface/70 text-dash-text-muted border-b border-dash-border"
              }`}>
            <tr>
              <th className="py-2.5 px-3.5">Source Channel</th>
              <th className="py-2.5 px-3 text-right">Clicks</th>
              <th className="py-2.5 px-3 text-right">Uniques</th>
              <th className="py-2.5 px-3 text-right">Purchases</th>
              <th className="py-2.5 px-3 text-right">Commission</th>
              <th className="py-2.5 px-3.5 text-right">CR%</th>
            </tr>
          </thead>
          <tbody className={`divide-y ${isLight ? "divide-slate-100" : "divide-dash-border/50"}`}>
            {sources.map((item, idx) => (
              <tr key={idx} className={`transition ${isLight ? "hover:bg-slate-50" : "hover:bg-dash-surface/40"}`}>
                <td className={`py-2.5 px-3.5 font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                  {item.source}
                </td>
                <td className={`py-2.5 px-3 text-right font-mono ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                  {item.clicks}
                </td>
                <td className={`py-2.5 px-3 text-right font-mono ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                  {item.uniques}
                </td>
                <td className={`py-2.5 px-3 text-right font-mono font-bold ${isLight ? "text-amber-700" : "text-amber-400"}`}>
                  {item.purchases}
                </td>
                <td className={`py-2.5 px-3 text-right font-mono font-bold ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>
                  ৳{formatNumber(Number(item.commission))}
                </td>
                <td className={`py-2.5 px-3.5 text-right font-mono ${isLight ? "text-sky-700" : "text-sky-400"}`}>
                  {item.conversionRate}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
