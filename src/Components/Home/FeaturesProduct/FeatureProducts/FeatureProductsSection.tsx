import SwiperSlider4 from "@/Components/ReuseableComponent/Swiper/SwiperSlider4";
import { mapList, sliceOf, rec, lowerOpt } from "@/lib/json";
import { SwiperSlide } from "swiper/react";
import { idKey, str, nodeOf } from "@/lib/render";
import CardMain from "@/Components/ReuseableComponent/CardMain";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import Image from "next/image";
import { mediaSrc } from "@/lib/media";
import Title from "@/Components/ReuseableComponent/Title";
import SwiperSlider44 from "@/Components/ReuseableComponent/Swiper/SwiperSlider44";
import type { JsonRecord } from "@/types/json";

interface FeatureProductsSectionProps {
  productList: unknown[];
  banner: JsonRecord | undefined;
}

export default function FeatureProductsSection({ productList, banner }: FeatureProductsSectionProps) {
  return (
    <div className="overflow-x-clip">
      <SwiperSlider4>
        {mapList(sliceOf(productList, 0, 4), (entry) => {
          const product = rec(entry);
          return (
          <SwiperSlide key={idKey(entry)}>
            <CardMain
              name={product?.product_name}
              product={entry}
              category={rec(product?.category)?.name}
              categoryLink={lowerOpt(rec(product?.category)?.slug)}
              currentPrice={product?.final_price}
              originalPrice={product?.regular_price}
              discountPercentage={product?.discount_label}
              discountAmount={product?.discount_amount}
              rating={product?.rating}
              image={product?.product_image}
              link={product?.slug}
              isStock={product?.is_stock}
            />
          </SwiperSlide>
          );
        })}
      </SwiperSlider4>

      {banner?.image ? (
        <PreFetchLink
          prefetch={false}
          href={str(banner.url) || "/"}
          className="relative block w-full mt-6 md:mt-8 lg:mt-10 mb-6 md:mb-8 lg:mb-10 overflow-hidden rounded-2xl xl:rounded-4xl"
        >
          {/* Natural aspect ratio (h-auto): a fixed-height box cropped the banner. */}
          <Image
            src={mediaSrc(banner.image)}
            alt={str(banner.banner_feature) || "home page banner"}
            className="block w-full h-auto"
            width={1860}
            height={300}
            quality={90}
            sizes="100vw"
            loading="lazy"
          />
        </PreFetchLink>
      ) : (
        nodeOf(banner?.image)
      )}
      <div className="mb-4 lg:mb-6">
        <Title className="text-base sm:text-lg md:text-xl truncate">Best Selling Smartphones</Title>
      </div>

      <SwiperSlider44>
        {mapList(sliceOf(productList, 4, 8), (entry) => {
          const product = rec(entry);
          return (
          <SwiperSlide key={idKey(entry)}>
            <CardMain
              name={product?.product_name}
              product={entry}
              category={rec(product?.category)?.name}
              categoryLink={lowerOpt(rec(product?.category)?.slug)}
              currentPrice={product?.final_price}
              originalPrice={product?.regular_price}
              discountPercentage={product?.discount_label}
              discountAmount={product?.discount_amount}
              rating={product?.rating}
              image={product?.product_image}
              link={product?.slug}
              isStock={product?.is_stock}
            />
          </SwiperSlide>
          );
        })}
      </SwiperSlider44>
    </div>
  );
}
