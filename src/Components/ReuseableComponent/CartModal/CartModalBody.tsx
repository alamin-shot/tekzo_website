import { motion } from "framer-motion";
import CartModalImage from "@/Components/ReuseableComponent/CartModal/CartModalImage";
import CartModalDetails from "@/Components/ReuseableComponent/CartModal/CartModalDetails";
import SelectedColorPreview from "@/Components/ReuseableComponent/CartModal/SelectedColorPreview";
import MobileCartActions from "@/Components/ReuseableComponent/CartModal/MobileCartActions";
import type { JsonRecord } from "@/types/json";
import type { CartColorOption } from "@/types/props/product";

interface CartModalBodyProps {
  selectedImage: unknown;
  name: unknown;
  handleBuyNow: () => Promise<void>;
  isOutOfStock: boolean;
  handleAddToCart: () => Promise<void>;
  addingToCart: boolean;
  isAdded: boolean;
  handleViewProduct: () => void;
  pdx: JsonRecord | undefined;
  sv: JsonRecord | undefined;
  currentPrice: unknown;
  colors: CartColorOption[];
  handleSelectColor: (colorId: unknown) => void;
  selectedColorId: unknown;
  variantOptions: unknown[];
  handleSelectVariant: (variantId: string) => void;
  handleQuantity: (direction: "down" | "up") => void;
  quantity: number;
  cartError: string;
}

export default function CartModalBody({
  selectedImage, name, handleBuyNow, isOutOfStock, handleAddToCart, addingToCart, isAdded,
  handleViewProduct, pdx, sv, currentPrice, colors, handleSelectColor, selectedColorId,
  variantOptions, handleSelectVariant, handleQuantity, quantity, cartError,
}: CartModalBodyProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8"
    >
      {/* Left: Action Buttons & Large Image */}
      <CartModalImage
        selectedImage={selectedImage}
        name={name}
        handleBuyNow={handleBuyNow}
        isOutOfStock={isOutOfStock}
        handleAddToCart={handleAddToCart}
        addingToCart={addingToCart}
        isAdded={isAdded}
        handleViewProduct={handleViewProduct}
      />

      {/* Center: Details & Selection */}
      <CartModalDetails
        pdx={pdx}
        name={name}
        sv={sv}
        currentPrice={currentPrice}
        colors={colors}
        handleSelectColor={handleSelectColor}
        selectedColorId={selectedColorId}
        variantOptions={variantOptions}
        handleSelectVariant={handleSelectVariant}
        handleQuantity={handleQuantity}
        isOutOfStock={isOutOfStock}
        quantity={quantity}
      />

      {/* Right: Small Info */}
      <SelectedColorPreview
        isOutOfStock={isOutOfStock}
        colors={colors}
        selectedColorId={selectedColorId}
        selectedImage={selectedImage}
      />
      {cartError ? <p role="alert" className="md:col-span-12 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{cartError}</p> : null}
      {/* sm devices: View Product scrolls with the content; the two buy actions are pinned below it */}
      <button
        onClick={handleViewProduct}
        className="lg:hidden block w-full text-center py-2.5 text-sm bg-white rounded-xl cursor-pointer"
      >
        View Product
      </button>
      {/* action buttons for sm devices: pinned to the bottom of the scrolling popup so they never need scrolling to.
          The negative bottom offset matches the popup's padding, so the bar sits flush with its bottom edge. */}
      <MobileCartActions
        handleBuyNow={handleBuyNow}
        isOutOfStock={isOutOfStock}
        handleAddToCart={handleAddToCart}
        addingToCart={addingToCart}
        isAdded={isAdded}
      />
    </motion.div>
  );
}
