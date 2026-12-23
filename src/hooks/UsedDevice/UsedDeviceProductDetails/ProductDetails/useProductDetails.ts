import { useProductDetailsState } from "@/hooks/UsedDevice/UsedDeviceProductDetails/ProductDetails/useProductDetailsState";
import { useProductDetailsEffects } from "@/hooks/UsedDevice/UsedDeviceProductDetails/ProductDetails/useProductDetailsEffects";
import { useProductDetailsSaveToLocalCart } from "@/hooks/UsedDevice/UsedDeviceProductDetails/ProductDetails/useProductDetailsSaveToLocalCart";
import { useProductDetailsAddToCart } from "@/hooks/UsedDevice/UsedDeviceProductDetails/ProductDetails/useProductDetailsAddToCart";

interface UseProductDetailsParams {
  productDetails: unknown;
}

export function useProductDetails({ productDetails }: UseProductDetailsParams) {
  const { pd, sv, setSelectedVariant, selectedVariant, getImagesArray } = useProductDetailsState({ productDetails });
  const productDetailsEffects = useProductDetailsEffects({ productDetails, pd, sv, setSelectedVariant, selectedVariant });
  const {
    variantContainerRef, selectedGift, selectedCare, buyingNow, quantity, addingToCart,
    isAdded, setQuantity, handleGiftSelect, setIsImageModalOpen, setActiveIndex,
    loadedImages, setLoadedImages, activeIndex, careVariant, handleCareSelect,
    isImageModalOpen,
  } = productDetailsEffects;

  const { saveToLocalCart } = useProductDetailsSaveToLocalCart({ selectedVariant, variantContainerRef, pd, selectedGift, selectedCare });

  const { handleBuyNow, handleAddToCart } = useProductDetailsAddToCart({ productDetailsEffects, pd, selectedGift, selectedCare, saveToLocalCart });

  return {
    selectedVariant, pd, quantity, setQuantity, selectedCare, sv, handleGiftSelect,
    handleBuyNow, buyingNow, handleAddToCart, addingToCart, isAdded, setIsImageModalOpen,
    setActiveIndex, getImagesArray, loadedImages, setLoadedImages, activeIndex,
    careVariant, handleCareSelect, isImageModalOpen,
  };
}
