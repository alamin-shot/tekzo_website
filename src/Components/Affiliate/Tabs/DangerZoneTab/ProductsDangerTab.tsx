import { Plus } from "lucide-react";
import ProductsPanel from "@/Components/Affiliate/Tabs/DangerZoneTab/ProductsPanel";
import ProductsList from "@/Components/Affiliate/Tabs/DangerZoneTab/ProductsList";
import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";

interface ProductsDangerTabProps {
  dangerZoneTab: ReturnType<typeof useDangerZoneTab>;
}

export default function ProductsDangerTab({ dangerZoneTab }: ProductsDangerTabProps) {
  const {
    isLight, filteredProducts, setProductSearchQuery, setJustAddedProduct,
    setIsAddModalOpen,
  } = dangerZoneTab;

  return (
    <div className="space-y-4">
      {/* Action Bar: Title + Add Product to Tracking */}
      <div
        className={`rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border transition-colors ${
              isLight
                ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
                : "bg-dash-card border-dash-border shadow-xs"
            }`}
      >
        <div className="flex items-center gap-3">
          <span
            className={`text-xs font-bold ${
                  isLight ? "text-slate-900" : "text-dash-text-primary"
                }`}
          >
            Promoted Products ({filteredProducts.length})
          </span>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          <button
            type="button"
            onClick={() => {
              setProductSearchQuery("");
              setJustAddedProduct(null);
              setIsAddModalOpen(true);
            }}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-md"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Product to Tracking</span>
          </button>
        </div>
      </div>

      {/* Products List (GitHub Danger Cards) */}
      {filteredProducts.length === 0 ? (
        <ProductsPanel dangerZoneTab={dangerZoneTab} />
      ) : (
        <ProductsList dangerZoneTab={dangerZoneTab} />
      )}
    </div>
  );
}
