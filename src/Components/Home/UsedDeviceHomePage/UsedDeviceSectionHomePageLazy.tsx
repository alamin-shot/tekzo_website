"use client";

import dynamic from "next/dynamic";
import type { HomeSectionProps } from "@/types/props/home";
import type { ChildrenOnlyProps } from "@/types/props/catalog";
import { lengthOf } from "@/lib/json";
import { useUsedDeviceSectionHomePageLazy } from "@/hooks/Home/UsedDeviceHomePage/UsedDeviceSectionHomePageLazy/useUsedDeviceSectionHomePageLazy";

// Swiper + product card images only ship once this slider actually scrolls
// into view, instead of hydrating on initial load for a below-the-fold
// slider. While it is empty it keeps the slider's usual height, so the page
// below doesn't jump when it appears. Same pattern as LiveSectionClient / FeatureProductsCategory2Lazy.
const UsedDeviceSectionHomePage = dynamic(
  () => import("./UsedDeviceSectionHomePage"),
  { ssr: false },
);

export default function UsedDeviceSectionHomePageLazy({ products, children }: HomeSectionProps & Partial<ChildrenOnlyProps>) {
  const { containerRef, show } = useUsedDeviceSectionHomePageLazy();

  return (
    <div
      ref={containerRef}
      className={Number(lengthOf(products)) > 0 ? "empty:min-h-[calc(50vw+270px)] lg:empty:min-h-[calc(15vw+415px)]" : undefined}
    >
      {show ? <UsedDeviceSectionHomePage products={products} /> : children}
    </div>
  );
}
