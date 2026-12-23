import { rec } from "@/lib/json";
import { useProductBranding } from "@/hooks/ReuseableComponent/ProductDetails/useProductBranding";
import { useVariantSelection } from "@/hooks/ReuseableComponent/ProductDetails/useVariantSelection";
import { useProductGallery } from "@/hooks/ReuseableComponent/ProductDetails/useProductGallery";
import { useProductPurchaseState } from "@/hooks/ReuseableComponent/ProductDetails/useProductPurchaseState";
import { useProductQuantity } from "@/hooks/ReuseableComponent/ProductDetails/useProductQuantity";
import { useProductSelectionSync } from "@/hooks/ReuseableComponent/ProductDetails/useProductSelectionSync";
import { useProductSelectionEffects } from "@/hooks/ReuseableComponent/ProductDetails/useProductSelectionEffects";
import { useSaveToGuestCart } from "@/hooks/ReuseableComponent/ProductDetails/useSaveToGuestCart";
import { useBuyNow } from "@/hooks/ReuseableComponent/ProductDetails/useBuyNow";
import { useAddToCart } from "@/hooks/ReuseableComponent/ProductDetails/useAddToCart";
import { useProductOptionActions } from "@/hooks/ReuseableComponent/ProductDetails/useProductOptionActions";
import { useAddToWishlist } from "@/hooks/ReuseableComponent/ProductDetails/useAddToWishlist";
import { useProductPricing } from "@/hooks/ReuseableComponent/ProductDetails/useProductPricing";

interface UseProductDetailsParams {
  productDetails: unknown;
  companySetting: unknown;
  policies: unknown;
}

export function useProductDetails({ productDetails, companySetting, policies }: UseProductDetailsParams) {
  // `productDetails?.x` reads; non-optional `productDetails.x` reads use fieldsOf (throws for null, as before)
  const pd = rec(productDetails);
  const { activeCompanySetting, activePolicies } = useProductBranding({ companySetting, policies });
  const variantSelection = useVariantSelection({ pd, productDetails });
  const { activeIndex, selectedVariant, sv, setSelectedVariant, setActiveIndex } = variantSelection;
  const {
    gallery, mainImageLoaded, mainImageRef, mainImageSrc, mainSlide, setMainImageLoaded,
    gallerySlides,
  } = useProductGallery({ pd, activeIndex, selectedVariant, sv });
  const productPurchaseState = useProductPurchaseState({ pd });
  const {
    quantity, setQuantity, variantContainerDesktopRef, variantContainerRef, selectedGiftId,
    setSelectedGiftId, selectedTekzoCare, buyingNow, setBuyingNow, router, addingToCart,
    isAdded, addToCompare, setCompareAdded, wishlistAdding, wishlistAdded, compareAdded,
    setSelectedTekzoCare, activePillTab, setActivePillTab,
  } = productPurchaseState;

  const { availableVariants, handleIncrement, handleDecrement } = useProductQuantity({ pd, quantity, setQuantity });
  useProductSelectionSync({ variantSelection, productDetails, pd, setQuantity });

  useProductSelectionEffects({
    variantContainerDesktopRef, variantContainerRef, selectedVariant, selectedGiftId, pd,
    productDetails, setSelectedGiftId,
  });

  const { saveToLocalCart } = useSaveToGuestCart({ productDetails, selectedVariant, pd, selectedGiftId, sv, selectedTekzoCare });

  const { isStockOut, handleBuyNow } = useBuyNow({
    sv, pd, buyingNow, setBuyingNow, selectedVariant, quantity, productDetails,
    selectedGiftId, selectedTekzoCare, saveToLocalCart, router,
  });

  const { handleAddToCart } = useAddToCart({
    productPurchaseState, sv, pd, saveToLocalCart, selectedVariant, productDetails,
    selectedGiftId, selectedTekzoCare,
  });

  const { handleAddToCompare, handleVariantClick } = useProductOptionActions({
    setSelectedVariant, pd, productDetails, setActiveIndex, addToCompare, setCompareAdded,
    router,
  });

  const { handleWishlist } = useAddToWishlist({ productPurchaseState, sv, pd });

  const {
    isUpcoming, launchDate, isPreOrder, currentActiveColorId, hasCoupon, hasGifts,
    preOrderLabel, hasOffer, basePriceWithoutCare, baseFinalPrice,
  } = useProductPricing({ pd, activeIndex, sv, selectedTekzoCare });

  return {
    activeCompanySetting, activePolicies, pd, isUpcoming, launchDate, handleAddToCompare,
    compareAdded, sv, selectedVariant, quantity, setQuantity, selectedTekzoCare,
    isPreOrder, variantContainerRef, availableVariants, currentActiveColorId,
    handleVariantClick, hasCoupon, hasGifts, setSelectedGiftId, isStockOut, handleBuyNow,
    buyingNow, preOrderLabel, handleAddToCart, addingToCart, isAdded, hasOffer,
    basePriceWithoutCare, baseFinalPrice, gallery, mainImageLoaded, mainImageRef,
    mainImageSrc, mainSlide, setMainImageLoaded, gallerySlides, activeIndex,
    setActiveIndex, variantContainerDesktopRef, handleWishlist, wishlistAdding,
    wishlistAdded, setSelectedTekzoCare, activePillTab, setActivePillTab, handleIncrement,
    handleDecrement, selectedGiftId,
  };
}
