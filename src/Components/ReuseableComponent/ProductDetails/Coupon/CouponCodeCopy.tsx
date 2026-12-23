import { nodeOf } from "@/lib/render";
import { Check, Copy } from "lucide-react";
import type { JsonRecord } from "@/types/json";
import type { useCoupon } from "@/Components/ReuseableComponent/ProductDetails/Coupon/hooks/useCoupon";

type CouponCodeCopyProps = Pick<ReturnType<typeof useCoupon>, "copied"> & {
  couponData: JsonRecord | undefined;
  couponCode: {};
  handleCopy: () => Promise<void>;
};

export default function CouponCodeCopy({ couponData, couponCode, handleCopy, copied }: CouponCodeCopyProps) {
  return (
    <div className="absolute top-1/2 right-0 transform -translate-y-1/2 w-[77%]">
      {couponData ? (
        <div className="flex items-center gap-2 lg:gap-4 pl-8 lg:pl-14 text-sm lg:text-sm 2xl:text-lg">
          <div>
            <span className="font-semibold mr-1 text-gray-800">Code:</span>{" "}
            <span className="">{nodeOf(couponCode)}</span>
            <span className="block text-gray-500 text-xs mt-0.5">
              Save:{nodeOf(couponData?.amount || 0)}৳
            </span>
          </div>

          <button
            onClick={handleCopy}
            className={`flex gap-1 items-center text-xs px-2 py-0.5 lg:py-1 rounded-sm transition-colors duration-200 ${
                copied
                  ? "bg-secondary text-white"
                  : "bg-primary text-white hover:bg-primary/90 active:scale-95"
              }`}
          >
            {copied ? (
              <>
                Copied! <Check className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                Copy <Copy className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2 lg:gap-4 pl-8 lg:pl-14 text-xs lg:text-sm 2xl:text-base">
          <span className=" mr-1 text-gray-500">
            This code is no longer active.
          </span>{" "}
        </div>
      )}
    </div>
  );
}
