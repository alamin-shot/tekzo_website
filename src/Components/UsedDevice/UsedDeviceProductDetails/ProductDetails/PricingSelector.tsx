import ShippingDetailsUsed from "./ShippingDetailsUsed";
import type { UsedPricingSelectorProps } from "@/types/props/product";
import { addJs, greaterJs, rec } from "@/lib/json";
import DiscountAmountCard from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/PricingSelector/DiscountAmountCard";
import RegularPriceCard from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/PricingSelector/RegularPriceCard";
import OfferPriceCard from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/PricingSelector/OfferPriceCard";

const PricingSelector = ({
  productDetails,
  selectedVariant,
  quantity,
  setQuantity,
  selectedCare,
}: UsedPricingSelectorProps) => {
  const sv = rec(selectedVariant);
  const pd = rec(productDetails);
  const care = rec(selectedCare);
  const basePriceWithoutCare =
    sv?.regular_price || pd?.regular_price || 0;
  const baseFinalPrice =
    sv?.final_price ||
    pd?.final_price ||
    basePriceWithoutCare;
  const discountAmount =
    sv?.discount_amount ||
    pd?.discount_amount ||
    (greaterJs(basePriceWithoutCare, baseFinalPrice)
      ? Number(basePriceWithoutCare) - Number(baseFinalPrice)
      : 0);

  const hasCare = Boolean(care?.care_id);
  const actualCareAmount = hasCare ? care?.amount || 0 : 0;

  const hasOffer =
    Number(basePriceWithoutCare) > 0 &&
    basePriceWithoutCare !== baseFinalPrice &&
    Number(baseFinalPrice) > 0;

  const offerPrice = addJs(baseFinalPrice, actualCareAmount);
  const regularPrice = addJs(basePriceWithoutCare, actualCareAmount);

  const currentPrice = hasOffer ? offerPrice : regularPrice;
  const isEmiAvailable = Number(currentPrice) >= 5000;

  const selectedOption = hasOffer ? "offer" : "regular";

  const discountPercent =
    Number(basePriceWithoutCare) > 0
      ? Math.round(
          ((Number(basePriceWithoutCare) - Number(baseFinalPrice)) / Number(basePriceWithoutCare)) * 100
        )
      : 0;

  return (
    <div className="grid grid-cols-2 gap-3 lg:gap-4 pb-1 lg:pb-0">
      {/* Offer Price Card */}
      <OfferPriceCard
        selectedOption={selectedOption}
        hasOffer={hasOffer}
        offerPrice={offerPrice}
        hasCare={hasCare}
        discountPercent={discountPercent}
        actualCareAmount={actualCareAmount}
      />

      {/* Regular Price Card */}
      <RegularPriceCard
        selectedOption={selectedOption}
        hasOffer={hasOffer}
        regularPrice={regularPrice}
        hasCare={hasCare}
        actualCareAmount={actualCareAmount}
        isEmiAvailable={isEmiAvailable}
      />

      {/* Discount Amount Card */}
      <DiscountAmountCard discountAmount={discountAmount} />

      {/* Shipping Details Component - Took perfect 50% width */}
      <div className="col-span-2 lg:col-auto hidden lg:block">
        <ShippingDetailsUsed />
      </div>
    </div>
  );
};

export default PricingSelector;
