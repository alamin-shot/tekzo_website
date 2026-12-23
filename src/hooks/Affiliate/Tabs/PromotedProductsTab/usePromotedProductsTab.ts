import { usePromotedProductsTabState } from "@/hooks/Affiliate/Tabs/PromotedProductsTab/usePromotedProductsTabState";
import { usePromotedProductsTabFilteredProducts } from "@/hooks/Affiliate/Tabs/PromotedProductsTab/usePromotedProductsTabFilteredProducts";
import { usePromotedProductsTabCopyLink } from "@/hooks/Affiliate/Tabs/PromotedProductsTab/usePromotedProductsTabCopyLink";

export function usePromotedProductsTab() {
  const {
    promotedProducts, searchTerm, statusFilter, sortBy, copyToClipboard, setCopiedId,
    isLight, setSearchTerm, setStatusFilter, setSortBy, copiedId,
  } = usePromotedProductsTabState();

  const { summaryMetrics, filteredProducts } = usePromotedProductsTabFilteredProducts({ promotedProducts, searchTerm, statusFilter, sortBy });

  const { getProductImage, handleCopyLink } = usePromotedProductsTabCopyLink({ copyToClipboard, setCopiedId });

  return {
    isLight, summaryMetrics, searchTerm, setSearchTerm, setStatusFilter, statusFilter,
    promotedProducts, sortBy, setSortBy, filteredProducts, copiedId, getProductImage,
    handleCopyLink,
  };
}
