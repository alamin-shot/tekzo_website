"use client";

import React, { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import { MdVerified } from "react-icons/md";
import CardMain from "@/Components/ReuseableComponent/CardMain";
import CatalogEmptyState from "@/Components/Catalog/CatalogEmptyState";
import CatalogLayout from "@/Components/Catalog/CatalogLayout";
import { pricesOf, totalOf } from "@/lib/catalogFilters";
import Pagination from "@/Components/Shop/Pagination";
import type { RefurbishedProductGridProps } from "@/types/props/product";
import { lengthOpt, lengthStrict, lowerOpt, rec, spreadList } from "@/lib/json";
import { idKey } from "@/lib/render";


export default function RefurbishedProductGrid({ initialProducts = [], brands = [], pagination = null, currentPage = 1 }: RefurbishedProductGridProps) {
  // Fallback client-fetched data if mounted standalone without props
  const [clientProducts, setClientProducts] = useState<unknown>([]);
  const [clientBrands, setClientBrands] = useState<unknown>([]);

  useEffect(() => {
    let ignore = false;
    if (!initialProducts || lengthStrict(initialProducts) === 0) {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL;
      if (baseUrl) {
        fetch(`${baseUrl}/refurbisheds?per_page=48`)
          .then((r) => r.json())
          .then((res: unknown) => {
            if (!ignore) {
              const list = rec(rec(res)?.data)?.data || [];
              if (Number(lengthStrict(list)) > 0) setClientProducts(list);
            }
          })
          .catch((err) => console.error("Client Refurbisheds fetch error:", err));
      }
    }
    return () => {
      ignore = true;
    };
  }, [initialProducts]);

  useEffect(() => {
    let ignore = false;
    if (!brands || lengthStrict(brands) === 0) {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL;
      if (baseUrl) {
        fetch(`${baseUrl}/refurbished-brands`)
          .then((r) => r.json())
          .then((res: unknown) => {
            if (!ignore) {
              const list = rec(res)?.data || [];
              if (Number(lengthStrict(list)) > 0) setClientBrands(list);
            }
          })
          .catch((err) => console.error("Client Refurbished Brands fetch error:", err));
      }
    }
    return () => {
      ignore = true;
    };
  }, [brands]);

  const effectiveProducts = lengthOpt(initialProducts) ? initialProducts : clientProducts;
  const effectiveBrands = lengthOpt(brands) ? brands : clientBrands;

  // The API filters, sorts and pages; the grid shows the list as it comes.
  const filteredProducts = useMemo(() => spreadList(effectiveProducts), [effectiveProducts]);

  return (
    <>

      <CatalogLayout
        hero={
      <div className="flex items-center gap-3 lg:gap-4">
        <div className="w-16 h-16 lg:w-20 lg:h-20 p-2 shrink-0 rounded-full border-3 border-gray-200 flex items-center justify-center overflow-hidden bg-linear-to-br from-gray-50 to-gray-100 shadow-sm">
          <Image src="/sidebar-icons/used-device.png" alt="Refurbished" width={60} height={60} className="object-contain w-full" />
        </div>
        <div className="flex items-center gap-2">
          <h1 className="text-xl lg:text-2xl font-bold text-gray-900">Certified Refurbished</h1>
          <MdVerified className="text-blue-500 text-lg lg:text-xl shrink-0" />
        </div>
      </div>
        } brands={effectiveBrands} searchPlaceholder="Search refurbished phones…" title="Refurbished phones" total={totalOf(pagination, filteredProducts)} prices={pricesOf(effectiveProducts)}>

      {/* Products Grid - Using standard CardMain in grid-cols-2 lg:grid-cols-4 */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 @3xl:grid-cols-3 @5xl:grid-cols-4 my-gap my-my">
          {filteredProducts.map((product) => (
            <CardMain
              key={idKey(product)}
              product={product}
              name={rec(product)?.product_name || rec(product)?.name}
              category={rec(rec(product)?.category)?.name || rec(rec(product)?.brand)?.name || "Smartphone"}
              categoryLink={lowerOpt(rec(rec(product)?.category)?.slug) || lowerOpt(rec(rec(product)?.brand)?.slug) || "smartphones"}
              badge={rec(product)?.product_badge || "Refurbished"}
              currentPrice={rec(product)?.final_price}
              originalPrice={rec(product)?.regular_price}
              discount={rec(product)?.discount_amount}
              discountPercentage={rec(product)?.discount_label}
              discountAmount={rec(product)?.discount_amount}
              rating={rec(product)?.rating || rec(product)?.avg_rating || 5}
              image={rec(product)?.product_image}
              link={rec(product)?.slug}
              isStock={rec(product)?.is_stock}
              from={"refurbished-smartphones"}
              categoryPageName={rec(rec(product)?.brand)?.name || rec(rec(product)?.category)?.name}
              categoryPageLink={rec(rec(product)?.brand)?.slug || rec(rec(product)?.category)?.slug}
            />
          ))}
        </div>
      ) : (
        <CatalogEmptyState />
      )}
      <Pagination shopProducts={{ pagination }} currentPage={currentPage} />
      </CatalogLayout>
    </>
  );
}
