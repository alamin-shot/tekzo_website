"use client";

import Image from "next/image";
import { SwiperSlide } from "swiper/react";
import type { HomeBannerProps } from "@/types/props/catalog";
import { isList, mapOpt, rec } from "@/lib/json";
import { useAfterLoad } from "@/hooks/useAfterLoad";
import { str } from "@/lib/render";
import SwiperSliderHome from "./Swiper/HomeSlider";
import PreFetchLink from "./CustomUIComponent/PreFetchLink";
import SearchBar from "./SearchBar";
import { isVideo, keyOf } from "@/helpers/ReuseableComponent/homeBanner.helpers";

// Homepage-only. swiper is statically imported here on purpose — this
// component is only ever rendered by HomePage.jsx, so it's the sole route
// whose bundle pays for it. See Banner.jsx for why a dynamic()-wrapped
// version of this inside the shared component didn't achieve that.
const HomeBanner = ({ slidersData }: HomeBannerProps) => {
  const afterLoad = useAfterLoad();
  const allSlides = rec(slidersData)?.sliders || [];
  // Only the first slide loads with the page (it is the LCP image). The others
  // are not visible yet, and their files slowed it down on phones.
  const heroImage = isList(allSlides) && !afterLoad ? allSlides.slice(0, 1) : allSlides;

  return (
    <div className="relative">
      <SearchBar />

      <SwiperSliderHome>
        {mapOpt(heroImage, (hero, index) => {
          const h = rec(hero);
          return (
          <SwiperSlide key={keyOf(hero)}>
            <PreFetchLink
              prefetch={false}
              href={str(h?.url) ?? ""}
              className="block w-full rounded-2xl lg:rounded-[40px] overflow-hidden [-webkit-mask-image:-webkit-radial-gradient(white,black)]"
            >
              {isVideo(h?.image) ? (
                <video
                  src={str(h?.image)}
                  className="block w-full h-auto rounded-2xl lg:rounded-[40px]"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload={index === 0 ? "auto" : "metadata"}
                />
              ) : (
                <Image
                  src={str(h?.image) || "/placeholder.jpg"}
                  alt={str(h?.heading) || "banner image"}
                  // Height follows the picture, so text near the edges is
                  // never cropped. 1920x450 (the size banners are made in)
                  // only reserves the space until the file loads.
                  className="block w-full h-auto rounded-2xl lg:rounded-[40px]"
                  height={450}
                  width={1920}
                  sizes="100vw"
                  quality={90}
                  priority={index === 0}
                  fetchPriority={index === 0 ? "high" : "auto"}
                />
              )}
            </PreFetchLink>
          </SwiperSlide>
          );
        })}
      </SwiperSliderHome>
    </div>
  );
};

export default HomeBanner;
