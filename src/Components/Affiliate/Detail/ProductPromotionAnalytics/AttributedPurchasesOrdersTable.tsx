import { Receipt } from "lucide-react";
import OrderIDTable from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/OrderIDTable";
import type { useProductPromotionAnalytics } from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/hooks/useProductPromotionAnalytics";

type AttributedPurchasesOrdersTableProps = Pick<
  ReturnType<typeof useProductPromotionAnalytics>,
  | "isLight" | "attributedOrders"
>;

export default function AttributedPurchasesOrdersTable({ isLight, attributedOrders }: AttributedPurchasesOrdersTableProps) {
  return (
    <div className={`rounded-3xl border p-5 sm:p-6 space-y-4 ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-sm"
      }`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className={`font-bold text-base flex items-center gap-2 ${
              isLight ? "text-slate-900" : "text-dash-text-primary"
            }`}>
            <Receipt className={`w-4 h-4 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
            <span>Attributed Purchases & Orders</span>
          </h3>
          <p className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Orders recorded through this product&apos;s affiliate referral link
          </p>
        </div>

        <span className={`text-xs font-bold px-3 py-1 rounded-full border self-start sm:self-auto ${
            isLight ? "text-emerald-700 bg-emerald-50 border-emerald-200" : "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
          }`}>
          {attributedOrders.length} Attributed Orders
        </span>
      </div>

      <OrderIDTable isLight={isLight} attributedOrders={attributedOrders} />
    </div>
  );
}
