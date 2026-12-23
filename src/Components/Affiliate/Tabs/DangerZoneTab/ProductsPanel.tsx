import { Package, Plus } from "lucide-react";
import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";

interface ProductsPanelProps {
  dangerZoneTab: ReturnType<typeof useDangerZoneTab>;
}

export default function ProductsPanel({ dangerZoneTab }: ProductsPanelProps) {
  const {
    isLight, searchQuery, setProductSearchQuery, setJustAddedProduct, setIsAddModalOpen,
  } = dangerZoneTab;

  return (
    <div
      className={`p-12 text-center rounded-3xl border space-y-3 ${
                isLight
                  ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
                  : "bg-dash-card border-dash-border"
              }`}
    >
      <Package className="w-10 h-10 text-dash-text-muted mx-auto opacity-50" />
      <div>
        <p
          className={`text-sm font-bold ${
                    isLight ? "text-slate-900" : "text-dash-text-primary"
                  }`}
        >
          No promoted products found
        </p>
        <p
          className={`text-xs mt-1 ${
                    isLight ? "text-slate-500" : "text-dash-text-muted"
                  }`}
        >
          {searchQuery
            ? "Try searching with different keywords."
            : "Your promoted products list is currently empty."}
        </p>
      </div>
      {!searchQuery && (
        <button
          type="button"
          onClick={() => {
            setProductSearchQuery("");
            setJustAddedProduct(null);
            setIsAddModalOpen(true);
          }}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white text-xs font-bold transition inline-flex items-center gap-1.5 cursor-pointer shadow-md mt-2"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Your First Product</span>
        </button>
      )}
    </div>
  );
}
