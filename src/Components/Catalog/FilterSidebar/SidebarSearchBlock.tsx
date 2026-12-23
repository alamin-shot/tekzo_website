import type { FilterSidebarPanelProps } from "@/types/props/catalogFilter";
import { useSearchBoxRef } from "@/hooks/Catalog/FilterSidebar/useSearchBoxRef";
import { CatalogSearchInput } from "@/Components/Catalog/FilterControls";
import { suggestionsOf } from "@/helpers/Catalog/FilterSidebar/sidebarSearchBlock.helpers";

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
export function SearchBox({ value, placeholder, onCommit, searchRef, showShortcut }: { value: string; placeholder: string; onCommit: (term: string, opts?: { replace?: boolean }) => void; searchRef?: FilterSidebarPanelProps["searchRef"]; showShortcut: boolean }) {
  const holder = useSearchBoxRef(searchRef);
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
