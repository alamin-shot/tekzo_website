"use client";

import Title from "../../ReuseableComponent/Title";
import TitleHeading from "../../ReuseableComponent/TitleHeading";
import Section from "../../ReuseableComponent/Section";
import Brand from "./Brand";
import type { HomeSectionProps } from "@/types/props/home";
import { isList } from "@/lib/json";
import SeeAllLink from "@/Components/ReuseableComponent/SeeAllLink";

const Brands = ({ brands = [] }: HomeSectionProps) => {
  const displayBrands: unknown[] = isList(brands) ? brands : [];

  if (!displayBrands.length) return null;

  return (
    <div>
      <Section>
        <TitleHeading>
          <Title>
            <span className="hidden md:inline-block">Shop By Popular</span> Brands
          </Title>

          <SeeAllLink href="/brands" />
        </TitleHeading>

        {/* display brand card */}
        <Brand brandsData={displayBrands} />
      </Section>
    </div>
  );
};

export default Brands;
