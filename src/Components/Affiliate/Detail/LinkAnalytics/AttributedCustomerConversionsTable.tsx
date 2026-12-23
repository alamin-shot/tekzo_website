import OrderIDDateTable from "@/Components/Affiliate/Detail/LinkAnalytics/OrderIDDateTable";
import type { useLinkAnalytics } from "@/Components/Affiliate/Detail/LinkAnalytics/hooks/useLinkAnalytics";

type AttributedCustomerConversionsTableProps = Pick<
  ReturnType<typeof useLinkAnalytics>,
  | "isLight" | "attributedOrders"
>;

export default function AttributedCustomerConversionsTable({ isLight, attributedOrders }: AttributedCustomerConversionsTableProps) {
  return (
    <div className={`rounded-3xl border p-6 shadow-xs space-y-4 ${
        isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
      }`}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className={`text-base font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            Attributed Customer Conversions & Orders
          </h3>
          <p className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Orders placed by customers who landed via this referral link within the 30-day window
          </p>
        </div>
        <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${
            isLight
              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
              : "bg-emerald-500/15 text-emerald-400 border-emerald-500/20"
          }`}>
          {attributedOrders.length} Direct Conversions
        </span>
      </div>

      <OrderIDDateTable isLight={isLight} attributedOrders={attributedOrders} />
    </div>
  );
}
