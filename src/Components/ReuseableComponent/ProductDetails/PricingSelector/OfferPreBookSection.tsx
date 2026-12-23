import { CardWrapper } from "@/Components/ReuseableComponent/ProductDetails/PricingSelector/CardWrapper";
import { CircleSlash, Tag } from "lucide-react";

interface OfferPreBookSectionProps {
  selectedOption: "prebook" | "offer" | "regular";
  hasOffer: boolean;
  offerPrice: string | number;
  hasCare: boolean;
  discountPercent: number;
  actualCareAmount: unknown;
}

export default function OfferPreBookSection({
  selectedOption,
  hasOffer,
  offerPrice,
  hasCare,
  discountPercent,
  actualCareAmount,
}: OfferPreBookSectionProps) {
  return (
    <CardWrapper active={selectedOption === "offer"} disabled={!hasOffer}>
      <div className="w-5 h-5 2xl:w-6 2xl:h-6 shrink-0 flex items-center justify-center">
        {!hasOffer ? <CircleSlash className="w-4 h-4 2xl:w-5 2xl:h-5 text-gray-400 stroke-[2.2]" /> : <Tag className="w-4 h-4 2xl:w-5 2xl:h-5 stroke-[2.2]" />}
      </div>
      <div className="flex flex-col">
        {!hasOffer ? (
          <>
            <span className="text-xs whitespace-nowrap 2xl:text-base font-semibold text-gray-700">No Offer</span>
            <span className="text-[10px] text-gray-400 leading-tight">Regular Price Only</span>
          </>
        ) : (
          <>
            <span className="text-xs whitespace-nowrap 2xl:text-base font-semibold text-gray-700">Offer Price: {offerPrice}৳</span>
            <span className="text-[10px] text-green-600 leading-tight truncate">
              {hasCare
                ? discountPercent > 0
                  ? `Save ${discountPercent}% • Care: +${String(actualCareAmount)}৳`
                  : `Includes Care: +${String(actualCareAmount)}৳`
                : discountPercent > 0
                  ? `Save ${discountPercent}%`
                  : "Special Offer"}
            </span>
          </>
        )}
      </div>
    </CardWrapper>
  );
}
