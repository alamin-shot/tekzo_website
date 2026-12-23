import { CheckCircle2, ArrowRight, Check, Copy } from "lucide-react";
import Link from "next/link";
import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";
import type { AffiliatePromotedProduct } from "@/types/affiliate";

type ProductAddedSuccessSectionProps = Pick<
  ReturnType<typeof useDangerZoneTab>,
  | "isLight" | "copyToClipboard" | "setCopiedModalLink" | "copiedModalLink"
> & {
  justAddedProduct: AffiliatePromotedProduct;
};

export default function ProductAddedSuccessSection({
  isLight,
  justAddedProduct,
  copyToClipboard,
  setCopiedModalLink,
  copiedModalLink,
}: ProductAddedSuccessSectionProps) {
  return (
    <div className={`p-4 rounded-2xl border space-y-3 animate-in fade-in-50 ${
                  isLight ? "bg-emerald-50 border-emerald-200" : "bg-emerald-500/10 border-emerald-500/30"
                }`}>
      <div className="flex items-start justify-between gap-3">
        <div className={`flex items-center gap-2 font-bold text-xs sm:text-sm ${
                      isLight ? "text-emerald-700" : "text-emerald-400"
                    }`}>
          <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          <span>Product added to your promotions list!</span>
        </div>
        <Link
          href={`/affiliate-program/products/${justAddedProduct.id}`}
          className={`text-xs font-bold inline-flex items-center gap-1 hover:underline ${
                        isLight ? "text-sky-600 hover:text-sky-700" : "text-sky-400"
                      }`}
        >
          <span>View Analytics</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      {/* Quick Copy Link Bar */}
      <div className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-2 border-t ${
                    isLight ? "border-emerald-200" : "border-emerald-500/20"
                  }`}>
        <div className={`flex-1 border rounded-xl px-3 py-2 text-xs font-mono truncate select-all ${
                      isLight ? "bg-white border-slate-200 text-slate-700" : "bg-dash-surface/80 border-dash-border text-dash-text-secondary"
                    }`}>
          {justAddedProduct.shortUrl ||
            `https://www.tekzo.com.bd/go/${justAddedProduct.productSlug}`}
        </div>
        <button
          type="button"
          onClick={async () => {
            const url =
              justAddedProduct.shortUrl ||
              `https://www.tekzo.com.bd/go/${justAddedProduct.productSlug}`;
            const ok = await copyToClipboard(
              url,
              "Product Affiliate Link"
            );
            if (ok) {
              setCopiedModalLink(true);
              setTimeout(() => setCopiedModalLink(false), 2000);
            }
          }}
          className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer flex-shrink-0"
        >
          {copiedModalLink ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Link</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
