import FreeGiftPicker from "@/Components/ReuseableComponent/ProductDetails/StickyBottomBar/FreeGiftPicker";
import { Gift, X, Check } from "lucide-react";
import { mapList, fieldsOf, rec } from "@/lib/json";
import { keyFrom, str, nodeOf } from "@/lib/render";
import Image from "next/image";
import { mediaSrc } from "@/lib/media";
import type { useStickyBottomBar } from "@/Components/ReuseableComponent/ProductDetails/StickyBottomBar/hooks/useStickyBottomBar";

interface GiftSectionProps {
  stickyBottomBar: ReturnType<typeof useStickyBottomBar>;
  selectedGiftId: unknown;
  onGiftSelect: ((giftId: unknown) => void) | undefined;
}

export default function GiftSection({ stickyBottomBar, selectedGiftId, onGiftSelect }: GiftSectionProps) {
  const {
    isGiftPopupOpen, hasGifts, giftPopupRef, setIsGiftPopupOpen, giftProducts,
    activeGiftProduct,
  } = stickyBottomBar;

  return (
    <div className="relative shrink-0">
      <FreeGiftPicker stickyBottomBar={stickyBottomBar} />

      {/* Upward Selection Popup for Desktop */}
      {isGiftPopupOpen && hasGifts && (
        <div
          ref={giftPopupRef}
          className="absolute left-0 bottom-[calc(100%+14px)] w-80 sm:w-96 bg-white border border-slate-200/90 rounded-2xl shadow-2xl p-3 z-50 animate-in fade-in slide-in-from-bottom-2 duration-150"
        >
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 px-1">
            <div className="flex items-center gap-1.5">
              <Gift className="w-4 h-4 text-emerald-600" />
              <span className="text-xs font-bold text-slate-900">Select Free Gift</span>
            </div>
            <button
              type="button"
              onClick={() => setIsGiftPopupOpen(false)}
              className="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex flex-col gap-1.5 max-h-[260px] overflow-y-auto pr-1">
            {mapList(giftProducts, (entry) => {
              const item = fieldsOf(entry);
              const product = rec(item.product || entry);
              const isSelected = String(item.gift_id) === String(selectedGiftId) || String(product?.id) === String(activeGiftProduct?.id);
              return (
                <div
                  key={keyFrom(item.gift_id || product?.id)}
                  onClick={() => {
                    onGiftSelect?.(item.gift_id);
                    setIsGiftPopupOpen(false);
                  }}
                  className={`flex items-center gap-2.5 p-2 rounded-xl border transition-all cursor-pointer select-none ${
                            isSelected ? "bg-emerald-50 border-emerald-400 text-slate-900 shadow-2xs" : "bg-white hover:bg-slate-50 border-slate-200/80 text-slate-700"
                          }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                              isSelected ? "bg-emerald-600 border-emerald-600 text-white" : "border-slate-300 bg-white"
                            }`}
                  >
                    {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                  </div>
                  <div className="relative w-8 h-8 rounded-md bg-slate-50 border border-slate-200 p-0.5 shrink-0 flex items-center justify-center overflow-hidden">
                    <Image src={mediaSrc(product?.product_image || "/placeholder.jpg")} alt={str(product?.product_name || "Gift") ?? ""} width={32} height={32} className="object-contain w-full h-full" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-900 truncate leading-tight">{nodeOf(product?.product_name)}</p>
                    <span className="text-[10px] font-bold text-emerald-600">Free with order</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
