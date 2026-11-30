"use client";

import React, { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import { MdVerified } from "react-icons/md";
import CardMain from "@/Components/ReuseableComponent/CardMain";
import CatalogEmptyState from "@/Components/Catalog/CatalogEmptyState";
import CatalogFilterBar from "@/Components/Catalog/CatalogFilterBar";
import useCatalogFilters from "@/hooks/useCatalogFilters";
import type { RefurbishedProductGridProps } from "@/types/props/product";
import { fieldsOf, lengthOpt, lengthStrict, lowerOpt, rec, requireString, spreadList } from "@/lib/json";
import { idKey } from "@/lib/render";

// `(p.final_price || p.regular_price || 0)` in price filters / sorting (`>=` / `-` convert as Number() does)
const priceOf = (p: unknown): number => Number(fieldsOf(p).final_price || fieldsOf(p).regular_price || 0);
// `(value || "").toLowerCase()` (a non-string value threw, as before)
const lowerOr = (value: unknown): string => requireString(value || "").toLowerCase();

export default function RefurbishedProductGrid({ initialProducts = [], brands = [], initialBrand = "", initialSearch = "" }: RefurbishedProductGridProps) {
  // Fallback client-fetched data if mounted standalone without props
  const [clientProducts, setClientProducts] = useState<unknown>([]);
  const [clientBrands, setClientBrands] = useState<unknown>([]);

  useEffect(() => {
    let ignore = false;
    if (!initialProducts || lengthStrict(initialProducts) === 0) {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL;
      if (baseUrl) {
        fetch(`${baseUrl}/refurbisheds?per_page=100`)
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

  // Filters come from the URL through the centralized catalog filter system
  // (CatalogFilterBar writes them); this grid filters the loaded list locally.
  const { filters } = useCatalogFilters();
  const currentBrand: unknown = filters.brand || initialBrand || "";
  const searchQuery: unknown = filters.search || initialSearch || "";
  const { stock, sort_by: sortBy, min_price: minPrice, max_price: maxPrice } = filters;

  // Compute filtered & sorted products
  const filteredProducts = useMemo(() => {
    let list = spreadList(effectiveProducts);

    // Filter by Brand
    if (currentBrand) {
      const bLower = requireString(currentBrand).toLowerCase();
      list = list.filter((p) => {
        const pBrand = lowerOpt(rec(fieldsOf(p).brand)?.slug) || lowerOpt(rec(fieldsOf(p).brand)?.name);
        const pCat = lowerOpt(rec(fieldsOf(p).category)?.slug) || lowerOpt(rec(fieldsOf(p).category)?.name);
        const pName = lowerOr(fieldsOf(p).product_name || fieldsOf(p).name);
        const pSlug = lowerOr(fieldsOf(p).slug);

        return (
          pBrand === bLower ||
          pCat === bLower ||
          (bLower === "apple" && (pCat === "iphone" || pBrand === "apple" || pName.includes("iphone") || pName.includes("apple") || pSlug.includes("iphone"))) ||
          (bLower === "samsung" && (pCat === "galaxy" || pBrand === "samsung" || pName.includes("samsung") || pName.includes("galaxy") || pSlug.includes("samsung"))) ||
          (bLower === "google" && (pCat === "pixel" || pBrand === "google" || pName.includes("pixel") || pName.includes("google") || pSlug.includes("pixel"))) ||
          pName.includes(bLower) ||
          pSlug.includes(bLower)
        );
      });
    }

    // Filter by Search Query
    if (requireString(searchQuery).trim()) {
      const q = requireString(searchQuery).toLowerCase();
      list = list.filter((p) => {
        const name = lowerOr(fieldsOf(p).product_name || fieldsOf(p).name);
        const brand = lowerOr(rec(fieldsOf(p).brand)?.name);
        const cat = lowerOr(rec(fieldsOf(p).category)?.name);
        const headline = lowerOr(fieldsOf(p).headline);
        return name.includes(q) || brand.includes(q) || cat.includes(q) || headline.includes(q);
      });
    }

    // Filter by Stock
    if (stock) {
      list = list.filter((p) => {
        if (stock === "in_stock") return fieldsOf(p).is_stock === true || fieldsOf(p).is_stock === 1;
        if (stock === "out_of_stock") return fieldsOf(p).is_stock === false || fieldsOf(p).is_stock === 0;
        return true;
      });
    }

    // Filter by Price Range
    if (minPrice) {
      list = list.filter((p) => priceOf(p) >= parseFloat(minPrice));
    }
    if (maxPrice) {
      list = list.filter((p) => priceOf(p) <= parseFloat(maxPrice));
    }

    // Sort
    if (sortBy === "price_asc") {
      list.sort((a, b) => priceOf(a) - priceOf(b));
    } else if (sortBy === "price_desc") {
      list.sort((a, b) => priceOf(b) - priceOf(a));
    }

    return list;
  }, [effectiveProducts, currentBrand, searchQuery, stock, minPrice, maxPrice, sortBy]);

  return (
    <>
      {/* Header: logo + title. The brand pill wall was replaced by the filter bar. */}
      <div className="flex items-center gap-3 lg:gap-4">
        <div className="w-16 h-16 lg:w-20 lg:h-20 p-2 shrink-0 rounded-full border-3 border-gray-200 flex items-center justify-center overflow-hidden bg-linear-to-br from-gray-50 to-gray-100 shadow-sm">
          <Image src="/sidebar-icons/used-device.png" alt="Refurbished" width={60} height={60} className="object-contain w-full" />
        </div>
        <div className="flex items-center gap-2">
          <h1 className="text-xl lg:text-2xl font-bold text-gray-900">Certified Refurbished</h1>
          <MdVerified className="text-blue-500 text-lg lg:text-xl shrink-0" />
        </div>
      </div>

      <CatalogFilterBar brands={effectiveBrands} searchPlaceholder="Search refurbished phones…" />

      {/* Products Grid - Using standard CardMain in grid-cols-2 lg:grid-cols-4 */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 my-gap my-my">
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
    </>
  );
}
