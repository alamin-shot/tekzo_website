import { LETTERS } from "@/Components/Brands/BrandsWithFilter/brandsWithFilter.data";
import type { useBrandsWithFilter } from "@/Components/Brands/BrandsWithFilter/hooks/useBrandsWithFilter";

type AllBrandsListProps = Pick<
  ReturnType<typeof useBrandsWithFilter>,
  | "filteredBrands" | "setLetter" | "letter" | "usedLetters"
>;

export default function AllBrandsList({ filteredBrands, setLetter, letter, usedLetters }: AllBrandsListProps) {
  return (
    <div id="all-brands" className="mb-4 lg:mb-6 scroll-mt-24">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
        <h2 className="text-lg lg:text-2xl font-bold text-gray-900">All brands</h2>
        <p className="text-xs lg:text-sm text-gray-500">
          {filteredBrands.length} {filteredBrands.length === 1 ? "brand" : "brands"}
        </p>
      </div>
      <div className="flex gap-1 overflow-x-auto pb-1 [scrollbar-width:none]" role="group" aria-label="Filter brands by first letter">
        <button
          type="button"
          onClick={() => setLetter(null)}
          aria-pressed={letter === null}
          className={`h-8 shrink-0 cursor-pointer rounded-lg px-3 text-xs font-semibold ${letter === null ? "bg-[#0D7A6F] text-white" : "bg-[#F4F6F8] text-gray-700 hover:bg-gray-200"}`}
        >
          All
        </button>
        {LETTERS.map((l) => {
          const enabled = usedLetters.has(l);
          return (
            <button
              key={l}
              type="button"
              disabled={!enabled}
              onClick={() => setLetter(letter === l ? null : l)}
              aria-pressed={letter === l}
              className={`size-8 shrink-0 rounded-lg text-xs font-semibold ${
                  letter === l ? "bg-[#0D7A6F] text-white" : enabled ? "cursor-pointer bg-[#F4F6F8] text-gray-700 hover:bg-gray-200" : "cursor-default bg-transparent text-gray-300"
                }`}
            >
              {l}
            </button>
          );
        })}
      </div>
    </div>
  );
}
