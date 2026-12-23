import PriceBadge from "@/Components/ReuseableComponent/ProductDetails/sections/PriceBadge";
import ProductTypeBadges from "@/Components/ReuseableComponent/ProductDetails/sections/ProductTypeBadges";
import GalleryMainImage from "@/Components/ReuseableComponent/ProductDetails/sections/GalleryMainImage";
import ColorThumbnails from "@/Components/ReuseableComponent/ProductDetails/sections/ColorThumbnails";
import type { useProductDetails } from "@/Components/ReuseableComponent/ProductDetails/hooks/useProductDetails";

interface ProductGalleryPanelProps {
  productDetailsState: ReturnType<typeof useProductDetails>;
  productDetails: {};
}

export default function ProductGalleryPanel({ productDetailsState, productDetails }: ProductGalleryPanelProps) {
  const { pd, activeIndex, setActiveIndex } = productDetailsState;

  return (
    <div className="relative overflow-hidden bg-dark  flex flex-col items-center justify-center order-1 lg:order-2 ">
      {/* price bar badge */}
      <PriceBadge productDetailsState={productDetailsState} />

      {/* warranty badge */}
      <ProductTypeBadges pd={pd} />
      <GalleryMainImage
        productDetailsState={productDetailsState}
        productDetails={productDetails}
      />
      <ColorThumbnails
        pd={pd}
        activeIndex={activeIndex}
        setActiveIndex={setActiveIndex}
      />
    </div>
  );
}
