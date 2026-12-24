import type { useLinkAnalytics } from "@/hooks/Affiliate/Detail/LinkAnalytics/useLinkAnalytics";
import type { AffiliateLink } from "@/types/affiliate";
import { formatNumber } from "@/lib/formatNumber";

type TrafficSourcesTableProps = Pick<ReturnType<typeof useLinkAnalytics>, "isLight"> & {
  link: AffiliateLink;
};

export default function TrafficSourcesTable({ isLight, link }: TrafficSourcesTableProps) {
  return (
    <div className={`lg:col-span-2 rounded-3xl border p-6 shadow-xs space-y-4 ${
          isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
        }`}>
      <div className="flex items-center justify-between">
        <h3 className={`text-sm font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          Traffic Source Attribution Breakdown
        </h3>
        <span className={`text-[11px] ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          Campaign Channels
        </span>
      </div>

      <div className={`overflow-x-auto rounded-2xl border ${
            isLight ? "border-slate-200 bg-white" : "border-dash-border bg-dash-surface/30"
          }`}>
        <table className="w-full text-left text-xs">
          <thead>
            <tr className={`border-b text-[10px] font-bold uppercase ${
                  isLight ? "border-slate-200 bg-slate-50 text-slate-500" : "border-dash-border bg-dash-surface/60 text-dash-text-muted"
                }`}>
              <th className="py-2.5 px-3">Platform</th>
              <th className="py-2.5 px-3 text-right">Clicks</th>
              <th className="py-2.5 px-3 text-right">Unique</th>
              <th className="py-2.5 px-3 text-right">Orders</th>
              <th className="py-2.5 px-3 text-right">Commission</th>
              <th className="py-2.5 px-3 text-right">CR%</th>
            </tr>
          </thead>
          <tbody className={`divide-y ${isLight ? "divide-slate-100" : "divide-dash-border/40"}`}>
            {link.sourcesBreakdown && link.sourcesBreakdown.length > 0 ? (
              link.sourcesBreakdown.map((src) => {
                const cr =
                  src.clicks > 0
                    ? ((src.orders / src.clicks) * 100).toFixed(2) + "%"
                    : "0.00%";
                return (
                  <tr key={src.source} className={`transition ${isLight ? "hover:bg-slate-50/80" : "hover:bg-dash-surface/40"}`}>
                    <td className={`py-3 px-3 font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                      {src.source}
                    </td>
                    <td className={`py-3 px-3 text-right font-mono ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                      {formatNumber(src.clicks)}
                    </td>
                    <td className={`py-3 px-3 text-right font-mono ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                      {formatNumber(src.uniques)}
                    </td>
                    <td className={`py-3 px-3 text-right font-bold ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>
                      {src.orders}
                    </td>
                    <td className={`py-3 px-3 text-right font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                      ৳{formatNumber(src.commission || 0)}
                    </td>
                    <td className={`py-3 px-3 text-right font-mono font-semibold ${isLight ? "text-sky-600" : "text-sky-400"}`}>
                      {cr}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={6} className={`py-6 text-center ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                  No source breakdown recorded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
