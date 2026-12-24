import ProductInfo from "@/Components/Affiliate/Tabs/PromotedProductsTab/ProductInfo";
import { Calendar } from "lucide-react";
import StatusCell from "@/Components/Affiliate/Tabs/PromotedProductsTab/StatusCell";
import Actions from "@/Components/Affiliate/Tabs/PromotedProductsTab/Actions";
import type { AffiliatePromotedProduct } from "@/types/affiliate";
import type { usePromotedProductsTab } from "@/hooks/Affiliate/Tabs/PromotedProductsTab/usePromotedProductsTab";
import { formatNumber } from "@/lib/formatNumber";

type PromotedProductRowProps = Pick<
  ReturnType<typeof usePromotedProductsTab>,
  | "isLight" | "handleCopyLink"
> & {
  product: AffiliatePromotedProduct;
  imageUrl: string;
  isRunning: boolean;
  isCopied: boolean;
};

export default function PromotedProductRow({
  product,
  isLight,
  imageUrl,
  isRunning,
  handleCopyLink,
  isCopied,
}: PromotedProductRowProps) {
  return (
    <tr
      className={`transition group ${isLight ? "hover:bg-slate-50/80" : "hover:bg-dash-card-hover/40"}`}
    >
      {/* Product Info */}
      <ProductInfo
        isLight={isLight}
        imageUrl={imageUrl}
        product={product}
      />

      {/* Date Added */}
      <td className="py-3.5 px-3 whitespace-nowrap min-w-[110px]">
        <div className={`flex items-center gap-1.5 ${isLight ? "text-slate-600" : "text-dash-text-secondary"}`}>
          <Calendar className={`w-3.5 h-3.5 ${isLight ? "text-slate-400" : "text-dash-text-muted"}`} />
          <span>{product.addedDate || "Recently"}</span>
        </div>
      </td>

      {/* Status (Running / Closed with Closed Date) */}
      <StatusCell
        isRunning={isRunning}
        isLight={isLight}
        product={product}
      />

      {/* Total Clicks */}
      <td className="py-3.5 px-3 text-right whitespace-nowrap">
        <div className={`font-mono font-bold text-sm ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          {formatNumber(product.totalClicks || 0)}
        </div>
        <div className={`text-[10px] font-mono ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          {formatNumber(product.uniqueVisitors || 0)} uniques
        </div>
      </td>

      {/* Total Purchases */}
      <td className="py-3.5 px-3 text-right whitespace-nowrap">
        <div className={`font-mono font-bold text-sm ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          {formatNumber(product.totalPurchases || 0)}
        </div>
        <div className={`text-[10px] font-mono ${isLight ? "text-amber-700" : "text-amber-400"}`}>
          {product.conversionRate || "0.00%"} CR
        </div>
      </td>

      {/* Total Commission Earned */}
      <td className="py-3.5 px-3 text-right whitespace-nowrap">
        <div className={`font-mono font-bold text-sm ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>
          ৳{formatNumber(product.totalCommission || 0)}
        </div>
        <div className={`text-[10px] font-mono ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          ৳{formatNumber(Number(product.grossRevenue || 0))} gross
        </div>
      </td>

      {/* Actions: View Details & Quick Copy */}
      <Actions
        handleCopyLink={handleCopyLink}
        product={product}
        isLight={isLight}
        isCopied={isCopied}
      />
    </tr>
  );
}
