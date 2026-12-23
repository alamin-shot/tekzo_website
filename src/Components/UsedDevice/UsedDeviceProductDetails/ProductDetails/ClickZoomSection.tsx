import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { mapList, rec, fieldsOf } from "@/lib/json";
import Image from "next/image";
import { MEDIA_URL_PREFIXES } from "@/utils/variantImages";
import { includesOpt } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/productDetails.helpers";
import { str } from "@/lib/render";
import type { useProductDetails } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/hooks/useProductDetails";

interface ClickZoomSectionProps {
  productDetailsState: ReturnType<typeof useProductDetails>;
  productDetails: {};
}

export default function ClickZoomSection({ productDetailsState, productDetails }: ClickZoomSectionProps) {
  const {
    setIsImageModalOpen, setActiveIndex, getImagesArray, loadedImages, setLoadedImages,
  } = productDetailsState;

  return (
    <div className="relative w-full aspect-3/4  border border-gray-100 rounded-xl bg-white cursor-pointer group my-rounded overflow-hidden" onClick={() => setIsImageModalOpen(true)}>
      <Swiper
        modules={[Navigation]}
        navigation={{
          nextEl: ".swiper-button-next-custom",
          prevEl: ".swiper-button-prev-custom",
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
        className="w-full h-full"
      >
        {(() => {
          // Fallback: if no images array, create one from product_image
          const imagesArray =
            getImagesArray();

          return mapList(imagesArray, (item, i) => (
            <SwiperSlide key={i} className="w-full h-full flex items-center justify-center overflow-hidden">
              {!loadedImages.has(i) && <div className="skeleton absolute inset-0 rounded-none" />}
              <Image
                ref={(img) => {
                  // A cached image can finish loading before React
                  // attaches onLoad below, so that event never
                  // fires — check .complete as a fallback.
                  if (img?.complete) {
                    setLoadedImages((prev) => (prev.has(i) ? prev : new Set(prev).add(i)));
                  }
                }}
                src={MEDIA_URL_PREFIXES.some((prefix) => includesOpt(rec(item)?.image_path, prefix)) ? str(rec(item)?.image_path) ?? "" : "/placeholder.jpg"}
                alt={`${String(fieldsOf(productDetails).product_name)} ${String(rec(rec(item)?.attribute)?.name)}`}
                fill
                priority={i === 0}
                fetchPriority={i === 0 ? "high" : "auto"}
                onLoad={() => setLoadedImages((prev) => new Set(prev).add(i))}
                className={`object-cover object-center transition-opacity duration-300 ease-in-out ${loadedImages.has(i) ? "opacity-100" : "opacity-0"}`}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </SwiperSlide>
          ));
        })()}
      </Swiper>

      {/* Zoom Indicator */}
      <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">Click to zoom</div>

      {/* Custom Navigation Buttons */}
      <button
        type="button"
        aria-label="Previous image"
        className="swiper-button-prev-custom absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-2 shadow-md transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Next image"
        className="swiper-button-next-custom absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-2 shadow-md transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
