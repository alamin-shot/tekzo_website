import ViewersShippingDesktop from "@/Components/ReuseableComponent/ProductDetails/sections/ViewersShippingDesktop";
import VariantListDesktop from "@/Components/ReuseableComponent/ProductDetails/sections/VariantListDesktop";
import WishlistButtonMobile from "@/Components/ReuseableComponent/ProductDetails/sections/WishlistButtonMobile";
import KeyFeaturesMobile from "@/Components/ReuseableComponent/ProductDetails/sections/KeyFeaturesMobile";
import ViewersShippingMobile from "@/Components/ReuseableComponent/ProductDetails/sections/ViewersShippingMobile";
import TekzoCareCard from "@/Components/ReuseableComponent/ProductDetails/TekzoCare/TekzoCareCard";
import ProductRatingReviewsCards from "@/Components/ReuseableComponent/ProductDetails/ProductRatingReviewsCards";
import PurchaseButtonsMobile from "@/Components/ReuseableComponent/ProductDetails/sections/PurchaseButtonsMobile";
import ShareDetails from "@/Components/ReuseableComponent/ProductDetails/ShareDetails";
import type { useProductDetails } from "@/Components/ReuseableComponent/ProductDetails/hooks/useProductDetails";

interface ProductOptionsPanelProps {
  productDetailsState: ReturnType<typeof useProductDetails>;
  productDetails: {};
  supportPhone: unknown;
}

export default function ProductOptionsPanel({ productDetailsState, productDetails, supportPhone }: ProductOptionsPanelProps) {
  const {
    pd, sv, variantContainerDesktopRef, availableVariants, currentActiveColorId,
    handleVariantClick, handleWishlist, wishlistAdding, wishlistAdded, selectedVariant,
    selectedTekzoCare, setSelectedTekzoCare, quantity,
  } = productDetailsState;

  return (
    <div className="order-3 flex flex-col gap-3 pt-4 lg:pt-0 px-4 lg:px-8 lg:bg-dark rounded-br-[40px]">
      {/* shipping and view count */}
      <ViewersShippingDesktop pd={pd} />
      {/* variants for desktop */}
      <VariantListDesktop
        sv={sv}
        variantContainerDesktopRef={variantContainerDesktopRef}
        availableVariants={availableVariants}
        currentActiveColorId={currentActiveColorId}
        handleVariantClick={handleVariantClick}
      />
      <WishlistButtonMobile
        handleWishlist={handleWishlist}
        wishlistAdding={wishlistAdding}
        wishlistAdded={wishlistAdded}
      />
      <KeyFeaturesMobile pd={pd} />
      <div className="space-y-2 lg:space-y-3">
        {/* shipping and view count */}
        <ViewersShippingMobile pd={pd} />
        <TekzoCareCard careData={pd?.cares} selectedVariant={selectedVariant} selectedCare={selectedTekzoCare} onCareSelect={setSelectedTekzoCare}></TekzoCareCard>
        {/* Exchange and Rating Cards */}
        <ProductRatingReviewsCards productDetails={productDetails} />
        {/* buy now button - Mobile */}
        <PurchaseButtonsMobile
          productDetailsState={productDetailsState}
          productDetails={productDetails}
        />

        {/* Share Details - Mobile (after Buy Now & Add to Bag) */}
        <div className="lg:hidden pt-1">
          <ShareDetails selectedVariant={selectedVariant} quantity={quantity} supportPhone={supportPhone} />
        </div>
      </div>
    </div>
  );
}
