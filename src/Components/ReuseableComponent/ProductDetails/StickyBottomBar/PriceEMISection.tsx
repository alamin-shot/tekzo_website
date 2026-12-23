import { localeOpt } from "@/lib/json";
import { ChevronRight } from "lucide-react";
import type { useStickyBottomBar } from "@/Components/ReuseableComponent/ProductDetails/StickyBottomBar/hooks/useStickyBottomBar";

interface PriceEMISectionProps {
  stickyBottomBar: ReturnType<typeof useStickyBottomBar>;
}

export default function PriceEMISection({ stickyBottomBar }: PriceEMISectionProps) {
  const {
    isUpcoming, regularPrice, displayPrice, hasOffer, isPreOrder, isEmiDisabled,
    handleOpenEmi,
  } = stickyBottomBar;

  return (
    <div className="flex flex-col justify-center min-w-[125px] shrink-0">
      <div className="flex items-baseline gap-1.5">
        <span className="text-[20px] xl:text-[22px] font-bold text-slate-950 tracking-tight leading-tight">{localeOpt(isUpcoming ? regularPrice : displayPrice)} BDT</span>
        {isUpcoming && <span className="expected-tag text-[11px]">Expected</span>}
        {hasOffer && !isPreOrder && <span className="text-xs text-slate-400 line-through">{localeOpt(regularPrice)} BDT</span>}
      </div>
      {isEmiDisabled ? (
        <span
          title="EMI is only available for purchases of 5,000 BDT or more"
          className="text-[12px] font-medium text-slate-400 leading-tight mt-0.5 flex items-center gap-1 cursor-not-allowed select-none w-fit"
        >
          EMI Unavailable
        </span>
      ) : (
        <button
          type="button"
          onClick={handleOpenEmi}
          className="text-[12px] font-semibold text-secondary hover:text-[#0b6b71] leading-tight mt-0.5 flex items-center gap-1 cursor-pointer transition-colors group w-fit"
        >
          <span className="underline underline-offset-2">EMI Available</span>
          <ChevronRight className="w-3.5 h-3.5 stroke-[2.2] transition-transform group-hover:translate-x-0.5" />
        </button>
      )}
    </div>
  );
}
