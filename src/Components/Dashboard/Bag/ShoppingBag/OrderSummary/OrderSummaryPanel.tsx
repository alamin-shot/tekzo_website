import SelectItemsBagList from "@/Components/Dashboard/Bag/ShoppingBag/OrderSummary/SelectItemsBagList";
import { formatBDT } from "@/Components/Dashboard/Bag/ShoppingBag/shoppingBag.helpers";
import { rec } from "@/lib/json";
import { FiShield } from "react-icons/fi";
import { nodeOf } from "@/lib/render";
import type { BagItem } from "@/types/props/dashboard";

interface OrderSummaryPanelProps {
  selectedProducts: BagItem[];
  giftItems: { quantity: unknown; }[];
  subtotal: number;
  careItems: BagItem[];
  computedGrandTotal: number;
}

export default function OrderSummaryPanel({
  selectedProducts,
  giftItems,
  subtotal,
  careItems,
  computedGrandTotal,
}: OrderSummaryPanelProps) {
  return (
    <div className="bg-white dark:bg-[#0f182c] rounded-3xl border border-slate-200/80 dark:border-white/[0.08] shadow-xs overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 dark:border-white/[0.06] flex items-center justify-between">
        <h2 className="font-bold text-slate-900 dark:text-white text-base">
          Order Summary
        </h2>
        <span className="text-xs font-semibold text-slate-500">
          {selectedProducts.length} item{selectedProducts.length !== 1 ? "s" : ""}
        </span>
      </div>
      <div className="grid grid-cols-4 px-6 py-3 bg-slate-50/80 dark:bg-white/[0.02] text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
        <span className="col-span-2">Product</span>
        <span className="text-center">Qty</span>
        <span className="text-right">Total</span>
      </div>
      <SelectItemsBagList selectedProducts={selectedProducts} giftItems={giftItems} />

      {/* Subtotal */}
      <div className="flex items-center justify-between px-6 py-3.5 border-t border-slate-100 dark:border-white/[0.06] bg-slate-50/50 dark:bg-white/[0.01]">
        <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Items Subtotal</span>
        <span className="text-sm font-bold text-slate-900 dark:text-white">
          {formatBDT(subtotal)}
        </span>
      </div>

      {/* Product Care Items */}
      {careItems.length > 0 && (
        <>
          {careItems.map((item, idx) => {
            const carePercentage = parseFloat(String(rec(item.productCare)?.value || 0));
            const careCostPerUnit = (carePercentage / 100) * Number(item.price);
            const careCostForQuantity = careCostPerUnit * Number(item.quantity);
            return (
              <div
                key={`care-${idx}`}
                className="px-6 py-2.5 border-t border-slate-100 dark:border-white/[0.06] bg-[#02a98e]/5 text-xs flex justify-between items-center"
              >
                <span className="font-semibold text-dash-accent-strong inline-flex items-center gap-1">
                  <FiShield className="w-3.5 h-3.5" />
                  {nodeOf(rec(item.productCare)?.name || "Care Plan")}
                </span>
                <span className="font-bold text-dash-accent-strong">
                  +{formatBDT(careCostForQuantity)}
                </span>
              </div>
            );
          })}
        </>
      )}

      {/* Grand Total */}
      <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 dark:border-white/[0.06] bg-slate-50/80 dark:bg-white/[0.02]">
        <span className="text-sm font-bold text-slate-900 dark:text-white">
          Grand Total
        </span>
        <span className="text-base font-black text-dash-accent-strong">
          {formatBDT(computedGrandTotal)}
        </span>
      </div>
    </div>
  );
}
