import type { useLinkAnalytics } from "@/hooks/Affiliate/Detail/LinkAnalytics/useLinkAnalytics";
import { formatNumber } from "@/lib/formatNumber";

type OrderIDDateTableProps = Pick<
  ReturnType<typeof useLinkAnalytics>,
  | "isLight" | "attributedOrders"
>;

export default function OrderIDDateTable({ isLight, attributedOrders }: OrderIDDateTableProps) {
  return (
    <div className={`overflow-x-auto rounded-2xl border ${
          isLight ? "border-slate-200 bg-white" : "border-dash-border bg-dash-surface/30"
        }`}>
      <table className="w-full text-left text-xs">
        <thead>
          <tr className={`border-b text-[10px] font-bold uppercase ${
                isLight ? "border-slate-200 bg-slate-50 text-slate-500" : "border-dash-border bg-dash-surface/70 text-dash-text-muted"
              }`}>
            <th className="py-3 px-4">Order ID & Date</th>
            <th className="py-3 px-3">Location</th>
            <th className="py-3 px-3">Purchased Product</th>
            <th className="py-3 px-3 text-right">Order Value</th>
            <th className="py-3 px-3 text-right">Commission</th>
            <th className="py-3 px-4 text-center">Status</th>
          </tr>
        </thead>
        <tbody className={`divide-y ${isLight ? "divide-slate-100" : "divide-dash-border/50"}`}>
          {attributedOrders.length === 0 ? (
            <tr>
              <td colSpan={6} className={`py-8 text-center ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                No confirmed orders have been attributed to this link yet.
              </td>
            </tr>
          ) : (
            attributedOrders.map((order) => (
              <tr key={order.id} className={`transition ${isLight ? "hover:bg-slate-50/80" : "hover:bg-dash-card-hover/40"}`}>
                <td className="py-3 px-4">
                  <div className={`font-mono font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                    {order.id}
                  </div>
                  <div className={`text-[10px] ${isLight ? "text-slate-400" : "text-dash-text-muted"}`}>
                    {order.formattedDate}
                  </div>
                </td>
                <td className={`py-3 px-3 ${isLight ? "text-slate-600" : "text-dash-text-secondary"}`}>
                  {order.customerCity || "Bangladesh"}
                </td>
                <td className="py-3 px-3">
                  <div className={`font-bold truncate max-w-xs ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                    {order.product}
                  </div>
                  <div className={`text-[10px] ${isLight ? "text-slate-400" : "text-dash-text-muted"}`}>
                    Qty: {order.quantity} • {order.category}
                  </div>
                </td>
                <td className={`py-3 px-3 text-right font-mono font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                  ৳{formatNumber(order.orderValue)}
                </td>
                <td className={`py-3 px-3 text-right font-mono font-bold ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>
                  +৳{formatNumber(order.commission)}
                </td>
                <td className="py-3 px-4 text-center">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                          order.commissionStatus === "Approved"
                            ? isLight
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                            : isLight
                              ? "bg-amber-50 text-amber-700 border-amber-200"
                              : "bg-amber-500/15 text-amber-400 border-amber-500/30"
                        }`}
                  >
                    {order.commissionStatus}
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
