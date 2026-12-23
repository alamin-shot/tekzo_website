"use client";

import { useCallback, useMemo, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { CatalogFilterPatch, CatalogNavigateOptions, UseCatalogFiltersResult } from "@/types/props/catalogFilter";
import { activeFilterCount, applyCatalogPatch, clearAllPatch, readCatalogFilters } from "@/helpers/Catalog/catalogFilters";

// The URL is the only filter state: every control reads `filters` from here
// and writes through `setFilters`, so the toolbar, drawer, chips, empty state
// and the server-rendered results can never disagree.
export default function useCatalogFilters(): UseCatalogFiltersResult {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const filters = useMemo(() => readCatalogFilters(searchParams), [searchParams]);

  const setFilters = useCallback(
    (patch: CatalogFilterPatch, options: CatalogNavigateOptions = {}) => {
      const current = searchParams.toString();
      const next = applyCatalogPatch(current, patch);
      if (next === current) return;
      const href = next ? `${pathname}?${next}` : pathname;
      startTransition(() => {
        if (options.replace) router.replace(href, { scroll: false });
        else router.push(href, { scroll: false });
      });
    },
    [pathname, router, searchParams],
  );

  const clearAll = useCallback(() => setFilters(clearAllPatch()), [setFilters]);

  return { filters, setFilters, clearAll, activeCount: activeFilterCount(filters), isPending };
}
