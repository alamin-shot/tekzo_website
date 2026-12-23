import type { PricingSelectorProps } from "@/types/props/product";
import { addJs, rec } from "@/lib/json";
import OfferPreBookPanel from "@/Components/ReuseableComponent/ProductDetails/PricingSelector/OfferPreBookPanel";
import Card3Section from "@/Components/ReuseableComponent/ProductDetails/PricingSelector/Card3Section";
import RegularPriceCard from "@/Components/ReuseableComponent/ProductDetails/PricingSelector/RegularPriceCard";
import Card4Section from "@/Components/ReuseableComponent/ProductDetails/PricingSelector/Card4Section";
import OfferPreBookSection from "@/Components/ReuseableComponent/ProductDetails/PricingSelector/OfferPreBookSection";

const PricingSelector = ({ selectedVariant, quantity, setQuantity, careAmount = 0, hasCare = false, isPreOrder: isPreOrderProp = false, bookingAmount = 0, isUpcoming = false }: PricingSelectorProps) => {
  const variant = rec(selectedVariant);
  const isPreOrder = isPreOrderProp || Boolean(variant?.is_prebook);

  const increment = () => setQuantity((prev) => prev + 1);
  const decrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  // Base prices without care
  // Raw API prices. `+` goes through addJs (JS `+`: a string price concatenates, as before);
  // `>`, `>=`, `-`, `/` convert to numbers, as Number() does.
  const basePriceWithoutCare = variant?.regular_price || 0;
  const baseFinalPrice = variant?.final_price || variant?.regular_price || 0;

  // Tekzo care plan price (fixed amount, not percentage)
  const actualCareAmount = hasCare ? careAmount : 0;

  // Regular price: stays the same (regular_price only)
  const regularPrice = basePriceWithoutCare;

  // Offer price: add care plan price to the final/offer price
  const offerPrice = addJs(baseFinalPrice, actualCareAmount);

  // Determine if there's an offer available
  // Coming soon products have no discount: the price is the expected price.
  const hasOffer = !isUpcoming && Number(basePriceWithoutCare) > 0 && basePriceWithoutCare !== baseFinalPrice && Number(baseFinalPrice) > 0;

  const currentPrice = hasOffer ? offerPrice : regularPrice;
  const isEmiAvailable = Number(currentPrice) >= 5000;

  // Automatically select best option
  const selectedOption = isPreOrder ? "prebook" : hasOffer ? "offer" : "regular";

  // Calculate discount percentage
  const discountPercent = Number(basePriceWithoutCare) > 0 ? Math.round(((Number(basePriceWithoutCare) - Number(baseFinalPrice)) / Number(basePriceWithoutCare)) * 100) : 0;

  return (
    <div className="grid grid-cols-2 gap-3 lg:gap-4 pb-1 lg:pb-0">
      {/* Offer / Pre-Book Price Card */}
      {isPreOrder ? (
        <OfferPreBookPanel bookingAmount={bookingAmount} />
      ) : (
        <OfferPreBookSection
          selectedOption={selectedOption}
          hasOffer={hasOffer}
          offerPrice={offerPrice}
          hasCare={hasCare}
          discountPercent={discountPercent}
          actualCareAmount={actualCareAmount}
        />
      )}

      {/* Regular Price Card - blurred & disabled for pre-orders */}
      <RegularPriceCard
        isPreOrder={isPreOrder}
        selectedOption={selectedOption}
        isUpcoming={isUpcoming}
        hasOffer={hasOffer}
        regularPrice={regularPrice}
        actualCareAmount={actualCareAmount}
        hasCare={hasCare}
        isEmiAvailable={isEmiAvailable}
      />

      {/* Card 3: Discount Amount Card (hidden for coming soon products: no discount) */}
      {!isUpcoming && (
      <Card3Section isPreOrder={isPreOrder} variant={variant} />
      )}

      {/* Card 4: Quantity Selector Card */}
      <Card4Section
        isUpcoming={isUpcoming}
        decrement={decrement}
        quantity={quantity}
        increment={increment}
      />
    </div>
  );
};

export default PricingSelector;
