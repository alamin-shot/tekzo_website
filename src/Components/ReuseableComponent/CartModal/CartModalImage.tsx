import Image from "next/image";
import { MEDIA_URL_PREFIXES } from "@/utils/variantImages";
import { includesStrict } from "@/Components/ReuseableComponent/CartModal/cartModal.helpers";
import { str } from "@/lib/render";
import CartModalActions from "@/Components/ReuseableComponent/CartModal/CartModalActions";

interface CartModalImageProps {
  selectedImage: unknown;
  name: unknown;
  handleBuyNow: () => Promise<void>;
  isOutOfStock: boolean;
  handleAddToCart: () => Promise<void>;
  addingToCart: boolean;
  isAdded: boolean;
  handleViewProduct: () => void;
}

export default function CartModalImage({
  selectedImage,
  name,
  handleBuyNow,
  isOutOfStock,
  handleAddToCart,
  addingToCart,
  isAdded,
  handleViewProduct,
}: CartModalImageProps) {
  return (
    <div className="md:col-span-3 flex flex-col items-center gap-5">
      <div className="relative w-full h-48 sm:h-56 md:h-72 mt-6 lg:mt-0">
        <Image
          src={
            MEDIA_URL_PREFIXES.some((prefix) => includesStrict(selectedImage, prefix))
              ? str(selectedImage) ?? ""
              : "/placeholder.jpg"
          }
          alt={str(name) ?? ""}
          fill sizes="(max-width: 1023px) 90vw, 400px"
          className="object-contain"
        />
      </div>
      <CartModalActions
        handleBuyNow={handleBuyNow}
        isOutOfStock={isOutOfStock}
        handleAddToCart={handleAddToCart}
        addingToCart={addingToCart}
        isAdded={isAdded}
        handleViewProduct={handleViewProduct}
      />
    </div>
  );
}
