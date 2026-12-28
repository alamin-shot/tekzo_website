"use client";

import type { CatalogLayoutProps } from "@/types/props/catalogFilter";
import { SORT_OPTIONS, clearAllPatch } from "@/helpers/Catalog/catalogFilters";
import SplitStart from "@/Components/ReuseableComponent/SplitStart";
import FilterConsole from "./FilterConsole";
import {
  DEFAULT_PRICE_CEILING
} from "@/data/Catalog/CatalogLayout/catalogLayout.data";
import { useCatalogLayout } from "@/hooks/Catalog/CatalogLayout/useCatalogLayout";
import ActiveFiltersTitleList from "@/Components/Catalog/CatalogLayout/ActiveFiltersTitleList";
import AllFiltersSection from "@/Components/Catalog/CatalogLayout/AllFiltersSection";
import TopRow from "@/Components/Catalog/CatalogLayout/TopRow";

export default function CatalogLayout({
  brands,
  categories,
  loadOptions = false,
  showSearch = true,
  searchPlaceholder = "Search products…",
  sortOptions = SORT_OPTIONS,
  priceCeiling = DEFAULT_PRICE_CEILING,
  title = "All products",
  titleSlot,
  stickyTitle = true,
  intro,
  hero,
  total,
  prices,
  children,
}: CatalogLayoutProps) {
  const catalogLayout = useCatalogLayout({ loadOptions, brands, categories, showSearch, priceCeiling });
  const {
    isPending, filters, setFilters, consoleOpen, hasBrands, brandList, hasCategories,
    categoryList, ceiling, setConsoleOpen, setDrawerOpen, drawerOpen,
  } = catalogLayout;

  return (
    <section aria-label="Product catalog" className="mb-6 -mt-1 xl:-mt-3" aria-busy={isPending}>
      {/* ── Top row: page identity · filter dock · price card ── */}
      <TopRow
        catalogLayout={catalogLayout}
        hero={hero}
        showSearch={showSearch}
        searchPlaceholder={searchPlaceholder}
        prices={prices}
        priceCeiling={priceCeiling}
      />

      {/* closed at first, and never shown on phones */}
      <SplitStart><FilterConsole
        open={consoleOpen}
        filters={filters}
        setFilters={setFilters}
        brands={hasBrands ? brandList : []}
        categories={hasCategories ? categoryList : []}
        prices={prices}
        ceiling={ceiling}
        total={total}
        pending={isPending}
        onReset={() => setFilters({ ...clearAllPatch(), sort_by: filters.sort_by })}
        onClose={() => setConsoleOpen(false)}
      /></SplitStart>

      {intro}

      {/* ── Active filters · title · sort ── */}
      <ActiveFiltersTitleList
        catalogLayout={catalogLayout}
        title={title}
        titleSlot={titleSlot}
        stickyTitle={stickyTitle}
        total={total}
        sortOptions={sortOptions}
      />

      <div className={`@container [&_.my-my]:!mt-3 transition-opacity duration-200 ${isPending ? "opacity-60" : ""}`}>{children}</div>

      {/* ── "All filters" drawer ── */}
      <div
        aria-hidden
        onClick={() => setDrawerOpen(false)}
        className={`fixed inset-0 z-[9998] bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 ${drawerOpen ? "opacity-100" : "hidden"}`}
      />
      <AllFiltersSection
        catalogLayout={catalogLayout}
        priceCeiling={priceCeiling}
        prices={prices}
        showSearch={showSearch}
        searchPlaceholder={searchPlaceholder}
        total={total}
      />
    </section>
  );
}
