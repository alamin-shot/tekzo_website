"use client";

import { usePromotedProductsTab } from "@/Components/Affiliate/Tabs/PromotedProductsTab/hooks/usePromotedProductsTab";
import PromotedProductsKpis from "@/Components/Affiliate/Tabs/PromotedProductsTab/PromotedProductsKpis";
import FilterSearchBar from "@/Components/Affiliate/Tabs/PromotedProductsTab/FilterSearchBar";
import PromotedProductsTable from "@/Components/Affiliate/Tabs/PromotedProductsTab/PromotedProductsTable";

export default function PromotedProductsTab() {
  const promotedProductsTab = usePromotedProductsTab();
  const { isLight, summaryMetrics } = promotedProductsTab;

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* ─── Top Header ─── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className={`text-2xl sm:text-3xl font-bold tracking-tight ${
              isLight ? "text-slate-900" : "text-dash-text-primary"
            }`}>
              Promoted Products
            </h1>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
              isLight ? "bg-sky-50 text-sky-700 border-sky-200" : "bg-sky-500/10 text-sky-400 border-sky-500/20"
            }`}>
              {summaryMetrics.runningCount} Running
            </span>
          </div>
          <p className={`text-xs sm:text-sm mt-1 max-w-2xl ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
            Monitor and manage all store products you have added for affiliate
            promotion. Track real-time clicks, conversions, commissions, and traffic breakdown.
          </p>
        </div>
      </div>

      {/* ─── KPI Summary Cards ─── */}
      <PromotedProductsKpis isLight={isLight} summaryMetrics={summaryMetrics} />

      {/* ─── Filter & Search Bar ─── */}
      <FilterSearchBar promotedProductsTab={promotedProductsTab} />


      {/* ─── Promoted Products Table ─── */}
      <PromotedProductsTable promotedProductsTab={promotedProductsTab} />
    </div>
  );
}
