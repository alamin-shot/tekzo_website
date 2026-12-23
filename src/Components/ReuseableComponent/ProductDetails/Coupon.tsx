"use client";

import Image from "next/image";
import type { ProductDetailsProp } from "@/types/props/product";
import { useCoupon } from "@/Components/ReuseableComponent/ProductDetails/Coupon/hooks/useCoupon";
import CouponCodeCopy from "@/Components/ReuseableComponent/ProductDetails/Coupon/CouponCodeCopy";

const Coupon = ({ productDetails }: ProductDetailsProp) => {
  const { couponCode, setCopied, couponData, copied } = useCoupon({ productDetails });

  if (!couponCode) {
    return null;
  }

  const handleCopy = async () => {
    // 1. Try the modern Clipboard API first
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(String(couponCode));
        triggerSuccess();
        return;
      } catch (err) {
        console.warn("Modern clipboard API failed, trying fallback...", err);
      }
    }

    // 2. Fallback method for mobile browsers / non-HTTPS environments
    const textArea = document.createElement("textarea");
    textArea.value = String(couponCode);

    // Position out of view but keep it selectable
    textArea.style.position = "fixed";
    textArea.style.left = "-999999px";
    textArea.style.top = "-999999px";
    document.body.appendChild(textArea);

    textArea.focus();
    textArea.select();

    try {
      const successful = document.execCommand("copy");
      if (successful) {
        triggerSuccess();
      } else {
        console.error("Fallback copy command failed");
      }
    } catch (err) {
      console.error("Fallback execution failed", err);
    }

    document.body.removeChild(textArea);
  };

  const triggerSuccess = () => {
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div className="relative bg-gray-200 p-1.5 rounded-xl lg:rounded-2xl 2xl:rounded-[20px]">
      <Image
        src="/gift.svg"
        alt="svg"
        width={300}
        height={100}
        className="w-full"
      />

      <div className="absolute top-1/2 transform -translate-y-1/2 w-[23%] flex justify-center items-center">
        <p className="text-[11px] lg:text-sm 2xl:text-base whitespace-nowrap pl-1 font-semibold text-gray-800">
          Coupon
        </p>
      </div>

      <CouponCodeCopy
        couponData={couponData}
        couponCode={couponCode}
        handleCopy={handleCopy}
        copied={copied}
      />
    </div>
  );
};

export default Coupon;
