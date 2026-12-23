import type { BagProductCardProps } from "@/types/props/dashboard";
import { nodeOf } from "@/lib/render";
import { formatBDT } from "@/Components/Dashboard/Bag/ShoppingBag/shoppingBag.helpers";
import { QuantityButton } from "@/Components/Dashboard/Bag/ShoppingBag/QuantityButton";
import ProductCardBody from "@/Components/Dashboard/Bag/ShoppingBag/ProductCard/ProductCardBody";

export function ProductCard({ product, onRemove, onQuantityChange, onSelect }: BagProductCardProps) {
  return (
    <div className="bg-white dark:bg-[#0f182c] rounded-3xl border border-slate-200/80 dark:border-white/[0.08] shadow-xs overflow-hidden flex flex-col justify-between transition-all hover:border-slate-300 dark:hover:border-white/15">
      <ProductCardBody onSelect={onSelect} product={product} onRemove={onRemove} />

      {/* Price & Quantity */}
      <div className="p-5 pt-0 space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap pt-3 border-t border-slate-100 dark:border-white/[0.06]">
          <div>
            <span className="text-sm font-black text-slate-900 dark:text-white">
              {formatBDT(product.discountedPrice)}
            </span>
            {product.flatDiscount > 0 && (
              <span className="ml-2 text-xs text-slate-400 line-through">
                {formatBDT(product.price)}
              </span>
            )}
          </div>

          {/* Qty controls */}
          <div className="flex items-center gap-2 bg-slate-50 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 rounded-xl px-2 py-1">
            <QuantityButton
              label="−"
              onClick={() => onQuantityChange(product.id, -1)}
              preOwned={product?.isPreOwned}
            />
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200 w-5 text-center">
              {nodeOf(product.quantity)}
            </span>
            <QuantityButton
              label="+"
              onClick={() => onQuantityChange(product.id, 1)}
              preOwned={product?.isPreOwned}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
