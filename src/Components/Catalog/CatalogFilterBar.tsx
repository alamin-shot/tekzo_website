"use client";

import { useEffect, useState } from "react";
import { ArrowUpDown, LayoutGrid, PackageCheck, SlidersHorizontal, Tag, Wallet, X } from "lucide-react";
import type { CatalogFilterBarProps, CatalogFilterChipsProps, CatalogFilterDrawerBodyProps, CatalogFilterPatch, CatalogFilters } from "@/types/props/catalogFilter";
import useCatalogFilters from "@/hooks/useCatalogFilters";
import fetchAPI from "@/utils/fetchAPI";
import { isList, rec } from "@/lib/json";
import { SORT_OPTIONS, STOCK_OPTIONS, catalogChips, clearAllPatch, normalizeRange, optionItems } from "@/lib/catalogFilters";
import { CatalogSearchInput, FilterLabel, PricePopover, PriceRangeFields, SearchableSelect, SelectMenu } from "./FilterControls";

const DEFAULT_PRICE_CEILING = 500000;
const ICON = 16;

const listOf = (res: unknown): unknown => (isList(res) ? res : rec(res)?.data) || [];

function FilterChips({ chips, onClear, onClearAll }: CatalogFilterChipsProps) {
  if (chips.length === 0) return null;
  return (
    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar lg:flex-wrap lg:overflow-visible py-1" aria-label="Active filters">
      {chips.map((chip) => (
        <button
          key={chip.id}
          type="button"
          onClick={() => onClear(chip.clear)}
          aria-label={`Remove filter ${chip.label}`}
          className="shrink-0 inline-flex items-center gap-1.5 h-8 pl-3 pr-2 rounded-full bg-teal-50 border border-teal-200 text-xs font-medium text-teal-700 hover:bg-teal-100 cursor-pointer transition-colors"
        >
          <span className="max-w-[180px] truncate">{chip.label}</span>
          <X size={12} strokeWidth={2.5} />
        </button>
      ))}
      <button type="button" onClick={onClearAll} className="shrink-0 h-8 px-3 text-xs font-semibold text-[#f06b25] hover:underline cursor-pointer">
        Clear all
      </button>
    </div>
  );
}

/** Mobile panel: edits a local draft, commits on "Apply Filters". */
function DrawerBody({ filters, brands, categories, onApply, onReset, onClose, sortOptions, priceCeiling }: CatalogFilterDrawerBodyProps) {
  const [draft, setDraft] = useState<CatalogFilters>(filters);
  const set = (patch: CatalogFilterPatch) => setDraft((d) => ({ ...d, ...patch }));
  const hasCategories = optionItems(categories).length > 0;
  const hasBrands = optionItems(brands).length > 0;

  return (
    <>
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={16} className="text-gray-500" />
          <h2 className="text-[15px] font-semibold text-gray-900">Filters</h2>
        </div>
        <button type="button" onClick={onClose} aria-label="Close filters" className="w-9 h-9 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-lg cursor-pointer">
          <X size={16} className="text-gray-600" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
        {hasCategories ? (
          <FilterLabel label="Category">
            <SearchableSelect value={draft.category} onChange={(category) => set({ category })} items={categories} allLabel="All Categories" placeholder="Search category…" emptyLabel="No category found" ariaLabel="All Categories" icon={<LayoutGrid size={ICON} />} />
          </FilterLabel>
        ) : null}
        {hasBrands ? (
          <FilterLabel label="Brand">
            <SearchableSelect value={draft.brand} onChange={(brand) => set({ brand })} items={brands} allLabel="All Brands" placeholder="Search brand…" emptyLabel="No brand found" ariaLabel="All Brands" icon={<Tag size={ICON} />} />
          </FilterLabel>
        ) : null}
        <FilterLabel label="Availability">
          <SelectMenu value={draft.stock} onChange={(stock) => set({ stock })} options={STOCK_OPTIONS} ariaLabel="Any availability" icon={<PackageCheck size={ICON} />} />
        </FilterLabel>
        <FilterLabel label="Sort by">
          <SelectMenu value={draft.sort_by} onChange={(sort_by) => set({ sort_by })} options={sortOptions} ariaLabel="Recommended" icon={<ArrowUpDown size={ICON} />} />
        </FilterLabel>
        <FilterLabel label="Price range">
          <PriceRangeFields min={draft.min_price} max={draft.max_price} ceiling={priceCeiling} onChange={(min_price, max_price) => set({ min_price, max_price })} />
        </FilterLabel>
      </div>

      <div className="px-5 py-4 border-t border-gray-100 grid grid-cols-[1fr_2fr] gap-2">
        <button
          type="button"
          onClick={() => {
            onReset();
            onClose();
          }}
          className="h-11 bg-gray-50 hover:bg-gray-100 text-gray-700 text-sm font-medium rounded-xl border border-gray-200 cursor-pointer"
        >
          Reset
        </button>
        <button
          type="button"
          onClick={() => {
            const range = normalizeRange(draft.min_price, draft.max_price);
            // search is edited in the bar, not here: leave it as it is
            onApply({ category: draft.category, brand: draft.brand, stock: draft.stock, sort_by: draft.sort_by, min_price: range.min, max_price: range.max });
            onClose();
          }}
          className="h-11 bg-secondary hover:bg-secondary/90 text-white text-sm font-semibold rounded-xl cursor-pointer"
        >
          Apply Filters
        </button>
      </div>
    </>
  );
}

export default function CatalogFilterBar({ brands, categories, loadOptions = false, showSearch = true, searchPlaceholder = "Search products…", sortOptions = SORT_OPTIONS, priceCeiling = DEFAULT_PRICE_CEILING }: CatalogFilterBarProps) {
  const { filters, setFilters, clearAll, activeCount, isPending } = useCatalogFilters();
  const [fetchedBrands, setFetchedBrands] = useState<unknown>([]);
  const [fetchedCategories, setFetchedCategories] = useState<unknown>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerKey, setDrawerKey] = useState(0);

  const needBrands = loadOptions && brands === undefined;
  const needCategories = loadOptions && categories === undefined;
  useEffect(() => {
    let active = true;
    if (needBrands) {
      fetchAPI("/brands")
        .then((res) => active && setFetchedBrands(listOf(res)))
        .catch(() => undefined);
    }
    if (needCategories) {
      fetchAPI("/categories")
        .then((res) => active && setFetchedCategories(listOf(res)))
        .catch(() => undefined);
    }
    return () => {
      active = false;
    };
  }, [needBrands, needCategories]);

  // lock page scroll behind the mobile drawer
  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [drawerOpen]);

  const brandList = needBrands ? fetchedBrands : brands;
  const categoryList = needCategories ? fetchedCategories : categories;
  const hasBrands = optionItems(brandList).length > 0;
  const hasCategories = optionItems(categoryList).length > 0;
  const chips = catalogChips(filters, brandList, categoryList);
  // keep a typed-in max above the scale reachable on the slider
  const ceiling = Math.max(priceCeiling, Number(filters.max_price || 0), Number(filters.min_price || 0));
  const openDrawer = () => {
    setDrawerKey((k) => k + 1);
    setDrawerOpen(true);
  };
  const search = showSearch ? (
    <CatalogSearchInput value={filters.search} placeholder={searchPlaceholder} onCommit={(term, options) => setFilters({ search: term }, options)} className="flex-1 min-w-0" />
  ) : null;

  return (
    <section aria-label="Product filters" className="my-5 lg:my-6" aria-busy={isPending}>
      {/* ── Desktop / PC toolbar ── */}
      <div className="hidden lg:block rounded-2xl bg-[#f3f5f7] p-2.5">
        <div className="flex items-center gap-2">
          {search ? <div className="flex-1 min-w-[220px] flex">{search}</div> : <div className="flex-1" />}
          {hasCategories ? (
            <div className="w-48 shrink-0">
              <SearchableSelect value={filters.category} onChange={(category) => setFilters({ category })} items={categoryList} allLabel="All Categories" placeholder="Search category…" emptyLabel="No category found" ariaLabel="Category" icon={<LayoutGrid size={ICON} />} />
            </div>
          ) : null}
          {hasBrands ? (
            <div className="w-44 shrink-0">
              <SearchableSelect value={filters.brand} onChange={(brand) => setFilters({ brand })} items={brandList} allLabel="All Brands" placeholder="Search brand…" emptyLabel="No brand found" ariaLabel="Brand" icon={<Tag size={ICON} />} />
            </div>
          ) : null}
          <div className="w-40 shrink-0">
            <SelectMenu value={filters.stock} onChange={(stock) => setFilters({ stock })} options={STOCK_OPTIONS} ariaLabel="Availability" icon={<PackageCheck size={ICON} />} />
          </div>
          <div className="w-48 shrink-0">
            <PricePopover min={filters.min_price} max={filters.max_price} ceiling={ceiling} onApply={(min_price, max_price) => setFilters({ min_price, max_price })} icon={<Wallet size={ICON} />} />
          </div>
          <div className="w-52 shrink-0">
            <SelectMenu value={filters.sort_by} onChange={(sort_by) => setFilters({ sort_by })} options={sortOptions} ariaLabel="Sort by" icon={<ArrowUpDown size={ICON} />} />
          </div>
        </div>
        {chips.length ? (
          <div className="mt-2.5 px-1">
            <FilterChips chips={chips} onClear={(patch) => setFilters(patch)} onClearAll={clearAll} />
          </div>
        ) : null}
      </div>

      {/* ── Mobile / tablet bar ── */}
      <div className="lg:hidden space-y-2">
        <div className="flex items-center gap-2">
          {search}
          <button
            type="button"
            onClick={openDrawer}
            aria-label={activeCount ? `Filters, ${activeCount} active` : "Filters"}
            className={`shrink-0 h-11 flex items-center gap-2 px-4 bg-[#06a98c] hover:bg-[#0caa8d]/90 shadow-sm rounded-xl text-white text-sm font-semibold cursor-pointer ${search ? "" : "ml-auto"}`}
          >
            <SlidersHorizontal size={15} />
            Filters
            {activeCount ? <span className="min-w-5 h-5 px-1.5 flex items-center justify-center bg-white text-secondary text-[11px] font-bold rounded-full">{activeCount}</span> : null}
          </button>
        </div>
        <FilterChips chips={chips} onClear={(patch) => setFilters(patch)} onClearAll={clearAll} />
      </div>

      {/* ── Mobile drawer ── */}
      <div
        aria-hidden
        onClick={() => setDrawerOpen(false)}
        className={`lg:hidden fixed inset-0 z-[9998] bg-black/40 transition-opacity duration-300 ${drawerOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Filters"
        className={`lg:hidden fixed top-0 right-0 bottom-0 z-[9999] w-[min(340px,88vw)] bg-white flex flex-col shadow-2xl transition-transform duration-300 ease-[cubic-bezier(.4,0,.2,1)] ${drawerOpen ? "translate-x-0" : "translate-x-full invisible"}`}
      >
        {drawerOpen ? (
          <DrawerBody
            key={drawerKey}
            filters={filters}
            brands={hasBrands ? brandList : []}
            categories={hasCategories ? categoryList : []}
            onApply={(patch) => setFilters(patch)}
            onReset={() => setFilters(clearAllPatch())}
            onClose={() => setDrawerOpen(false)}
            sortOptions={sortOptions}
            priceCeiling={ceiling}
          />
        ) : null}
      </div>
    </section>
  );
}
