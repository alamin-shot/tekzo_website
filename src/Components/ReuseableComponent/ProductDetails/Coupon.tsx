import { rec } from "@/lib/json";
import type { ProductDetailsProp } from "@/types/props/product";
import CouponTicket from "@/Components/ReuseableComponent/ProductDetails/Coupon/CouponTicket";

const Coupon = ({ productDetails }: ProductDetailsProp) => {
  const coupon = rec(rec(productDetails)?.coupon);

  return coupon?.code ? <CouponTicket coupon={coupon} place="page" /> : null;
};

export default Coupon;
