import { QUICK_CHIPS } from "@/Components/Catalog/CatalogLayout/catalogLayout.data";
import { normalizeRange } from "@/lib/catalogFilters";
import type { CatalogOptionItem } from "@/types/props/catalogFilter";
import type { useCatalogLayoutEffects } from "@/Components/Catalog/CatalogLayout/hooks/useCatalogLayoutEffects";
import type { useCatalogLayoutState } from "@/Components/Catalog/CatalogLayout/hooks/useCatalogLayoutState";

type UseCatalogLayoutOpenDrawerParams = Pick<ReturnType<typeof useCatalogLayoutEffects>, "quickTop"> & {
  catalogLayoutState: ReturnType<typeof useCatalogLayoutState>;
  quickPicked: CatalogOptionItem | undefined;
};

export function useCatalogLayoutOpenDrawer({ catalogLayoutState, quickPicked, quickTop }: UseCatalogLayoutOpenDrawerParams) {
  const { filters, setConsoleOpen, setDraft, setDrawerKey, setDrawerOpen, draft, setFilters } = catalogLayoutState;

  const quick = quickPicked && !quickTop.includes(quickPicked) ? [quickPicked, ...quickTop.slice(0, QUICK_CHIPS - 1)] : quickTop;
  const inStock = filters.stock === "in_stock";

  // desktop: inline console; mobile / tablet: drawer
  const toggleFilters = () => {
    if (window.matchMedia("(min-width: 1024px)").matches) setConsoleOpen((o) => !o);
    else openDrawer();
  };
  const openDrawer = () => {
    setDraft(filters);
    setDrawerKey((k) => k + 1);
    setDrawerOpen(true);
  };
  const applyDraft = () => {
    const range = normalizeRange(draft.min_price, draft.max_price);
    setFilters({ ...draft, min_price: range.min, max_price: range.max });
    setDrawerOpen(false);
  };

  return { quick, inStock, toggleFilters, applyDraft };
}
