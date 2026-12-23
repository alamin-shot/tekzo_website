import { usePromotedProductsTabState } from "@/Components/Affiliate/Tabs/PromotedProductsTab/hooks/usePromotedProductsTabState";
import { usePromotedProductsTabFilteredProducts } from "@/Components/Affiliate/Tabs/PromotedProductsTab/hooks/usePromotedProductsTabFilteredProducts";
import { usePromotedProductsTabCopyLink } from "@/Components/Affiliate/Tabs/PromotedProductsTab/hooks/usePromotedProductsTabCopyLink";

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
