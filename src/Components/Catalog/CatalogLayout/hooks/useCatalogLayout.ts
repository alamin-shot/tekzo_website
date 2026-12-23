import { useCatalogLayoutState } from "@/Components/Catalog/CatalogLayout/hooks/useCatalogLayoutState";
import { useCatalogLayoutEffects } from "@/Components/Catalog/CatalogLayout/hooks/useCatalogLayoutEffects";
import { useCatalogLayoutOpenDrawer } from "@/Components/Catalog/CatalogLayout/hooks/useCatalogLayoutOpenDrawer";

interface UseCatalogLayoutParams {
  loadOptions: boolean;
  brands: unknown;
  categories: unknown;
  showSearch: boolean;
  priceCeiling: number;
}

export function useCatalogLayout({ loadOptions, brands, categories, showSearch, priceCeiling }: UseCatalogLayoutParams) {
  const catalogLayoutState = useCatalogLayoutState({ loadOptions, brands, categories });
  const {
    searchHolderRef, drawerOpen, filters, setConsoleOpen, setDraft, setDrawerOpen, draft,
    setFilters, isPending, consoleOpen, clearAll, drawerKey,
  } = catalogLayoutState;
  const {
    quickPicked, quickTop, quickKey, quickValue, quickList, filterCount, hasBrands,
    brandList, hasCategories, categoryList, ceiling, chips,
  } = useCatalogLayoutEffects({ catalogLayoutState, showSearch, brands, categories, priceCeiling });
  const { quick, inStock, toggleFilters, applyDraft } = useCatalogLayoutOpenDrawer({ catalogLayoutState, quickPicked, quickTop });

  return {
    isPending, searchHolderRef, filters, setFilters, quickKey, quick, quickValue, quickList,
    inStock, toggleFilters, consoleOpen, filterCount, hasBrands, brandList, hasCategories,
    categoryList, ceiling, setConsoleOpen, chips, clearAll, setDrawerOpen, drawerOpen,
    drawerKey, draft, setDraft, applyDraft,
  };
}
