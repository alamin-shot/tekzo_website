import useCatalogFilters from "@/hooks/useCatalogFilters";
import { useState, useRef } from "react";
import type { CatalogFilters } from "@/types/props/catalogFilter";

interface UseCatalogLayoutStateParams {
  loadOptions: boolean;
  brands: unknown;
  categories: unknown;
}

export function useCatalogLayoutState({ loadOptions, brands, categories }: UseCatalogLayoutStateParams) {
  const { filters, setFilters, clearAll, activeCount, isPending } = useCatalogFilters();
  const [fetchedBrands, setFetchedBrands] = useState<unknown>([]);
  const [fetchedCategories, setFetchedCategories] = useState<unknown>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [consoleOpen, setConsoleOpen] = useState(false);
  const [drawerKey, setDrawerKey] = useState(0);
  const [draft, setDraft] = useState<CatalogFilters>(filters);
  const searchHolderRef = useRef<HTMLDivElement>(null);

  const needBrands = loadOptions && brands === undefined;
  const needCategories = loadOptions && categories === undefined;

  return {
    needBrands, setFetchedBrands, needCategories, setFetchedCategories, searchHolderRef,
    drawerOpen, fetchedBrands, fetchedCategories, filters, activeCount, setConsoleOpen,
    setDraft, setDrawerKey, setDrawerOpen, draft, setFilters, isPending, consoleOpen,
    clearAll, drawerKey,
  };
}
