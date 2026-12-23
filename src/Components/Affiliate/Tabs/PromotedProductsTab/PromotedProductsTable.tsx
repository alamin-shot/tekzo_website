import { Package } from "lucide-react";
import PromotedProductRow from "@/Components/Affiliate/Tabs/PromotedProductsTab/PromotedProductRow";
import type { usePromotedProductsTab } from "@/Components/Affiliate/Tabs/PromotedProductsTab/hooks/usePromotedProductsTab";

interface PromotedProductsTableProps {
  promotedProductsTab: ReturnType<typeof usePromotedProductsTab>;
}

export default function PromotedProductsTable({ promotedProductsTab }: PromotedProductsTableProps) {
  const {
    isLight, filteredProducts, searchTerm, statusFilter, copiedId, getProductImage,
    handleCopyLink,
  } = promotedProductsTab;

  return (
    <div className={`rounded-2xl border overflow-hidden ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-sm"
      }`}>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className={`border-b text-[11px] font-bold uppercase tracking-wider ${
                isLight ? "border-slate-200 bg-slate-50 text-slate-500" : "border-dash-border bg-dash-surface/70 text-dash-text-muted"
              }`}>
              <th className="py-3.5 px-4">Product</th>
              <th className="py-3.5 px-3">Date Added</th>
              <th className="py-3.5 px-3 text-center">Status</th>
              <th className="py-3.5 px-3 text-right">Total Clicks</th>
              <th className="py-3.5 px-3 text-right">Purchases</th>
              <th className="py-3.5 px-3 text-right">Commission Earned</th>
              <th className="py-3.5 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className={`divide-y ${isLight ? "divide-slate-100" : "divide-dash-border/60"}`}>
            {filteredProducts.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-12 text-center">
                  <div className="max-w-sm mx-auto space-y-3">
                    <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center mx-auto ${
                        isLight ? "bg-slate-50 border-slate-200 text-slate-400" : "bg-dash-surface border-dash-border text-dash-text-muted"
                      }`}>
                      <Package className="w-6 h-6" />
                    </div>
                    <p className={`text-sm font-semibold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                      No promoted products found
                    </p>
                    <p className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                      {searchTerm || statusFilter !== "all"
                        ? "Try adjusting your search query or status filter."
                        : "You haven't added any products to promote yet. Use the Danger Zone to add new products to tracking."}
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              filteredProducts.map((product) => {
                const isRunning = product.status === "Running";
                const isCopied = copiedId === product.id;
                const imageUrl = getProductImage(product);

                return (
                  <PromotedProductRow
                    key={product.id}
                    product={product}
                    isLight={isLight}
                    imageUrl={imageUrl}
                    isRunning={isRunning}
                    handleCopyLink={handleCopyLink}
                    isCopied={isCopied}
                  />
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
