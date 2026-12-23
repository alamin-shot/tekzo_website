"use client";

import dynamic from "next/dynamic";
import type { HomeSectionProps } from "@/types/props/home";
import { useUsedDeviceSectionHomePageLazy } from "@/Components/Home/UsedDeviceHomePage/UsedDeviceSectionHomePageLazy/hooks/useUsedDeviceSectionHomePageLazy";

// Swiper + product card images only ship once this slider actually scrolls
// into view, instead of hydrating on initial load for a below-the-fold
// slider. Same pattern as LiveSectionClient / FeatureProductsCategory2Lazy.
const UsedDeviceSectionHomePage = dynamic(
  () => import("./UsedDeviceSectionHomePage"),
  { ssr: false },
);

export default function UsedDeviceSectionHomePageLazy({ products }: HomeSectionProps) {
  const { containerRef, show } = useUsedDeviceSectionHomePageLazy();

  return (
    <div ref={containerRef}>
      {show && <UsedDeviceSectionHomePage products={products} />}
    </div>
  );
}
