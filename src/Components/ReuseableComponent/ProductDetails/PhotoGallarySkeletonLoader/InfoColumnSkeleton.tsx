import { Sk } from "@/Components/ReuseableComponent/ProductDetails/PhotoGallarySkeletonLoader/Sk";

export default function InfoColumnSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      {/* Compare / Color / Brand */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sk className="h-4 w-16" />
          <Sk className="h-7 w-7 rounded-full" />
        </div>
        <div className="flex gap-4">
          <Sk className="h-3 w-20" />
          <Sk className="h-3 w-16" />
          <Sk className="h-3 w-20" />
        </div>
      </div>

      {/* Variant grid */}
      <div className="grid grid-cols-2 gap-2">
        <Sk className="h-[70px] rounded-xl" />
        <Sk className="h-[70px] rounded-xl" />
        <Sk className="h-[70px] rounded-xl" />
        <Sk className="h-[70px] rounded-xl" />
        <Sk className="col-span-2 h-10 rounded-xl" />
      </div>

      {/* Social proof */}
      <div className="flex items-center gap-3">
        <Sk className="h-7 w-7 rounded-full flex-shrink-0" />
        <Sk className="h-3 flex-1" />
        <Sk className="h-3 w-24 flex-shrink-0" />
      </div>

      {/* Shipping */}
      <div className="flex items-center gap-3">
        <Sk className="w-14 h-14 rounded-xl flex-shrink-0" />
        <div className="flex-1 flex flex-col gap-2">
          <Sk className="h-3 w-4/5" />
          <Sk className="h-3 w-3/5" />
        </div>
        <Sk className="w-7 h-7 rounded-full flex-shrink-0" />
      </div>

      {/* Tekzo Care */}
      <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-3 flex items-center gap-3">
        <Sk className="w-28 h-14 rounded-xl flex-shrink-0" />
        <div className="flex-1 flex flex-col gap-2">
          <Sk className="h-3 w-11/12" />
          <Sk className="h-3 w-3/4" />
          <Sk className="h-5 w-16 rounded-md mt-1" />
        </div>
      </div>

      {/* Points / Booking / EMI */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: "w-8", label: "w-14" },
          { icon: "w-10", label: "w-16" },
          { icon: "w-8", label: "w-12" },
        ].map((item, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <Sk className={`h-8 ${item.icon} rounded-full`} />
            <Sk className={`h-5 ${item.icon} rounded`} />
            <Sk className={`h-3 ${item.label} rounded`} />
          </div>
        ))}
      </div>
    </div>
  );
}
