import DangerZoneSection from "@/Components/Affiliate/Tabs/DangerZoneTab/DangerZoneSection";
import Tabs from "@/Components/Affiliate/Tabs/DangerZoneTab/Tabs";
import { Search, X } from "lucide-react";
import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";

interface DangerZoneHeaderProps {
  dangerZoneTab: ReturnType<typeof useDangerZoneTab>;
}

export default function DangerZoneHeader({ dangerZoneTab }: DangerZoneHeaderProps) {
  const { isLight, searchQuery, setSearchQuery, activeTab } = dangerZoneTab;

  return (
    <div
      className={`rounded-3xl border p-6 relative overflow-hidden transition-all ${
          isLight
            ? "bg-rose-50/70 border-rose-200 shadow-xs"
            : "bg-rose-500/10 dark:bg-rose-950/25 border-rose-500/30 dark:border-rose-500/40 shadow-xl"
        }`}
    >
      <div
        className={`absolute right-0 top-0 w-80 h-80 rounded-full blur-3xl pointer-events-none ${
            isLight ? "bg-rose-200/40" : "bg-rose-500/10"
          }`}
      />

      <DangerZoneSection isLight={isLight} />

      {/* Tab Switcher & Search Bar */}
      <div
        className={`mt-6 pt-5 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10 ${
            isLight ? "border-rose-200" : "border-rose-500/20"
          }`}
      >
        {/* Tabs */}
        <Tabs dangerZoneTab={dangerZoneTab} />

        {/* Search Box */}
        <div className="relative w-full sm:w-72">
          <Search
            className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${
                isLight ? "text-rose-400" : "text-rose-500 dark:text-rose-300/60"
              }`}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              activeTab === "products"
                ? "Search products in danger mode..."
                : "Search coupon codes..."
            }
            className={`w-full rounded-xl pl-9 pr-8 py-2 text-xs transition focus:outline-none ${
                isLight
                  ? "bg-white border border-rose-300 text-rose-950 placeholder:text-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 shadow-xs"
                  : "bg-dash-card border border-rose-300 dark:border-rose-500/30 focus:border-rose-400 text-rose-900 dark:text-rose-100 placeholder:text-rose-400 dark:placeholder:text-rose-300/50"
              }`}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className={`absolute right-2.5 top-1/2 -translate-y-1/2 ${
                  isLight
                    ? "text-rose-400 hover:text-rose-700"
                    : "text-rose-500 dark:text-rose-300/60 hover:text-rose-700 dark:hover:text-white"
                }`}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
