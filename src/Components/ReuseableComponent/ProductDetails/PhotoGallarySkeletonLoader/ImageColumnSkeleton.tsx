import { Sk } from "@/Components/ReuseableComponent/ProductDetails/PhotoGallarySkeletonLoader/Sk";

export default function ImageColumnSkeleton() {
  return (
    <div className="flex flex-col gap-4 px-15">
      {/* Main image */}
      <Sk className="h-[500px] w-full rounded-2xl" />
      {/* Thumbnails */}
      <div className="flex justify-center gap-3">
        {[0, 1, 2, 3, 4].map((i) => (
          <Sk
            key={i}
            className={`w-12 h-12 rounded-lg flex-shrink-0 ${
                    i === 2 ? "ring-2 ring-gray-400 dark:ring-gray-500" : ""
                  }`}
          />
        ))}
      </div>
    </div>
  );
}
