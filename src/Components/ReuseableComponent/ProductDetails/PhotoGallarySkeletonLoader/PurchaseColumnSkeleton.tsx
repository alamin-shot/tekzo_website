import { Sk } from "@/Components/ReuseableComponent/ProductDetails/PhotoGallarySkeletonLoader/Sk";

export default function PurchaseColumnSkeleton() {
  return (
    <div className="flex flex-col gap-3">
      {/* Coupon */}
      <Sk className="h-16 w-full" />
      {/* Price cards */}
      <div className="grid grid-cols-2 gap-2">
        <Sk className="h-20" />
        <Sk className="h-20" />
      </div>
      {/* Discount + Qty */}
      <div className="grid grid-cols-2 gap-2">
        <Sk className="h-14" />
        <Sk className="h-14" />
      </div>
      {/* Gift box */}
      <Sk className="h-16 w-full" />
      {/* Buttons */}
      <div className="grid grid-cols-2 gap-3 mt-1">
        <Sk className="h-12 rounded-full" />
        <Sk className="h-12 rounded-xl border-2 border-gray-300 dark:border-gray-600 bg-transparent" />
      </div>
    </div>
  );
}
