import { X, ArrowUpDown } from "lucide-react";
import { StatusDot } from "@/Components/Catalog/CatalogLayout/StatusDot";
import { SelectMenu } from "@/Components/Catalog/FilterControls";
import type { useCatalogLayout } from "@/hooks/Catalog/CatalogLayout/useCatalogLayout";
import type { FilterOption } from "@/types/props/shop";
import { formatNumber } from "@/lib/formatNumber";

interface ActiveFiltersTitleListProps {
  catalogLayout: ReturnType<typeof useCatalogLayout>;
  title: string;
  total: number | undefined;
  sortOptions: FilterOption[];
}

export default function ActiveFiltersTitleList({ catalogLayout, title, total, sortOptions }: ActiveFiltersTitleListProps) {
  const { chips, setFilters, clearAll, isPending, filters } = catalogLayout;

  return (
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
        {typeof total === "number" ? <span className="shrink-0 text-xs font-medium text-gray-400">{formatNumber(total)} items</span> : null}
        <StatusDot pending={isPending} />
      </div>
      <div className="ml-auto w-[150px] sm:w-48 [&_button]:!h-9 [&_button]:!rounded-full">
        <SelectMenu value={filters.sort_by} onChange={(sort_by) => setFilters({ sort_by })} options={sortOptions} ariaLabel="Sort by" icon={<ArrowUpDown size={14} />} />
      </div>
    </div>
  );
}
