import type { useCommissionsTab } from "@/hooks/Affiliate/Tabs/CommissionsTab/useCommissionsTab";
import { formatNumber } from "@/lib/formatNumber";

type TableContentProps = Pick<
  ReturnType<typeof useCommissionsTab>,
  | "isLight" | "filteredRecords"
>;

export default function TableContent({ isLight, filteredRecords }: TableContentProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-xs">
        <thead>
          <tr className={`border-b uppercase text-[10px] font-extrabold tracking-wider ${
                isLight ? "bg-slate-50/80 border-slate-200 text-slate-500" : "bg-dash-surface/50 border-dash-border text-dash-text-muted"
              }`}>
            <th className="py-3.5 pl-6">Commission ID</th>
            <th className="py-3.5 px-4">Order Ref</th>
            <th className="py-3.5 px-4">Product</th>
            <th className="py-3.5 px-4 text-right">Sale Total</th>
            <th className="py-3.5 px-4 text-right">Commission Rate</th>
            <th className="py-3.5 px-4 text-right">Earnings</th>
            <th className="py-3.5 pr-6 text-center">Status</th>
          </tr>
        </thead>
        <tbody className={`divide-y ${isLight ? "divide-slate-100" : "divide-dash-border-subtle"}`}>
          {filteredRecords.length === 0 ? (
            <tr>
              <td colSpan={7} className={`py-12 text-center ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                No commission records match your filter criteria.
              </td>
            </tr>
          ) : (
            filteredRecords.map((item) => (
              <tr key={item.commissionId} className={`transition ${isLight ? "hover:bg-slate-50/80" : "hover:bg-dash-surface/60"}`}>
                <td className={`py-4 pl-6 font-mono font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                  {item.commissionId}
                </td>
                <td className={`py-4 px-4 font-mono ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                  {item.orderId}
                </td>
                <td className={`py-4 px-4 max-w-[220px] truncate font-medium ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                  {item.product}
                </td>
                <td className={`py-4 px-4 text-right font-semibold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                  ৳{formatNumber(Number(item.orderValue))}
                </td>
                <td className={`py-4 px-4 text-right ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                  {item.commissionRate}
                </td>
                <td className={`py-4 px-4 text-right font-bold ${isLight ? "text-emerald-600 font-bold" : "text-emerald-400 font-black"}`}>
                  +৳{formatNumber(Number(item.commissionAmount))}
                </td>
                <td className="py-4 pr-6 text-center">
                  <span
                    className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          item.status === "Approved"
                            ? isLight
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                            : item.status === "Disbursed"
                              ? isLight
                                ? "bg-sky-50 text-sky-700 border border-sky-200"
                                : "bg-blue-500/15 text-blue-400 border border-blue-500/30"
                              : isLight
                                ? "bg-amber-50 text-amber-700 border border-amber-200"
                                : "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                        }`}
                  >
                    {item.status}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
