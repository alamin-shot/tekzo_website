import { CardWrapper } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/PricingSelector/CardWrapper";
import { ReceiptText } from "lucide-react";
import { localeOpt } from "@/lib/json";

interface RegularPriceCardProps {
  selectedOption: "offer" | "regular";
  hasOffer: boolean;
  regularPrice: string | number;
  hasCare: boolean;
  actualCareAmount: {};
  isEmiAvailable: boolean;
}

export default function RegularPriceCard({
  selectedOption,
  hasOffer,
  regularPrice,
  hasCare,
  actualCareAmount,
  isEmiAvailable,
}: RegularPriceCardProps) {
  return (
    <CardWrapper active={selectedOption === "regular"} disabled={hasOffer}>
      <div className="w-5 h-5 2xl:w-6 2xl:h-6 shrink-0 flex items-center justify-center">
        <ReceiptText
          className={`w-4 h-4 2xl:w-5 2xl:h-5 stroke-[2.2] ${hasOffer ? "text-gray-400" : ""}`}
        />
      </div>
      <div className="flex flex-col">
        <span
          className={`text-xs whitespace-nowrap 2xl:text-base font-semibold ${hasOffer ? "text-gray-600" : ""}`}
        >
          Regular Price:{" "}
          <span
            className={
              hasOffer ? "line-through text-gray-500 font-normal ml-0.5" : ""
            }
          >
            {localeOpt(regularPrice)}৳
          </span>
        </span>
        {hasCare ? (
          <span
            className={`text-[10px] leading-tight truncate ${hasOffer ? "text-gray-400" : "text-white/90"}`}
          >
            Includes Care: +{localeOpt(actualCareAmount)}৳
          </span>
        ) : (
          <span
            className={`text-[10px] leading-tight truncate ${hasOffer ? "text-gray-400" : "text-white/90"}`}
          >
            {isEmiAvailable ? "Cash/Card/EMI" : "Cash/Card"}
          </span>
        )}
      </div>
    </CardWrapper>
  );
}
