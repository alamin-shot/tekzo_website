import { useState } from "react";
import { rec } from "@/lib/json";

interface UseCouponParams {
  productDetails: unknown;
}

export function useCoupon({ productDetails }: UseCouponParams) {
  const [copied, setCopied] = useState(false);
  const couponData = rec(rec(productDetails)?.coupon);
  const couponCode = couponData?.code;

  return { couponCode, setCopied, couponData, copied };
}
