import type { useStickyBottomBar } from "@/hooks/ReuseableComponent/ProductDetails/StickyBottomBar/useStickyBottomBar";
import CouponTicket from "@/Components/ReuseableComponent/ProductDetails/Coupon/CouponTicket";

type CouponSectionProps = Pick<ReturnType<typeof useStickyBottomBar>, "couponAmount" | "couponCode">;

export default function CouponSection({ couponAmount, couponCode }: CouponSectionProps) {
  return (
    <>
      <CouponTicket code={String(couponCode)} amount={couponAmount} place="bar" />
      <div className="h-8 w-px bg-slate-200/90 shrink-0" />
    </>
  );
}
