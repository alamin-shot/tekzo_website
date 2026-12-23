"use client";

import dynamic from "next/dynamic";
import type { HomeSectionProps } from "@/types/props/home";
import { useFeatureProductsCategory2Lazy } from "@/Components/Home/FeaturesProduct/FeatureProductsCategory2Lazy/hooks/useFeatureProductsCategory2Lazy";

// Swiper + ~72 brand banner images only ship once this slider actually scrolls
// into view, instead of hydrating (and downloading every banner) on initial
// load for a below-the-fold slider. Same pattern as LiveSectionClient.
const FeatureProductsCategory2 = dynamic(
  () => import("./FeatureProductsCategory2"),
  { ssr: false },
);

export default function FeatureProductsCategory2Lazy({ brands }: HomeSectionProps) {
  const { containerRef, show } = useFeatureProductsCategory2Lazy();

  return (
    <div ref={containerRef}>
      {show && <FeatureProductsCategory2 brands={brands} />}
    </div>
  );
}
