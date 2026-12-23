import Image from "next/image";
import { Package, ExternalLink } from "lucide-react";
import type { useProductSearchPromoter } from "@/Components/Affiliate/Tracking/ProductSearchPromoter/hooks/useProductSearchPromoter";
import type { PromotedPreview } from "@/types/props/affiliate";

type SelectedProductPreviewProps = Pick<ReturnType<typeof useProductSearchPromoter>, "isLight"> & {
  promotedProduct: PromotedPreview;
};

export default function SelectedProductPreview({ isLight, promotedProduct }: SelectedProductPreviewProps) {
  return (
    <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b ${
            isLight ? "border-slate-100" : "border-dash-border"
          }`}>
      <div className="flex items-center gap-3">
        <div className={`w-12 h-12 rounded-2xl p-1.5 flex items-center justify-center flex-shrink-0 overflow-hidden border ${
                isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
              }`}>
          {promotedProduct.image &&
          (promotedProduct.image.startsWith("http") ||
            promotedProduct.image.startsWith("/")) ? (
            <Image
              src={promotedProduct.image}
              alt={promotedProduct.name}
              width={48}
              height={48}
              unoptimized
              className="w-full h-full object-contain"
            />
          ) : (
            <Package className={`w-6 h-6 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
          )}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                    isLight ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-emerald-500/15 text-emerald-400 border-emerald-500/25"
                  }`}>
              Ready for Promotion
            </span>
            <span className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
              {promotedProduct.category}
            </span>
          </div>
          <h4 className={`text-sm font-black mt-0.5 ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            {promotedProduct.name}
          </h4>
        </div>
      </div>

      <a
        href={`/product/${promotedProduct.slug}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`text-xs font-bold flex items-center gap-1 self-start sm:self-auto ${
                isLight ? "text-sky-600 hover:text-sky-700" : "text-sky-400 hover:text-sky-300"
              }`}
      >
        <span>Inspect Live Store Page</span>
        <ExternalLink className="w-3.5 h-3.5" />
      </a>
    </div>
  );
}
