"use client";

import Image from "next/image";
import { SwiperSlide } from "swiper/react";
import SwiperSlider4 from "../../ReuseableComponent/Swiper/SwiperSlider4";
import CardMain from "@/Components/ReuseableComponent/CardMain";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import SwiperSlider44 from "@/Components/ReuseableComponent/Swiper/SwiperSlider44";
import TitleHeading from "@/Components/ReuseableComponent/TitleHeading";
import Title from "@/Components/ReuseableComponent/Title";
import type { HomeSectionProps } from "@/types/props/home";
import { isList, lowerOpt, mapList, rec, sliceOf } from "@/lib/json";
import { idKey, nodeOf, str } from "@/lib/render";
import SeeAllLink from "@/Components/ReuseableComponent/SeeAllLink";

const FeatureProducts = ({ slidersData, products }: HomeSectionProps) => {
  // getSliders()/getFeaturedProducts() fall back to [] when the API is down,
  // so neither the banner object nor a products array can be assumed.
  const homePageLargeBannerImage = rec(slidersData)?.homePageLargeBanner;
  const productList: unknown[] = isList(products) ? products : [];
  const banner = rec(homePageLargeBannerImage);

  return (
    // Three blocks on the page's section rhythm: deals, banner, best sellers.
    <div className="flex flex-col gap-6 md:gap-8 lg:gap-10">
      <div className="overflow-x-clip">
        <TitleHeading>
          <Title>Today&apos;s Best Tech Deals</Title>
          <SeeAllLink href="/featured-products" />
        </TitleHeading>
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
      </div>

      {banner?.image ? (
          <PreFetchLink prefetch={false} href={str(banner.url) || "/"} className="block w-full overflow-x-clip">
            <Image
              src={str(banner.image) ?? ""}
              alt={str(banner.banner_feature) || "home page banner"}
              className="w-full h-25 xl:h-50 object-cover rounded-2xl xl:rounded-4xl"
              width={1200}
              height={200}
              sizes="100vw"
              loading="lazy"
            />
          </PreFetchLink>
        ) : (
          nodeOf(banner?.image)
        )}

      <div className="overflow-x-clip">
        <TitleHeading>
          <Title>Best Selling Smartphones</Title>
          <SeeAllLink href="/featured-products" />
        </TitleHeading>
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
    </div>
  );
};

export default FeatureProducts;
