import { formatBDT } from "@/Components/Dashboard/Wishlist/MyWishlist/myWishlist.helpers";
import { nodeOf } from "@/lib/render";
import { FiShoppingCart } from "react-icons/fi";
import type { WishlistItem } from "@/types/props/dashboard";
import type { useWishlistCard } from "@/Components/Dashboard/Wishlist/MyWishlist/WishlistCard/hooks/useWishlistCard";

type PriceActionSectionProps = Pick<
  ReturnType<typeof useWishlistCard>,
  | "handleAddToCart" | "addingToCart" | "cartAdded"
> & {
  product: WishlistItem;
  cartError: unknown;
};

export default function PriceActionSection({
  product,
  cartError,
  handleAddToCart,
  addingToCart,
  cartAdded,
}: PriceActionSectionProps) {
  return (
    <div className="p-5 pt-0 space-y-3.5">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-sm font-extrabold px-3 py-1 rounded-xl">
          {formatBDT(product.discountedPrice)}
        </span>
        {product.flatDiscount > 0 && (
          <>
            <span className="text-xs text-slate-400 dark:text-slate-500 line-through">
              {formatBDT(product.price)}
            </span>
            <span className="text-[11px] bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 px-2 py-0.5 rounded-lg font-bold">
              -{product.discountType === "percent" ? `${product.discountAmount}%` : formatBDT(product.flatDiscount)}
            </span>
          </>
        )}
      </div>

      {nodeOf(cartError && (
        <p className="text-xs text-rose-500 text-center font-medium bg-rose-50 dark:bg-rose-500/10 py-1.5 px-3 rounded-lg border border-rose-200 dark:border-rose-500/20">
          {nodeOf(cartError)}
        </p>
      ))}

      <button
        onClick={handleAddToCart}
        disabled={addingToCart || cartAdded}
        className="dash-btn dash-btn-primary w-full inline-flex items-center justify-center gap-2 text-xs py-3.5"
      >
        <FiShoppingCart size={15} />
        <span>
          {addingToCart
            ? "Adding to Bag..."
            : cartAdded
              ? "Added to Bag! ✓"
              : "Add to Bag"}
        </span>
      </button>
    </div>
  );
}
