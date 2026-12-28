import { nextPaint } from "@/helpers/nextPaint";
import { apiErrorMessage } from "@/lib/http/apiErrorMessage";
import { addVariantToCart } from "@/services/customer/addToCart.service";
import type { useCartModalState } from "@/hooks/ReuseableComponent/CartModal/useCartModalState";

interface UseCartModalAddToCartParams {
  cartModalState: ReturnType<typeof useCartModalState>;
  setIsModalOpen: (open: boolean) => void;
}

export function useCartModalAddToCart({ cartModalState, setIsModalOpen }: UseCartModalAddToCartParams) {
  const { addingToCart, isAdded, productData, selectedVariant, setAddingToCart, quantity, setIsAdded, setCartError, router } = cartModalState;

  /** Adds the chosen variant; on failure the dialog stays open and says why. */
  const add = async (): Promise<boolean> => {
    if (addingToCart || !productData || !selectedVariant) return false;
    setAddingToCart(true);
    setCartError("");
    try {
      await nextPaint();
      await addVariantToCart({ product: productData, variant: selectedVariant, quantity });
      return true;
    } catch (error) {
      console.error("CartModal add to cart error:", error);
      setCartError(apiErrorMessage(error, "We couldn't add this to your cart. Please try again."));
      return false;
    } finally {
      setAddingToCart(false);
    }
  };

  const handleAddToCart = async () => {
    if (isAdded || !(await add())) return;
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleBuyNow = async () => {
    if (!(await add())) return;
    setIsModalOpen(false);
    router.push("/checkout");
  };

  return { handleBuyNow, handleAddToCart };
}
