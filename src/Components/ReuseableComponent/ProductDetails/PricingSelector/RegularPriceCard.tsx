import { CardWrapper } from "@/Components/ReuseableComponent/ProductDetails/PricingSelector/CardWrapper";
import { ReceiptText } from "lucide-react";
import { addJs } from "@/lib/json";
import { nodeOf } from "@/lib/render";

interface RegularPriceCardProps {
  isPreOrder: boolean;
  selectedOption: "prebook" | "offer" | "regular";
  isUpcoming: boolean;
  hasOffer: boolean;
  regularPrice: {};
  actualCareAmount: unknown;
  hasCare: boolean;
  isEmiAvailable: boolean;
}

export default function RegularPriceCard({
  isPreOrder,
  selectedOption,
  isUpcoming,
  hasOffer,
  regularPrice,
  actualCareAmount,
  hasCare,
  isEmiAvailable,
}: RegularPriceCardProps) {
  return (
    <CardWrapper active={!isPreOrder && selectedOption === "regular"} disabled={isPreOrder && !isUpcoming} className={isPreOrder && !isUpcoming ? "blur-[3px] opacity-60 select-none pointer-events-none" : ""}>
      <div className="w-5 h-5 2xl:w-6 2xl:h-6 shrink-0 flex items-center justify-center">
        <ReceiptText className="w-4 h-4 2xl:w-5 2xl:h-5 stroke-[2.2]" />
      </div>
      <div className={`flex flex-col ${isPreOrder && !isUpcoming ? "blur-[3px] select-none" : ""}`}>
        <span className={`text-xs whitespace-nowrap 2xl:text-base font-semibold ${hasOffer && !isPreOrder ? "text-gray-700" : "text-gray-800"}`}>
          {isUpcoming ? "Price:" : "Regular Price:"}{" "}
          <span className={hasOffer && !isPreOrder ? "line-through text-gray-500 font-normal" : ""}>
            {addJs(regularPrice, actualCareAmount)}৳
          </span>
          {isUpcoming && <span className="expected-tag ml-1 text-[10px] 2xl:text-xs">Expected</span>}
        </span>
        {hasCare ? (
          <span className="text-[10px] text-green-600 leading-tight truncate">Includes Care: +{nodeOf(actualCareAmount)}৳</span>
        ) : (
          <span className="text-[10px] text-gray-500 leading-tight truncate">{isEmiAvailable ? "Cash/Card/EMI" : "Cash/Card"}</span>
        )}
      </div>
    </CardWrapper>
  );
}
