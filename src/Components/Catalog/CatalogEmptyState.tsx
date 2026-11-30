"use client";

import { PackageOpen, RotateCcw } from "lucide-react";
import type { CatalogEmptyStateProps } from "@/types/props/catalogFilter";
import useCatalogFilters from "@/hooks/useCatalogFilters";

// "No products" for filtered listings: one click resets every catalog filter.
export default function CatalogEmptyState({ title = "No products match", message }: CatalogEmptyStateProps) {
  const { activeCount, clearAll, filters } = useCatalogFilters();
  const text =
    message ??
    (activeCount
      ? filters.search
        ? `Nothing matched “${filters.search}” with the current filters. Try a different term or reset your filters.`
        : "Try widening the price range or removing a filter."
      : "There are no products on this page right now.");

  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 my-mt bg-gray-50/50 rounded-3xl border border-dashed border-gray-200 text-center">
      <div className="bg-white p-5 rounded-full shadow-sm mb-6">
        <PackageOpen size={48} className="text-gray-300 stroke-[1.5]" />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{activeCount ? title : "No Products Found"}</h3>
      <p className="text-gray-500 max-w-[340px] mb-6">{text}</p>
      {activeCount ? (
        <button
          type="button"
          onClick={clearAll}
          className="inline-flex items-center gap-2 h-11 px-6 bg-secondary hover:bg-secondary/90 text-white text-sm font-semibold rounded-xl cursor-pointer"
        >
          <RotateCcw size={15} />
          Reset filters
        </button>
      ) : null}
    </div>
  );
}
