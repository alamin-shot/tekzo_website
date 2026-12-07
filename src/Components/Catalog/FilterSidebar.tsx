"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Check, ChevronDown, LayoutGrid, PackageCheck, PackageX, Search, Tag, Wallet, Boxes } from "lucide-react";
import type { CatalogFilterPatch, FilterSidebarPanelProps, FilterSectionId, SidebarSectionProps } from "@/types/props/catalogFilter";
import { optionItems, priceLabel } from "@/lib/catalogFilters";
import { isList, rec } from "@/lib/json";
import { CatalogSearchInput } from "./FilterControls";
import PriceBudget from "./PriceBudget";

const OPTION_LIMIT = 12;

/** Logo URL for a brand / category row, when the API sent one. */
export function logoOf(items: unknown, slug: string): string {
  if (!isList(items)) return "";
  for (const it of items) {
    const r = rec(it);
    if (r?.slug !== slug) continue;
    const logo = r.primary_logo || r.logo || r.secondary_logo;
    return typeof logo === "string" ? logo : "";
  }
  return "";
}

/* ── Accordion section ── */
export function SidebarSection({ id, title, icon, open, onToggle, badge, children }: SidebarSectionProps) {
  return (
    <section className="border-b border-gray-100 last:border-b-0" aria-labelledby={`filter-${id}-title`}>
      <button
        type="button"
        id={`filter-${id}-title`}
        aria-expanded={open}
        aria-controls={`filter-${id}-body`}
        onClick={onToggle}
        className="w-full flex items-center gap-2.5 py-3.5 text-left cursor-pointer group"
      >
        <span className="w-7 h-7 rounded-lg bg-[#F4F6F8] text-gray-500 group-hover:text-[#0D7A6F] flex items-center justify-center shrink-0 transition-colors">{icon}</span>
        <span className="text-[13px] font-semibold text-gray-900">{title}</span>
        {badge ? <span className="ml-1 max-w-[120px] truncate text-[11px] font-medium text-[#0D7A6F] bg-[#0D7A6F]/[0.08] px-2 py-0.5 rounded-full">{badge}</span> : null}
        <ChevronDown size={16} className={`ml-auto shrink-0 text-gray-400 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      {/* grid-rows 0fr → 1fr animates to the content's real height */}
      <div id={`filter-${id}-body`} className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden">
          <div className="pb-4 pt-0.5">{children}</div>
        </div>
      </div>
    </section>
  );
}

/* ── Multi-tile / pill selector for brand and category (single value in the URL) ── */
export function OptionGrid({ items, value, onChange, variant, noun }: { items: unknown; value: string; onChange: (slug: string) => void; variant: "tiles" | "pills"; noun: string }) {
  const options = useMemo(() => optionItems(items), [items]);
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const needle = query.trim().toLowerCase();
  const filtered = needle ? options.filter((o) => o.name.toLowerCase().includes(needle)) : options;
  // keep the selected option visible even when the list is truncated
  const limited = showAll || needle ? filtered : filtered.slice(0, OPTION_LIMIT);
  const selected = options.find((o) => o.slug === value);
  const shown = selected && !limited.includes(selected) ? [selected, ...limited] : limited;

  return (
    <div className="space-y-3">
      {options.length > 8 ? (
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Find a ${noun}…`}
            aria-label={`Find a ${noun}`}
            className="h-9 w-full rounded-lg bg-[#F4F6F8] border border-transparent pl-8 pr-3 text-[13px] focus:outline-none focus:bg-white focus:border-[#0D7A6F]/40 transition-colors"
          />
        </div>
      ) : null}

      {variant === "tiles" ? (
        <div className="grid grid-cols-3 gap-2">
          {shown.map((o) => {
            const active = o.slug === value;
            const logo = logoOf(items, o.slug);
            return (
              <button
                key={o.slug}
                type="button"
                aria-pressed={active}
                onClick={() => onChange(active ? "" : o.slug)}
                title={o.name}
                className={`relative h-[54px] rounded-xl border flex flex-col items-center justify-center gap-1 px-1.5 cursor-pointer transition-all duration-200 active:scale-[0.97] ${
                  active ? "border-[#0D7A6F] bg-[#0D7A6F]/[0.06] shadow-[0_0_0_3px_rgba(13,122,111,0.12)]" : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm"
                }`}
              >
                {logo ? (
                  <Image src={logo} alt="" width={64} height={28} className="h-5 w-auto max-w-[60px] object-contain" />
                ) : (
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${active ? "bg-[#0D7A6F] text-white" : "bg-[#F4F6F8] text-gray-600"}`}>{o.name.charAt(0).toUpperCase()}</span>
                )}
                <span className={`w-full truncate text-center text-[11px] font-medium ${active ? "text-[#0D7A6F]" : "text-gray-600"}`}>{o.name}</span>
                {active ? (
                  <span className="absolute -top-1.5 -right-1.5 w-4.5 h-4.5 rounded-full bg-[#0D7A6F] text-white flex items-center justify-center">
                    <Check size={11} strokeWidth={3} />
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-wrap gap-1.5">
          {shown.map((o) => {
            const active = o.slug === value;
            return (
              <button
                key={o.slug}
                type="button"
                aria-pressed={active}
                onClick={() => onChange(active ? "" : o.slug)}
                className={`inline-flex items-center gap-1 h-8 px-3 rounded-full text-[12px] font-medium border cursor-pointer transition-all duration-200 active:scale-95 ${
                  active ? "bg-[#0D7A6F] border-[#0D7A6F] text-white shadow-sm" : "bg-white border-gray-200 text-gray-700 hover:border-[#0D7A6F]/40 hover:text-[#0D7A6F]"
                }`}
              >
                {active ? <Check size={12} strokeWidth={3} /> : null}
                {o.name}
              </button>
            );
          })}
        </div>
      )}

      {filtered.length === 0 ? <p className="text-xs text-gray-400 py-2 text-center">No {noun} found</p> : null}
      {!needle && filtered.length > OPTION_LIMIT ? (
        <button type="button" onClick={() => setShowAll((s) => !s)} className="text-[12px] font-semibold text-[#0D7A6F] hover:underline cursor-pointer">
          {showAll ? "Show less" : `Show all ${filtered.length}`}
        </button>
      ) : null}
    </div>
  );
}

/* ── Availability status cards ── */
const STOCK_CARDS = [
  { value: "", label: "All items", hint: "Everything", icon: <Boxes size={16} /> },
  { value: "in_stock", label: "In stock", hint: "Ready to ship", icon: <PackageCheck size={16} /> },
  { value: "out_of_stock", label: "Out of stock", hint: "Restocking", icon: <PackageX size={16} /> },
];

export function StockCards({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div role="radiogroup" aria-label="Availability" className="grid gap-2">
      {STOCK_CARDS.map((c) => {
        const active = c.value === value;
        return (
          <button
            key={c.value || "all"}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(c.value)}
            className={`flex items-center gap-3 px-3 py-2 rounded-xl border text-left cursor-pointer transition-all duration-200 active:scale-[0.99] ${
              active ? "border-[#0D7A6F] bg-[#0D7A6F]/[0.05]" : "border-gray-200 bg-white hover:border-gray-300"
            }`}
          >
            <span className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${active ? "bg-[#0D7A6F] text-white" : c.value === "out_of_stock" ? "bg-[#E06D53]/10 text-[#E06D53]" : "bg-[#F4F6F8] text-gray-500"}`}>{c.icon}</span>
            <span className="min-w-0">
              <span className={`block text-[13px] font-semibold ${active ? "text-[#0D7A6F]" : "text-gray-800"}`}>{c.label}</span>
              <span className="block text-[11px] text-gray-400">{c.hint}</span>
            </span>
            <span className={`ml-auto w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center shrink-0 ${active ? "border-[#0D7A6F]" : "border-gray-300"}`}>
              {active ? <span className="w-2 h-2 rounded-full bg-[#0D7A6F]" /> : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** Quick-tap search suggestions: category names first, then brands. */
function suggestionsOf(categories: unknown, brands: unknown): string[] {
  const names = [...optionItems(categories), ...optionItems(brands)].map((o) => o.name);
  return Array.from(new Set(names)).slice(0, 5);
}

/**
 * The scrollable filter body shared by the desktop sidebar (live: every
 * change goes straight to the URL) and the mobile drawer (draft: committed
 * by Apply). Price is drafted locally in live mode so dragging the slider
 * doesn't navigate on every step.
 */
export function FilterSidebarPanel({ value, onChange, brands, categories, live, priceCeiling, prices, showSearch, searchPlaceholder, focusSection, searchRef }: FilterSidebarPanelProps) {
  const hasCategories = optionItems(categories).length > 0;
  const hasBrands = optionItems(brands).length > 0;
  const [open, setOpen] = useState<Record<FilterSectionId, boolean>>({ category: true, brand: true, stock: true, price: true });
  const toggle = (id: FilterSectionId) => setOpen((o) => ({ ...o, [id]: !o[id] }));

  // the collapsed rail asks for a section: open it and bring it into view
  const sectionRefs = useRef<Partial<Record<FilterSectionId, HTMLDivElement | null>>>({});
  const [seenFocus, setSeenFocus] = useState(focusSection);
  if (focusSection !== seenFocus) {
    setSeenFocus(focusSection);
    if (focusSection && !open[focusSection.id]) setOpen((o) => ({ ...o, [focusSection.id]: true }));
  }
  useEffect(() => {
    if (focusSection) sectionRefs.current[focusSection.id]?.scrollIntoView({ block: "start", behavior: "smooth" });
  }, [focusSection]);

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

/** Search input + quick-tap suggestions (pinned at the top of the desktop sidebar). */
export function SidebarSearchBlock({ value, onChange, brands, categories, live, searchPlaceholder, searchRef }: Pick<FilterSidebarPanelProps, "value" | "onChange" | "brands" | "categories" | "live" | "searchPlaceholder" | "searchRef">) {
  const suggestions = suggestionsOf(categories, brands);
  return (
    <div className="space-y-2.5">
      <SearchBox value={value.search} placeholder={searchPlaceholder} onCommit={(term, opts) => (live ? onChange({ search: term }, opts) : onChange({ search: term }))} searchRef={searchRef} showShortcut={live} />
      {suggestions.length ? (
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <span className="shrink-0 text-[11px] font-medium text-gray-400">Try</span>
          {suggestions.map((s) => {
            const active = value.search.toLowerCase() === s.toLowerCase();
            return (
              <button
                key={s}
                type="button"
                onClick={() => onChange({ search: active ? "" : s })}
                className={`shrink-0 h-6.5 px-2.5 rounded-md text-[11px] font-medium cursor-pointer transition-colors ${active ? "bg-[#0D7A6F] text-white" : "bg-[#F4F6F8] text-gray-600 hover:bg-[#0D7A6F]/10 hover:text-[#0D7A6F]"}`}
              >
                {s}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

/** Sidebar search: the shared debounced input plus a ⌘K / "/" hint. */
function SearchBox({ value, placeholder, onCommit, searchRef, showShortcut }: { value: string; placeholder: string; onCommit: (term: string, opts?: { replace?: boolean }) => void; searchRef?: FilterSidebarPanelProps["searchRef"]; showShortcut: boolean }) {
  const holder = useRef<HTMLDivElement>(null);
  // expose the inner <input> so the layout's keyboard shortcut can focus it
  useEffect(() => {
    if (searchRef) searchRef.current = holder.current?.querySelector("input") ?? null;
  });
  return (
    <div ref={holder} className="relative [&_input]:!h-10 [&_input]:!rounded-xl [&_input]:!bg-[#F4F6F8] [&_input]:!border-transparent [&_input]:focus:!bg-white [&_input]:focus:!border-[#0D7A6F]/50 [&_input]:!shadow-none [&_input]:!pr-16">
      <CatalogSearchInput value={value} placeholder={placeholder} onCommit={onCommit} />
      {showShortcut && !value ? (
        <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 hidden lg:flex items-center gap-0.5 h-5.5 px-1.5 rounded-md border border-gray-200 bg-white text-[10px] font-semibold text-gray-400">
          ⌘K
        </kbd>
      ) : null}
    </div>
  );
}
