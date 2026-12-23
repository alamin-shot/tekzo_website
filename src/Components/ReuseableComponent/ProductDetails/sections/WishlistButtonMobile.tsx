import Image from "next/image";
import type { useProductDetails } from "@/Components/ReuseableComponent/ProductDetails/hooks/useProductDetails";

type WishlistButtonMobileProps = Pick<
  ReturnType<typeof useProductDetails>,
  | "handleWishlist" | "wishlistAdding" | "wishlistAdded"
>;

export default function WishlistButtonMobile({ handleWishlist, wishlistAdding, wishlistAdded }: WishlistButtonMobileProps) {
  return (
    <div className="flex items-center justify-end whitespace-nowrap lg:hidden">
      {/* Wishlist Button - Mobile */}
      <button
        type="button"
        onClick={handleWishlist}
        disabled={wishlistAdding}
        className="ml-auto flex items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#efb71e] to-[#c9952c] px-3 py-2 text-white shadow-sm transition-opacity active:scale-95 disabled:cursor-not-allowed disabled:opacity-70"
      >
        <div className={wishlistAdding ? "opacity-50" : ""}>
          <Image src="/product-details/wishlist.svg" alt="Wishlist icon" width={32} height={32} className={`aspect-square w-6 ${wishlistAdded ? "animate-pulse" : ""}`} />
        </div>
        <span className="text-sm font-semibold">{wishlistAdding ? "..." : wishlistAdded ? "Added!" : "Wishlist"}</span>
      </button>
    </div>
  );
}
