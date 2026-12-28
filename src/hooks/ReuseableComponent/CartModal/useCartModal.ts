import { useCartModalState } from "@/hooks/ReuseableComponent/CartModal/useCartModalState";
import { useCartModalEffects } from "@/hooks/ReuseableComponent/CartModal/useCartModalEffects";
import { useCartModalProductLoader } from "@/hooks/ReuseableComponent/CartModal/useCartModalProductLoader";
import { useCartModalSelection } from "@/hooks/ReuseableComponent/CartModal/useCartModalSelection";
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
  const { productData, mounted } = cartModalState;
  useCartModalEffects({ cartModalState, isModalOpen, setIsModalOpen });

  useCartModalProductLoader({ cartModalState, isModalOpen });

  const { handleSelectColor, handleSelectVariant, handleQuantity } = useCartModalSelection({ cartModalState });

  const { handleBuyNow, handleAddToCart } = useCartModalAddToCart({ cartModalState, setIsModalOpen });

  const { selectedImage, isOutOfStock, handleViewProduct } = useCartModalViewProduct({ cartModalState, productData, setIsModalOpen, image });

  return {
    mounted, cartModalState, isModalOpen, setIsModalOpen, selectedImage, name, handleBuyNow,
    isOutOfStock, handleAddToCart, handleViewProduct, currentPrice, handleSelectColor,
    handleSelectVariant, handleQuantity,
  };
}
