import { Loader2, ShoppingBag, PhoneCall, Phone, CircleStar } from "lucide-react";
import Link from "next/link";
import { nodeOf } from "@/lib/render";
import CheckoutFormBody from "@/Components/Checkout/CheckoutFormBody";
import type { useCheckout } from "@/hooks/Checkout/useCheckout";

interface CheckoutContentProps {
  checkout: ReturnType<typeof useCheckout>;
}

export default function CheckoutContent({ checkout }: CheckoutContentProps) {
  const {
    loading, cartItems, supportPhone, cleanPhone, errors, user, couponError,
  } = checkout;

  return (
    <div className="max-w-7xl mx-auto mt-6 lg:mt-10 ">
      {loading && cartItems.length === 0 ? (
        // as tall as the empty box below, so the footer does not move
        <div className="my-8 min-h-[410px] sm:min-h-[466px] flex flex-col items-center justify-center gap-3">
          <Loader2 className="animate-spin text-secondary" size={36} />
          <span className="text-sm text-gray-500 font-medium">Loading checkout...</span>
        </div>
      ) : cartItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 sm:py-24 px-6 my-8 bg-gray-50/70 rounded-3xl border border-dashed border-gray-200 text-center">
          <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center mb-5 text-secondary">
            <ShoppingBag size={40} className="stroke-[1.5]" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">No Product Added to Checkout</h2>
          <p className="text-gray-500 text-sm sm:text-base max-w-md mb-8">Your checkout is currently empty. Explore our shop and add your desired products to proceed with your order.</p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-secondary text-white font-semibold text-base rounded-xl shadow-md shadow-secondary/20 hover:bg-secondary/90 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <ShoppingBag size={18} />
            <span>Shop Now</span>
          </Link>
        </div>
      ) : (
        <>
          <div className="bg-secondary/10 border border-secondary/20 rounded-2xl mb-6 p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 w-full">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary/20 text-secondary flex items-center justify-center shrink-0">
                  <PhoneCall size={20} className="text-secondary" />
                </div>
                <p className="text-gray-800 text-sm sm:text-base font-medium">অর্ডার সংক্রান্ত যেকোনো প্রয়োজনে কথা বলুন আমাদের কাস্টমার সার্ভিস প্রতিনিধির সাথে।</p>
              </div>
              {nodeOf(supportPhone && (
                <a
                  href={`tel:${cleanPhone}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-secondary text-white font-semibold text-sm rounded-xl shadow-md hover:bg-secondary/90 transition-all hover:scale-105 active:scale-95 shrink-0 cursor-pointer"
                >
                  <Phone size={16} />
                  <span>{nodeOf(supportPhone)}</span>
                </a>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-secondary/20 text-secondary flex items-center justify-center shrink-0">
                <CircleStar size={20} className="text-secondary" />
              </div>
              <p className="text-gray-800 text-sm sm:text-base font-medium">সফল অর্ডারের প্রসেসিং ও কুরিয়ার সুরক্ষার জন্য ন্যূনতম বুকিং মানি প্রযোজ্য।</p>
            </div>
          </div>

          {errors.length > 0 && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl">
              {errors.map((err, i) => (
                <p key={i} className="text-red-600 text-sm font-medium">
                  • {nodeOf(err)}
                </p>
              ))}
            </div>
          )}
          {!user && !loading && (
            <p className="mb-4 text-sm text-gray-500">
              Checking out as a guest. <Link href="/login?redirect=/checkout" className="text-secondary font-semibold underline">Log in for saved addresses</Link>
            </p>
          )}
          <CheckoutFormBody checkout={checkout} couponError={couponError} />
        </>
      )}
    </div>
  );
}
