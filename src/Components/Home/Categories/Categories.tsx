"use client";

import Title from "../../ReuseableComponent/Title";
import Image from "next/image";
import TitleHeading from "../../ReuseableComponent/TitleHeading";
import Section from "../../ReuseableComponent/Section";
import { SwiperSlide } from "swiper/react";
import SwiperSlider3 from "@/Components/ReuseableComponent/Swiper/SwiperSlider3";
import Category from "./Category";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import type { HomeSectionProps } from "@/types/props/home";
import { fieldsOf, lengthOf, mapList, rec } from "@/lib/json";
import { idKey, str } from "@/lib/render";
import SeeAllLink from "@/Components/ReuseableComponent/SeeAllLink";

const Categories = ({ slidersData, categoriesData }: HomeSectionProps) => {
  const bannerImage = rec(slidersData)?.banners || [];

  return (
    <div>
      <Section>
        {/* Categories Section */}
        <div>
          <TitleHeading>
            <Title>
              <span className="hidden md:inline-block">Shop By Popular</span> Categories
            </Title>

            <SeeAllLink href="/categories" />
          </TitleHeading>

          {/* display category card */}
          <Category categoriesData={categoriesData} />
        </div>

        {Number(lengthOf(bannerImage)) > 0 && (
          <div className="overflow-clip mt-6 md:mt-8 lg:mt-10">
            <SwiperSlider3>
              {mapList(bannerImage, (card) => (
                <SwiperSlide key={idKey(card)}>
                  <PreFetchLink
                    prefetch={false}
                    href={str(fieldsOf(card).url) || "/"}
                    className="w-full"
                  >
                    <Image
                      src={str(rec(card)?.image) || "/placeholder.jpg"}
                      alt={str(rec(card)?.heading) || "banner image"}
                      className="w-full h-auto rounded-2xl lg:rounded-[20px]"
                      width={800}
                      height={600}
                      sizes="(max-width: 1023px) 50vw, 33vw"
                    />
                  </PreFetchLink>
                </SwiperSlide>
              ))}
            </SwiperSlider3>
          </div>
        )}
      </Section>
    </div>
  );
};

export default Categories;
