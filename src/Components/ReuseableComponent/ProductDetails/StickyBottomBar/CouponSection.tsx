import { Ticket, Check, Copy } from "lucide-react";
import { nodeOf } from "@/lib/render";
import type { useStickyBottomBar } from "@/Components/ReuseableComponent/ProductDetails/StickyBottomBar/hooks/useStickyBottomBar";

type CouponSectionProps = Pick<
  ReturnType<typeof useStickyBottomBar>,
  | "couponAmount" | "couponCode" | "handleCopyCoupon" | "copiedCoupon"
>;

export default function CouponSection({ couponAmount, couponCode, handleCopyCoupon, copiedCoupon }: CouponSectionProps) {
  return (
    <>
      <div className="flex items-center gap-2.5 shrink-0">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border bg-amber-500/10 text-amber-600 border-amber-500/20">
          <Ticket className="w-4 h-4 stroke-[2.2]" />
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700">Coupon</span>
            {Number(couponAmount) > 0 && <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1 py-0.2 rounded border border-emerald-200">Save ৳{nodeOf(couponAmount)}</span>}
          </div>
          <div className="flex items-center gap-1.5 mt-0.5">
            <code className="text-xs font-mono font-bold tracking-wider text-slate-900 bg-amber-50/80 px-1.5 py-0.5 rounded border border-dashed border-amber-300 select-all">
              {nodeOf(couponCode)}
            </code>
            <button
              type="button"
              onClick={handleCopyCoupon}
              title="Copy coupon code"
              className={`px-2 py-0.5 text-[11px] font-semibold rounded transition-all flex items-center gap-1 shrink-0 cursor-pointer active:scale-95 ${
                          copiedCoupon ? "bg-emerald-600 text-white" : "bg-primary hover:bg-[#d04b33] text-white"
                        }`}
            >
              {copiedCoupon ? (
                <>
                  <Check className="w-3 h-3 stroke-[2.5]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 stroke-[2]" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="h-8 w-px bg-slate-200/90 shrink-0" />
    </>
  );
}
