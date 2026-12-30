import { CatalogSearchInput } from "@/Components/Catalog/FilterControls";
import { logoOf } from "@/Components/Catalog/FilterSidebar";
import Image from "next/image";
import { X } from "lucide-react";
import type { useCatalogLayout } from "@/hooks/Catalog/CatalogLayout/useCatalogLayout";

interface SearchOverQuickListProps {
  catalogLayout: ReturnType<typeof useCatalogLayout>;
  showSearch: boolean;
  searchPlaceholder: string;
  quickKey: "category" | "brand" | null;
}

export default function SearchOverQuickList({ catalogLayout, showSearch, searchPlaceholder, quickKey }: SearchOverQuickListProps) {
  const {
    searchHolderRef, filters, setFilters, quick, quickValue, quickList, loadOptions,
  } = catalogLayout;

  // no brands to come: the search box is alone, so centre it (lists still loading would make it jump)
  const searchAlone = !quickKey && !loadOptions;

  return (
    <div className={`flex-1 min-w-0 flex flex-col gap-2 ${searchAlone ? "xl:justify-center" : ""}`}>
      {showSearch ? (
        <div
          ref={searchHolderRef}
          className="relative [&_input]:!h-10 [&_input]:!rounded-full [&_input]:!bg-[#F4F6F8] [&_input]:!border-transparent [&_input]:focus:!bg-white [&_input]:focus:!border-[#0D7A6F]/40 [&_input]:focus:!ring-4 [&_input]:focus:!ring-[#0D7A6F]/10 [&_input]:!shadow-none [&_input]:!pr-12"
        >
          <CatalogSearchInput value={filters.search} placeholder={searchPlaceholder} onCommit={(term, opts) => setFilters({ search: term }, opts)} />
          {!filters.search ? (
            <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 hidden lg:flex items-center h-5.5 px-1.5 rounded-md border border-gray-200 bg-white text-[10px] font-semibold text-gray-400">⌘K</kbd>
          ) : null}
        </div>
      ) : null}
      {quickKey ? (
        <div className="relative flex xl:flex-1 items-center gap-1.5 overflow-x-auto no-scrollbar [mask-image:linear-gradient(to_right,black_92%,transparent)] pr-4" aria-label={quickKey === "brand" ? "Brands" : "Categories"}>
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
  );
}
