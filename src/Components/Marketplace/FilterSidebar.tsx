"use client";

import type { MarketplaceBrandsProps } from "@/types/props/product";
import { useFilterSidebar } from "@/Components/Marketplace/FilterSidebar/hooks/useFilterSidebar";
import FilterByBrandSection from "@/Components/Marketplace/FilterSidebar/FilterByBrandSection";

export default function FilterSidebar({ brands }: MarketplaceBrandsProps) {
  const filterSidebar = useFilterSidebar({ brands });

  return (
    <aside className="hidden lg:block lg:sticky lg:top-5 w-80 max-h-screen flex-col">
      <FilterByBrandSection filterSidebar={filterSidebar} />

      {/* Hide Scrollbar */}
      <style jsx global>{`
        .scrollbar-hide {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </aside>
  );
}
