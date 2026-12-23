import { BadgePercent } from "lucide-react";
import { localeOpt } from "@/lib/json";

interface DiscountAmountCardProps {
  discountAmount: {};
}

export default function DiscountAmountCard({ discountAmount }: DiscountAmountCardProps) {
  return (
    <div className="hidden lg:flex flex-col items-center justify-center rounded-xl lg:rounded-[20px] transition-all w-full min-h-[58px] sm:min-h-[64px] lg:min-h-[76px] 2xl:min-h-[96px] py-2 sm:py-2.5 lg:py-3.5 2xl:py-6 bg-[#e4ecea] text-slate-700">
      <div className="flex items-center gap-2 z-10">
        <div className="w-5 h-5 2xl:w-6 2xl:h-6 shrink-0 flex items-center justify-center text-secondary">
          <BadgePercent className="w-4 h-4 2xl:w-5 2xl:h-5 text-secondary stroke-[2.2]" />
        </div>
        <div className="flex flex-col">
          <span className="text-xs whitespace-nowrap 2xl:text-base font-semibold text-gray-800">
            Discount:{" "}
            {discountAmount ? `${String(localeOpt(discountAmount))}৳` : "0৳"}
          </span>
          <span className="text-[10px] text-gray-500 leading-tight">
            Discount Amount
          </span>
        </div>
      </div>
    </div>
  );
}
