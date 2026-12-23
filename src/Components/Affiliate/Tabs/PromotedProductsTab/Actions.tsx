import { Check, Copy, ArrowRight } from "lucide-react";
import Link from "next/link";
import type { usePromotedProductsTab } from "@/Components/Affiliate/Tabs/PromotedProductsTab/hooks/usePromotedProductsTab";
import type { AffiliatePromotedProduct } from "@/types/affiliate";

type ActionsProps = Pick<
  ReturnType<typeof usePromotedProductsTab>,
  | "handleCopyLink" | "isLight"
> & {
  product: AffiliatePromotedProduct;
  isCopied: boolean;
};

export default function Actions({ handleCopyLink, product, isLight, isCopied }: ActionsProps) {
  return (
    <td className="py-3.5 px-4 text-right whitespace-nowrap">
      <div className="flex items-center justify-end gap-1.5">
        {/* Quick Copy Link */}
        <button
          type="button"
          onClick={() => handleCopyLink(product)}
          className={`p-2 rounded-xl border transition cursor-pointer ${
                              isLight
                                ? "bg-slate-100 border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900"
                                : "bg-dash-surface border-dash-border hover:border-sky-500/50 text-dash-text-muted hover:text-sky-400"
                            }`}
          title="Copy short referral link"
        >
          {isCopied ? (
            <Check className={`w-3.5 h-3.5 ${isLight ? "text-emerald-700" : "text-emerald-400"}`} />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
        </button>

        {/* View Details Button */}
        <Link
          href={`/affiliate-program/products/${product.id}`}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-bold text-xs transition shadow-xs ${
                              isLight
                                ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800 hover:text-slate-900"
                                : "bg-dash-surface hover:bg-dash-card-hover border-dash-border hover:border-dash-border-focus text-dash-text-primary hover:text-sky-400"
                            }`}
        >
          <span>View Details</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </td>
  );
}
