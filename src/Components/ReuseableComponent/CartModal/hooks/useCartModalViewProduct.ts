import { fieldsOf, rec } from "@/lib/json";
import {
  findOpt,
  attrIdOf,
} from "@/Components/ReuseableComponent/CartModal/cartModal.helpers";
import type { useCartModalState } from "@/Components/ReuseableComponent/CartModal/hooks/useCartModalState";

interface UseCartModalViewProductParams {
  cartModalState: ReturnType<typeof useCartModalState>;
  productData: unknown;
  setIsModalOpen: (open: boolean) => void;
  image: unknown;
}

export function useCartModalViewProduct({ cartModalState, productData, setIsModalOpen, image }: UseCartModalViewProductParams) {
  const { router, pdx, selectedColorId, selectedVariant, sv } = cartModalState;

  const handleViewProduct = () => {
    if (productData) {
      setIsModalOpen(false);
      router.push(`/product/${String(fieldsOf(productData).slug)}`);
    }
  };

  const selectedImage =
    rec(findOpt(pdx?.images, (img) => attrIdOf(img) === selectedColorId))
      ?.image_path || image;
  const isOutOfStock =
    !selectedVariant ||
    (sv?.stock !== true && sv?.stock !== 1);

  return { selectedImage, isOutOfStock, handleViewProduct };
}
