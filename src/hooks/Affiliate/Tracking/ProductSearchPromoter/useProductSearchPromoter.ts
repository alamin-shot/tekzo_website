import { useProductSearchPromoterState } from "@/hooks/Affiliate/Tracking/ProductSearchPromoter/useProductSearchPromoterState";
import { useProductSearchPromoterGetProductImage } from "@/hooks/Affiliate/Tracking/ProductSearchPromoter/useProductSearchPromoterGetProductImage";
import { useProductSearchPromoterPromoteProduct } from "@/hooks/Affiliate/Tracking/ProductSearchPromoter/useProductSearchPromoterPromoteProduct";
import { useProductSearchPromoterSocialShare } from "@/hooks/Affiliate/Tracking/ProductSearchPromoter/useProductSearchPromoterSocialShare";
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
