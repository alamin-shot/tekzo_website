import type { usePromotedProductsTab } from "@/Components/Affiliate/Tabs/PromotedProductsTab/hooks/usePromotedProductsTab";
import type { AffiliatePromotedProduct } from "@/types/affiliate";

type StatusCellProps = Pick<ReturnType<typeof usePromotedProductsTab>, "isLight"> & {
  isRunning: boolean;
  product: AffiliatePromotedProduct;
};

export default function StatusCell({ isRunning, isLight, product }: StatusCellProps) {
  return (
    <td className="py-3.5 px-3 text-center whitespace-nowrap">
      <div className="inline-flex flex-col items-center gap-1">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border transition ${
                              isRunning
                                ? isLight
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                  : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                : isLight
                                  ? "bg-slate-100 text-slate-600 border-slate-200"
                                  : "bg-slate-500/10 text-slate-400 border-slate-500/20"
                            }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
                                isRunning
                                  ? isLight
                                    ? "bg-emerald-600"
                                    : "bg-emerald-400 animate-pulse"
                                  : "bg-slate-400"
                              }`}
          />
          {product.status}
        </span>

        {!isRunning && product.closedDate && (
          <span className={`text-[10px] whitespace-nowrap ${isLight ? "text-slate-400" : "text-dash-text-muted"}`}>
            Closed {product.closedDate}
          </span>
        )}
      </div>
    </td>
  );
}
