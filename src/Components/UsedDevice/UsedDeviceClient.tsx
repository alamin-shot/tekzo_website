"use client";

import { useMemo } from "react";
import Image from "next/image";
import Banner from "@/Components/ReuseableComponent/Banner";
import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import Pagination from "@/Components/Shop/Pagination";
import CardMain from "../ReuseableComponent/CardMain";
import CatalogFilterBar from "@/Components/Catalog/CatalogFilterBar";
import { SORT_OPTIONS_WITH_NEWEST } from "@/lib/catalogFilters";
import { MdVerified } from "react-icons/md";
import type { UsedDeviceClientProps } from "@/types/props/product";
import { fieldsOf, lowerOpt, rec, requireString, spreadList } from "@/lib/json";
import { idKey, nodeOf } from "@/lib/render";

// `(p.final_price || p.regular_price)` for price filters / sorting — throws for a null product, as before
const priceOf = (product: unknown): unknown => fieldsOf(product).final_price || fieldsOf(product).regular_price;

export default function PreownedDeviceClient({
  initialProducts,
  seoData,
  pagination,
  currentPage,
  filterData,
  categories,
  searchTerm,
  currentFilters,
}: UsedDeviceClientProps) {
  // Brand, category and search are applied server-side from the URL (the
  // centralized CatalogFilterBar writes them); price, stock and sort are
  // client-side because the used-device API doesn't accept them.
  const products = useMemo(() => {
    let filtered = spreadList(initialProducts || []);

    // Filter by price range
    const minPrice = currentFilters.min_price ? parseFloat(String(currentFilters.min_price)) : null;
    const maxPrice = currentFilters.max_price ? parseFloat(String(currentFilters.max_price)) : null;

    if (minPrice !== null || maxPrice !== null) {
      filtered = filtered.filter((product) => {
        const price = Number(priceOf(product));
        if (minPrice !== null && price < minPrice) return false;
        if (maxPrice !== null && price > maxPrice) return false;
        return true;
      });
    }

    // Filter by stock availability
    if (currentFilters.stock === "in_stock") {
      filtered = filtered.filter((product) => fieldsOf(product).is_stock === true);
    } else if (currentFilters.stock === "out_of_stock") {
      filtered = filtered.filter((product) => fieldsOf(product).is_stock === false);
    }

    // Sort products
    if (currentFilters.sort_by === "price_asc") {
      filtered.sort((a, b) => Number(priceOf(a)) - Number(priceOf(b)));
    } else if (currentFilters.sort_by === "price_desc") {
      filtered.sort((a, b) => Number(priceOf(b)) - Number(priceOf(a)));
    } else if (currentFilters.sort_by === "newest") {
      filtered.sort((a, b) => Number(fieldsOf(b).id) - Number(fieldsOf(a).id));
    }

    return filtered;
  }, [initialProducts, currentFilters]);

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

      {/* Header: logo + title. The brand-logo and category pill rows were replaced by the filter bar. */}
      <div className="flex items-center gap-3 lg:gap-4">
        <div className="w-16 h-16 lg:w-20 lg:h-20 p-2 shrink-0 rounded-full border-3 border-gray-200 flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 shadow-sm">
          <Image src="/sidebar-icons/used-device.png" alt="Used Device" width={60} height={60} className="object-contain w-full" />
        </div>
        <div className="flex items-center gap-2">
          <h1 className="text-xl lg:text-2xl font-bold text-gray-900">Used Device</h1>
          <MdVerified className="text-blue-500 text-lg lg:text-xl shrink-0" />
        </div>
      </div>

      <CatalogFilterBar brands={filterData} categories={categories} sortOptions={SORT_OPTIONS_WITH_NEWEST} searchPlaceholder="Search used devices…" />

      {/* First Section: Multiple of 4 cards */}
      {firstHalf.length > 0 ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 my-gap ">
          {firstHalf.map((product) => (
            <CardMain
              key={idKey(product)}
              product={product}
              name={rec(product)?.product_name}
              category={rec(rec(product)?.category)?.name}
              categoryLink={lowerOpt(rec(rec(product)?.category)?.slug)}
              currentPrice={rec(product)?.final_price}
              originalPrice={rec(product)?.regular_price}
              discountPercentage={rec(product)?.discount_label}
              rating={Number(rec(product)?.total_review) > 0 ? rec(product)?.total_review : ""}
              image={rec(product)?.product_image}
              link={rec(product)?.slug}
              isStock={rec(product)?.is_stock}
              from={"preOwned"}
              quantity={rec(product)?.total_pre_owned}
              priceRange={rec(product)?.price_range}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 mb-8">
          <h3 className="text-lg font-semibold text-gray-900">{requireString(searchTerm).trim() ? `No products found for "${String(searchTerm)}"` : "No products found for this brand"}</h3>
        </div>
      )}
      {/* Mid-Page Banner */}
      <div className="my-mt">
        {/* {currentPage === 1 && seoData?.info_banner && (
          <div className="w-full h-30 lg:h-50 xl:h-60 my-4 lg:my-6 xl:my-8 overflow-hidden">
            <Image
              src={seoData?.info_banner}
              alt={seoData?.title || "Promotion"}
              width={4000}
              height={3000}
              className="w-full h-full object-cover rounded-2xl lg:rounded-3xl"
              unoptimized
              priority
              // Add sizes to help Next.js serve smaller versions to mobile
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 1600px"
            />
          </div>
        )} */}
      </div>
      {/* Second Section: Remaining cards */}
      {secondHalf.length > 0 && (
        <div className="grid grid-cols-2 lg:grid-cols-4 my-gap mb-8">
          {secondHalf.map((product) => (
            <CardMain
              key={idKey(product)}
              product={product}
              name={rec(product)?.product_name}
              category={rec(rec(product)?.category)?.name}
              categoryLink={lowerOpt(rec(rec(product)?.category)?.slug)}
              currentPrice={rec(product)?.final_price}
              originalPrice={rec(product)?.regular_price}
              discountPercentage={rec(product)?.discount_label}
              rating={Number(rec(product)?.total_review) > 0 ? rec(product)?.total_review : ""}
              image={rec(product)?.product_image}
              link={rec(product)?.slug}
              isStock={rec(product)?.is_stock}
              from={"preOwned"}
              quantity={rec(product)?.total_pre_owned}
              priceRange={rec(product)?.price_range}
            />
          ))}
        </div>
      )}
      {/* Pagination - hide when client-side filters are active */}
      {!currentFilters.min_price && !currentFilters.max_price && !currentFilters.sort_by && !currentFilters.stock && (
        <Pagination shopProducts={{ pagination }} currentPage={currentPage} />
      )}

      {nodeOf((currentFilters.min_price || currentFilters.max_price || currentFilters.sort_by || currentFilters.stock) && (
        <div className="text-center py-6">
          <p className="text-sm text-gray-600">
            Showing <span className="font-semibold text-secondary">{products.length}</span> filtered result{products.length !== 1 ? "s" : ""}
          </p>
        </div>
      ))}
    </div>
  );
}
