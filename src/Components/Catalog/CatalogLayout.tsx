"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpDown, SlidersHorizontal, X } from "lucide-react";
import type { CatalogFilters, CatalogLayoutProps } from "@/types/props/catalogFilter";
import useCatalogFilters from "@/hooks/useCatalogFilters";
import fetchAPI from "@/utils/fetchAPI";
import { isList, rec } from "@/lib/json";
import { SORT_OPTIONS, catalogChips, clearAllPatch, normalizeRange, optionItems } from "@/lib/catalogFilters";
import { CatalogSearchInput, SelectMenu } from "./FilterControls";
import { FilterSidebarPanel, logoOf } from "./FilterSidebar";
import PriceBudget from "./PriceBudget";
import FilterConsole from "./FilterConsole";

// Catalog shell for every product listing (shop, category, brand, flash
// sale, new arrival, refurbished, used devices): a top filter dock (search,
// quick facet chips, availability, "All filters" drawer) beside a separate
// price card, the active-filter strip, then the header and the page's own
// grid. It only changes how filters are presented: the state is still the
// URL, read and written through useCatalogFilters.

const DEFAULT_PRICE_CEILING = 500000;
const QUICK_CHIPS = 8;
const listOf = (res: unknown): unknown => (isList(res) ? res : rec(res)?.data) || [];

function StatusDot({ pending }: { pending: boolean }) {
  if (!pending) return null;
  return (
    <span className="self-center relative flex w-2 h-2" aria-label="Updating results">
      <span className="absolute inset-0 rounded-full bg-[#E06D53] animate-ping opacity-75" />
      <span className="relative w-2 h-2 rounded-full bg-[#E06D53]" />
    </span>
  );
}

function StatusLine({ total, pending }: { total?: number; pending: boolean }) {
  return (
    <div className="flex items-center gap-2 text-[12px] text-gray-500" aria-live="polite">
      <span className="relative flex w-2 h-2">
        {pending ? <span className="absolute inset-0 rounded-full bg-[#E06D53] animate-ping opacity-75" /> : null}
        <span className={`relative w-2 h-2 rounded-full ${pending ? "bg-[#E06D53]" : "bg-[#0D7A6F]"}`} />
      </span>
      {pending ? (
        <span>Updating results…</span>
      ) : typeof total === "number" ? (
        <span>
          Showing <span className="font-semibold text-gray-900">{total.toLocaleString("en-US")}</span> {total === 1 ? "product" : "products"}
        </span>
      ) : (
        <span>Results are up to date</span>
      )}
    </div>
  );
}

export default function CatalogLayout({
  brands,
  categories,
  loadOptions = false,
  showSearch = true,
  searchPlaceholder = "Search products…",
  sortOptions = SORT_OPTIONS,
  priceCeiling = DEFAULT_PRICE_CEILING,
  title = "All products",
  hero,
  total,
  prices,
  children,
}: CatalogLayoutProps) {
  const { filters, setFilters, clearAll, activeCount, isPending } = useCatalogFilters();
  const [fetchedBrands, setFetchedBrands] = useState<unknown>([]);
  const [fetchedCategories, setFetchedCategories] = useState<unknown>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [consoleOpen, setConsoleOpen] = useState(false);
  const [drawerKey, setDrawerKey] = useState(0);
  const [draft, setDraft] = useState<CatalogFilters>(filters);
  const searchHolder = useRef<HTMLDivElement>(null);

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

  // ⌘K / Ctrl+K / "/" focuses the dock search
  useEffect(() => {
    if (!showSearch) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target instanceof HTMLElement ? e.target : null;
      const typing = t && (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName));
      const isCmdK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k";
      if (!isCmdK && (e.key !== "/" || typing)) return;
      const input = searchHolder.current?.querySelector("input");
      if (!input) return;
      e.preventDefault();
      input.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showSearch]);

  // lock page scroll behind the "All filters" drawer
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
  // the count covers filters, not the sort order
  const filterCount = activeCount - (filters.sort_by ? 1 : 0);
  const ceiling = Math.max(priceCeiling, Number(filters.max_price || 0), Number(filters.min_price || 0));

  // quick chips: brands when the listing has them, otherwise categories (a brand page)
  const quickKey: "brand" | "category" | null = hasBrands ? "brand" : hasCategories ? "category" : null;
  const quickList = quickKey === "brand" ? brandList : categoryList;
  const quickAll = optionItems(quickList);
  const quickValue = quickKey ? filters[quickKey] : "";
  const quickPicked = quickAll.find((o) => o.slug === quickValue);
  const quickTop = quickAll.slice(0, QUICK_CHIPS);
  const quick = quickPicked && !quickTop.includes(quickPicked) ? [quickPicked, ...quickTop.slice(0, QUICK_CHIPS - 1)] : quickTop;
  const inStock = filters.stock === "in_stock";

  // desktop: inline console; mobile / tablet: drawer
  const toggleFilters = () => {
    if (window.matchMedia("(min-width: 1024px)").matches) setConsoleOpen((o) => !o);
    else openDrawer();
  };
  const openDrawer = () => {
    setDraft(filters);
    setDrawerKey((k) => k + 1);
    setDrawerOpen(true);
  };
  const applyDraft = () => {
    const range = normalizeRange(draft.min_price, draft.max_price);
    setFilters({ ...draft, min_price: range.min, max_price: range.max });
    setDrawerOpen(false);
  };

  return (
    <section aria-label="Product catalog" className="mb-6 -mt-1 xl:-mt-3" aria-busy={isPending}>
      {/* ── Top row: page identity · filter dock · price card ── */}
      <div className={`grid grid-cols-1 gap-3 xl:gap-4 xl:items-stretch ${hero ? "xl:grid-cols-[minmax(220px,auto)_minmax(0,1fr)_320px]" : "xl:grid-cols-[minmax(0,1fr)_320px]"}`}>
        {hero ? <div className="min-w-0 xl:self-center [&_h1]:text-lg [&_h1]:xl:text-xl">{hero}</div> : null}

        <div
          aria-label="Product filters"
          role="group"
          className="relative min-w-0 rounded-[22px] bg-white/90 backdrop-blur border border-white shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(13,122,111,0.18)] ring-1 ring-gray-200/70 p-2.5 flex flex-col lg:flex-row lg:items-stretch gap-2.5"
        >
          {/* search over quick chips */}
          <div className="flex-1 min-w-0 flex flex-col gap-2">
            {showSearch ? (
              <div
                ref={searchHolder}
                className="relative [&_input]:!h-10 [&_input]:!rounded-full [&_input]:!bg-[#F4F6F8] [&_input]:!border-transparent [&_input]:focus:!bg-white [&_input]:focus:!border-[#0D7A6F]/40 [&_input]:focus:!ring-4 [&_input]:focus:!ring-[#0D7A6F]/10 [&_input]:!shadow-none [&_input]:!pr-12"
              >
                <CatalogSearchInput value={filters.search} placeholder={searchPlaceholder} onCommit={(term, opts) => setFilters({ search: term }, opts)} />
                {!filters.search ? (
                  <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 hidden lg:flex items-center h-5.5 px-1.5 rounded-md border border-gray-200 bg-white text-[10px] font-semibold text-gray-400">⌘K</kbd>
                ) : null}
              </div>
            ) : null}
            {quickKey ? (
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar [mask-image:linear-gradient(to_right,black_92%,transparent)] pr-4" aria-label={quickKey === "brand" ? "Brands" : "Categories"}>
                {quick.map((o) => {
                  const active = o.slug === quickValue;
                  const logo = quickKey === "brand" ? logoOf(quickList, o.slug) : "";
                  return (
                    <button
                      key={o.slug}
                      type="button"
                      aria-pressed={active}
                      title={o.name}
                      onClick={() => setFilters({ [quickKey]: active ? "" : o.slug })}
                      className={`shrink-0 inline-flex items-center gap-1.5 h-8 rounded-full border cursor-pointer transition-all duration-200 hover:-translate-y-px active:scale-95 ${logo ? "px-3.5" : "px-3"} ${
                        active ? "border-[#0D7A6F] bg-[#0D7A6F] text-white shadow-[0_4px_12px_-4px_rgba(13,122,111,0.55)]" : "border-gray-200 bg-white text-gray-700 hover:border-[#0D7A6F]/30 hover:shadow-sm"
                      }`}
                    >
                      {logo ? (
                        <>
                          <Image src={logo} alt="" width={96} height={32} className={`h-4.5 w-auto max-w-[72px] object-contain transition ${active ? "brightness-0 invert" : ""}`} />
                          <span className="sr-only">{o.name}</span>
                        </>
                      ) : (
                        <span className="text-[12px] font-medium whitespace-nowrap">{o.name}</span>
                      )}
                      {active ? <X size={12} strokeWidth={2.5} className="opacity-80" /> : null}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>

          <span className="hidden lg:block w-px self-stretch my-1 bg-gradient-to-b from-transparent via-gray-200 to-transparent" aria-hidden />

          {/* availability */}
          <div className="flex lg:flex-col lg:justify-center items-center lg:items-start gap-2 shrink-0 px-1">
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-gray-400">Availability</span>
            <button
              type="button"
              role="switch"
              aria-checked={inStock}
              onClick={() => setFilters({ stock: inStock ? "" : "in_stock" })}
              className="inline-flex items-center gap-2 cursor-pointer group"
            >
              <span className={`relative w-10 h-6 rounded-full transition-colors duration-200 ${inStock ? "bg-[#0D7A6F]" : "bg-gray-200 group-hover:bg-gray-300"}`}>
                <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-200 ${inStock ? "left-5" : "left-1"}`} />
              </span>
              <span className={`text-[13px] font-medium ${inStock ? "text-[#0D7A6F]" : "text-gray-700"}`}>In stock</span>
            </button>
          </div>

          <span className="hidden lg:block w-px self-stretch my-1 bg-gradient-to-b from-transparent via-gray-200 to-transparent" aria-hidden />

          <button
            type="button"
            onClick={toggleFilters}
            aria-expanded={consoleOpen}
            aria-label={filterCount ? `All filters, ${filterCount} active` : "All filters"}
            className={`shrink-0 self-center h-10 inline-flex items-center justify-center gap-2 px-4 rounded-full text-[13px] font-semibold cursor-pointer transition-all duration-200 w-full lg:w-auto ${consoleOpen ? "bg-[#0D7A6F] text-white shadow-[0_6px_16px_-6px_rgba(13,122,111,0.6)]" : "bg-[#F4F6F8] hover:bg-[#0D7A6F] hover:text-white text-gray-800"}`}
          >
            <SlidersHorizontal size={15} />
            All filters
            {filterCount ? <span className="min-w-5 h-5 px-1.5 flex items-center justify-center bg-[#E06D53] text-white text-[11px] font-bold rounded-full">{filterCount}</span> : null}
          </button>
        </div>

        <div className="rounded-[22px] bg-white ring-1 ring-gray-200/70 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(13,122,111,0.18)] px-4 py-3">
          <PriceBudget compact collapsible={false} min={filters.min_price} max={filters.max_price} prices={prices} fallbackCeiling={priceCeiling} onChange={(min_price, max_price) => setFilters({ min_price, max_price })} />
        </div>
      </div>

      <FilterConsole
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
      />

      {/* ── Active filters · title · sort ── */}
      <div className="mt-4 mb-1 flex flex-wrap items-center gap-x-3 gap-y-2">
        {chips.length ? (
          <div className="flex items-center gap-1.5 flex-wrap" aria-label="Active filters">
            {chips.map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => setFilters(chip.clear)}
                aria-label={`Remove filter ${chip.label}`}
                className="group inline-flex items-center gap-1.5 h-8 pl-3 pr-1.5 rounded-full bg-white border border-gray-200 text-xs font-medium text-gray-700 hover:border-[#E06D53]/40 cursor-pointer transition-colors"
              >
                <span className="max-w-[180px] truncate">{chip.label}</span>
                <span className="w-5 h-5 rounded-full bg-[#F4F6F8] group-hover:bg-[#E06D53] group-hover:text-white flex items-center justify-center transition-colors">
                  <X size={11} strokeWidth={2.5} />
                </span>
              </button>
            ))}
            <button type="button" onClick={clearAll} className="h-8 px-1.5 text-xs font-semibold text-[#E06D53] hover:underline underline-offset-2 cursor-pointer">
              Clear all
            </button>
            <span className="hidden sm:block w-px h-5 bg-gray-200 mx-1" aria-hidden />
          </div>
        ) : null}
        <div className="min-w-0 flex items-baseline gap-2">
          <h2 className="text-base lg:text-lg font-semibold text-gray-900 truncate">{title}</h2>
          {typeof total === "number" ? <span className="shrink-0 text-xs font-medium text-gray-400">{total.toLocaleString("en-US")} items</span> : null}
          <StatusDot pending={isPending} />
        </div>
        <div className="ml-auto w-[150px] sm:w-48 [&_button]:!h-9 [&_button]:!rounded-full">
          <SelectMenu value={filters.sort_by} onChange={(sort_by) => setFilters({ sort_by })} options={sortOptions} ariaLabel="Sort by" icon={<ArrowUpDown size={14} />} />
        </div>
      </div>

      <div className={`@container [&_.my-my]:!mt-3 transition-opacity duration-200 ${isPending ? "opacity-60" : ""}`}>{children}</div>

      {/* ── "All filters" drawer ── */}
      <div
        aria-hidden
        onClick={() => setDrawerOpen(false)}
        className={`fixed inset-0 z-[9998] bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 ${drawerOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="All filters"
        className={`fixed top-0 right-0 bottom-0 z-[9999] w-[min(380px,90vw)] bg-white flex flex-col shadow-2xl transition-transform duration-300 ease-[cubic-bezier(.4,0,.2,1)] ${drawerOpen ? "translate-x-0" : "translate-x-full invisible"}`}
      >
        {drawerOpen ? (
          <>
            <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2">
              <SlidersHorizontal size={16} className="text-[#0D7A6F]" />
              <h2 className="text-[15px] font-semibold text-gray-900">All filters</h2>
              {filterCount > 0 ? <span className="min-w-5 h-5 px-1.5 flex items-center justify-center rounded-full bg-[#E06D53] text-white text-[11px] font-bold">{filterCount}</span> : null}
              <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Close filters" className="ml-auto w-9 h-9 flex items-center justify-center bg-[#F4F6F8] hover:bg-gray-200 rounded-lg cursor-pointer">
                <X size={16} className="text-gray-600" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 pt-4">
              <FilterSidebarPanel
                key={drawerKey}
                brands={hasBrands ? brandList : []}
                categories={hasCategories ? categoryList : []}
                priceCeiling={priceCeiling}
                prices={prices}
                showSearch={showSearch}
                searchPlaceholder={searchPlaceholder}
                live={false}
                value={draft}
                onChange={(patch) => setDraft((d) => ({ ...d, ...patch }))}
              />
            </div>
            <div className="px-5 py-3 border-t border-gray-100 space-y-3">
              <StatusLine total={total} pending={isPending} />
              <div className="grid grid-cols-[1fr_2fr] gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setFilters({ ...clearAllPatch(), sort_by: filters.sort_by });
                    setDrawerOpen(false);
                  }}
                  className="h-11 bg-[#F4F6F8] hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-xl cursor-pointer"
                >
                  Reset
                </button>
                <button type="button" onClick={applyDraft} className="h-11 bg-[#0D7A6F] hover:bg-[#0D7A6F]/90 text-white text-sm font-semibold rounded-xl cursor-pointer">
                  Apply filters
                </button>
              </div>
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
}
