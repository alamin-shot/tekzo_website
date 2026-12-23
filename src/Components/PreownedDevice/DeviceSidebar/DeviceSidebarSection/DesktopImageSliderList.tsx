import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { mapList, fieldsOf, rec } from "@/lib/json";
import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import type { Dispatch, SetStateAction } from "react";

interface DesktopImageSliderListProps {
  listing: {};
  setSelectedImageIndex: Dispatch<SetStateAction<number>>;
  setIsImageModalOpen: Dispatch<SetStateAction<boolean>>;
}

export default function DesktopImageSliderList({ listing, setSelectedImageIndex, setIsImageModalOpen }: DesktopImageSliderListProps) {
  return (
    <div className="mb-6">
      <style>{`
                  .swiper-button-next,
                  .swiper-button-prev {
                    width: 44px;
                    height: 44px;
                    border-radius: 9999px;
                    color: #fe762d;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.3s ease;
                    background-color: transparent;
                  }
                  .swiper-button-next:hover,
                  .swiper-button-prev:hover {
                    color: #e5692a;
                    transform: scale(1.1);
                  }
                  .swiper-button-next::after,
                  .swiper-button-prev::after {
                    font-size: 20px;
                  }
                `}</style>
      <Swiper
        modules={[Navigation, Pagination]}
        navigation
        className="rounded-2xl overflow-hidden bg-gray-50"
      >
        {mapList(fieldsOf(listing).images, (img, idx) => (
          <SwiperSlide key={idx}>
            <div
              className="bg-gray-50 rounded-2xl p-6 flex items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors h-80"
              onClick={() => {
                setSelectedImageIndex(idx);
                setIsImageModalOpen(true);
              }}
            >
              <Image
                src={mediaSrc(rec(img)?.image || "/placeholder.jpg")}
                alt={`Product image ${idx + 1}`}
                width={300}
                height={300}
                className="object-contain max-h-80"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
