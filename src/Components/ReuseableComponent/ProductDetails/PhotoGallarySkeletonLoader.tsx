import { Sk } from "@/Components/ReuseableComponent/ProductDetails/PhotoGallarySkeletonLoader/Sk";
import MobileGallerySkeleton from "@/Components/ReuseableComponent/ProductDetails/PhotoGallarySkeletonLoader/MobileGallerySkeleton";
import PurchaseColumnSkeleton from "@/Components/ReuseableComponent/ProductDetails/PhotoGallarySkeletonLoader/PurchaseColumnSkeleton";
import ImageColumnSkeleton from "@/Components/ReuseableComponent/ProductDetails/PhotoGallarySkeletonLoader/ImageColumnSkeleton";
import InfoColumnSkeleton from "@/Components/ReuseableComponent/ProductDetails/PhotoGallarySkeletonLoader/InfoColumnSkeleton";

const PhotoGallarySkeletonLoader = () => {
  return (
    <div className="w-full">
      {/* ========================================================================= */}
      {/* MOBILE MOBILE ONLY LAYOUT (Hidden on large screens)                       */}
      {/* ========================================================================= */}
      <MobileGallerySkeleton />

      {/* ========================================================================= */}
      {/* DESKTOP / LARGE SCREEN LAYOUT (Hidden on mobile devices)                 */}
      {/* ========================================================================= */}
      <div className="hidden lg:block w-full bg-dark my-rounded p-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-5">
          {[
            "w-10",
            "w-1",
            "w-20",
            "w-1",
            "w-16",
            "w-1",
            "w-12",
            "w-1",
            "w-16",
          ].map((w, i) => (
            <Sk
              key={i}
              className={`h-3 ${w} ${i % 2 !== 0 ? "opacity-30" : ""}`}
            />
          ))}
        </div>

        {/* Title + Action Buttons */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex flex-col gap-2">
            <Sk className="h-7 w-32" />
            <Sk className="h-3 w-56" />
          </div>
          <div className="flex gap-2">
            <Sk className="h-10 w-28 rounded-full" />
            <Sk className="h-10 w-24 rounded-full" />
            <Sk className="h-10 w-24 rounded-full" />
          </div>
        </div>

        {/* SKU + Status */}
        <div className="flex items-center gap-3 mb-5">
          <Sk className="h-3 w-24" />
          <Sk className="h-3 w-16" />
          <Sk className="h-3 w-20" />
        </div>

        {/* Main 3-column layout */}
        <div className="grid grid-cols-3 gap-10 items-start">
          {/* LEFT COLUMN: E-commerce purchase actions */}
          <PurchaseColumnSkeleton />

          {/* CENTER COLUMN: Large Photo Display */}
          <ImageColumnSkeleton />

          {/* RIGHT COLUMN: Secondary specifications and information */}
          <InfoColumnSkeleton />
        </div>
      </div>
    </div>
  );
};

export default PhotoGallarySkeletonLoader;
