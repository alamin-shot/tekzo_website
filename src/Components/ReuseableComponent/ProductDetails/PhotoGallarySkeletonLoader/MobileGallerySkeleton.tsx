import { Sk } from "@/Components/ReuseableComponent/ProductDetails/PhotoGallarySkeletonLoader/Sk";

export default function MobileGallerySkeleton() {
  return (
    <div className="w-full px-4 py-3 bg-[#f8f9fa] dark:bg-gray-900 block lg:hidden">
      {/* Breadcrumbs */}
      <Sk className="h-3 w-2/3 mb-2" />

      {/* Product Title */}
      <Sk className="h-5 w-1/2 mb-4" />

      {/* Main Image Box */}
      <div className="w-full aspect-[4/5] bg-gray-200 dark:bg-gray-700 rounded-lg mb-4 flex items-center justify-center">
        {/* Phone shape placeholder inside */}
        <div className="w-20 h-36 bg-gray-300 dark:bg-gray-600 rounded opacity-40 animate-pulse" />
      </div>

      {/* Touch-friendly Thumbnail Row */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none snap-x">
        {/* Selected Thumbnail */}
        <div className="w-14 h-14 bg-gray-200 dark:bg-gray-700 rounded-md border-2 border-gray-400 dark:border-gray-500 flex-shrink-0 snap-start animate-pulse" />

        {/* Standard Thumbnails */}
        <Sk className="w-14 h-14 flex-shrink-0 snap-start" />
        <Sk className="w-14 h-14 flex-shrink-0 snap-start" />
        <Sk className="w-14 h-14 flex-shrink-0 snap-start" />
        <Sk className="w-14 h-14 flex-shrink-0 snap-start" />
      </div>
    </div>
  );
}
