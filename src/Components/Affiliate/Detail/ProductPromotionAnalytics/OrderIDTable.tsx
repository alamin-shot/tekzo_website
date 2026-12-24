import { CheckCircle2 } from "lucide-react";
import type { useProductPromotionAnalytics } from "@/hooks/Affiliate/Detail/ProductPromotionAnalytics/useProductPromotionAnalytics";
import { formatNumber } from "@/lib/formatNumber";

type OrderIDTableProps = Pick<
  ReturnType<typeof useProductPromotionAnalytics>,
  | "isLight" | "attributedOrders"
>;

export default function OrderIDTable({ isLight, attributedOrders }: OrderIDTableProps) {
  return (
    <div className={`overflow-x-auto rounded-2xl border ${isLight ? "border-slate-200" : "border-dash-border"}`}>
      <table className="w-full text-left text-xs">
        <thead className={`text-[11px] font-bold uppercase ${
              isLight ? "bg-slate-50 text-slate-500 border-b border-slate-200" : "bg-dash-surface/70 text-dash-text-muted border-b border-dash-border"
            }`}>
          <tr>
            <th className="py-3 px-4">Order ID</th>
            <th className="py-3 px-3">Customer / Region</th>
            <th className="py-3 px-3">Date</th>
            <th className="py-3 px-3">Referral Channel</th>
            <th className="py-3 px-3 text-right">Order Value</th>
            <th className="py-3 px-3 text-right">Commission</th>
            <th className="py-3 px-4 text-center">Status</th>
          </tr>
        </thead>
        <tbody className={`divide-y ${isLight ? "divide-slate-100" : "divide-dash-border/50"}`}>
          {attributedOrders.length === 0 ? (
            <tr>
              <td colSpan={7} className="py-10 text-center">
                <p className={`font-semibold text-sm ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                  No orders yet for this product promotion
                </p>
                <p className={`text-xs mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                  Share your product referral link on YouTube, Facebook, and Instagram to start generating sales!
                </p>
              </td>
            </tr>
          ) : (
            attributedOrders.map((order, idx) => (
              <tr key={idx} className={`transition ${isLight ? "hover:bg-slate-50" : "hover:bg-dash-surface/40"}`}>
                <td className={`py-3 px-4 font-mono font-bold ${isLight ? "text-sky-700" : "text-sky-400"}`}>
                  {order.id}
                </td>
                <td className={`py-3 px-3 font-semibold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                  {order.customerName || "Verified Buyer"}
                </td>
                <td className={`py-3 px-3 whitespace-nowrap ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                  {order.date}
                </td>
                <td className={`py-3 px-3 ${isLight ? "text-slate-600" : "text-dash-text-secondary"}`}>
                  {order.referralSource || "Affiliate Direct"}
                </td>
                <td className={`py-3 px-3 text-right font-mono font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                  ৳{formatNumber(Number(order.orderValue))}
                </td>
                <td className={`py-3 px-3 text-right font-mono font-bold ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>
                  ৳{formatNumber(Number(order.commission))}
                </td>
                <td className="py-3 px-4 text-center">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                        isLight ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                      }`}>
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Approved</span>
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
