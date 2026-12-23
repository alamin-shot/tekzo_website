import { useCartModalState } from "@/hooks/ReuseableComponent/CartModal/useCartModalState";
import { useCartModalEffects } from "@/hooks/ReuseableComponent/CartModal/useCartModalEffects";
import { useCartModalProductLoader } from "@/hooks/ReuseableComponent/CartModal/useCartModalProductLoader";
import { useCartModalSaveGuestCartItem } from "@/hooks/ReuseableComponent/CartModal/useCartModalSaveGuestCartItem";
import { useCartModalAddToCart } from "@/hooks/ReuseableComponent/CartModal/useCartModalAddToCart";
import { useCartModalViewProduct } from "@/hooks/ReuseableComponent/CartModal/useCartModalViewProduct";

interface UseCartModalParams {
  slug: unknown;
  name: unknown;
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
  image: unknown;
  currentPrice: unknown;
}

export function useCartModal({ slug, name, isModalOpen, setIsModalOpen, image, currentPrice }: UseCartModalParams) {
  const cartModalState = useCartModalState({ slug, name });
  const { productData, selectedVariant, sv, mounted } = cartModalState;
  useCartModalEffects({ cartModalState, isModalOpen });

  useCartModalProductLoader({ cartModalState, isModalOpen });

  const { saveGuestCartItem, handleSelectColor, handleSelectVariant, handleQuantity } = useCartModalSaveGuestCartItem({ cartModalState });

  const { handleBuyNow, handleAddToCart } = useCartModalAddToCart({ cartModalState, selectedVariant, saveGuestCartItem, sv, setIsModalOpen });

  const { selectedImage, isOutOfStock, handleViewProduct } = useCartModalViewProduct({ cartModalState, productData, setIsModalOpen, image });

  return {
    mounted, cartModalState, isModalOpen, setIsModalOpen, selectedImage, name, handleBuyNow,
    isOutOfStock, handleAddToCart, handleViewProduct, currentPrice, handleSelectColor,
    handleSelectVariant, handleQuantity,
  };
}
