import Image from "next/image";
import { localeOpt } from "@/lib/json";
import type { useProductDetails } from "@/Components/ReuseableComponent/ProductDetails/hooks/useProductDetails";

interface PriceBadgeProps {
  productDetailsState: ReturnType<typeof useProductDetails>;
}

export default function PriceBadge({ productDetailsState }: PriceBadgeProps) {
  const {
    isPreOrder, pd, hasOffer, basePriceWithoutCare, baseFinalPrice, isUpcoming,
  } = productDetailsState;

  return (
    <div className="absolute top-0 left-4 md:top-2 md:left-4 lg:top-4 lg:left-4 xl:top-6 xl:left-6 2xl:top-8 2xl:left-8 z-10 select-none pointer-events-none">
      <Image
        src={"/product-details/price-tag-for-website.webp"}
        alt="price badge"
        width={190}
        height={80}
        priority={false}
        className="w-36 sm:w-40 md:w-44 lg:w-40 xl:w-48 2xl:w-52 h-auto"
      />
      <div className="absolute left-[15%] right-[19%] top-[8%] h-[56%] flex flex-col justify-center text-white select-none pointer-events-none drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)]">
        {isPreOrder ? (
          <>
            <label className="text-[8.5px] sm:text-[9px] md:text-[10px] lg:text-[9px] xl:text-[10px] 2xl:text-[11px] text-white/85 leading-none whitespace-nowrap">Pre-Book Price:</label>
            <span className="text-xs sm:text-[13px] md:text-sm lg:text-xs xl:text-sm 2xl:text-base font-bold text-white leading-tight whitespace-nowrap mt-0.5 tracking-tight">
              Tk. {localeOpt(pd?.booking_amount || 0)}
            </span>
          </>
        ) : hasOffer ? (
          <>
            <div className="flex items-center gap-1 text-[8.5px] sm:text-[9px] md:text-[10px] lg:text-[9px] xl:text-[10px] 2xl:text-[11px] text-white/80 leading-none whitespace-nowrap">
              <span>Regular:</span>
              <span className="line-through text-white/65">Tk. {localeOpt(basePriceWithoutCare || 0)}</span>
            </div>
            <div className="flex items-baseline gap-1 text-white leading-tight whitespace-nowrap mt-0.5">
              <span className="text-[9px] sm:text-[10px] md:text-[11px] lg:text-[10px] xl:text-[11px] 2xl:text-xs font-semibold text-amber-200">Offer:</span>
              <span className="text-xs sm:text-[13px] md:text-sm lg:text-xs xl:text-sm 2xl:text-base font-bold text-white tracking-tight">Tk. {localeOpt(baseFinalPrice || 0)}</span>
            </div>
          </>
        ) : (
          <>
            <label className="text-[8.5px] sm:text-[9px] md:text-[10px] lg:text-[9px] xl:text-[10px] 2xl:text-[11px] text-white/85 leading-none whitespace-nowrap">{isUpcoming ? "Expected Price:" : "Regular Price:"}</label>
            <span className="text-xs sm:text-[13px] md:text-sm lg:text-xs xl:text-sm 2xl:text-base font-bold text-white leading-tight whitespace-nowrap mt-0.5 tracking-tight">
              Tk. {localeOpt(basePriceWithoutCare || 0)}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
