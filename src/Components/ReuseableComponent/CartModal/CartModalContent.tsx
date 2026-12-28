import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { str } from "@/lib/render";
import CartModalSkeleton from "@/Components/ReuseableComponent/CartModal/CartModalSkeleton";
import CartModalBody from "@/Components/ReuseableComponent/CartModal/CartModalBody";
import type { useCartModalViewProduct } from "@/hooks/ReuseableComponent/CartModal/useCartModalViewProduct";
import type { useCartModalAddToCart } from "@/hooks/ReuseableComponent/CartModal/useCartModalAddToCart";
import type { useCartModalSelection } from "@/hooks/ReuseableComponent/CartModal/useCartModalSelection";
import type { useCartModalState } from "@/hooks/ReuseableComponent/CartModal/useCartModalState";

type CartModalContentProps = Pick<
  ReturnType<typeof useCartModalViewProduct>,
  | "selectedImage" | "isOutOfStock" | "handleViewProduct"
> & Pick<
  ReturnType<typeof useCartModalAddToCart>,
  | "handleBuyNow" | "handleAddToCart"
> & Pick<
  ReturnType<typeof useCartModalSelection>,
  | "handleSelectColor" | "handleSelectVariant" | "handleQuantity"
> & {
  cartModalState: ReturnType<typeof useCartModalState>;
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
  name: unknown;
  currentPrice: unknown;
};

export default function CartModalContent({
  cartModalState, isModalOpen, setIsModalOpen, selectedImage, name, handleBuyNow,
  isOutOfStock, handleAddToCart, handleViewProduct, currentPrice, handleSelectColor,
  handleSelectVariant, handleQuantity,
}: CartModalContentProps) {
  const {
    loading, addingToCart, isAdded, pdx, sv, colors, selectedColorId, variantOptions,
    quantity, cartError, dialogRef,
  } = cartModalState;

  return (
    <AnimatePresence>
      {isModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[3100] flex items-start md:items-center justify-center p-3 md:p-6 bg-black/40 backdrop-blur-sm overflow-y-auto"
          onClick={() => setIsModalOpen(false)}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={str(pdx?.product_name || name) || "Choose options"}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-5xl bg-[#f0f1f5] rounded-3xl md:rounded-[45px] p-4 sm:p-6 md:p-12 shadow-2xl max-h-[calc(100dvh-1.5rem)] md:max-h-[calc(100dvh-3rem)] lg:max-h-[90vh] overflow-y-auto overscroll-contain scrollbar-hide outline-none"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setIsModalOpen(false)}
              className="absolute right-4 top-4 md:right-8 md:top-8 z-10 text-gray-400 hover:text-black transition-colors"
            >
              <X size={26} />
            </button>

            {loading ? (
              <CartModalSkeleton />
            ) : (
              <CartModalBody
                selectedImage={selectedImage}
                name={name}
                handleBuyNow={handleBuyNow}
                isOutOfStock={isOutOfStock}
                handleAddToCart={handleAddToCart}
                addingToCart={addingToCart}
                isAdded={isAdded}
                handleViewProduct={handleViewProduct}
                pdx={pdx}
                sv={sv}
                currentPrice={currentPrice}
                colors={colors}
                handleSelectColor={handleSelectColor}
                selectedColorId={selectedColorId}
                variantOptions={variantOptions}
                handleSelectVariant={handleSelectVariant}
                handleQuantity={handleQuantity}
                quantity={quantity}
                cartError={cartError}
              />
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
