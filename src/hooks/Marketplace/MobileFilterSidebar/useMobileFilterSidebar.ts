import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import { filterList, requireString, fieldsOf } from "@/lib/json";

interface UseMobileFilterSidebarParams {
  onClose: () => void;
  brands: unknown;
}

export function useMobileFilterSidebar({ onClose, brands }: UseMobileFilterSidebarParams) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");

  // The URL is the source of truth for which brand is selected (single selection)
  const selectedBrand = searchParams.get("brand") || "";

  const applyBrand = (slug: unknown) => {
    const params = new URLSearchParams(searchParams.toString());
    if (slug) {
      params.set("brand", String(slug));
    } else {
      params.delete("brand");
    }
    // Filtering changes the result set, so reset to page 1
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`);
    onClose(); // Close the sidebar after applying filters
  };

  const selectBrand = (slug: unknown) => {
    // If clicking the already-selected brand, deselect it
    const next = selectedBrand === slug ? "" : slug;
    applyBrand(next);
  };

  // Filter brands based on search query
  const filteredBrands = filterList(brands, (brand) =>
    requireString(fieldsOf(brand).name).toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return { selectedBrand, applyBrand, searchQuery, setSearchQuery, filteredBrands, selectBrand };
}
