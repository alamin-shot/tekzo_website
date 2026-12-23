import ProductThumbnailMetaSection from "@/Components/Affiliate/Tracking/ProductSearchPromoter/ProductThumbnailMetaSection";
import { ExternalLink, Plus } from "lucide-react";
import type { PromoterResult } from "@/types/props/affiliate";
import type { useProductSearchPromoter } from "@/Components/Affiliate/Tracking/ProductSearchPromoter/hooks/useProductSearchPromoter";

type PromoterResultItemProps = Pick<
  ReturnType<typeof useProductSearchPromoter>,
  | "isLight" | "handlePromoteProduct"
> & {
  product: PromoterResult;
  slug: string;
  imageUrl: string;
  productName: string;
  price: number;
  hasDiscount: boolean | 0;
  regularPrice: number;
};

export default function PromoterResultItem({
  product,
  slug,
  isLight,
  imageUrl,
  productName,
  price,
  hasDiscount,
  regularPrice,
  handlePromoteProduct,
}: PromoterResultItemProps) {
  return (
    <div
      className={`p-3 rounded-2xl border transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 group ${
                        isLight
                          ? "bg-slate-50/80 hover:bg-slate-100/90 border-slate-100 hover:border-slate-200"
                          : "bg-dash-surface/40 hover:bg-dash-surface border-transparent hover:border-dash-border"
                      }`}
    >
      {/* Product Thumbnail & Meta */}
      <ProductThumbnailMetaSection
        isLight={isLight}
        imageUrl={imageUrl}
        productName={productName}
        price={price}
        hasDiscount={hasDiscount}
        regularPrice={regularPrice}
        product={product}
      />

      {/* Action Buttons: [View] and [Add / Promote] */}
      <div className="flex items-center gap-2 self-end sm:self-auto flex-shrink-0">
        {/* View Product in Store */}
        <a
          href={`/product/${slug}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1 cursor-pointer ${
                            isLight
                              ? "bg-white border-slate-200 hover:bg-slate-100 text-slate-700 hover:text-slate-900"
                              : "bg-dash-card border-dash-border hover:border-dash-border-focus text-dash-text-secondary hover:text-dash-text-primary"
                          }`}
          title="View product details page"
        >
          <span>View</span>
          <ExternalLink className={`w-3 h-3 ${isLight ? "text-slate-400" : "text-dash-text-muted"}`} />
        </a>

        {/* Add for Affiliate Promotion */}
        <button
          type="button"
          onClick={() => handlePromoteProduct(product)}
          className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white text-xs font-bold shadow-sm hover:shadow-md transition flex items-center gap-1.5 cursor-pointer"
          title="Select and generate affiliate promotion link"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add</span>
        </button>
      </div>
    </div>
  );
}
