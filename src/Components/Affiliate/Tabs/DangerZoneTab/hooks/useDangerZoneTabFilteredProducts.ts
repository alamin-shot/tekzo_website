import { useState, useRef, useEffect, useMemo } from "react";
import type { AffiliatePromotedProduct } from "@/types/affiliate";
import { useProductSearch } from "@/hooks/useProductSearch";
import type { PromoterResult } from "@/types/props/affiliate";
import { fromSearchProduct, fromStoreProduct } from "@/lib/affiliate/searchResults";
import type { useDangerZoneTabData } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTabData";

type UseDangerZoneTabFilteredProductsParams = Pick<
  ReturnType<typeof useDangerZoneTabData>,
  | "storeProducts" | "addPromotedProduct" | "searchQuery" | "promotedProducts"
>;

export function useDangerZoneTabFilteredProducts({ storeProducts, addPromotedProduct, searchQuery, promotedProducts }: UseDangerZoneTabFilteredProductsParams) {
  const [createModalLoading, setCreateModalLoading] = useState(false);

  // Add Product to Tracking Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [productSearchQuery, setProductSearchQuery] = useState("");
  const [justAddedProduct, setJustAddedProduct] = useState<AffiliatePromotedProduct | null>(null);
  const [copiedModalLink, setCopiedModalLink] = useState(false);
  const productSearchInputRef = useRef<HTMLInputElement>(null);

  // Focus search input when Add Product modal opens
  useEffect(() => {
    if (isAddModalOpen) {
      setTimeout(() => {
        if (productSearchInputRef.current) productSearchInputRef.current.focus();
      }, 100);
    }
  }, [isAddModalOpen]);

  // Handle ESC key to close Add Product modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isAddModalOpen) {
        setIsAddModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isAddModalOpen]);

  // Product search through our same-origin /api/search route, falling back to the
  // demo catalog when the store search is unavailable.
  const productSearch = useProductSearch(productSearchQuery);
  const trimmedProductQuery = productSearchQuery.trim();
  const isSearchingProduct = productSearch.isLoading;
  const hasSearchedProduct = Boolean(trimmedProductQuery) && !productSearch.isLoading;
  const productSearchResults: PromoterResult[] = useMemo(() => {
    if (!trimmedProductQuery) return [];
    if (!productSearch.error) return productSearch.results.map(fromSearchProduct);
    const q = trimmedProductQuery.toLowerCase();
    return storeProducts
      .filter((p) => [p.name, p.slug, p.category, p.brand].some((v) => v.toLowerCase().includes(q)))
      .map(fromStoreProduct);
  }, [trimmedProductQuery, productSearch.results, productSearch.error, storeProducts]);

  const handleAddFromSearch = (product: PromoterResult) => {
    const added = addPromotedProduct(product);
    if (added) {
      setJustAddedProduct(added);
    }
  };

  // Filtered lists
  const filteredProducts = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return promotedProducts || [];
    return (promotedProducts || []).filter(
      (p) =>
        p.productName?.toLowerCase().includes(q) ||
        p.productSlug?.toLowerCase().includes(q) ||
        p.brand?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q)
    );
  }, [promotedProducts, searchQuery]);

  return {
    setCreateModalLoading, filteredProducts, setProductSearchQuery, setJustAddedProduct,
    setIsAddModalOpen, createModalLoading, isAddModalOpen, justAddedProduct,
    setCopiedModalLink, copiedModalLink, productSearchInputRef, productSearchQuery,
    isSearchingProduct, productSearchResults, handleAddFromSearch, hasSearchedProduct,
  };
}
