"use client";

import type { ReactNode } from "react";
import { LayoutGrid, PackageCheck, Tag, Wallet } from "lucide-react";
import type { CatalogFilterPatch, FilterSidebarPanelProps, FilterSectionId } from "@/types/props/catalogFilter";
import { optionItems, priceLabel } from "@/helpers/Catalog/catalogFilters";
import PriceBudget from "./PriceBudget";
import { SidebarSection } from "@/Components/Catalog/FilterSidebar/SidebarSection";
import { useFilterSections } from "@/hooks/Catalog/FilterSidebar/useFilterSections";
import { OptionGrid } from "@/Components/Catalog/FilterSidebar/OptionGrid";
import { StockCards } from "@/Components/Catalog/FilterSidebar/StockCards";
import { STOCK_CARDS } from "@/data/Catalog/FilterSidebar/stockCards.data";
import {
  SidebarSearchBlock
} from "@/Components/Catalog/FilterSidebar/SidebarSearchBlock";
export { SidebarSearchBlock } from "@/Components/Catalog/FilterSidebar/SidebarSearchBlock";
export { StockCards } from "@/Components/Catalog/FilterSidebar/StockCards";
export { OptionGrid } from "@/Components/Catalog/FilterSidebar/OptionGrid";
export { SidebarSection } from "@/Components/Catalog/FilterSidebar/SidebarSection";
export { logoOf } from "@/helpers/Catalog/FilterSidebar/filterSidebar.helpers";

/**
 * The scrollable filter body shared by the desktop sidebar (live: every
 * change goes straight to the URL) and the mobile drawer (draft: committed
 * by Apply). Price is drafted locally in live mode so dragging the slider
 * doesn't navigate on every step.
 */
export function FilterSidebarPanel({ value, onChange, brands, categories, live, priceCeiling, prices, showSearch, searchPlaceholder, focusSection, searchRef }: FilterSidebarPanelProps) {
  const hasCategories = optionItems(categories).length > 0;
  const hasBrands = optionItems(brands).length > 0;
  const { sectionRefs, open, toggle } = useFilterSections({ focusSection });

  const set = (patch: CatalogFilterPatch) => onChange(patch);
  const nameIn = (items: unknown, slug: string) => optionItems(items).find((o) => o.slug === slug)?.name;

  const wrap = (id: FilterSectionId, node: ReactNode) => (
    <div ref={(el) => { sectionRefs.current[id] = el; }} className="scroll-mt-2">
      {node}
    </div>
  );

  return (
    <>
      {showSearch ? (
        <div className="pb-4">
          <SidebarSearchBlock value={value} onChange={onChange} brands={brands} categories={categories} live={live} searchPlaceholder={searchPlaceholder} searchRef={searchRef} />
        </div>
      ) : null}

      {wrap(
        "price",
        <SidebarSection id="price" title="Price range" icon={<Wallet size={15} />} open={open.price} onToggle={() => toggle("price")} badge={value.min_price || value.max_price ? priceLabel(value.min_price, value.max_price) : undefined}>
          <PriceBudget collapsible={false} title="Price & Budget" min={value.min_price} max={value.max_price} prices={prices} fallbackCeiling={priceCeiling} onChange={(min, max) => onChange({ min_price: min, max_price: max })} />
        </SidebarSection>,
      )}
      {hasCategories
        ? wrap(
            "category",
            <SidebarSection id="category" title="Category" icon={<LayoutGrid size={15} />} open={open.category} onToggle={() => toggle("category")} badge={nameIn(categories, value.category)}>
              <OptionGrid items={categories} value={value.category} onChange={(category) => set({ category })} variant="pills" noun="category" />
            </SidebarSection>,
          )
        : null}
      {hasBrands
        ? wrap(
            "brand",
            <SidebarSection id="brand" title="Brand" icon={<Tag size={15} />} open={open.brand} onToggle={() => toggle("brand")} badge={nameIn(brands, value.brand)}>
              <OptionGrid items={brands} value={value.brand} onChange={(brand) => set({ brand })} variant="tiles" noun="brand" />
            </SidebarSection>,
          )
        : null}
      {wrap(
        "stock",
        <SidebarSection id="stock" title="Availability" icon={<PackageCheck size={15} />} open={open.stock} onToggle={() => toggle("stock")} badge={STOCK_CARDS.find((c) => c.value && c.value === value.stock)?.label}>
          <StockCards value={value.stock} onChange={(stock) => set({ stock })} />
        </SidebarSection>,
      )}
    </>
  );
}

