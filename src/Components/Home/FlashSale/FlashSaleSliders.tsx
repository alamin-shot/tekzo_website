"use client";

import { SwiperSlide } from "swiper/react";
import SwiperSlider22 from "@/Components/ReuseableComponent/Swiper/SwiperSlider22";
import CardMain from "@/Components/ReuseableComponent/CardMain";
import type { TimedProduct } from "@/types/components/FlashSale/deals.types";
import { useLiveDeals } from "@/hooks/FlashSale/Deals/useLiveDeals";
import { rec } from "@/lib/json";
import { idKey } from "@/lib/render";

// The hero card takes the left column from lg up, so three cards fit beside it.
// `.slides-flash-sale` in theme.css has the same numbers.
const BREAKPOINTS = {
  640: { slidesPerView: 2, spaceBetween: 16 },
  768: { slidesPerView: 3, spaceBetween: 18 },
  1280: { slidesPerView: 3, spaceBetween: 20 },
};

const FlashSaleSliders = ({ items }: { items: TimedProduct[] }) => {
  // A card disappears when its deal ends, also on a page left open.
  const live = useLiveDeals(items);
  if (!live.length) {
    return <p className="text-center text-gray-500 py-8">No flash sale products available.</p>;
  }

  // Same product card as the rest of the site (CardMain), same props as before.
  return (
    <SwiperSlider22 breakpoints={BREAKPOINTS} slidesClass="slides-flash-sale">
      {live.map(({ product: entry }) => {
        const product = rec(entry);
        return (
          <SwiperSlide key={idKey(entry)}>
            <CardMain
              name={product?.product_name}
              product={entry}
              category={rec(product?.category)?.name}
              categoryLink={rec(product?.category)?.slug}
              badge={product?.badge}
              currentPrice={product?.final_price}
              originalPrice={product?.regular_price}
              discountPercentage={product?.discount_label}
              rating={product?.rating}
              image={product?.product_image}
              link={product?.slug}
              isStock={product?.is_stock}
              productData={entry}
              from="flashSale"
            />
          </SwiperSlide>
        );
      })}
    </SwiperSlider22>
  );
};

export default FlashSaleSliders;
