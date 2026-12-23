import { useEffect } from "react";
import { loadFilterBrands, loadFilterCategories } from "@/services/storefront/filterLists.service";
import { listOf } from "@/helpers/Catalog/CatalogLayout/catalogLayout.helpers";
import { optionItems, catalogChips } from "@/helpers/Catalog/catalogFilters";
import { QUICK_CHIPS } from "@/data/Catalog/CatalogLayout/catalogLayout.data";
import type { useCatalogLayoutState } from "@/hooks/Catalog/CatalogLayout/useCatalogLayoutState";

interface UseCatalogLayoutEffectsParams {
  catalogLayoutState: ReturnType<typeof useCatalogLayoutState>;
  showSearch: boolean;
  brands: unknown;
  categories: unknown;
  priceCeiling: number;
}

export function useCatalogLayoutEffects({ catalogLayoutState, showSearch, brands, categories, priceCeiling }: UseCatalogLayoutEffectsParams) {
  const {
    needBrands, setFetchedBrands, needCategories, setFetchedCategories, searchHolderRef,
    drawerOpen, fetchedBrands, fetchedCategories, filters, activeCount,
  } = catalogLayoutState;

  useEffect(() => {
    let active = true;
    if (needBrands) {
      loadFilterBrands()
        .then((res) => active && setFetchedBrands(listOf(res)))
        .catch(() => undefined);
    }
    if (needCategories) {
      loadFilterCategories()
        .then((res) => active && setFetchedCategories(listOf(res)))
        .catch(() => undefined);
    }
    return () => {
      active = false;
    };
  }, [needBrands, needCategories, setFetchedBrands, setFetchedCategories]);

  // ⌘K / Ctrl+K / "/" focuses the dock search
  useEffect(() => {
    if (!showSearch) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target instanceof HTMLElement ? e.target : null;
      const typing = t && (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName));
      const isCmdK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k";
      if (!isCmdK && (e.key !== "/" || typing)) return;
      const input = searchHolderRef.current?.querySelector("input");
      if (!input) return;
      e.preventDefault();
      input.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchHolderRef, showSearch]);

  // lock page scroll behind the "All filters" drawer
  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [drawerOpen]);

  const brandList = needBrands ? fetchedBrands : brands;
  const categoryList = needCategories ? fetchedCategories : categories;
  const hasBrands = optionItems(brandList).length > 0;
  const hasCategories = optionItems(categoryList).length > 0;
  const chips = catalogChips(filters, brandList, categoryList);
  // the count covers filters, not the sort order
  const filterCount = activeCount - (filters.sort_by ? 1 : 0);
  const ceiling = Math.max(priceCeiling, Number(filters.max_price || 0), Number(filters.min_price || 0));

  // quick chips: brands when the listing has them, otherwise categories (a brand page)
  const quickKey: "brand" | "category" | null = hasBrands ? "brand" : hasCategories ? "category" : null;
  const quickList = quickKey === "brand" ? brandList : categoryList;
  const quickAll = optionItems(quickList);
  const quickValue = quickKey ? filters[quickKey] : "";
  const quickPicked = quickAll.find((o) => o.slug === quickValue);
  const quickTop = quickAll.slice(0, QUICK_CHIPS);

  return {
    quickPicked, quickTop, quickKey, quickValue, quickList, filterCount, hasBrands,
    brandList, hasCategories, categoryList, ceiling, chips,
  };
}
