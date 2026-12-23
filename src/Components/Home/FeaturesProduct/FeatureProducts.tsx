"use client";

import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import TitleHeading from "@/Components/ReuseableComponent/TitleHeading";
import Title from "@/Components/ReuseableComponent/Title";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import type { HomeSectionProps } from "@/types/props/home";
import { isList, rec } from "@/lib/json";
import FeatureProductsSection from "@/Components/Home/FeaturesProduct/FeatureProducts/FeatureProductsSection";

const FeatureProducts = ({ slidersData, products }: HomeSectionProps) => {
  // getSliders()/getFeaturedProducts() fall back to [] when the API is down,
  // so neither the banner object nor a products array can be assumed.
  const homePageLargeBannerImage = rec(slidersData)?.homePageLargeBanner;
  const productList: unknown[] = isList(products) ? products : [];
  const banner = rec(homePageLargeBannerImage);

  return (
    <div className="mt-6 md:mt-8 lg:mt-10">
      <TitleHeading className="flex items-center justify-between gap-2">
        <Title className="text-base sm:text-lg md:text-xl truncate">Today&apos;s Best Tech Deals</Title>

        <div className="gradient rounded-full p-[1px] md:p-0.5 group shrink-0">
          <PreFetchLink
            prefetch={false}
            href="/featured-products"
            className="text-xs sm:text-sm whitespace-nowrap rounded-full py-1.5 md:py-2 px-2.5 sm:px-3 md:px-4 bg-white flex gap-1 sm:gap-2 items-center group-hover:text-secondary duration-200"
          >
            See All
            <MdOutlineKeyboardArrowRight className="bg-black text-white text-base sm:text-lg rounded-full group-hover:bg-secondary duration-200" />
          </PreFetchLink>
        </div>
      </TitleHeading>
      <FeatureProductsSection productList={productList} banner={banner} />
    </div>
  );
};

export default FeatureProducts;
