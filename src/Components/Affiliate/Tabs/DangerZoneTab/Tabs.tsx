import { Package, Tag } from "lucide-react";
import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";

interface TabsProps {
  dangerZoneTab: ReturnType<typeof useDangerZoneTab>;
}

export default function Tabs({ dangerZoneTab }: TabsProps) {
  const {
    isLight, setActiveTab, setSearchQuery, activeTab, promotedProducts, coupons,
  } = dangerZoneTab;

  return (
    <div
      className={`flex items-center gap-2 p-1.5 rounded-2xl border ${
              isLight
                ? "bg-rose-100/80 border-rose-200"
                : "bg-rose-100/70 dark:bg-black/40 border-rose-500/30"
            }`}
    >
      <button
        type="button"
        onClick={() => {
          setActiveTab("products");
          setSearchQuery("");
        }}
        className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
                activeTab === "products"
                  ? "bg-gradient-to-r from-rose-600 to-red-600 text-white shadow-md shadow-rose-900/30"
                  : isLight
                  ? "text-rose-900 hover:text-black font-semibold"
                  : "text-rose-700 dark:text-rose-200/70 hover:text-rose-950 dark:hover:text-white"
              }`}
      >
        <Package className="w-4 h-4" />
        <span>Promoted Products</span>
        <span
          className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                  isLight
                    ? "bg-white text-rose-900 shadow-xs"
                    : "bg-rose-200/80 dark:bg-black/30 text-rose-900 dark:text-white"
                }`}
        >
          {promotedProducts.length}
        </span>
      </button>

      <button
        type="button"
        onClick={() => {
          setActiveTab("coupons");
          setSearchQuery("");
        }}
        className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
                activeTab === "coupons"
                  ? "bg-gradient-to-r from-rose-600 to-red-600 text-white shadow-md shadow-rose-900/30"
                  : isLight
                  ? "text-rose-900 hover:text-black font-semibold"
                  : "text-rose-700 dark:text-rose-200/70 hover:text-rose-950 dark:hover:text-white"
              }`}
      >
        <Tag className="w-4 h-4" />
        <span>Promo Coupons</span>
        <span
          className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                  isLight
                    ? "bg-white text-rose-900 shadow-xs"
                    : "bg-rose-200/80 dark:bg-black/30 text-rose-900 dark:text-white"
                }`}
        >
          {coupons.length}
        </span>
      </button>
    </div>
  );
}
