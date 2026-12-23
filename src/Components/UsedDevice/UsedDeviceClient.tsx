"use client";

import Banner from "@/Components/ReuseableComponent/Banner";
import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import type { UsedDeviceClientProps } from "@/types/props/product";
import { rec } from "@/lib/json";
import { useUsedDeviceLists } from "@/hooks/UsedDevice/useUsedDeviceLists";
import UsedDeviceSection from "@/Components/UsedDevice/UsedDeviceSection";


export default function PreownedDeviceClient({
  initialProducts,
  seoData,
  pagination,
  currentPage,
  filterData,
  categories,
  searchTerm,
}: UsedDeviceClientProps) {
  const { products, firstHalf, secondHalf } = useUsedDeviceLists(initialProducts);

  return (
    <div>
      <Banner image={rec(seoData)?.banner || "/loginPage/contact-about-bg.webp"} title={rec(seoData)?.title || "Pre-owned Devices"} />
      <Breadcrumbs />


      <UsedDeviceSection
        filterData={filterData}
        categories={categories}
        pagination={pagination}
        products={products}
        firstHalf={firstHalf}
        searchTerm={searchTerm}
        secondHalf={secondHalf}
        currentPage={currentPage}
      />
    </div>
  );
}
