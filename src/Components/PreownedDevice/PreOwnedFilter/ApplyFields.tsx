import { Field } from "@/Components/PreownedDevice/PreOwnedFilter/Field";
import { text } from "@/Components/PreownedDevice/PreOwnedFilter/preOwnedFilter.helpers";
import { inputCls } from "@/Components/PreownedDevice/PreOwnedFilter/preOwnedFilter.data";
import type { usePreOwnedFilter } from "@/Components/PreownedDevice/PreOwnedFilter/hooks/usePreOwnedFilter";

interface ApplyFieldsProps {
  preOwnedFilter: ReturnType<typeof usePreOwnedFilter>;
}

export default function ApplyFields({ preOwnedFilter }: ApplyFieldsProps) {
  const { minPrice, setMinPrice, applyFilters, maxPrice, setMaxPrice } = preOwnedFilter;

  return (
    <Field label="Price range">
      <div className="flex items-center gap-2">
        <input
          type="number"
          placeholder="Min"
          value={text(minPrice)}
          min={0}
          onChange={(e) => setMinPrice(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && applyFilters()}
          className={`${inputCls} w-20`}
        />
        <span className="text-gray-300 text-sm">—</span>
        <input
          type="number"
          placeholder="Max"
          value={text(maxPrice)}
          min={0}
          onChange={(e) => setMaxPrice(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && applyFilters()}
          className={`${inputCls} w-20`}
        />
        <button
          onClick={() => applyFilters()}
          className="h-[38px] px-4 bg-secondary hover:bg-secondary/90 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
        >
          Apply
        </button>
      </div>
    </Field>
  );
}
