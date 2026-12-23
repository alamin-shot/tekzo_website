import { CardWrapper } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/PricingSelector/CardWrapper";
import { CircleSlash, Tag } from "lucide-react";
import { localeOpt } from "@/lib/json";

interface OfferPriceCardProps {
  selectedOption: "offer" | "regular";
  hasOffer: boolean;
  offerPrice: string | number;
  hasCare: boolean;
  discountPercent: number;
  actualCareAmount: {};
}

export default function OfferPriceCard({
  selectedOption,
  hasOffer,
  offerPrice,
  hasCare,
  discountPercent,
  actualCareAmount,
}: OfferPriceCardProps) {
  return (
    <CardWrapper active={selectedOption === "offer"} disabled={!hasOffer}>
      <div className="w-5 h-5 2xl:w-6 2xl:h-6 shrink-0 flex items-center justify-center">
        {!hasOffer ? (
          <CircleSlash className="w-4 h-4 2xl:w-5 2xl:h-5 text-gray-400 stroke-[2.2]" />
        ) : (
          <Tag className="w-4 h-4 2xl:w-5 2xl:h-5 stroke-[2.2]" />
        )}
      </div>
      <div className="flex flex-col">
        {!hasOffer ? (
          <>
            <span className="text-xs whitespace-nowrap 2xl:text-base font-semibold text-gray-700">
              No Offer
            </span>
            <span className="text-[10px] text-gray-400 leading-tight">
              Regular Price Only
            </span>
          </>
        ) : (
          <>
            <span className="text-xs whitespace-nowrap 2xl:text-base font-semibold">
              Offer Price: {localeOpt(offerPrice)}৳
            </span>
            <span className="text-[10px] text-white/90 leading-tight truncate">
              {hasCare
                ? discountPercent > 0
                  ? `Save ${discountPercent}% • Care: +${String(localeOpt(actualCareAmount))}৳`
                  : `Includes Care: +${String(localeOpt(actualCareAmount))}৳`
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
