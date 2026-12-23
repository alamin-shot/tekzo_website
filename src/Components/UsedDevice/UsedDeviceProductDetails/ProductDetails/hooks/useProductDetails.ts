import { useProductDetailsState } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/hooks/useProductDetailsState";
import { useProductDetailsEffects } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/hooks/useProductDetailsEffects";
import { useProductDetailsSaveToLocalCart } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/hooks/useProductDetailsSaveToLocalCart";
import { useProductDetailsAddToCart } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/hooks/useProductDetailsAddToCart";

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
