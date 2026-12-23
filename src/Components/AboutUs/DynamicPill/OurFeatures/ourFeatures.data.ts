import { dataPart1 } from "@/Components/AboutUs/DynamicPill/OurFeatures/sections/sections.part1";
import { dataPart2 } from "@/Components/AboutUs/DynamicPill/OurFeatures/sections/sections.part2";
import { AFFILIATE_ENABLED } from "@/config/features";

export const data = [...dataPart1, ...dataPart2]
  .filter((section) => AFFILIATE_ENABLED || section.title !== "Affiliate Program")
  // Image side alternates by position, so hiding a section leaves no two alike in a row.
  .map((section, index) => ({ ...section, reverse: index % 2 === 1 }));
