import { idKey, nodeOf } from "@/lib/render";
import { itemOpt, fieldsOf, itemAt } from "@/lib/json";
import { formatBDT } from "@/Components/Dashboard/Bag/ShoppingBag/shoppingBag.helpers";
import { FiGift } from "react-icons/fi";
import type { BagItem } from "@/types/props/dashboard";

interface SelectItemsBagListProps {
  selectedProducts: BagItem[];
  giftItems: { quantity: unknown; }[];
}

export default function SelectItemsBagList({ selectedProducts, giftItems }: SelectItemsBagListProps) {
  return (
    <div className="divide-y divide-slate-100 dark:divide-white/[0.04] max-h-[360px] overflow-y-auto">
      {selectedProducts.length === 0 ? (
        <div className="px-6 py-8 text-xs text-slate-400 dark:text-slate-500 text-center">
          Select items in your bag to review total and checkout
        </div>
      ) : (
        <>
          {selectedProducts.map((product) => (
            <div
              key={idKey(product)}
              className="grid grid-cols-4 px-6 py-3.5 items-center"
            >
              <div className="col-span-2">
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 line-clamp-1">
                  {nodeOf(product.name)}
                </p>
                {nodeOf(itemOpt(product.variants, 0) && (
                  <p className="text-[11px] text-slate-400">
                    {nodeOf(fieldsOf(itemAt(product.variants, 0)).value)}
                  </p>
                ))}
              </div>
              <span className="text-xs text-slate-600 dark:text-slate-400 text-center font-medium">
                ×{nodeOf(product.quantity)}
              </span>
              <span className="text-xs font-bold text-slate-900 dark:text-white text-right">
                {formatBDT(Number(product.discountedPrice) * Number(product.quantity))}
              </span>
            </div>
          ))}

          {giftItems.length > 0 && (
            <>
              {giftItems.map((gift, idx) => (
                <div
                  key={`gift-${idx}`}
                  className="grid grid-cols-4 px-6 py-3 items-center bg-emerald-500/5"
                >
                  <div className="col-span-2 flex items-center gap-1.5">
                    <FiGift className="w-3.5 h-3.5 text-emerald-500" />
                    <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 line-clamp-1">
                      {nodeOf(fieldsOf(gift).product_name || "Free Gift")}
                    </p>
                  </div>
                  <span className="text-xs text-slate-500 text-center">×1</span>
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 text-right">
                    FREE
                  </span>
                </div>
              ))}
            </>
          )}
        </>
      )}
    </div>
  );
}
