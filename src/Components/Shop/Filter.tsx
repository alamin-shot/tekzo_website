"use client";

import CatalogLayout from "@/Components/Catalog/CatalogLayout";
import type { FilterProps } from "@/types/props/shop";

// Flash-sale / new-arrival listings: the catalog layout with the brand and
// category lists fetched client-side. Both endpoints filter, search and sort
// server-side. `currentFilters` is accepted for the existing callers; the
// layout reads the same values from the URL.
export default function Filter({ title, titleSlot, stickyTitle, intro, total, prices, searchPlaceholder, children }: FilterProps) {
  return (
    <CatalogLayout loadOptions title={title} titleSlot={titleSlot} stickyTitle={stickyTitle} intro={intro} total={total} prices={prices} searchPlaceholder={searchPlaceholder}>
      {children}
    </CatalogLayout>
  );
}
