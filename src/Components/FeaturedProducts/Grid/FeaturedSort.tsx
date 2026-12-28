"use client";

import { ArrowUpDown } from "lucide-react";
import { SelectMenu } from "@/Components/Catalog/FilterControls";
import { SORT_OPTIONS } from "@/data/Catalog/catalogFilterOptions.data";
import { useFeaturedSort } from "@/hooks/FeaturedProducts/Grid/useFeaturedSort";
import type { FeaturedQuery } from "@/types/components/FeaturedProducts/featuredPage.types";

export default function FeaturedSort({ value }: { value: FeaturedQuery["sort"] }) {
  const { sort, isPending } = useFeaturedSort();
  return (
    <div aria-busy={isPending} className="w-[150px] shrink-0 sm:w-48 [&_button]:!min-h-11 [&_button]:!rounded-full">
      <SelectMenu value={value} onChange={sort} options={SORT_OPTIONS} ariaLabel="Sort by" icon={<ArrowUpDown size={14} />} />
    </div>
  );
}
