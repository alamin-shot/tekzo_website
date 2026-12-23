import { useCartModalState } from "@/Components/ReuseableComponent/CartModal/hooks/useCartModalState";
import { useCartModalEffects } from "@/Components/ReuseableComponent/CartModal/hooks/useCartModalEffects";
import { useCartModalProductLoader } from "@/Components/ReuseableComponent/CartModal/hooks/useCartModalProductLoader";
import { useCartModalSaveGuestCartItem } from "@/Components/ReuseableComponent/CartModal/hooks/useCartModalSaveGuestCartItem";
import { useCartModalAddToCart } from "@/Components/ReuseableComponent/CartModal/hooks/useCartModalAddToCart";
import { useCartModalViewProduct } from "@/Components/ReuseableComponent/CartModal/hooks/useCartModalViewProduct";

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
