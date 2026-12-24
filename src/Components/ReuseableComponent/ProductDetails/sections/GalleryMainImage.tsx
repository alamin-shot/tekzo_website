import styles from "@/Components/ReuseableComponent/ProductDetails/ProductDetails.module.css";
import Image from "next/image";
import { str } from "@/lib/render";
import { fieldsOf } from "@/lib/json";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { useProductDetails } from "@/hooks/ReuseableComponent/ProductDetails/useProductDetails";

interface GalleryMainImageProps {
  productDetailsState: ReturnType<typeof useProductDetails>;
  productDetails: {};
}

export default function GalleryMainImage({ productDetailsState, productDetails }: GalleryMainImageProps) {
  const {
    gallery, mainImageLoaded, mainImageRef, mainImageSrc, mainSlide, setMainImageLoaded,
    gallerySlides,
  } = productDetailsState;

  return (
    <div
      className="relative w-full aspect-square mt-4 lg:mt-0 px-6 pb-6 pt-12 md:pt-16 lg:px-6 lg:pb-4 lg:pt-20 xl:px-12 xl:pb-8 xl:pt-28 2xl:px-20 2xl:pb-12 2xl:pt-32 transition-all duration-300"
      onMouseEnter={gallery.pause}
      onMouseLeave={gallery.resume}
    >
      <div className={`${styles.imageContainer} relative w-full h-full xl:p-4`}>
        {!mainImageLoaded && <div className="skeleton absolute inset-0 rounded-none" />}
        <Image
          ref={mainImageRef}
          src={mainImageSrc}
          alt={str(mainSlide?.alt || fieldsOf(productDetails).product_name) ?? ""}
          width={1000}
          height={1000}
          sizes="(max-width: 767px) 84vw, (max-width: 1023px) 90vw, 28vw"
          priority
          fetchPriority="high"
          onLoad={() => setMainImageLoaded(true)}
          className={`w-full h-full object-contain transition-opacity duration-300 ease-in-out ${mainImageLoaded ? "opacity-100" : "opacity-0"}`}
        />
        <div className={styles.lightSweep}></div>
      </div>
      {/* Prev / next — only when the variant has more than one image */}
      {gallerySlides.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous image"
            onClick={gallery.prev}
            className="absolute left-2 lg:left-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-white/90 hover:bg-white text-gray-800 shadow-md flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 lg:w-5 lg:h-5" />
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={gallery.next}
            className="absolute right-2 lg:right-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-white/90 hover:bg-white text-gray-800 shadow-md flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 lg:w-5 lg:h-5" />
          </button>
        </>
      )}
    </div>
  );
}
