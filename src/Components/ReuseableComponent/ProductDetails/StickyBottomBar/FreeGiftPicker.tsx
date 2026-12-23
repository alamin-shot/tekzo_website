import { Gift, ChevronUp } from "lucide-react";
import { lengthStrict } from "@/lib/json";
import Image from "next/image";
import { mediaSrc } from "@/lib/media";
import { str, nodeOf } from "@/lib/render";
import type { useStickyBottomBar } from "@/Components/ReuseableComponent/ProductDetails/StickyBottomBar/hooks/useStickyBottomBar";

interface FreeGiftPickerProps {
  stickyBottomBar: ReturnType<typeof useStickyBottomBar>;
}

export default function FreeGiftPicker({ stickyBottomBar }: FreeGiftPickerProps) {
  const {
    hasGifts, giftProducts, giftButtonRef, setIsGiftPopupOpen, activeGiftProduct,
    isGiftPopupOpen,
  } = stickyBottomBar;

  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                    hasGifts ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" : "bg-slate-100 text-slate-400 border-slate-200"
                  }`}
      >
        <Gift className="w-4 h-4 stroke-[2.2]" />
      </div>
      <div className="flex flex-col">
        <span className={`text-[11px] font-bold uppercase tracking-wider ${hasGifts ? "text-emerald-700" : "text-slate-500"}`}>Free Gift</span>
        {hasGifts ? (
          Number(lengthStrict(giftProducts)) > 1 ? (
            <button
              ref={giftButtonRef}
              type="button"
              onClick={() => setIsGiftPopupOpen((prev) => !prev)}
              className="flex items-center gap-2 mt-0.5 group cursor-pointer text-left rounded-lg hover:bg-slate-50 -ml-1 pl-1 pr-2 py-0.5 transition-colors border border-transparent hover:border-slate-200"
            >
              <div className="relative w-6 h-6 rounded bg-slate-100 border border-slate-200 p-0.5 shrink-0 flex items-center justify-center overflow-hidden">
                <Image
                  src={mediaSrc(activeGiftProduct?.product_image || "/placeholder.jpg")}
                  alt={str(activeGiftProduct?.product_name || "Gift") ?? ""}
                  width={24}
                  height={24}
                  className="object-contain w-full h-full"
                />
              </div>
              <span className="text-xs font-semibold text-slate-800 truncate max-w-[110px] xl:max-w-[160px] 2xl:max-w-[200px]" title={str(activeGiftProduct?.product_name)}>
                {nodeOf(activeGiftProduct?.product_name || "Select Gift")}
              </span>
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-1 py-0.2 rounded">+{nodeOf(lengthStrict(giftProducts))}</span>
              <ChevronUp className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-200 ${isGiftPopupOpen ? "rotate-180" : ""}`} />
            </button>
          ) : (
            <div className="flex items-center gap-2 mt-0.5">
              <div className="relative w-6 h-6 rounded bg-slate-100 border border-slate-200 p-0.5 shrink-0 flex items-center justify-center overflow-hidden">
                <Image
                  src={mediaSrc(activeGiftProduct?.product_image || "/placeholder.jpg")}
                  alt={str(activeGiftProduct?.product_name || "Gift") ?? ""}
                  width={24}
                  height={24}
                  className="object-contain w-full h-full"
                />
              </div>
              <span className="text-xs font-semibold text-slate-800 truncate max-w-[110px] xl:max-w-[160px] 2xl:max-w-[200px]" title={str(activeGiftProduct?.product_name)}>
                {nodeOf(activeGiftProduct?.product_name)}
              </span>
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-1 py-0.2 rounded">Free</span>
            </div>
          )
        ) : (
          <span className="text-xs font-medium text-slate-500 mt-0.5">No Gift Available</span>
        )}
      </div>
    </div>
  );
}
