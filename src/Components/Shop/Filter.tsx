"use client";

import CatalogFilterBar from "@/Components/Catalog/CatalogFilterBar";
import type { FilterProps } from "@/types/props/shop";

// Flash-sale / new-arrival listings: the centralized CatalogFilterBar with the
// brand and category lists fetched client-side. Their endpoints don't accept a
// search term, so the search box is hidden. `currentFilters` is accepted for the
// existing callers; the bar reads the same values from the URL.
export default function Filter(_props: FilterProps) {
  return <CatalogFilterBar loadOptions showSearch={false} />;
}
