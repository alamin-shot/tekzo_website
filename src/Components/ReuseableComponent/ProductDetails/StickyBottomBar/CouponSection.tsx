import type { useStickyBottomBar } from "@/hooks/ReuseableComponent/ProductDetails/StickyBottomBar/useStickyBottomBar";
import CouponTicket from "@/Components/ReuseableComponent/ProductDetails/Coupon/CouponTicket";

type CouponSectionProps = Pick<ReturnType<typeof useStickyBottomBar>, "couponData">;

export default function CouponSection({ couponData }: CouponSectionProps) {
  return (
    <>
      {couponData ? <CouponTicket coupon={couponData} place="bar" /> : null}
      <div className="h-8 w-px bg-slate-200/90 shrink-0" />
    </>
  );
}
