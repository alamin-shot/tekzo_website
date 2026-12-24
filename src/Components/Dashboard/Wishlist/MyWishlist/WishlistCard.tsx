import Image from "next/image";
import { anyHostImage } from "@/helpers/media";
import type { WishlistCardProps } from "@/types/props/dashboard";
import { nodeOf, str } from "@/lib/render";
import { FiTrash2 } from "react-icons/fi";
import { VariantBadges } from "@/Components/Dashboard/Wishlist/MyWishlist/VariantBadges";
import { useWishlistCard } from "@/hooks/Dashboard/Wishlist/MyWishlist/WishlistCard/useWishlistCard";
import PriceActionSection from "@/Components/Dashboard/Wishlist/MyWishlist/WishlistCard/PriceActionSection";

export function WishlistCard({ product, onRemove, onAddToCart }: WishlistCardProps) {
  const { cartError, handleAddToCart, addingToCart, cartAdded } = useWishlistCard({ onAddToCart, product });

  return (
    <div className="group bg-white dark:bg-[#0f182c] rounded-3xl border border-slate-200/80 dark:border-white/10 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-emerald-500/5 hover:border-emerald-500/30 transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Card Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-white/[0.01]">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-white/10 px-2.5 py-0.5 rounded-full">
            {nodeOf(product.brand || product.category || "Wishlist")}
          </span>
          <button
            onClick={() => onRemove(product.id)}
            className="w-8 h-8 rounded-xl flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors cursor-pointer"
            title="Remove from wishlist"
          >
            <FiTrash2 size={15} />
          </button>
        </div>

        {/* Product Image */}
        <div className="relative bg-gradient-to-b from-slate-50/70 to-transparent dark:from-white/[0.02] dark:to-transparent flex items-center justify-center h-52 p-6 overflow-hidden">
          <Image
            {...anyHostImage(product.image)}
            alt={str(product.name) ?? ""}
            width={320}
            height={320}
            className="h-40 w-auto max-w-full object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Product Info */}
        <div className="p-5">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm line-clamp-2 leading-snug group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
            {nodeOf(product.name)}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {nodeOf(product.category)}
          </p>
          <VariantBadges variants={product.variants} />
        </div>
      </div>

      {/* Price & Action */}
      <PriceActionSection
        product={product}
        cartError={cartError}
        handleAddToCart={handleAddToCart}
        addingToCart={addingToCart}
        cartAdded={cartAdded}
      />
    </div>
  );
}
