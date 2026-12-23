import LeftSection from "@/Components/Affiliate/Tabs/DangerZoneTab/LeftSection";
import { Power, Trash2 } from "lucide-react";
import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";

interface ProductsListProps {
  dangerZoneTab: ReturnType<typeof useDangerZoneTab>;
}

export default function ProductsList({ dangerZoneTab }: ProductsListProps) {
  const {
    filteredProducts, getProductImage, isLight, toggleProductPromotionStatus,
    handleOpenDeleteSingleProduct,
  } = dangerZoneTab;

  return (
    <div className="space-y-3">
      {filteredProducts.map((product) => {
        const isRunning = product.status === "Running";
        const imageUrl = getProductImage(product);

        return (
          <div
            key={product.id}
            className={`rounded-2xl border transition-all p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                      isLight
                        ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-slate-300"
                        : "bg-dash-card border-dash-border hover:border-dash-border-focus"
                    }`}
          >
            {/* Left: Product Details */}
            <LeftSection
              isLight={isLight}
              imageUrl={imageUrl}
              product={product}
            />

            {/* Right: Tracking ON/OFF Switch + Delete Action */}
            <div
              className={`flex items-center justify-between md:justify-end gap-3 pt-3 md:pt-0 border-t md:border-t-0 flex-shrink-0 ${
                        isLight ? "border-slate-100" : "border-dash-border-subtle"
                      }`}
            >
              {/* Tracking ON/OFF Option */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleProductPromotionStatus(product.id)}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs ${
                            isRunning
                              ? isLight
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                                : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/25"
                              : isLight
                              ? "bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200"
                              : "bg-slate-500/15 text-slate-400 border-slate-500/30 hover:bg-slate-500/25"
                          }`}
                  title={
                    isRunning
                      ? "Tracking is ON. Click to turn OFF."
                      : "Tracking is OFF. Click to turn ON."
                  }
                >
                  <Power className="w-3.5 h-3.5" />
                  <span>{isRunning ? "Tracking: ON" : "Tracking: OFF"}</span>
                </button>
              </div>

              {/* Single Product Delete Option */}
              <button
                type="button"
                onClick={() => handleOpenDeleteSingleProduct(product)}
                className={`px-3.5 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                          isLight
                            ? "bg-rose-50 hover:bg-rose-100 text-rose-600 border-rose-200"
                            : "bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 hover:border-rose-500/60"
                        }`}
                title="Delete product from tracking"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
