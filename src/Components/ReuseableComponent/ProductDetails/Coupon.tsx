import { rec } from "@/lib/json";
import type { ProductDetailsProp } from "@/types/props/product";
import CouponTicket from "@/Components/ReuseableComponent/ProductDetails/Coupon/CouponTicket";

const Coupon = ({ productDetails }: ProductDetailsProp) => {
  const coupon = rec(rec(productDetails)?.coupon);

  return coupon?.code ? <CouponTicket code={String(coupon.code)} amount={coupon.amount} place="page" /> : null;
};

export default Coupon;
