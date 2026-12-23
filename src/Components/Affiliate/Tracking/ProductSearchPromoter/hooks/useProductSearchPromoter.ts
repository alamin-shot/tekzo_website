import { useProductSearchPromoterState } from "@/Components/Affiliate/Tracking/ProductSearchPromoter/hooks/useProductSearchPromoterState";
import { useProductSearchPromoterGetProductImage } from "@/Components/Affiliate/Tracking/ProductSearchPromoter/hooks/useProductSearchPromoterGetProductImage";
import { useProductSearchPromoterPromoteProduct } from "@/Components/Affiliate/Tracking/ProductSearchPromoter/hooks/useProductSearchPromoterPromoteProduct";
import { useProductSearchPromoterSocialShare } from "@/Components/Affiliate/Tracking/ProductSearchPromoter/hooks/useProductSearchPromoterSocialShare";
import type { AffiliatePromotedProduct } from "@/types/affiliate";
import type { PromotedPreview } from "@/types/props/affiliate";

interface UseProductSearchPromoterParams {
  onProductAdded: ((product: AffiliatePromotedProduct | PromotedPreview) => void) | null;
}

export function useProductSearchPromoter({ onProductAdded }: UseProductSearchPromoterParams) {
  const productSearchPromoterState = useProductSearchPromoterState();
  const {
    containerRef, setIsOpen, query, promotedProduct, isLight, setQuery, isOpen,
    copiedDirectUrl, copiedShortUrl,
  } = productSearchPromoterState;

  const { baseUrl, masterCode, getProductImage, results, isLoading, hasSearched } = useProductSearchPromoterGetProductImage({ productSearchPromoterState });

  const { handlePromoteProduct, handleCopyDirect, handleCopyShort } = useProductSearchPromoterPromoteProduct({
    productSearchPromoterState, baseUrl, masterCode, getProductImage, onProductAdded,
    promotedProduct,
  });

  const { handleSocialShare } = useProductSearchPromoterSocialShare({ promotedProduct, masterCode });

  return {
    containerRef, isLight, masterCode, query, setQuery, results, setIsOpen, isLoading,
    isOpen, getProductImage, handlePromoteProduct, hasSearched, promotedProduct,
    handleCopyDirect, copiedDirectUrl, handleCopyShort, copiedShortUrl, handleSocialShare,
  };
}
