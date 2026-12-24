import Image from "next/image";
import { anyHostImage } from "@/helpers/media";
import { FiCheck, FiTrash2 } from "react-icons/fi";
import { str, nodeOf } from "@/lib/render";
import { VariantBadges } from "@/Components/Dashboard/Bag/ShoppingBag/VariantBadges";
import type { BagItem } from "@/types/props/dashboard";

interface ProductCardBodyProps {
  onSelect: (id: unknown) => void;
  product: BagItem;
  onRemove: (id: unknown) => void;
}

export default function ProductCardBody({ onSelect, product, onRemove }: ProductCardBodyProps) {
  return (
    <div>
      {/* Card Header */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 dark:border-white/[0.06]">
        <button
          onClick={() => onSelect(product.id)}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div
            className={`w-4 h-4 rounded-md border-2 flex items-center justify-center transition-all ${
                product.selected
                  ? "border-[#02a98e] bg-[#02a98e] text-white"
                  : "border-slate-300 dark:border-white/20 group-hover:border-slate-400"
              }`}
          >
            {product.selected && <FiCheck size={12} />}
          </div>
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
            {product.selected ? "Selected for checkout" : "Select item"}
          </span>
        </button>
        <button
          onClick={() => onRemove(product.id)}
          className="w-8 h-8 rounded-xl flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors cursor-pointer"
          title="Remove from bag"
        >
          <FiTrash2 size={15} />
        </button>
      </div>

      {/* Product Image */}
      <div className="bg-slate-50/60 dark:bg-white/[0.02] flex items-center justify-center h-48 p-4 relative">
        <Image
          {...anyHostImage(product.image)}
          alt={str(product.name) ?? ""}
          width={320}
          height={320}
          className="h-40 w-auto object-contain drop-shadow-sm transition-transform duration-300 hover:scale-105"
        />
        {nodeOf(product.isPreOwned && (
          <span className="absolute top-3 left-3 bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
            Pre-Owned
          </span>
        ))}
      </div>

      {/* Product Info */}
      <div className="p-5">
        <h3 className="font-bold text-slate-900 dark:text-white text-sm line-clamp-1">
          {nodeOf(product.name)}
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          {nodeOf(product.category)}
          {product.brand ? ` · ${String(product.brand)}` : ""}
        </p>
        <VariantBadges variants={product.variants} />
      </div>
    </div>
  );
}
