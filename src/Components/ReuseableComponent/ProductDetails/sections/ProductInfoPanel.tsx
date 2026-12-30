import { nodeOf } from "@/lib/render";
import NotifyOnWhatsApp from "@/Components/ReuseableComponent/NotifyOnWhatsApp";
import { isSoldOut } from "@/helpers/ReuseableComponent/ProductDetails/priceRows.helpers";
import ProductQuickInfo from "@/Components/ReuseableComponent/ProductDetails/sections/ProductQuickInfo";
import PricingSelector from "@/Components/ReuseableComponent/ProductDetails/PricingSelector";
import ProductBenefits from "@/Components/ReuseableComponent/ProductDetails/ProductBenefits";
import VariantListMobile from "@/Components/ReuseableComponent/ProductDetails/sections/VariantListMobile";
import Coupon from "@/Components/ReuseableComponent/ProductDetails/Coupon";
import GiftForUser from "@/Components/ReuseableComponent/ProductDetails/Gift/GiftForUser";
import PurchaseButtonsDesktop from "@/Components/ReuseableComponent/ProductDetails/sections/PurchaseButtonsDesktop";
import ShareDetails from "@/Components/ReuseableComponent/ProductDetails/ShareDetails";
import type { useProductDetails } from "@/hooks/ReuseableComponent/ProductDetails/useProductDetails";

interface ProductInfoPanelProps {
  productDetailsState: ReturnType<typeof useProductDetails>;
  launchDate: string | null;
  productDetails: {};
  supportPhone: unknown;
}

export default function ProductInfoPanel({
  productDetailsState,
  launchDate,
  productDetails,
  supportPhone,
}: ProductInfoPanelProps) {
  const {
    pd, isUpcoming, selectedVariant, quantity, setQuantity, selectedTekzoCare, isPreOrder,
    sv, variantContainerRef, availableVariants, currentActiveColorId, handleVariantClick,
    hasCoupon, hasGifts, setSelectedGiftId, activeCompanySetting,
  } = productDetailsState;

  return (
    <div className=" bg-dark px-4 lg:px-8  space-y-3 lg:space-y-4 order-2 lg:order-1 my-rounded-b">
      <h1 className="text-3xl text-gray-800">{nodeOf(pd?.product_name)}</h1>
      <p className="text-sm text-gray-500 leading-relaxed">{nodeOf(pd?.headline)}</p>
      {isUpcoming && (
        <p className="text-sm font-semibold text-blue-600">
          Upcoming{launchDate ? ` · Expected launch: ${launchDate}` : ""}
        </p>
      )}
      <ProductQuickInfo productDetailsState={productDetailsState} />
      <PricingSelector
        selectedVariant={selectedVariant}
        quantity={quantity}
        setQuantity={setQuantity}
        careAmount={selectedTekzoCare?.amount || 0}
        hasCare={Boolean(selectedTekzoCare?.care_id)}
        isPreOrder={isPreOrder}
        bookingAmount={pd?.booking_amount || 0}
        isUpcoming={isUpcoming}
      />

      {/* Benefits Row (Purchase Points, Booking Money, EMI Details) - Moved to left side after PricingSelector */}
      <ProductBenefits productDetails={productDetails} product={selectedVariant} />
      {/* variant for small screen */}
      <VariantListMobile
        sv={sv}
        variantContainerRef={variantContainerRef}
        availableVariants={availableVariants}
        currentActiveColorId={currentActiveColorId}
        handleVariantClick={handleVariantClick}
      />

      {/* Discount Section - Mobile only (hidden if no coupon and no gifts) */}
      {(hasCoupon || hasGifts) && (
        <div className="lg:hidden space-y-3">
          {hasCoupon && <Coupon productDetails={productDetails} />}
          {hasGifts && <GiftForUser productDetails={productDetails} onGiftSelect={setSelectedGiftId} />}
        </div>
      )}

      {/* Action Buttons - Desktop */}
      <PurchaseButtonsDesktop
        productDetailsState={productDetailsState}
        productDetails={productDetails}
      />

      {isSoldOut(pd) ? <NotifyOnWhatsApp companySetting={activeCompanySetting} productName={String(pd?.product_name ?? "")} /> : null}

      {/* Share Details - Large screen only (after Buy Now) */}
      <div className="hidden lg:block pt-1">
        <ShareDetails selectedVariant={selectedVariant} quantity={quantity} supportPhone={supportPhone} />
      </div>
    </div>
  );
}
