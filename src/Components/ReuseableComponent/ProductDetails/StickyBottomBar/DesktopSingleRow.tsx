import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import { str } from "@/lib/render";
import CouponSection from "@/Components/ReuseableComponent/ProductDetails/StickyBottomBar/CouponSection";
import GiftSection from "@/Components/ReuseableComponent/ProductDetails/StickyBottomBar/GiftSection";
import { Truck } from "lucide-react";
import PriceEMISection from "@/Components/ReuseableComponent/ProductDetails/StickyBottomBar/PriceEMISection";
import QuantityActions from "@/Components/ReuseableComponent/ProductDetails/StickyBottomBar/QuantityActions";
import type { DesktopSingleRowProps } from "@/types/components/ReuseableComponent/ProductDetails/StickyBottomBar/DesktopSingleRow/desktopSingleRow.types";

export default function DesktopSingleRow({
  stickyBottomBar,
  selectedGiftId,
  onGiftSelect,
  onDecrement,
  quantity,
  onIncrement,
  onAddToCart,
  addingToCart,
  isAdded,
  onBuyNow,
  buyingNow,
}: DesktopSingleRowProps) {
  const {
    setting, hasCoupon, couponAmount, couponCode, handleCopyCoupon, copiedCoupon,
    isOutOfStock, isUpcoming, isPreOrder,
  } = stickyBottomBar;

  return (
    <div className="hidden lg:flex items-center justify-between gap-3 xl:gap-5">
      {/* 1st: TEKZO Logo */}
      <PreFetchLink prefetch={false} href="/" aria-label="TEKZO Home" className=" flex items-center shrink-0">
        <Image
          src={mediaSrc(setting?.company_logo || "/nav-logo.png")}
          alt={str(setting?.company_name || "TEKZO") ?? ""}
          width={95}
          height={26}
          className="h-5.5 xl:h-6 w-auto max-w-[85px] xl:max-w-[95px] object-contain"
          priority
        />
      </PreFetchLink>

      <div className="h-8 w-px bg-slate-200/90 shrink-0" />

      {/* Coupon Section - Only show if coupon exists */}
      {hasCoupon && (
        <CouponSection
          couponAmount={couponAmount}
          couponCode={couponCode}
          handleCopyCoupon={handleCopyCoupon}
          copiedCoupon={copiedCoupon}
        />
      )}

      {/* Gift Section - Dropdown if multiple choices available */}
      <GiftSection
        stickyBottomBar={stickyBottomBar}
        selectedGiftId={selectedGiftId}
        onGiftSelect={onGiftSelect}
      />

      <div className="h-8 w-px bg-slate-200/90 shrink-0" />

      {/* Home Delivery */}
      <div className="flex items-center gap-2.5 shrink-0">
        <Truck className="w-5 h-5 text-slate-800 stroke-[1.75] shrink-0" />
        <div className="flex flex-col">
          <span className="text-[13px] font-semibold text-slate-900 tracking-tight leading-tight">Home Delivery</span>
          <span className="text-[11.5px] text-primary font-semibold leading-tight mt-0.5">Express: 4 hrs Dhaka</span>
          <span className="text-[11px] text-slate-500 font-normal leading-tight hidden xl:inline mt-0.5">Standard: 1–3 days</span>
        </div>
      </div>

      <div className="h-8 w-px bg-slate-200/90 shrink-0" />

      {/* Price & EMI */}
      <PriceEMISection stickyBottomBar={stickyBottomBar} />

      {/* Quantity and Actions */}
      <QuantityActions
        onDecrement={onDecrement}
        quantity={quantity}
        onIncrement={onIncrement}
        onAddToCart={onAddToCart}
        addingToCart={addingToCart}
        isAdded={isAdded}
        isOutOfStock={isOutOfStock}
        onBuyNow={onBuyNow}
        buyingNow={buyingNow}
        isUpcoming={isUpcoming}
        isPreOrder={isPreOrder}
      />
    </div>
  );
}
