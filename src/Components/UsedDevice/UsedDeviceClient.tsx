"use client";

import { useMemo } from "react";
import Banner from "@/Components/ReuseableComponent/Banner";
import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import type { UsedDeviceClientProps } from "@/types/props/product";
import { rec, spreadList } from "@/lib/json";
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
  // Every filter (brand, category, search, price, stock, sort) is applied
  // server-side by /pre-owneds; the list arrives already filtered and paged.
  const products = useMemo(() => spreadList(initialProducts || []), [initialProducts]);

  // 1. Calculate the split point (50% of products)
  // 2. Ensure the split point is a multiple of 4 so the grid rows are full
  const halfCount = Math.floor(products.length / 2);
  const splitPoint = Math.max(4, halfCount - (halfCount % 4));

  const firstHalf = products.slice(0, splitPoint);
  const secondHalf = products.slice(splitPoint);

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
